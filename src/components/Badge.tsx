import type { ReactNode } from 'react';

export type BadgeTone = 'unlocked' | 'progress' | 'ui' | 'coding' | 'graphic' | 'neutral';

type Props = {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Pill / tag used for statuses, tracks and card categories. */
export default function Badge({ tone = 'neutral', icon, children, className }: Props) {
  const classes = ['tw-badge', `tw-badge--${tone}`, className ?? ''].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {icon}
      {children}
    </span>
  );
}
