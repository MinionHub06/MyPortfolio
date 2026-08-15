"use client";

type SuggestedPromptsProps = {
  prompts: readonly string[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
};

export default function SuggestedPrompts({
  prompts,
  onSelect,
  disabled = false,
}: SuggestedPromptsProps) {
  return (
    <div className="suggested-prompts" role="group" aria-label="Suggested questions">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          className="suggested-prompt"
          onClick={() => onSelect(prompt)}
          disabled={disabled}
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
