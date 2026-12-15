type Props = {
  className?: string;
};

/** 1px horizontal rule used inside cards. */
export default function Divider({ className }: Props) {
  return <div className={['tw-divider', className ?? ''].filter(Boolean).join(' ')} role="separator" />;
}
