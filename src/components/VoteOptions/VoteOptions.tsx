import css from './VoteOptions.module.css';
import type { VoteType } from '../../types/votes';

interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

const options: { type: VoteType; label: string }[] = [
  { type: 'good', label: 'Good' },
  { type: 'neutral', label: 'Neutral' },
  { type: 'bad', label: 'Bad' },
];

export default function VoteOptions({
  onVote,
  onReset,
  canReset,
}: VoteOptionsProps) {
  return (
    <div className={css.container}>
      {options.map(({ type, label }) => (
        <button
          key={type}
          type="button"
          className={css.button}
          onClick={() => onVote(type)}
        >
          {label}
        </button>
      ))}
      {canReset && (
        <button
          type="button"
          className={`${css.button} ${css.reset}`}
          onClick={onReset}
        >
          Reset
        </button>
      )}
    </div>
  );
}
