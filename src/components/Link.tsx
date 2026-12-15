import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkVariant = 'accent' | 'teal' | 'subtle';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: LinkVariant;
  icon?: ReactNode;
  children: ReactNode;
};

/** Inline text link with an optional trailing icon. */
export default function Link({ variant = 'accent', icon, className, children, ...rest }: Props) {
  const classes = ['tw-link', `tw-link--${variant}`, className ?? ''].filter(Boolean).join(' ');

  return (
    <a className={classes} {...rest}>
      {children}
      {icon}
    </a>
  );
}
