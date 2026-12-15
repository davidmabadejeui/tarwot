import type { ReactNode } from 'react';

export type AchievementTone = 'orange' | 'cyan';

type Props = {
  icon: ReactNode;
  name: string;
  date: string;
  tone?: AchievementTone;
  /** Locked tiles are muted and show the unlock requirement instead of a date. */
  locked?: boolean;
  className?: string;
};

/** Achievement tile (icon, name, date / requirement). */
export default function AchievementTile({ icon, name, date, tone = 'orange', locked = false, className }: Props) {
  const classes = [
    'tw-achievement',
    locked ? 'tw-achievement--locked' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div className={`tw-achievement__icon tw-achievement__icon--${tone}`}>{icon}</div>
      <p className="tw-achievement__name">{name}</p>
      <p className="tw-achievement__date">{date}</p>
    </div>
  );
}
