import { useState } from 'react';
import type { ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card, EmptyState, Tabs } from '../components';
import DiscoverArt from '../components/DiscoverArt';
import { IconFire, IconSparkle, IconTrophy } from '../components/icons';
import { useAchievements } from '../app/achievements';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';

type Category = 'learning' | 'achievements';

type Notice = {
  id: string;
  category: Category;
  title: string;
  time: string;
  body: string;
  tag: string;
  action: string;
  href: string;
  icon: ReactElement;
};

function notices(streak: number): Notice[] {
  return [
  {
    id: 'streak',
    category: 'learning',
    title: 'Daily Streak Reminder',
    time: '20m ago',
    body:
      streak > 0
        ? `Spend 10 minutes on UI/UX Design to maintain your ${streak}-day streak!`
        : 'Spend 10 minutes on a lesson today to start your study streak!',
    tag: `${streak} Days`,
    action: 'Continue Lesson',
    href: '/lesson/typography-hierarchy-1',
    icon: <IconFire />,
  },
  {
    id: 'badge',
    category: 'achievements',
    title: 'Badge Unlocked: Quick Learner',
    time: '2h ago',
    body: 'You completed 3 lessons in a single session.',
    tag: '+150 xp',
    action: 'View Badge',
    href: '/achievements',
    icon: <IconTrophy />,
  },
  {
    id: 'track',
    category: 'achievements',
    title: 'New Studio Track Available',
    time: '2d ago',
    body: 'Explore Videography fundamentals and cinematic composition.',
    tag: 'Elective Track',
    action: 'Inspect Curriculum',
    href: '/library',
    icon: <IconSparkle />,
  },
  ];
}

const TAB_ITEMS = [
  { id: 'all', label: 'All', count: 4 },
  { id: 'learning', label: 'Learning', count: 1 },
  { id: 'achievements', label: 'Achievements', count: 2 },
];

export default function NotificationsScreen(): ReactElement {
  const { stats } = useAchievements();
  const NOTICES = notices(stats.streak);
  const [tab, setTab] = useState('all');
  const [read, setRead] = useState<string[]>([]);
  const [counts, setCounts] = useState({ all: 4, learning: 1, achievements: 2 });

  const visible = tab === 'all' ? NOTICES : NOTICES.filter((item) => item.category === tab);

  const markRead = (id: string) => {
    if (read.includes(id)) return;
    setRead((current) => [...current, id]);
  };

  const markAllRead = () => {
    setRead(NOTICES.map((item) => item.id));
    setCounts({ all: 0, learning: 0, achievements: 0 });
    showToast('All notifications marked as read.');
  };

  return (
    <main className="tw-page ntf-page">
      <div className="ntf-page__crumbs">
        <Breadcrumbs items={[{ label: 'Notifications' }]} />
      </div>
      <h1 className="sr-only">Notifications</h1>

      <div className="ntf-layout">
        <DiscoverArt className="ntf-layout__art" />

        <Card className="ntf-panel">
          <header className="ntf-panel__head">
            <h2>Notifications</h2>
            <button type="button" className="ntf-mark-all" onClick={markAllRead}>
              Mark all read
            </button>
          </header>

          <Tabs
            items={TAB_ITEMS.map((item) => ({ ...item, count: counts[item.id as keyof typeof counts] }))}
            value={tab}
            onChange={setTab}
            ariaLabel="Notification categories"
            className="ntf-tabs"
          />

          <div className="ntf-list">
            {visible.length === 0 ? (
              <EmptyState
                icon={<IconSparkle />}
                title="No notifications here yet"
                body="You're all caught up in this category. New learning and achievement updates will appear here."
                action={tab !== 'all' ? <Button size="sm" className="tw-btn--ghost" onClick={() => setTab('all')}>View all</Button> : undefined}
              />
            ) : null}
            {visible.map((notice) => {
              const unread = !read.includes(notice.id);
              return (
                <article
                  className={`ntf-card${unread ? ' is-unread' : ''}`}
                  key={notice.id}
                  onClick={() => markRead(notice.id)}
                >
                  <div className="ntf-card__head">
                    <div className="ntf-card__title">
                      <span className="ntf-card__icon">{notice.icon}</span>
                      <h3>{notice.title}</h3>
                    </div>
                    <span className="ntf-card__time">{notice.time}</span>
                  </div>
                  <p className="ntf-card__body">{notice.body}</p>
                  <div className="ntf-card__foot">
                    <Badge tone={notice.category === 'achievements' ? 'unlocked' : 'progress'}>
                      {notice.tag}
                    </Badge>
                    <Button
                      size="sm"
                      className="tw-btn--ghost"
                      onClick={() => {
                        markRead(notice.id);
                        navigate(notice.href);
                      }}
                    >
                      {notice.action}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </Card>
      </div>
    </main>
  );
}
