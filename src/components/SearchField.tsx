import type { InputHTMLAttributes } from 'react';
import { Input } from './ui/input';
import { IconSearch } from './icons';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  className?: string;
};

/** Search field with leading magnifier icon (shadcn/ui input primitive). */
export default function SearchField({ className, placeholder, ...rest }: Props) {
  return (
    <div className={['tw-search', className ?? ''].filter(Boolean).join(' ')} role="search">
      <IconSearch size={16} />
      <Input type="search" placeholder={placeholder} {...rest} />
    </div>
  );
}
