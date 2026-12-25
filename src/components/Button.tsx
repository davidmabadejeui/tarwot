import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Button as ShadcnButton } from './ui/button';

export type ButtonSize = 'md' | 'sm' | 'share';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  icon?: ReactNode;
  iconRight?: ReactNode;
};

/**
 * Primary action button (shadcn/ui button primitive).
 *
 * md    – 10px / 18px padding (default)
 * sm    – 31px tall (card footers)
 * share – 28px tall, compact icon + label
 */
export default function Button({
  size = 'md',
  icon,
  iconRight,
  className,
  children,
  type = 'button',
  ...rest
}: Props) {
  const classes = [
    'tw-btn',
    size !== 'md' ? `tw-btn--${size}` : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ShadcnButton type={type} size={size === 'md' ? 'default' : size} className={classes} {...rest}>
      {icon}
      {children}
      {iconRight}
    </ShadcnButton>
  );
}
