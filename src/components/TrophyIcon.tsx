import type { ReactElement } from 'react';
import {
  IconBook,
  IconFire,
  IconLayers,
  IconTarget,
  IconTrend,
  IconTrophy,
  IconVerified,
} from './icons';
import type { TrophyIcon } from '../app/achievements';

/** Maps a trophy icon key to the Figma icon set. */
export default function TrophyIcon({ icon }: { icon: TrophyIcon }): ReactElement {
  switch (icon) {
    case 'fire':
      return <IconFire />;
    case 'verified':
      return <IconVerified />;
    case 'target':
      return <IconTarget />;
    case 'layers':
      return <IconLayers />;
    case 'trend':
      return <IconTrend />;
    case 'book':
      return <IconBook />;
    case 'trophy':
    default:
      return <IconTrophy />;
  }
}
