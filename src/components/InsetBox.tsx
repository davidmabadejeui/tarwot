import type { ReactNode } from 'react';

type Props = {
  className?: string;
  children: ReactNode;
};

/** Muted sunken panel used inside cards (stat rows, link rows). */
export default function InsetBox({ className, children }: Props) {
  return <div className={['tw-inset-box', className ?? ''].filter(Boolean).join(' ')}>{children}</div>;
}
