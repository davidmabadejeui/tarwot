import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Button as ShadcnButton } from './ui/button';

export type ButtonSize = 'md' | 'sm' | 'share' | 'icon-sm' | 'icon';
type Variant = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  icon?: ReactNode;
  iconRight?: ReactNode;
  variant?: Variant;
};

/**
 * Primary action button (shadcn/ui button primitive).
 */
export default function Button({
  size = 'md',
  icon,
  iconRight,
  className,
  children,
  type = 'button',
  variant = 'default',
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
    <ShadcnButton type={type} size={size === 'md' ? 'default' : size} variant={variant} className={classes} {...rest}>
      {icon}
      {children}
      {iconRight}
    </ShadcnButton>
  );
}
