type Props = {
  /** Filled portion, 0–100. */
  percent: number;
  label?: string;
  className?: string;
};

/** Rounded progress track. */
export default function ProgressBar({ percent, label, className }: Props) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      className={['tw-progress', className ?? ''].filter(Boolean).join(' ')}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="tw-progress__fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}
