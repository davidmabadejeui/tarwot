import type { ReactNode } from 'react';

export type StatTone = 'orange' | 'cyan';

type Props = {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  note?: ReactNode;
  tone?: StatTone;
  className?: string;
};

/** Compact labelled stat tile (Consistency, Milestone, …). */
export default function StatBox({ icon, label, value, note, tone = 'cyan', className }: Props) {
  return (
    <div className={['tw-stat-box', className ?? ''].filter(Boolean).join(' ')}>
      <div className="tw-stat-box__top">
        <span className={`tw-stat-box__icon tw-stat-box__icon--${tone}`}>{icon}</span>
        <span className="tw-stat-box__label">{label}</span>
      </div>
      <p className="tw-stat-box__value">{value}</p>
      {note ? <p className="tw-stat-box__note">{note}</p> : null}
    </div>
  );
}
