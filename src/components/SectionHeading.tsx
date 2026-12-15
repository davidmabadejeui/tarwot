import type { ReactNode } from 'react';

type Props = {
  title: ReactNode;
  action?: ReactNode;
  as?: 'h2' | 'h3';
  className?: string;
};

/** Card / section header row with an optional right-aligned action. */
export default function SectionHeading({ title, action, as: Tag = 'h2', className }: Props) {
  return (
    <div className={['tw-section-head', className ?? ''].filter(Boolean).join(' ')}>
      <Tag className="tw-section-title">{title}</Tag>
      {action}
    </div>
  );
}
