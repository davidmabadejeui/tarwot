import type { ReactElement } from 'react';
import { Breadcrumbs, Button, Card, EmptyState, Page, ProgressBar } from '../components';
import { IconBook, IconCheck, IconClock, IconPeople } from '../components/icons';
import { navigate, useRoute } from '../app/router';
import { useCourses } from '../app/courses';
import { tagLabel } from '../data/catalog';
import { findCourse } from '../data/courseImport';

const OUTCOMES = [
  'Read a layout the way a user does — hierarchy first',
  'Build a scale you can defend in critique',
  'Ship type that survives real content',
];

export default function CourseScreen(): ReactElement {
  const route = useRoute();
  useCourses();
  const slug = route.segments[1];
  const course = findCourse(slug);
  if (!course) {
    return (
      <Page
        eyebrow={
          <Breadcrumbs
            items={[{ label: 'Explore', to: '/explore' }, { label: 'Course not found' }]}
          />
        }
        title="Course not found"
        subtitle="That link may be out of date."
      >
        <EmptyState
          icon={<IconBook />}
          title="We could not find that course"
          body="Browse the catalog to find an active course instead."
          action={<Button onClick={() => navigate('/explore')}>Go to Explore</Button>}
        />
      </Page>
    );
  }

  const next = course.lessons[3] ?? course.lessons[0];

  return (
    <Page
      className="course-detail-page"
      eyebrow={
        <Breadcrumbs
          items={[
            { label: 'Explore', to: '/explore' },
            { label: tagLabel(course.tag) },
          ]}
        />
      }
      title={tagLabel(course.tag)}
    >
      <div className="course-detail-layout">
        <div className="course-detail-left">
          <Card className="course-overview">
            <div className="course-overview__hero">
              <div className="course-overview__art" aria-hidden="true">
                <span className="course-overview__glyph">Aa</span>
              </div>
              <div className="course-overview__main">
                <p className="course-overview__eyebrow">Verified Track</p>
                <h2 className="course-overview__title">UI/UX Professional Systems</h2>
                <p className="course-overview__desc">Master end-to-end digital interface architecture, design systems, and wire-to-prototype workflows.</p>
                <div className="course-overview__meta">
                  <span><IconBook /> 32 Lessons</span>
                  <span className="course-overview__dot">•</span>
                  <span><IconClock /> 16 Hours</span>
                  <span className="course-overview__dot">•</span>
                  <span><IconPeople /> 8.4k Learners</span>
                  <span className="course-overview__dot">•</span>
                  <span className="course-overview__pct">60% Complete</span>
                </div>
                <p className="course-overview__current">Current: Design System Architecture</p>
                <div className="course-overview__progress">
                  <ProgressBar percent={60} label="Course progress" />
                  <span className="course-overview__progress-value">60%</span>
                </div>
                <Button size="sm" className="course-overview__cta" onClick={() => navigate(`/lesson/${next.slug}`)}>Continue Learning Module 4</Button>
              </div>
            </div>
          </Card>

          <Card className="course-progress-card">
            <div className="course-progress-card__head">
              <h3>Your Progress</h3>
              <button type="button" className="course-progress-card__report" onClick={() => navigate('/report')}>See Report</button>
            </div>
            <div className="course-progress-card__levels">
              <div className="course-level-row is-done">
                <span className="course-level-row__name">Level 1: Foundations</span>
                <span className="course-level-row__status">Completed</span>
              </div>
              <div className="course-level-row is-current">
                <span className="course-level-row__name">Level 2: Systems</span>
                <span className="course-level-row__status">In Progress</span>
              </div>
            </div>
            <div className="course-current-lesson">
              <p className="course-current-lesson__label">Current Lesson: Module 4</p>
              <p className="course-current-lesson__title">4.2 Responsive Auto Layout</p>
              <div className="course-current-lesson__foot">
                <span>14/24 Done</span>
              </div>
            </div>
          </Card>

          <Card className="course-about">
            <h3>About this Skill</h3>
            <p>
              This syllabus bridges aesthetic design sensibility with production-ready software
              specifications. You will learn to construct rigorous component systems, conduct
              quantitative usability diagnostics, and produce dynamic interactive prototypes engineered
              for modern desktop and mobile development handoff.
            </p>
            <div className="course-about__cols">
              <div>
                <p className="course-about__label">What You&apos;ll Learn</p>
                <ul className="course-about__list">
                  {OUTCOMES.map((item) => (
                    <li key={item}>
                      <span className="course-about__check"><IconCheck /></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="course-about__meta">
                <div><span>Level</span><strong>Intermediate</strong></div>
                <div><span>Lessons</span><strong>32</strong></div>
                <div><span>Track</span><strong>UI/UX Design</strong></div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="course-curriculum">
          <div className="course-curriculum__head">
            <h3>Curriculum Path</h3>
          </div>
          <div className="course-curriculum__level is-done">
            <div className="course-curriculum__level-head">
              <p className="course-curriculum__level-status">100% Completed</p>
              <p className="course-curriculum__level-title">Level 1: Beginner Fundamentals</p>
              <p className="course-curriculum__level-desc">Core principles, heuristical patterns, and Figma basics</p>
            </div>
            <div className="course-curriculum__modules">
              <div className="course-module-summary">
                <p className="course-module-summary__count">4 Completed Modules</p>
                <ul>
                  <li>Module 1: Design Thinking &amp; Discovery</li>
                  <li>Module 2: User Persona &amp; Journey Mapping</li>
                  <li>Module 3: Low-Fidelity Wireframing</li>
                  <li>Module 4: Usability Testing Basics</li>
                </ul>
                <button type="button" className="course-module-summary__review" onClick={() => navigate('/library')}>Review Content</button>
              </div>
            </div>
          </div>

          <div className="course-curriculum__level is-current">
            <div className="course-curriculum__level-head">
              <p className="course-curriculum__level-status">In Progress • 60% Done</p>
              <p className="course-curriculum__level-title">Level 2: Intermediate Architecture &amp; Interaction</p>
              <p className="course-curriculum__level-desc">Interaction systems, typography scales &amp; token architecture</p>
              <div className="course-curriculum__milestone"><span>Milestone Progress</span><ProgressBar percent={60} label="Milestone progress" /><span className="course-curriculum__milestone-value">60%</span></div>
            </div>
            <div className="course-current-module">
              <p className="course-current-module__eyebrow">Current Objective</p>
              <p className="course-current-module__title">Module 4: Typography Hierarchy &amp; Readability</p>
              <p className="course-current-module__desc">Mastering font scaling, baseline rhythms, accessibility standards, and line length rules.</p>
              <div className="course-current-module__meta">
                <span>35 min left</span>
                <span>1 Lab Project</span>
              </div>
              <div className="course-current-module__actions">
                <Button size="sm" onClick={() => navigate(`/lesson/${next.slug}`)}>Continue Learning Module 4</Button>
                <button type="button" className="course-module-summary__review" onClick={() => navigate('/library')}>Review Content</button>
              </div>
            </div>
          </div>

          <div className="course-curriculum__level is-locked">
            <div className="course-curriculum__level-head">
              <p className="course-curriculum__level-status">Locked</p>
              <p className="course-curriculum__level-title">Level 3: Advanced Systems</p>
              <p className="course-curriculum__level-desc">Design tokens, governance, and production handoff</p>
            </div>
          </div>
        </Card>
      </div>
    </Page>
  );
}




