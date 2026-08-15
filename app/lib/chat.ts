export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function getChatStorageKey(section: string): string {
  return `portfolio-chat-${section}`;
}

export const HOME_SUGGESTED_PROMPTS = [
  "What projects have you built?",
  "What's your work experience?",
  "What are your skills?",
  "How can I contact you?",
] as const;

export const SECTION_SUGGESTED_PROMPTS: Record<string, string[]> = {
  me: ["What's your background?", "What are you currently working on?"],
  experience: ["Tell me about your internship", "What is Visteon Scholar?"],
  projects: ["Tell me about GreenLens", "Share the TriGuard GitHub link"],
  skills: ["What's your strongest skill?", "Do you know Python?"],
  contact: ["What's your email?", "Are you open to opportunities?"],
  certifications: [
    "What AWS cert do you have?",
    "Share my certification links",
  ],
  resume: ["Can I download your resume?", "What's on your resume?"],
};
