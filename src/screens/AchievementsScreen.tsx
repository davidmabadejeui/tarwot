import type { ReactElement, ReactNode } from 'react';
import { AchievementTile, Badge, Breadcrumbs, Button, Card, EmptyState, Page, ProgressBar, Text } from '../components';
import { IconFire, IconLock, IconTarget, IconTrend, IconTrophy, IconVerified } from '../components/icons';
import { ACHIEVEMENTS, LOCKED_ACHIEVEMENTS } from '../data/catalog';
import type { Achievement } from '../data/catalog';
import { navigate } from '../app/router';

const ICONS: Record<Achievement['icon'], ReactNode> = {
  trend: <IconTrend />,
  verified: <IconVerified />,
  target: <IconTarget />,
  fire: <IconFire />,
};

const TOTAL = ACHIEVEMENTS.length + LOCKED_ACHIEVEMENTS.length;
const NEXT = LOCKED_ACHIEVEMENTS[0];

export default function AchievementsScreen(): ReactElement {
  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'Achievements' }]} />}
      title="Achievements"
      subtitle="Every badge you have earned, and the ones closest to unlocking."
      actions={<Badge tone="unlocked" icon={<IconTrophy />}>{ACHIEVEMENTS.length} of {TOTAL} unlocked</Badge>}
    >
      <Card className="ach-summary">
        <div className="ach-summary__body">
          <span className="ach-summary__icon">
            <IconTrophy />
          </span>
          <div>
            <p className="ach-summary__title">You are two-thirds of the way through the first track</p>
            <p className="ach-summary__text">
              Eight badges collected. The next one needs two more coding tasks — the fastest route is
              finishing the next lesson in your current course.
            </p>
          </div>
        </div>
        <div className="ach-summary__meter">
          <ProgressBar percent={(ACHIEVEMENTS.length / TOTAL) * 100} label="Badges unlocked" />
          <Text variant="xs">
            {ACHIEVEMENTS.length} / {TOTAL} badges
          </Text>
        </div>
        <Button size="sm" onClick={() => navigate('/library')}>
          Continue learning
        </Button>
      </Card>

      <div className="section-row">
        <h2 className="section-row__title">Unlocked</h2>
        <Text variant="sm">Newest first</Text>
      </div>
      <div className="ach-grid">
        {ACHIEVEMENTS.length === 0 ? (
          <EmptyState
            icon={<IconTrophy />}
            title="No badges unlocked yet"
            body="Complete lessons and keep your streak going to earn your first achievement."
            action={<Button size="sm" onClick={() => navigate('/library')}>Start learning</Button>}
          />
        ) : null}
        {ACHIEVEMENTS.map((achievement) => (
          <AchievementTile
            key={achievement.id}
            tone={achievement.tone}
            icon={ICONS[achievement.icon]}
            name={achievement.name}
            date={achievement.date}
          />
        ))}
      </div>

      <div className="section-row">
        <h2 className="section-row__title">In progress</h2>
        <Text variant="sm">{LOCKED_ACHIEVEMENTS.length} remaining</Text>
      </div>
      <div className="ach-grid ach-grid--locked">
        {LOCKED_ACHIEVEMENTS.length === 0 ? (
          <EmptyState
            icon={<IconVerified />}
            title="No badges in progress"
            body="As new goals become available, they’ll show up here with clear progress."
          />
        ) : null}
        {LOCKED_ACHIEVEMENTS.map((achievement) => (
          <div className="ach-locked" key={achievement.id}>
            <AchievementTile
              tone="orange"
              locked
              icon={<IconLock />}
              name={achievement.name}
              date={achievement.requirement}
            />
            <div className="ach-locked__meter">
              <ProgressBar
                percent={(achievement.progress / achievement.target) * 100}
                label={`${achievement.progress} of ${achievement.target}`}
              />
              <span>
                {achievement.progress}/{achievement.target}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="ach-next">
        <span className="ach-next__icon">
          <IconTarget />
        </span>
        <div>
          <p className="ach-next__title">Next unlock: &ldquo;{NEXT.name}&rdquo;</p>
          <p className="ach-next__body">{NEXT.requirement} — {NEXT.target - NEXT.progress} to go.</p>
        </div>
        <Button className="tw-btn--ghost" size="sm" onClick={() => navigate('/library')}>
          See what is left
        </Button>
      </div>
    </Page>
  );
}
