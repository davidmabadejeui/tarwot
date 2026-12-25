import { Separator } from './ui/separator';

type Props = {
  className?: string;
};

/** 1px horizontal rule used inside cards (shadcn/ui separator primitive). */
export default function Divider({ className }: Props) {
  return <Separator className={['tw-divider', className ?? ''].filter(Boolean).join(' ')} />;
}
