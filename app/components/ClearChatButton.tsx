"use client";

type ClearChatButtonProps = {
  onClick: () => void;
  disabled?: boolean;
};

export default function ClearChatButton({
  onClick,
  disabled = false,
}: ClearChatButtonProps) {
  return (
    <button
      type="button"
      className="clear-chat-btn"
      onClick={onClick}
      disabled={disabled}
      aria-label="Clear chat"
    >
      Clear
    </button>
  );
}
