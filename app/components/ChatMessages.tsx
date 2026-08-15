"use client";

import { ReactNode, RefObject } from "react";
import { ChatMessage } from "../lib/chat";

type ChatMessagesProps = {
  messages: ChatMessage[];
  messagesEndRef: RefObject<HTMLDivElement | null>;
  isLoading?: boolean;
  ownerName?: string;
  initialContent?: ReactNode;
  className?: string;
};

export default function ChatMessages({
  messages,
  messagesEndRef,
  isLoading = false,
  ownerName = "Om Nayak",
  initialContent,
  className = "chat-messages",
}: ChatMessagesProps) {
  return (
    <div className={className}>
      {initialContent && (
        <div className="chat-bubble chat-bubble-assistant">
          <p className="chat-bubble-label">{ownerName}</p>
          <div className="chat-initial-content">{initialContent}</div>
        </div>
      )}

      {messages.map((message) => {
        const isEmptyAssistant =
          message.role === "assistant" && !message.content && isLoading;

        if (isEmptyAssistant) {
          return (
            <div
              key={message.id}
              className="chat-bubble chat-bubble-assistant"
            >
              <p className="chat-bubble-label">{ownerName}</p>
              <p className="chat-typing">
                <span className="typing-dots">Thinking</span>
              </p>
            </div>
          );
        }

        if (!message.content) return null;

        return (
          <div
            key={message.id}
            className={`chat-bubble chat-bubble-${message.role}`}
          >
            <p className="chat-bubble-label">
              {message.role === "user" ? "You" : ownerName}
            </p>
            <p className="chat-bubble-text">{message.content}</p>
          </div>
        );
      })}

      <div ref={messagesEndRef} />
    </div>
  );
}
