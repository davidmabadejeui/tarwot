import type { ReactElement } from 'react';
import { BarChart, Badge, Breadcrumbs, Button, Card, Donut, Page, ProgressBar, Text } from '../components';
import type { BarDatum } from '../components';
import { IconArrowRight, IconBook, IconClock, IconDownload, IconFire, IconTarget, IconTrend } from '../components/icons';
import { useCompleted, useCourseProgress, useTotals } from '../app/progress';
import { useAchievements } from '../app/achievements';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';
import { useCourses } from '../app/courses';
import { CONTINUE_COURSE_SLUG } from '../data/catalog';
import type { Course, LessonMeta } from '../data/catalog';

const HOURS: BarDatum[] = [
  { label: 'W1', value: '4.2h', height: 62 },
  { label: 'W2', value: '5.1h', height: 76 },
  { label: 'W3', value: '2.6h', height: 39 },
  { label: 'W4', value: '6.4h', height: 96 },
  { label: 'W5', value: '3.8h', height: 57 },
  { label: 'W6', value: '7.2h', height: 108 },
];

const TRACKS = [
  { name: 'UI/UX Design', percent: 58, tone: 'accent' as const },
  { name: 'Coding', percent: 37, tone: 'success' as const },
  { name: 'Graphic Design', percent: 12, tone: 'neutral' as const },
];

const RECENT_DATES = ['Today', 'Yesterday', '2 days ago', '3 days ago', 'Last week'];

export default function ReportScreen(): ReactElement {
  const completed = useCompleted();
  const totals = useTotals();
  const courses = useCourses();
  const typography = useCourseProgress(CONTINUE_COURSE_SLUG);
  const { stats } = useAchievements();

  const minutes = completed.reduce((sum, key) => {
    const [courseSlug, lessonSlug] = key.split('/');
    const course = courses.find((entry) => entry.slug === courseSlug);
    const lesson = course?.lessons.find((entry) => entry.slug === lessonSlug);
    return sum + (lesson?.minutes ?? 0);
  }, 0);

  const recent: { course: Course; lesson: LessonMeta }[] = [];
  for (const key of [...completed].reverse()) {
    const [courseSlug, lessonSlug] = key.split('/');
    const course = courses.find((entry) => entry.slug === courseSlug);
    const lesson = course?.lessons.find((entry) => entry.slug === lessonSlug);
    if (course && lesson) recent.push({ course, lesson });
    if (recent.length === 5) break;
  }

  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'Progress report' }]} />}
      title="Progress report"
      subtitle="A snapshot of the work behind the numbers — updated as you complete lessons."
      actions={
        <>
          <Button className="tw-btn--ghost" icon={<IconClock />} onClick={() => showToast('Period switching arrives with the report filters.', 'info')}>
            This month
          </Button>
          <Button icon={<IconDownload />} onClick={() => showToast('Your report has been queued as a PDF (demo).', 'info')}>
            Export
          </Button>
        </>
      }
    >
      <div className="report-kpis">
        <Card className="kpi">
          <div className="kpi__top">
            <span className="kpi__label">Lessons completed</span>
            <span className="kpi__icon kpi__icon--accent">
              <IconBook />
            </span>
          </div>
          <span className="kpi__value">{totals.lessons}</span>
          <span className="kpi__delta">+3 this week</span>
        </Card>
        <Card className="kpi">
          <div className="kpi__top">
            <span className="kpi__label">Time invested</span>
            <span className="kpi__icon kpi__icon--cyan">
              <IconClock />
            </span>
          </div>
          <span className="kpi__value">{(minutes / 60).toFixed(1)}h</span>
          <span className="kpi__delta">+1.4h this week</span>
        </Card>
        <Card className="kpi">
          <div className="kpi__top">
            <span className="kpi__label">Day streak</span>
            <span className="kpi__icon kpi__icon--orange">
              <IconFire />
            </span>
          </div>
          <span className="kpi__value">{stats.streak}</span>
          <span className="kpi__delta">Trophy milestones at 3 / 7 / 14 / 30 days</span>
        </Card>
        <Card className="kpi">
          <div className="kpi__top">
            <span className="kpi__label">Current track</span>
            <span className="kpi__icon kpi__icon--cyan">
              <IconTarget />
            </span>
          </div>
          <span className="kpi__value">{Math.round(typography.percent)}%</span>
          <span className="kpi__delta">{typography.total - typography.done} lessons left</span>
        </Card>
      </div>

      <div className="report-grid">
        <Card className="report-card report-card--donut">
          <div className="report-card__head">
            <h2>Track completion</h2>
            <Badge tone="progress">UI/UX Design</Badge>
          </div>
          <Donut
            percent={typography.percent}
            value={`${Math.round(typography.percent)}%`}
            caption={`${typography.done} of ${typography.total} Lessons Done`}
          />
        </Card>

        <Card className="report-card">
          <div className="report-card__head">
            <h2>Study hours</h2>
            <Text variant="sm">Last 6 weeks</Text>
          </div>
          <div className="report-chart">
            <BarChart data={HOURS} ariaLabel="Study hours across the last six weeks" />
          </div>
        </Card>

        <Card className="report-card">
          <div className="report-card__head">
            <h2>All tracks</h2>
            <Text variant="sm">Across the curriculum</Text>
          </div>
          <ul className="track-list">
            {TRACKS.map((track) => (
              <li key={track.name}>
                <div className="track-list__row">
                  <span>{track.name}</span>
                  <span>{track.percent}%</span>
                </div>
                <ProgressBar percent={track.percent} label={`${track.name} progress`} />
              </li>
            ))}
          </ul>
        </Card>

        <Card className="report-card report-card--recent">
          <div className="report-card__head">
            <h2>Recent completions</h2>
            <Button className="tw-btn--ghost" size="sm" icon={<IconArrowRight />} onClick={() => navigate('/library')}>
              Open library
            </Button>
          </div>
          {recent.length === 0 ? (
            <p className="report-empty">Nothing here yet — finish a lesson to start the log.</p>
          ) : (
            <ul className="recent-list">
              {recent.map(({ course, lesson }, index) => (
                <li key={`${course.slug}-${lesson.slug}`}>
                  <span className="recent-list__mark">
                    <IconBook />
                  </span>
                  <div className="recent-list__body">
                    <span className="recent-list__title">{lesson.title}</span>
                    <span className="recent-list__meta">{course.title}</span>
                  </div>
                  <span className="recent-list__date">{RECENT_DATES[index] ?? 'Earlier'}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="report-foot">
        <span className="report-foot__icon">
          <IconTrend />
        </span>
        <p>
          You are <strong>ahead of 68% of apprentices</strong> at this stage. The fastest way to keep
          the curve up is three short sessions instead of one long one.
        </p>
      </Card>
    </Page>
  );
}
