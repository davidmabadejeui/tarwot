import type { CSSProperties, ReactNode } from 'react';

type Props = {
  /** Completed portion, 0–100. */
  percent: number;
  /** Large number shown in the middle. */
  value?: ReactNode;
  /** Small caption under the value. */
  centerLabel?: ReactNode;
  /** Text under the ring. */
  caption?: ReactNode;
  /** Accessible description, e.g. "completed". */
  label?: string;
  className?: string;
};

const RING_COLOR = '#4BB543';
const TRACK_COLOR = '#E8E8E8';

/** Circular progress ring with centered value and optional caption. */
export default function Donut({
  percent,
  value,
  centerLabel = 'COMPLETED',
  caption,
  label = 'completed',
  className,
}: Props) {
  const clamped = Math.max(0, Math.min(100, percent));
  const style = {
    '--tw-donut-angle': `${clamped * 3.6}deg`,
    '--tw-donut-ring': RING_COLOR,
    '--tw-donut-track': TRACK_COLOR,
  } as CSSProperties;

  return (
    <div className={['tw-donut-wrap', className ?? ''].filter(Boolean).join(' ')}>
      <div
        className="tw-donut"
        style={style}
        role="img"
        aria-label={`${Math.round(clamped)} percent ${label}`}
      >
        <div className="tw-donut__center">
          <div className="tw-donut__value">{value ?? `${Math.round(clamped)}%`}</div>
          {centerLabel ? <div className="tw-donut__label">{centerLabel}</div> : null}
        </div>
      </div>
      {caption ? <div className="tw-donut__caption">{caption}</div> : null}
    </div>
  );
}
