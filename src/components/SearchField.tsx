import type { InputHTMLAttributes } from 'react';
import { IconSearch } from './icons';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  className?: string;
};

/** Search field with leading magnifier icon. */
export default function SearchField({ className, placeholder, ...rest }: Props) {
  return (
    <div className={['tw-search', className ?? ''].filter(Boolean).join(' ')} role="search">
      <IconSearch />
      <input type="search" placeholder={placeholder} {...rest} />
    </div>
  );
}
