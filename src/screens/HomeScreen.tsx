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
} from '../components';
import type { BarDatum } from '../components';
import {
  IconArrowRight,
  IconChevronDownSmall,
  IconClock,
  IconEye,
  IconFire,
  IconShare,
  IconTarget,
  IconTrend,
  IconVerified,
} from '../components/icons';
import { useActiveCourse, useCourseProgress, useTotals } from '../app/progress';
import { currentWeek, useStudyHours } from '../app/studyHours';
import { useCourses } from '../app/courses';
import { href, navigate } from '../app/router';
import { ACHIEVEMENTS, CONTINUE_COURSE_SLUG, tagLabel } from '../data/catalog';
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
  const studyHours = useStudyHours();
  const week = currentWeek();
  const peak = Math.max(1, ...week.map((day) => studyHours[day.key] ?? 0));
  const velocity: BarDatum[] = week.map((day) => {
    const hours = studyHours[day.key] ?? 0;
    return {
      label: day.label,
      value: `${hours.toFixed(1)}hrs`,
      height: hours === 0 ? 0 : Math.max(6, Math.round((hours / peak) * 93)),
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
                  <Button onClick={() => navigate(`/lesson/${nextLesson}`)}>Resume</Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card flex className="hdd-top-card">
              <SectionHeading title="Courses" className="hdd-top-card-head" />
              <Divider />
              <InsetBox>
                <Text>0</Text>
                <Text>Courses Completed</Text>
              </InsetBox>
              <div className="hdd-card-footer">
                <Text variant="sm">Last updated: 4 hours ago</Text>
              </div>
            </Card>
          )}

          {hasProgress ? (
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
          ) : null}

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
                  {ACHIEVEMENTS.length} Unlocked
                </Badge>
              }
            />
            <Divider />
            <div className="hdd-ach-grid">
              <AchievementTile
                tone="orange"
                icon={<IconTrend />}
                name={ACHIEVEMENTS[0].name}
                date={hasProgress ? ACHIEVEMENTS[0].date : 'Not Started'}
                locked={!hasProgress}
              />
              <AchievementTile
                tone="cyan"
                icon={<IconVerified />}
                name={ACHIEVEMENTS[1].name}
                date={hasProgress ? ACHIEVEMENTS[1].date : 'Not Started'}
                locked={!hasProgress}
              />
            </div>
            {hasProgress ? (
              <div className="hdd-next-unlock">
                <div className="hdd-next-unlock-row">
                  <span className="hdd-next-unlock-title">Next Unlock: &ldquo;Code Artisan II&rdquo;</span>
                  <span className="hdd-next-unlock-count">3/5 tasks</span>
                </div>
                <ProgressBar percent={41.5} label="3 of 5 tasks complete" />
              </div>
            ) : null}
            <div className="hdd-view-trophy">
              <a
                href={href('/achievements')}
                onClick={(event) => {
                  event.preventDefault();
                  navigate('/achievements');
                }}
              >
                View Trophy Hall
              </a>
            </div>
          </Card>

          <Card flex className="hdd-mid-card">
            <SectionHeading title="Study Velocity" className="hdd-mid-head" />
            <Divider />
            <div className="hdd-velocity-sub">
              <Text variant="sm">Weekly operational sessions</Text>
              <span className="hdd-this-week">
                <IconChevronDownSmall />
                <span>This week</span>
              </span>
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
                      value="14 Days"
                      note="Streak active"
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
                    <Button size="sm" onClick={() => navigate(`/course/${course.slug}`)}>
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
