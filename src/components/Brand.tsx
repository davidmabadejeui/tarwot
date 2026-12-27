import { BrandMark } from './icons';

/** TARWOT lockup: blue mark + wordmark. */
export default function Brand({ className = '' }: { className?: string } = {}) {
  return (
    <div className={["tw-brand", className].filter(Boolean).join(" ")}>
      <span className="tw-brand__mark">
        <BrandMark />
      </span>
      <span className="tw-brand__name">TARWOT</span>
    </div>
  );
}
