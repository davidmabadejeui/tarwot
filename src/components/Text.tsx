import type { ElementType, ReactNode } from 'react';

export type TextVariant = 'body' | 'sm' | 'xs';

type Props = {
  as?: ElementType;
  variant?: TextVariant;
  className?: string;
  children: ReactNode;
};

/** Body / meta copy. */
export default function Text({ as: Tag = 'span', variant = 'body', className, children }: Props) {
  return (
    <Tag className={['tw-text', `tw-text--${variant}`, className ?? ''].filter(Boolean).join(' ')}>
      {children}
    </Tag>
  );
}
