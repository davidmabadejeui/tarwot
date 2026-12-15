import { BrandMark } from './icons';

/** TARWOT lockup: blue mark + wordmark. */
export default function Brand() {
  return (
    <div className="tw-brand">
      <span className="tw-brand__mark">
        <BrandMark />
      </span>
      <span className="tw-brand__name">TARWOT</span>
    </div>
  );
}
