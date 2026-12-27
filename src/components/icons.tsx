type IconProps = {
  className?: string;
};

type NavIconProps = IconProps & {
  active?: boolean;
};

type ColorIconProps = IconProps & {
  color?: string;
};

export const IconSearch = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" stroke="#8A8C90" strokeWidth="1.2" />
    <path d="M10.5 10.5L13.5 13.5" stroke="#8A8C90" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconBell = ({ className }: IconProps) => (
  <svg className={className} width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
    <path
      d="M7 1.25C7 0.836 6.664 0.5 6.25 0.5C5.836 0.5 5.5 0.836 5.5 1.25V1.678C2.96 2.042 1 4.229 1 6.874V9.875L0.146 11.582C-0.07 12.014 0.244 12.5 0.727 12.5H11.773C12.256 12.5 12.57 12.014 12.354 11.582L11.5 9.875V6.874C11.5 4.229 9.54 2.042 7 1.25Z"
      fill="#000205"
    />
    <path d="M4.5 13.25C4.5 14.216 5.284 15 6.25 15C7.216 15 8 14.216 8 13.25" stroke="#000205" strokeWidth="1" />
  </svg>
);

export const IconChevronDown = ({ className }: IconProps) => (
  <svg className={className} width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true">
    <path d="M1 1L6 6L11 1" stroke="#000205" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconHome = ({ className, active }: NavIconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V10.5Z"
      stroke={active ? '#007BA7' : '#8A8C90'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconExplore = ({ className, active }: NavIconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke={active ? '#007BA7' : '#8A8C90'} strokeWidth="1.6" />
    <path d="M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5L15.5 8.5Z" stroke={active ? '#007BA7' : '#8A8C90'} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const IconLibrary = ({ className, active }: NavIconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 4.5H9C10.1046 4.5 11 5.39543 11 6.5V20C11 19.1716 10.3284 18.5 9.5 18.5H5V4.5Z"
      stroke={active ? '#007BA7' : '#8A8C90'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M19 4.5H15C13.8954 4.5 13 5.39543 13 6.5V20C13 19.1716 13.6716 18.5 14.5 18.5H19V4.5Z"
      stroke={active ? '#007BA7' : '#8A8C90'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPortfolio = ({ className, active }: NavIconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 8H20V18.5C20 19.3284 19.3284 20 18.5 20H5.5C4.67157 20 4 19.3284 4 18.5V8Z" stroke={active ? '#007BA7' : '#8A8C90'} strokeWidth="1.6" />
    <path d="M9 8V6.5C9 5.67157 9.67157 5 10.5 5H13.5C14.3284 5 15 5.67157 15 6.5V8" stroke={active ? '#007BA7' : '#8A8C90'} strokeWidth="1.6" />
    <path d="M4 12H20" stroke={active ? '#007BA7' : '#8A8C90'} strokeWidth="1.6" />
  </svg>
);

export const IconArrowRight = ({ className, color = '#007BA7' }: ColorIconProps) => (
  <svg className={className} width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M1 5H12M8.5 1.5L12 5L8.5 8.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconShare = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M8 2H12V6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 2L7 7" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    <path
      d="M10 8V11C10 11.5523 9.55228 12 9 12H3C2.44772 12 2 11.5523 2 11V5C2 4.44772 2.44772 4 3 4H6"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const IconEye = ({ className }: IconProps) => (
  <svg className={className} width="13" height="9" viewBox="0 0 13 9" fill="none" aria-hidden="true">
    <path
      d="M0.5 4.5C0.5 4.5 2.5 0.8 6.5 0.8C10.5 0.8 12.5 4.5 12.5 4.5C12.5 4.5 10.5 8.2 6.5 8.2C2.5 8.2 0.5 4.5 0.5 4.5Z"
      stroke="#33363D"
      strokeWidth="1"
    />
    <circle cx="6.5" cy="4.5" r="1.7" stroke="#33363D" strokeWidth="1" />
  </svg>
);

export const IconClock = ({ className }: IconProps) => (
  <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <circle cx="6" cy="6" r="5" stroke="#33363D" strokeWidth="1" />
    <path d="M6 3.2V6L7.8 7.2" stroke="#33363D" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const IconPeople = ({ className }: IconProps) => (
  <svg className={className} width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
    <path d="M9.5 5.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M4.5 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M1.5 10.5c0-1.657 1.343-2.75 3-2.75s3 1.093 3 2.75" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M8.2 8c1.35 0 2.55.72 2.8 2.1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const IconTrend = ({ className }: IconProps) => (
  <svg className={className} width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
    <path d="M1 10L6 5L9 8L16 1" stroke="#EB4E14" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 1H16V5" stroke="#EB4E14" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconVerified = ({ className, color = '#007BA7' }: ColorIconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M8 1.2L9.6 2.2L11.5 2L12.3 3.7L14 4.5L13.8 6.4L14.8 8L13.8 9.6L14 11.5L12.3 12.3L11.5 14L9.6 13.8L8 14.8L6.4 13.8L4.5 14L3.7 12.3L2 11.5L2.2 9.6L1.2 8L2.2 6.4L2 4.5L3.7 3.7L4.5 2L6.4 2.2L8 1.2Z"
      stroke={color}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M5.8 8.1L7.2 9.5L10.4 6.3" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconFire = ({ className }: IconProps) => (
  <svg className={className} width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
    <path
      d="M7.5 1C7.5 1 8 3.2 6.8 4.8C6.1 5.7 5 6.2 4.5 7.2C3.5 9.1 3.8 11.5 5.5 13C6.6 14 8 14.5 9.3 14.2C11.2 13.8 12.6 12.1 12.8 10.1C13 8.2 12.2 6.7 11 5.5C11 5.5 10.8 7 9.8 7.8C9.2 6.2 9.8 5 9.5 3.5C9.2 2.2 8.2 1.5 7.5 1Z"
      fill="#EB4E14"
    />
  </svg>
);

export const IconTarget = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="#EB4E14" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="3.5" stroke="#EB4E14" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="1" fill="#EB4E14" />
  </svg>
);

export const IconChevronDownSmall = ({ className, color = '#007BA7' }: ColorIconProps) => (
  <svg className={className} width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
    <path d="M1 1L5 5L9 1" stroke={color} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* --- Product icons (currentColor so parents can tint them) --- */

export const IconCheck = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.4L5.4 10.3L11.5 4.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconPlay = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M4.5 2.6L11 7L4.5 11.4V2.6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const IconLock = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <rect x="2.6" y="6" width="8.8" height="6.2" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
    <path d="M4.6 6V4.4C4.6 3.07 5.67 2 7 2C8.33 2 9.4 3.07 9.4 4.4V6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const IconBook = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2.5 3.2C2.5 2.8 2.8 2.5 3.2 2.5H6.6C7.9 2.5 8.9 3.4 8.9 4.7V13.1C8.6 12.4 7.9 11.9 7 11.9H3.2C2.8 11.9 2.5 11.6 2.5 11.2V3.2Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M13.5 3.2C13.5 2.8 13.2 2.5 12.8 2.5H9.4C8.1 2.5 7.1 3.4 7.1 4.7V13.1C7.4 12.4 8.1 11.9 9 11.9H12.8C13.2 11.9 13.5 11.6 13.5 11.2V3.2Z" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const IconSparkle = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 1.6L9.4 6.1L13.9 7.5L9.4 8.9L8 13.4L6.6 8.9L2.1 7.5L6.6 6.1L8 1.6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M12.6 11.4L13.2 13.1L14.9 13.7L13.2 14.3L12.6 16L12 14.3L10.3 13.7L12 13.1L12.6 11.4Z" fill="currentColor" />
  </svg>
);

export const IconCopy = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <rect x="4.6" y="4.6" width="7" height="7" rx="1.3" stroke="currentColor" strokeWidth="1.2" />
    <path d="M9.4 4.6V3.7C9.4 3 8.9 2.4 8.2 2.4H3.6C2.9 2.4 2.4 3 2.4 3.7V8.3C2.4 9 2.9 9.5 3.6 9.5H4.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconExternal = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M6 2.6H3.6C2.9 2.6 2.4 3.1 2.4 3.8V10.4C2.4 11.1 2.9 11.6 3.6 11.6H10.2C10.9 11.6 11.4 11.1 11.4 10.4V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8.4 2.6H11.4V5.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11.4 2.6L6.6 7.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconCode = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5.6 4.2L2.2 8L5.6 11.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.4 4.2L13.8 8L10.4 11.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 2.6L7 13.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const IconGrid = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2.4" y="2.4" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="8.8" y="2.4" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="2.4" y="8.8" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="8.8" y="8.8" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const IconCalendar = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2.3" y="3.4" width="11.4" height="10.3" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
    <path d="M2.3 6.4H13.7" stroke="currentColor" strokeWidth="1.2" />
    <path d="M5.4 2.2V4.4M10.6 2.2V4.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconArrowLeft = ({ className }: IconProps) => (
  <svg className={className} width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M13 5H2M5.5 1.5L2 5L5.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconTrophy = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.4 2.4H11.6V6.1C11.6 8.1 10 9.7 8 9.7C6 9.7 4.4 8.1 4.4 6.1V2.4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M4.4 3.6H2.6V4.9C2.6 6.2 3.4 7 4.6 7M11.6 3.6H13.4V4.9C13.4 6.2 12.6 7 11.4 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 9.8V12.4M5.6 13.6H10.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconLayers = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2.4L13.8 5.4L8 8.4L2.2 5.4L8 2.4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M2.8 8L8 10.8L13.2 8M2.8 10.6L8 13.4L13.2 10.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconUser = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="5.2" r="2.7" stroke="currentColor" strokeWidth="1.2" />
    <path d="M3 13.2C3 10.9 5.24 9.2 8 9.2C10.76 9.2 13 10.9 13 13.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconLink = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6.8 9.2L9.2 6.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M7.6 4.8L8.8 3.6C9.8 2.6 11.4 2.6 12.4 3.6C13.4 4.6 13.4 6.2 12.4 7.2L11.2 8.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8.4 11.2L7.2 12.4C6.2 13.4 4.6 13.4 3.6 12.4C2.6 11.4 2.6 9.8 3.6 8.8L4.8 7.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconHelp = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M6.6 6.2C6.6 5.3 7.2 4.8 8.1 4.8C9 4.8 9.6 5.3 9.6 6.1C9.6 6.9 9 7.2 8.3 7.5C7.8 7.7 7.6 8 7.6 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="7.7" cy="10.5" r="0.7" fill="currentColor" />
  </svg>
);

export const IconShield = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2L13 4V7.5C13 10.3 11 12.5 8 13.6C5 12.5 3 10.3 3 7.5V4L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M6 8L7.4 9.4L10.2 6.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconTrash = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 5H12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M6 5V3.8C6 3.35 6.35 3 6.8 3H9.2C9.65 3 10 3.35 10 3.8V5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M4.8 5L5.3 12.2C5.34 12.65 5.7 13 6.15 13H9.85C10.3 13 10.66 12.65 10.7 12.2L11.2 5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M7 7.5V11M9 7.5V11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const IconAlert = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 1.8 15 14H1L8 1.8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M8 6.2V9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="8" cy="11.6" r="0.75" fill="currentColor" />
  </svg>
);

export const IconAlertCircle = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="5.8" stroke="currentColor" strokeWidth="1.2" />
    <path d="M7 4V7.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="7" cy="9.9" r="0.7" fill="currentColor" />
  </svg>
);

export const IconPencil = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M9.6 2.2 11.8 4.4 4.9 11.3 2.2 11.8 2.7 9.1 9.6 2.2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M8.5 3.3 10.7 5.5" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const IconMenu = ({ className }: IconProps) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const IconClose = ({ className }: IconProps) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const BrandMark = ({ className }: IconProps) => (
  <svg className={className} width="19" height="20" viewBox="0 0 19 20" fill="none" aria-hidden="true">
    <path
      d="M9.02 13.85C9.02 14.65 9.34 14.93 10.18 15.03C10.37 15.05 10.52 14.9 10.52 14.71V7.87C10.52 7.69 10.66 7.55 10.84 7.55H12.62C13.3 7.55 13.73 7.31 13.81 6.37C13.82 6.19 13.68 6.05 13.5 6.05H5.44C5.26 6.05 5.12 6.19 5.14 6.37C5.2 6.81 5.39 7.55 6.02 7.55H8.7C8.88 7.55 9.02 7.69 9.02 7.87V13.85Z"
      fill="white"
    />
    <path
      d="M6.9 9.65C7.08 9.65 7.22 9.79 7.22 9.97V15.32C7.22 15.5 7.07 15.65 6.89 15.63C6.23 15.58 5.72 15.4 5.72 14.75V11.47C5.72 11.29 5.58 11.15 5.4 11.15H2.12C1.35 11.15 1.26 10.63 1.23 9.98C1.22 9.8 1.37 9.65 1.55 9.65H6.9Z"
      fill="white"
    />
    <path
      d="M13.5 6.05C13.68 6.05 13.82 6.19 13.82 6.37V13.2C13.82 13.39 13.66 13.54 13.47 13.52C12.73 13.43 12.32 13.25 12.32 12.55V7.87C12.32 7.69 12.18 7.55 12 7.55H7.38C7.34 7.55 7.3 7.54 7.27 7.53C6.62 7.28 6.42 6.97 6.35 6.39C6.33 6.21 6.47 6.05 6.66 6.05H13.5Z"
      fill="white"
    />
  </svg>
);
