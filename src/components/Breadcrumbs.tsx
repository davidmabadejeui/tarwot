import type { ReactNode } from 'react';
import { Link } from '../app/router';

export type Crumb = {
  label: ReactNode;
  to?: string;
};

type Props = {
  items: Crumb[];
  className?: string;
};

/** Compact breadcrumb trail for in-app navigation. */
export default function Breadcrumbs({ items, className }: Props) {
  return (
    <nav className={['tw-breadcrumbs', className ?? ''].filter(Boolean).join(' ')} aria-label="Breadcrumb">
      <ol className="tw-breadcrumbs__list">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${index}-${String(item.label)}`} className="tw-breadcrumbs__item">
              {item.to && !current ? (
                <Link className="tw-breadcrumbs__link" to={item.to}>
                  {item.label}
                </Link>
              ) : (
                <span className={current ? 'tw-breadcrumbs__current' : undefined} aria-current={current ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!current ? <span className="tw-breadcrumbs__sep" aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
