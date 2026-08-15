"use client";

import ChatInput from "./ChatInput";
import ChatMessages from "./ChatMessages";
import ClearChatButton from "./ClearChatButton";
import HomeButton from "./HomeButton";
import SectionContent from "./SectionContent";
import SuggestedPrompts from "./SuggestedPrompts";
import { useChat } from "../hooks/useChat";
import { SECTION_SUGGESTED_PROMPTS } from "../lib/chat";
import { type SectionSlug } from "../data/sections";

type SectionChatProps = {
  slug: SectionSlug;
  label: string;
};

export default function SectionChat({ slug, label }: SectionChatProps) {
  const {
    messages,
    input,
    setInput,
    isLoading,
    sendMessage,
    clearChat,
    messagesEndRef,
    inputRef,
    hydrated,
  } = useChat({ section: slug, autoFocus: true });

  const prompts = SECTION_SUGGESTED_PROMPTS[slug] ?? [];

  if (!hydrated) {
    return <div className="chat-page" />;
  }

  return (
    <div className="chat-page">
      <HomeButton />
      {messages.length > 0 && (
        <ClearChatButton onClick={clearChat} disabled={isLoading} />
      )}

      <ChatMessages
        messages={messages}
        messagesEndRef={messagesEndRef}
        isLoading={isLoading}
        initialContent={<SectionContent slug={slug} />}
      />

      {messages.length === 0 && (
        <SuggestedPrompts
          prompts={prompts}
          onSelect={sendMessage}
          disabled={isLoading}
        />
      )}

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={() => sendMessage()}
        placeholder={`Ask about ${label.toLowerCase()}...`}
        ariaLabel={`Ask about ${label}`}
        disabled={isLoading}
        inputRef={inputRef}
      />
    </div>
  );
}
