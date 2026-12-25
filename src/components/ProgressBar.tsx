import { Progress } from './ui/progress';

type Props = {
  /** Filled portion, 0–100. */
  percent: number;
  label?: string;
  className?: string;
};

/** Rounded progress track (shadcn/ui Radix progress primitive). */
export default function ProgressBar({ percent, label, className }: Props) {
  return <Progress value={percent} aria-label={label} className={className} />;
}
