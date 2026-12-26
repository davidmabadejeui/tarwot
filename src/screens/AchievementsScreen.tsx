import { useState } from 'react';
import type { ReactElement } from 'react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Page,
  ProgressBar,
  Tabs,
  Text,
  TrophyIcon,
} from '../components';
import { IconLock, IconTarget, IconTrophy, IconVerified } from '../components/icons';
import { CATEGORY_LABELS, TIER_LABELS, formatUnlockDate, useAchievements } from '../app/achievements';
import type { Trophy, TrophyCategory } from '../app/achievements';
import { navigate } from '../app/router';

const CATEGORIES: (TrophyCategory | 'all')[] = [
  'all',
  'module',
  'course',
  'streak',
  'portfolio',
  'lesson',
];

function TrophyCard({ trophy }: { trophy: Trophy }): ReactElement {
  const percent = Math.min(100, Math.round((trophy.progress / trophy.threshold) * 100));
  const label = trophy.unlocked
    ? formatUnlockDate(trophy.unlockedOn)
    : `${trophy.requirement} · ${trophy.progress}/${trophy.threshold}`;

  return (
    <article
      className={[
        'trophy-card',
        trophy.unlocked ? '' : 'trophy-card--locked',
        `trophy-card--${trophy.tier}`,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={`${trophy.name}, ${TIER_LABELS[trophy.tier]}, ${trophy.unlocked ? 'unlocked' : 'locked'}`}
    >
      <div className="trophy-card__top">
        <span className={`trophy-card__tier trophy-card__tier--${trophy.tier}`}>
          {TIER_LABELS[trophy.tier]}
        </span>
        <span className="trophy-card__xp">+{trophy.xp} XP</span>
      </div>
      <div className="trophy-card__icon">
        {trophy.unlocked ? <TrophyIcon icon={trophy.icon} /> : <IconLock />}
      </div>
      <p className="trophy-card__name">{trophy.name}</p>
      <p className="trophy-card__copy">{trophy.description}</p>
      <p className="trophy-card__date">{label}</p>
      {!trophy.unlocked ? (
        <div className="trophy-card__meter">
          <ProgressBar percent={percent} label={`${trophy.progress} of ${trophy.threshold}`} />
        </div>
      ) : null}
    </article>
  );
}

export default function AchievementsScreen(): ReactElement {
  const { trophies, stats, unlockedCount, total, nextTrophy } = useAchievements();
  const [category, setCategory] = useState<string>('all');

  const visible = trophies
    .filter((trophy) => category === 'all' || trophy.category === category)
    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || a.threshold - b.threshold);
  const unlockedInTab = visible.filter((trophy) => trophy.unlocked).length;
  const tabs = [
    { id: 'all', label: 'All', count: unlockedCount },
    ...(CATEGORIES.slice(1) as TrophyCategory[]).map((key) => ({
      id: key,
      label: CATEGORY_LABELS[key],
      count: trophies.filter((trophy) => trophy.category === key && trophy.unlocked).length,
    })),
  ];

  const nextDestination =
    nextTrophy?.category === 'portfolio' ? '/portfolio/add' : '/library';

  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'Trophy Hall' }]} />}
      title="Trophy Hall"
      subtitle="Finish modules and courses, keep your study streak, and publish projects to climb every tier."
      actions={
        <>
          <Badge tone="progress" icon={<IconTrophy />}>Level {stats.level}</Badge>
          <Badge tone="unlocked" icon={<IconVerified />}>{unlockedCount} of {total} unlocked</Badge>
        </>
      }
    >
      <Card className="trophy-hero">
        <div className="trophy-hero__body">
          <span className="trophy-hero__icon"><IconTrophy /></span>
          <div className="trophy-hero__info">
            <p className="trophy-hero__title">Level {stats.level} · {stats.xp} XP</p>
            <p className="trophy-hero__text">
              {stats.levelXp} / {stats.nextLevelXp} XP to Level {stats.level + 1}. Earn XP from lessons and
              every Bronze, Silver, Gold or Platinum trophy you unlock.
            </p>
          </div>
        </div>
        <div className="trophy-hero__meter">
          <ProgressBar
            percent={(stats.levelXp / stats.nextLevelXp) * 100}
            label={`${stats.levelXp} of ${stats.nextLevelXp} XP`}
          />
          <Text variant="xs">{unlockedCount} / {total} trophies</Text>
        </div>
      </Card>

      <div className="trophy-stats">
        {[
          { label: 'Modules finished', value: stats.modules },
          { label: 'Courses completed', value: stats.courses },
          { label: 'Day streak', value: stats.streak },
          { label: 'Projects uploaded', value: stats.projects },
        ].map((item) => (
          <Card className="trophy-stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Card>
        ))}
      </div>

      {unlockedCount === 0 ? (
        <Card className="ach-empty-banner">
          <span className="ach-empty-banner__icon"><IconTarget /></span>
          <div>
            <p className="ach-empty-banner__title">Your Trophy Hall is ready</p>
            <p className="ach-empty-banner__text">
              Finish your first lesson to unlock &ldquo;First Steps&rdquo;, then earn Bronze through Platinum
              trophies across modules, courses, streaks and portfolio uploads.
            </p>
          </div>
          <Button size="sm" onClick={() => navigate('/library')}>Start learning</Button>
        </Card>
      ) : null}

      <div className="section-row">
        <h2 className="section-row__title">Trophies</h2>
        <Text variant="sm">{unlockedInTab} unlocked in this category</Text>
      </div>
      <Tabs
        items={tabs}
        value={category}
        onChange={setCategory}
        ariaLabel="Trophy categories"
        className="trophy-tabs"
      />

      <div className="ach-grid">
        {visible.map((trophy) => (
          <TrophyCard key={trophy.id} trophy={trophy} />
        ))}
      </div>

      {nextTrophy ? (
        <div className="ach-next">
          <span className="ach-next__icon"><IconTarget /></span>
          <div>
            <p className="ach-next__title">
              Next unlock: &ldquo;{nextTrophy.name}&rdquo; <span className="ach-next__tier">{TIER_LABELS[nextTrophy.tier]}</span>
            </p>
            <p className="ach-next__body">
              {nextTrophy.requirement} — {Math.max(0, nextTrophy.threshold - nextTrophy.progress)} to go.
            </p>
          </div>
          <Button size="sm" onClick={() => navigate(nextDestination)}>
            {nextTrophy.category === 'portfolio' ? 'Upload a project' : 'Continue learning'}
          </Button>
        </div>
      ) : (
        <div className="ach-next">
          <span className="ach-next__icon"><IconTrophy /></span>
          <div>
            <p className="ach-next__title">Every trophy unlocked</p>
            <p className="ach-next__body">You have reached Platinum across every milestone in the Trophy Hall.</p>
          </div>
        </div>
      )}
    </Page>
  );
}
