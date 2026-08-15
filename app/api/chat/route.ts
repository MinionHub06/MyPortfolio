import {
  getPortfolioContext,
  isSectionSlug,
  sectionMeta,
} from "../../data/sections";
import { getClientIp, rateLimit } from "../../lib/rate-limit";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function buildSystemPrompt(section: string, ownerName: string): string {
  const context =
    section === "home"
      ? getPortfolioContext()
      : sectionMeta[section as keyof typeof sectionMeta].context;
  const scopeLabel =
    section === "home" ? "entire portfolio" : sectionMeta[section as keyof typeof sectionMeta].heading;

  return `You are ${ownerName}, speaking in first person about your portfolio.
You are answering questions about the ${scopeLabel}.
Use only the following context. If something is not covered, say you don't have that information yet and suggest contacting you directly.
When the context includes project or certification links, share the full URL when the user asks for demos, GitHub repos, live sites, or credential verification.

Context:
${context}

Keep answers concise, friendly, and professional (2-4 sentences unless more detail is clearly needed).`;
}

function buildGeminiBody(section: string, messages: ChatMessage[], ownerName: string) {
  return {
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(section, ownerName) }],
    },
    contents: messages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    })),
  };
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_CHAT_MODEL ?? "gemini-2.0-flash";

  const clientIp = getClientIp(request);
  const limit = rateLimit(clientIp);

  if (!limit.success) {
    return Response.json(
      { error: `Too many requests. Try again in ${limit.retryAfter}s.` },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      }
    );
  }

  if (!apiKey) {
    return Response.json({ error: "Chat is not configured" }, { status: 503 });
  }

  let body: {
    section?: string;
    messages?: ChatMessage[];
    stream?: boolean;
  };

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { section = "home", messages, stream = true } = body;

  if (!section || (section !== "home" && !isSectionSlug(section))) {
    return Response.json({ error: "Invalid section" }, { status: 400 });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "No messages provided" }, { status: 400 });
  }

  const ownerName = process.env.PORTFOLIO_OWNER_NAME ?? "Om Nayak";
  const geminiBody = buildGeminiBody(section, messages, ownerName);

  try {
    if (stream) {
      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(geminiBody),
        }
      );

      if (!geminiResponse.ok) {
        const data = await geminiResponse.json();
        const errorMessage =
          data?.error?.message ?? "Failed to generate response";
        return Response.json({ error: errorMessage }, { status: 502 });
      }

      const geminiStream = geminiResponse.body;
      if (!geminiStream) {
        return Response.json({ error: "No response stream" }, { status: 502 });
      }

      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const readable = new ReadableStream({
        async start(controller) {
          const reader = geminiStream.getReader();
          let buffer = "";

          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() ?? "";

              for (const line of lines) {
                if (!line.startsWith("data: ")) continue;

                try {
                  const parsed = JSON.parse(line.slice(6)) as {
                    candidates?: Array<{
                      content?: { parts?: Array<{ text?: string }> };
                    }>;
                  };
                  const text =
                    parsed.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
                  if (text) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ text })}\n\n`)
                    );
                  }
                } catch {
                  // Skip malformed SSE chunks
                }
              }
            }

            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "Stream failed";
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
            );
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        },
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(geminiBody),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      const errorMessage =
        data?.error?.message ?? "Failed to generate response";
      return Response.json({ error: errorMessage }, { status: 502 });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text ?? "")
        .join("")
        .trim() ?? "";

    if (!reply) {
      return Response.json({ error: "Empty response from model" }, { status: 502 });
    }

    return Response.json({ reply });
  } catch {
    return Response.json(
      { error: "Failed to reach AI service" },
      { status: 502 }
    );
  }
}
