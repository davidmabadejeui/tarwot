import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Small red notification dot. */
  dot?: boolean;
  children: ReactNode;
};

/** Circular icon button (notifications, toolbar actions). */
export default function IconButton({ dot, className, children, type = 'button', ...rest }: Props) {
  const classes = ['tw-icon-btn', className ?? ''].filter(Boolean).join(' ');

  return (
    <button className={classes} type={type} {...rest}>
      {children}
      {dot ? <span className="tw-icon-btn__dot" /> : null}
    </button>
  );
}
