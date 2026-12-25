import type { ElementType, ReactNode } from 'react';
import { Card as ShadcnCard } from './ui/card';

type Props = {
  as?: ElementType;
  /** Cards in a flex row share the available width equally. */
  flex?: boolean;
  className?: string;
  children: ReactNode;
};

/** White surface with a hairline border and 8px radius (shadcn/ui card primitive). */
export default function Card({ as: Tag = 'section', flex = false, className, children }: Props) {
  const classes = ['tw-card', flex ? 'tw-card--flex' : '', className ?? ''].filter(Boolean).join(' ');

  return (
    <ShadcnCard asChild className={classes}>
      <Tag>{children}</Tag>
    </ShadcnCard>
  );
}
