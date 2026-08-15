"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChatMessage, getChatStorageKey } from "../lib/chat";

type UseChatOptions = {
  section: string;
  autoFocus?: boolean;
};

export function useChat({ section, autoFocus = false }: UseChatOptions) {
  const storageKey = getChatStorageKey(section);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored) {
        setMessages(JSON.parse(stored) as ChatMessage[]);
      }
    } catch {
      sessionStorage.removeItem(storageKey);
    }
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    if (messages.length === 0) {
      sessionStorage.removeItem(storageKey);
      return;
    }
    sessionStorage.setItem(storageKey, JSON.stringify(messages));
  }, [messages, storageKey, hydrated]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (autoFocus && hydrated) {
      inputRef.current?.focus();
    }
  }, [autoFocus, hydrated]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setInput("");
    sessionStorage.removeItem(storageKey);
    inputRef.current?.focus();
  }, [storageKey]);

  const sendMessage = useCallback(
    async (text?: string) => {
      const question = (text ?? input).trim();
      if (!question || isLoading) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: question,
      };

      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput("");
      setIsLoading(true);

      const assistantId = crypto.randomUUID();
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            section,
            stream: true,
            messages: nextMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!res.ok) {
          const data = (await res.json()) as { error?: string };
          throw new Error(data.error ?? "Failed to get a response");
        }

        const reader = res.body?.getReader();
        if (!reader) {
          throw new Error("No response stream");
        }

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const payload = line.slice(6).trim();
            if (payload === "[DONE]") continue;

            try {
              const parsed = JSON.parse(payload) as {
                text?: string;
                error?: string;
              };
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m
                  )
                );
              }
            } catch (error) {
              if (error instanceof SyntaxError) continue;
              throw error;
            }
          }
        }

        setMessages((prev) => {
          const assistant = prev.find((m) => m.id === assistantId);
          if (assistant && !assistant.content.trim()) {
            return prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content: "Sorry, I couldn't generate a response.",
                  }
                : m
            );
          }
          return prev;
        });
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Sorry, something went wrong. Please try again in a moment.";

        setMessages((prev) => {
          const hasAssistant = prev.some((m) => m.id === assistantId);
          if (hasAssistant) {
            return prev.map((m) =>
              m.id === assistantId ? { ...m, content: errorMessage } : m
            );
          }
          return [
            ...prev,
            { id: assistantId, role: "assistant", content: errorMessage },
          ];
        });
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, messages, section]
  );

  const isChatActive = messages.length > 0 || isLoading;

  return {
    messages,
    input,
    setInput,
    isLoading,
    isChatActive,
    hydrated,
    sendMessage,
    clearChat,
    messagesEndRef,
    inputRef,
  };
}
