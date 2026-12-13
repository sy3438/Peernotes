import { ThumbsUp } from 'lucide-react';

interface HelpfulButtonProps {
  count: number;
  voted: boolean;
  disabled?: boolean;
  onVote: () => void;
}

export function HelpfulButton({ count, voted, disabled = false, onVote }: HelpfulButtonProps) {
  return (
    <button
      type="button"
      className="helpful-button"
      aria-pressed={voted}
      disabled={disabled || voted}
      onClick={onVote}
    >
      <ThumbsUp size={16} aria-hidden="true" />
      {voted ? 'Marked helpful' : 'Helpful'} {count}
    </button>
  );
}
