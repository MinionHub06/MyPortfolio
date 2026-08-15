import Link from "next/link";

type HomeButtonProps = {
  className?: string;
  onClick?: () => void;
};

function HomeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
    </svg>
  );
}

export default function HomeButton({ className = "", onClick }: HomeButtonProps) {
  if (onClick) {
    return (
      <button
        type="button"
        className={`chat-home-btn ${className}`.trim()}
        onClick={onClick}
        aria-label="Back to home"
      >
        <HomeIcon />
      </button>
    );
  }

  return (
    <Link
      href="/"
      className={`chat-home-btn ${className}`.trim()}
      aria-label="Back to home"
    >
      <HomeIcon />
    </Link>
  );
}
