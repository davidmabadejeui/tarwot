import type { ReactNode } from 'react';

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Standard inner-page frame: max-width-free header + content area. */
export default function Page({ title, subtitle, eyebrow, actions, className, children }: Props) {
  return (
    <main className={['tw-page', className ?? ''].filter(Boolean).join(' ')}>
      <header className="tw-page__head">
        <div className="tw-page__intro">
          {eyebrow ? <div className="tw-page__eyebrow">{eyebrow}</div> : null}
          <h1 className="tw-page__title">{title}</h1>
          {subtitle ? <p className="tw-page__sub">{subtitle}</p> : null}
        </div>
        {actions ? <div className="tw-page__actions">{actions}</div> : null}
      </header>
      {children}
    </main>
  );
}
