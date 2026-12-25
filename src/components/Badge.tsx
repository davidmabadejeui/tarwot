import type { ReactNode } from 'react';
import { Badge as ShadcnBadge } from './ui/badge';

export type BadgeTone = 'unlocked' | 'progress' | 'ui' | 'coding' | 'graphic' | 'neutral';

type Props = {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Pill / tag used for statuses, tracks and card categories (shadcn/ui badge primitive). */
export default function Badge({ tone = 'neutral', icon, children, className }: Props) {
  const classes = ['tw-badge', `tw-badge--${tone}`, className ?? ''].filter(Boolean).join(' ');

  return (
    <ShadcnBadge variant="secondary" className={classes}>
      {icon}
      {children}
    </ShadcnBadge>
  );
}
