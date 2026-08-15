"use client";

import { FormEvent, KeyboardEvent, RefObject } from "react";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder: string;
  ariaLabel: string;
  disabled?: boolean;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  className?: string;
};

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  placeholder,
  ariaLabel,
  disabled = false,
  inputRef,
  className = "chat-input-bar",
}: ChatInputProps) {
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSubmit();
      }
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form className={className} onSubmit={handleSubmit}>
      <textarea
        ref={inputRef}
        className="ask-input ask-textarea"
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
      />
      <button
        className="ask-btn"
        type="submit"
        aria-label="Send message"
        disabled={disabled || !value.trim()}
      >
        →
      </button>
    </form>
  );
}
