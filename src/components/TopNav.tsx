import type { ReactNode } from 'react';
import Avatar from './Avatar';
import IconButton from './IconButton';
import { IconBell, IconChevronDown, IconSearch } from './icons';

export type NavItem = {
  label: string;
  icon: ReactNode;
  href?: string;
  active?: boolean;
};

type Props = {
  items: NavItem[];
  brand?: ReactNode;
  avatarSrc?: string;
  avatarAlt?: string;
  profileHref?: string;
  searchHref?: string;
  notificationsHref?: string;
  notifications?: boolean;
  onNavigate?: (label: string) => void;
  className?: string;
};

/** Desktop top navigation: brand, primary links, notifications + profile. */
export default function TopNav({
  items,
  brand,
  avatarSrc,
  avatarAlt = '',
  profileHref,
  searchHref,
  notificationsHref,
  notifications = true,
  onNavigate,
  className,
}: Props) {
  return (
    <nav className={['tw-topnav', className ?? ''].filter(Boolean).join(' ')} aria-label="Primary">
      {brand ? <div className="tw-topnav__brand">{brand}</div> : null}

      <div className="tw-topnav__links">
        {items.map((item) => (
          <a
            key={item.label}
            className={['tw-topnav__link', item.active ? 'is-active' : ''].filter(Boolean).join(' ')}
            href={item.href ?? '#'}
            aria-current={item.active ? 'page' : undefined}
            onClick={(event) => {
              if (!onNavigate) return;
              event.preventDefault();
              onNavigate(item.label);
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </div>

      <div className="tw-topnav__actions">
        {searchHref ? (
          <a className="tw-icon-btn" href={searchHref} aria-label="Search">
            <IconSearch />
          </a>
        ) : null}
        {notifications ? (
          notificationsHref ? (
            <a className="tw-icon-btn" href={notificationsHref} aria-label="Notifications">
              <IconBell />
              <span className="tw-icon-btn__dot" />
            </a>
          ) : (
            <IconButton aria-label="Notifications" dot>
              <IconBell />
            </IconButton>
          )
        ) : null}
        {profileHref ? (
          <a className="tw-topnav__profile" href={profileHref} aria-label="Open profile">
            <Avatar src={avatarSrc} alt={avatarAlt} size={48} />
            <IconChevronDown />
          </a>
        ) : (
          <button className="tw-topnav__profile" type="button" aria-label="Profile menu">
            <Avatar src={avatarSrc} alt={avatarAlt} size={48} />
            <IconChevronDown />
          </button>
        )}
      </div>
    </nav>
  );
}
