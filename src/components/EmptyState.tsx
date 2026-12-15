import type { ReactNode } from 'react';

type Props = {
  icon?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  action?: ReactNode;
  className?: string;
};

/** Friendly empty / zero-state block. */
export default function EmptyState({ icon, title, body, action, className }: Props) {
  return (
    <div className={['tw-empty', className ?? ''].filter(Boolean).join(' ')}>
      {icon ? <div className="tw-empty__icon">{icon}</div> : null}
      <p className="tw-empty__title">{title}</p>
      {body ? <p className="tw-empty__body">{body}</p> : null}
      {action ? <div className="tw-empty__action">{action}</div> : null}
    </div>
  );
}
