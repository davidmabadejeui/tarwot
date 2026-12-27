import { useState } from 'react';
import type { ReactElement } from 'react';
import {
  AchievementTile,
  Badge,
  BarChart,
  Breadcrumbs,
  Button,
  Card,
  Divider,
  Donut,
  InsetBox,
  Link,
  ProgressBar,
  SearchField,
  SectionHeading,
  StatBox,
  Text,
  TrophyIcon,
} from '../components';
import type { BarDatum } from '../components';
import {
  IconArrowRight,
  IconChevronDownSmall,
  IconClock,
  IconEye,
  IconFire,
  IconLock,
  IconPlay,
  IconShare,
  IconTarget,
  IconVerified,
} from '../components/icons';
import { useActiveCourse, useCourseProgress, useTotals } from '../app/progress';
import { currentVelocity, useStudyHours } from '../app/studyHours';
import { useCourses } from '../app/courses';
import { href, navigate } from '../app/router';
import { CONTINUE_COURSE_SLUG, tagLabel } from '../data/catalog';
import { formatUnlockDate, useAchievements } from '../app/achievements';
import { findCourse } from '../data/courseImport';

const RECOMMENDED = ['design-tokens', 'css-grids', 'vector-precision'];

export default function HomeScreen(): ReactElement {
  const courses = useCourses();
  const typography = findCourse(CONTINUE_COURSE_SLUG)!;
  const activeCourse = useActiveCourse() ?? typography;
  const progress = useCourseProgress(activeCourse.slug);
  const totals = useTotals();
  const done = progress.done;
  const percent = progress.percent;
  const nextLesson = progress.nextLesson ?? activeCourse.lessons[0].slug;
  const hasProgress = totals.lessons > 0;
  const { trophies, stats, unlockedCount, nextTrophy } = useAchievements();
  const featured = trophies
    .filter((trophy) => trophy.unlocked)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 4);
  while (featured.length < 4) {
    const locked = trophies.find(
      (trophy) => !trophy.unlocked && !featured.includes(trophy),
    );
    if (!locked) break;
    featured.push(locked);
  }
  const studyHours = useStudyHours();
  const [velocityRange, setVelocityRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const slots = currentVelocity(velocityRange);
  const peak = Math.max(0.25, ...slots.map((slot) => slot.keys.reduce((sum, key) => sum + (studyHours[key] ?? 0), 0)));
  const velocity: BarDatum[] = slots.map((slot) => {
    const hours = slot.keys.reduce((sum, key) => sum + (studyHours[key] ?? 0), 0);
    return {
      label: slot.label,
      value: hours > 0 ? `${hours.toFixed(1)}hrs` : '0hrs',
      height: hours === 0 ? 2 : Math.max(8, Math.round((hours / peak) * 84)),
    };
  });

  return (
    <div className="hdd">
      <div className="hdd-main">
        <header className="hdd-header">
          <div className="hdd-greeting">
            <Breadcrumbs items={[{ label: 'Home' }]} />
            <h1>Welcome back, Hakim</h1>
            <p>Pick up where you left off or tackle today&rsquo;s sprint challenge.</p>
          </div>
          <SearchField
            placeholder="Search skills, lessons, projects, or tags..."
            aria-label="Open search"
            readOnly
            onFocus={() => navigate('/search')}
          />
        </header>

        <div className="hdd-row">
          {hasProgress ? (
            <Card flex className="hdd-top-card">
              <SectionHeading title="Continue Learning" className="hdd-top-card-head" />
              <Divider />
              <div className="hdd-continue-body">
                <div>
                  <p className="hdd-course-title">{activeCourse.title}</p>
                  <p className="hdd-course-desc">{activeCourse.description}</p>
                </div>
                <div className="hdd-continue-cta">
                  <Button icon={<IconPlay />} onClick={() => navigate(`/lesson/${nextLesson}`)}>Resume</Button>
                </div>
              </div>
            </Card>
          ) : null}

          <Card flex className="hdd-top-card">
            <SectionHeading title="Courses" className="hdd-top-card-head" />
            <Divider />
            <InsetBox>
              <span className="hdd-big-zero">{totals.courses}</span>
              <Text>Courses Completed</Text>
            </InsetBox>
            <div className="hdd-card-footer">
              <Text variant="sm">Last updated: 4 hours ago</Text>
            </div>
          </Card>

          <Card flex className="hdd-top-card">
            <SectionHeading
              title="Portfolio"
              className="hdd-top-card-head"
              action={
                <Button size="share" icon={<IconShare />} onClick={() => navigate('/portfolio')}>
                  Share
                </Button>
              }
            />
            <Divider />
            <InsetBox className="hdd-inset-box--portfolio">
              <span className="hdd-portfolio-link">tarwot.dev/p/amara-okafor</span>
              <span className="hdd-views">
                <IconEye />
                <Text variant="sm">0 views</Text>
              </span>
            </InsetBox>
            <div className="hdd-card-footer">
              <Text variant="sm">Last updated: 4 hours ago</Text>
              <Link
                href={href('/portfolio')}
                icon={<IconArrowRight />}
                onClick={(event) => {
                  event.preventDefault();
                  navigate('/portfolio');
                }}
              >
                Manage Public View
              </Link>
            </div>
          </Card>
        </div>

        <div className="hdd-row">
          <Card flex className="hdd-mid-card">
            <SectionHeading
              title="Achievements & Milestones"
              className="hdd-mid-head"
              action={
                <Badge tone="unlocked" icon={<IconTarget />}>
                  {unlockedCount} Unlocked
                </Badge>
              }
            />
            <Divider />
            <div className="hdd-ach-grid">
              {featured.map((trophy) => (
                <AchievementTile
                  key={trophy.id}
                  tone={trophy.tone}
                  icon={trophy.unlocked ? <TrophyIcon icon={trophy.icon} /> : <IconLock />}
                  name={trophy.name}
                  date={
                    trophy.unlocked
                      ? formatUnlockDate(trophy.unlockedOn)
                      : hasProgress
                        ? `${trophy.progress}/${trophy.threshold} Â· ${trophy.requirement}`
                        : 'Not Started'
                  }
                  locked={!trophy.unlocked}
                />
              ))}
            </div>
            {hasProgress && nextTrophy ? (
              <div className="hdd-next-unlock">
                <div className="hdd-next-unlock-row">
                  <span className="hdd-next-unlock-title">
                    Next Unlock: &ldquo;{nextTrophy.name}&rdquo;
                  </span>
                  <span className="hdd-next-unlock-count">
                    {nextTrophy.progress}/{nextTrophy.threshold}
                  </span>
                </div>
                <ProgressBar
                  percent={(nextTrophy.progress / nextTrophy.threshold) * 100}
                  label={`${nextTrophy.progress} of ${nextTrophy.threshold} â€” ${nextTrophy.requirement}`}
                />
              </div>
            ) : null}
            <div className="hdd-card-footer hdd-card-footer--end">
              <Link
                href={href('/achievements')}
                icon={<IconArrowRight />}
                onClick={(event) => {
                  event.preventDefault();
                  navigate('/achievements');
                }}
              >
                View Trophy Hall
              </Link>
            </div>
          </Card>

          <Card flex className="hdd-mid-card">
            <SectionHeading title="Study Velocity" className="hdd-mid-head" />
            <Divider />
            <div className="hdd-velocity-sub">
              <Text variant="sm">{velocityRange === 'daily' ? 'Today\'s sessions (every 4 hours)' : velocityRange === 'monthly' ? 'This month\'s study sessions' : 'Weekly operational sessions'}</Text>
              <div className="hdd-range">
                <select
                  className="hdd-range__select"
                  aria-label="Study velocity range"
                  value={velocityRange}
                  onChange={(e) => setVelocityRange(e.target.value as 'daily' | 'weekly' | 'monthly')}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
                <span className="hdd-range__icon" aria-hidden="true"><IconChevronDownSmall /></span>
              </div>
            </div>
            <div className="hdd-bars-area">
              <BarChart data={velocity} ariaLabel="Study velocity chart" />
            </div>
          </Card>

          <Card flex className="hdd-mid-card">
            <SectionHeading
              title="Progress"
              className="hdd-mid-head"
              action={
                <Link
                  href={href('/report')}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate('/report');
                  }}
                >
                  See Report
                </Link>
              }
            />
            <Divider />
            {hasProgress ? (
              <>
                <div className="hdd-progress-meta">
                  <Badge tone="progress">{activeCourse.label ?? tagLabel(activeCourse.tag)} Track</Badge>
                  <span className="hdd-progress-level">
                    {activeCourse.slug === CONTINUE_COURSE_SLUG ? 'Level 2: Intermediate' : `${activeCourse.level} Level`}
                  </span>
                </div>
                <div className="hdd-progress-body">
                  <Donut
                    percent={percent}
                    value={`${Math.round(percent)}%`}
                    caption={`${done} of ${activeCourse.lessons.length} Lessons Done`}
                  />
                  <div className="hdd-progress-side">
                    <StatBox
                      tone="orange"
                      icon={<IconFire />}
                      label="Consistency"
                      value={`${stats.streak} Days`}
                      note={stats.streak > 0 ? 'Streak active' : 'Start a streak'}
                    />
                    <StatBox
                      tone="cyan"
                      icon={<IconVerified />}
                      label="Milestone"
                      value="UX Pro Target"
                      note="Stage 2 of 3"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="hdd-progress-empty">Nothing here yet</div>
            )}
          </Card>
        </div>

        <Card className="hdd-reco">
          <div className="hdd-reco-head">
            <div>
              <h2>Recommended Learning</h2>
              <p>Hand-curated next steps based on your UI/UX apprenticeship progression.</p>
            </div>
            <Link
              variant="teal"
              href={href('/explore')}
              icon={<IconArrowRight color="#006B6B" />}
              onClick={(event) => {
                event.preventDefault();
                navigate('/explore');
              }}
            >
              Browse Catalog
            </Link>
          </div>
          <div className="hdd-reco-grid">
            {RECOMMENDED.map((slug) => {
              const course = courses.find((entry) => entry.slug === slug);
              if (!course) return null;
              return (
                <article className="hdd-reco-card" key={course.slug}>
                  <div className="hdd-reco-top">
                    <Badge tone={course.tag}>{tagLabel(course.tag)}</Badge>
                    <span className="hdd-duration">
                      <IconClock />
                      <span>{course.duration}</span>
                    </span>
                  </div>
                  <h3 className="hdd-reco-title">
                    <a
                      className="hdd-reco-link"
                      href={href(`/course/${course.slug}`)}
                      onClick={(event) => {
                        event.preventDefault();
                        navigate(`/course/${course.slug}`);
                      }}
                    >
                      {course.title}
                    </a>
                  </h3>
                  <p className="hdd-reco-desc">{course.description}</p>
                  <div className="hdd-reco-foot">
                    <Text variant="xs">{course.meta}</Text>
                    <Button size="sm" icon={<IconArrowRight />} onClick={() => navigate(`/course/${course.slug}`)}>
                      Start
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

