import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from './ui/button';
import Avatar from './Avatar';
import IconButton from './IconButton';
import { IconBell, IconChevronDown, IconClose, IconMenu, IconSearch } from './icons';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavigate = (label: string) => {
    setMobileOpen(false);
    onNavigate?.(label);
  };

  return (
    <nav className={['tw-topnav', className ?? ''].filter(Boolean).join(' ')} aria-label="Primary">
      <div className="tw-topnav__bar">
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
                handleNavigate(item.label);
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
              <Avatar src={avatarSrc} alt={avatarAlt} size={40} />
              <IconChevronDown />
            </a>
          ) : (
            <Button variant="ghost" className="tw-topnav__profile" type="button" aria-label="Profile menu">
              <Avatar src={avatarSrc} alt={avatarAlt} size={40} />
              <IconChevronDown />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="tw-topnav__menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="tw-mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </Button>
        </div>
      </div>

      <div className={['tw-mobile-nav', mobileOpen ? 'is-open' : ''].filter(Boolean).join(' ')} aria-hidden={!mobileOpen}>
        <button type="button" className="tw-mobile-nav__backdrop" aria-label="Close menu" tabIndex={mobileOpen ? 0 : -1} onClick={() => setMobileOpen(false)} />
        <aside id="tw-mobile-nav" className="tw-mobile-nav__panel" aria-label="Mobile navigation">
          <div className="tw-mobile-nav__head">
            {brand ?? <span className="tw-mobile-nav__title">TARWOT</span>}
            <Button variant="ghost" size="icon" type="button" className="tw-topnav__menu-btn" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <IconClose />
            </Button>
          </div>
          <div className="tw-mobile-nav__links">
            {items.map((item) => (
              <a
                key={item.label}
                className={['tw-mobile-nav__link', item.active ? 'is-active' : ''].filter(Boolean).join(' ')}
                href={item.href ?? '#'}
                aria-current={item.active ? 'page' : undefined}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(event) => {
                  if (!onNavigate) return;
                  event.preventDefault();
                  handleNavigate(item.label);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </nav>
  );
}
