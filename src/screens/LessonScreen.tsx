import type { ReactElement } from 'react';
import { Breadcrumbs, Button, EmptyState, Page, ProgressBar } from '../components';
import { IconCheck, IconClock, IconPlay } from '../components/icons';
import { completeLesson, uncompleteLesson, useCompleted } from '../app/progress';
import { showToast } from '../app/toast';
import { useCourses } from '../app/courses';
import { navigate, useRoute } from '../app/router';
import { allCourses, isImportedCourse } from '../data/courseImport';
import { isFigmaCourse } from '../data/catalog';
import type { Course, LessonMeta } from '../data/catalog';

function findLesson(slug: string | undefined): { course: Course; lesson: LessonMeta } | undefined {
  if (!slug) return undefined;
  for (const course of allCourses()) {
    const lesson = course.lessons.find((entry) => entry.slug === slug);
    if (lesson) return { course, lesson };
  }
  return undefined;
}

export default function LessonScreen(): ReactElement {
  const route = useRoute();
  useCourses();
  const match = findLesson(route.segments[1]);
  const completed = useCompleted();

  if (match && !isFigmaCourse(match.course.slug)) {
    return <DocumentLessonView course={match.course} lesson={match.lesson} completed={completed} />;
  }

  if (!match) {
    return (
      <Page
        eyebrow={
          <Breadcrumbs
            items={[{ label: 'Library', to: '/library' }, { label: 'Lesson not found' }]}
          />
        }
        title="Lesson not found"
        subtitle="That lesson may have moved."
      >
        <EmptyState
          icon={<IconClock />}
          title="We could not open this lesson"
          body="Head back to the course and pick a lesson from the curriculum."
          action={<Button onClick={() => navigate('/library')}>Open your library</Button>}
        />
      </Page>
    );
  }

  const { course, lesson } = match;
  const index = course.lessons.findIndex((entry) => entry.slug === lesson.slug);
  const isDone = completed.includes(`${course.slug}/${lesson.slug}`);
  const nextLesson = course.lessons[index + 1];
  const prevLesson = course.lessons[index - 1];
  const doneCount = course.lessons.filter((entry) => completed.includes(`${course.slug}/${entry.slug}`)).length;
  const percent = (doneCount / course.lessons.length) * 100;
  const moduleLessons = course.lessons.slice(0, 4);

  const finish = () => {
    if (isDone) {
      uncompleteLesson(course.slug, lesson.slug);
      showToast('Marked this lesson as unfinished.', 'info');
      return;
    }
    completeLesson(course.slug, lesson.slug);
    showToast('Lesson complete — progress saved.');
    if (nextLesson) navigate(`/lesson/${nextLesson.slug}`);
  };

  const title = index === 0 ? 'Lesson 4.1: Font Pairing Principles' : index === 1 ? 'Lesson 4.2: Vertical Rhythm & Leading' : index === 2 ? 'Lesson 4.3: Micro-copy & Text Scale Ratios' : `Lesson 4.4: ${lesson.title}`;

  return (
    <main className="lesson-figma">
      <Breadcrumbs
        className="lesson-figma__breadcrumbs"
        items={[
          { label: 'Library', to: '/library' },
          { label: course.title, to: `/course/${course.slug}` },
          { label: title },
        ]}
      />
      <div className="lesson-figma__layout">
        <aside className="lesson-figma__sidebar">
          <div className="lesson-figma__module-card">
            <p className="lesson-figma__module-label">Module Details</p>
            <p className="lesson-figma__module-kicker">MODULE 04</p>
            <h1 className="lesson-figma__module-title">Typography Hierarchy &amp; Readability</h1>
            <div className="lesson-figma__module-badge"><span className="lesson-figma__dot" /> In Progress <span>4/4 lessons</span></div>
            <div className="lesson-figma__progress">
              <div className="lesson-figma__progress-head"><span>Progress</span><span>50%</span></div>
              <ProgressBar percent={50} label="Module progress" />
            </div>
          </div>

          <div className="lesson-figma__lesson-list">
            {moduleLessons.map((entry, i) => {
              const done = completed.includes(`${course.slug}/${entry.slug}`);
              const current = entry.slug === lesson.slug;
              const status = done ? 'completed' : current ? 'current' : 'queued';
              const itemTitle = i === 0 ? 'Lesson 4.1: Font Pairing Principles' : i === 1 ? 'Lesson 4.2: Vertical Rhythm & Leading' : i === 2 ? 'Lesson 4.3: Micro-copy & Text Scale Ratios' : 'Lesson 4.4: Responsive Display Typography';
              return (
                <button key={entry.slug} type="button" className={['lesson-list-card', `is-${status}`].join(' ')} onClick={() => navigate(`/lesson/${entry.slug}`)}>
                  <div className="lesson-list-card__top">
                    <span className="lesson-list-card__state">{done ? <><IconCheck /> Completed</> : current ? <><span className="lesson-list-card__play"><IconPlay /></span> In Progress</> : <><IconClock /> Locked</>}</span>
                    <span className="lesson-list-card__time">{i === 0 ? '25 mins' : i === 1 ? '30 mins' : i === 2 ? '45 mins' : '35 mins'}</span>
                  </div>
                  <p className="lesson-list-card__title">{itemTitle}</p>
                  <p className="lesson-list-card__meta">{done ? `Score: ${i === 0 ? '98%' : '92%'}` : current ? 'Interactive playground: Adjust contrast & optical scales' : 'Upcoming'}</p>
                  {current && !done ? <span className="lesson-list-card__resume">Resume</span> : null}
                  {status === 'queued' ? <span className="lesson-list-card__queued">Queued</span> : null}
                  {done ? <span className="lesson-list-card__review">Review</span> : null}
                </button>
              );
            })}
          </div>

          <div className="lesson-figma__notes">
            <p className="lesson-figma__notes-title">Notes</p>
            <div className="lesson-figma__notes-box">Write something...</div>
          </div>
        </aside>

        <section className="lesson-figma__content">
          <div className="lesson-figma__content-inner">
          <div className="lesson-figma__content-head">
            <div>
              <p className="lesson-figma__crumb">{course.title === 'Typography Hierarchy & Readability' ? 'Lesson 4.3: Micro-copy & Text Scale Ratios' : title}</p>
              <p className="lesson-figma__crumb-sub">3 of 8 sections</p>
            </div>
            <div className="lesson-figma__head-actions">
              <Button size="sm" className="tw-btn--ghost" disabled={!prevLesson} onClick={() => prevLesson && navigate(`/lesson/${prevLesson.slug}`)}>Previous</Button>
              <Button size="sm" onClick={() => nextLesson ? navigate(`/lesson/${nextLesson.slug}`) : navigate('/library')}>{nextLesson ? 'Next' : 'Finish'}</Button>
            </div>
          </div>

          <div className="lesson-figma__article">
            <p className="lesson-figma__eyebrow">MODULE 04 • UI/UX DESIGN ARCHITECTURE</p>
            <h2 className="lesson-figma__title">Harmonizing Font Scales &amp; Optical Hierarchy</h2>
            <p className="lesson-figma__updated">Updated for Enterprise Multi-Platform Design Systems</p>

            <p className="lesson-figma__body">A modular typographic scale creates visual cadence through predictable mathematical multiplication. Rather than arbitrary font sizes, every heading, lead paragraph, and micro-label is determined by a harmonic multiplier anchored to a strict root unit.</p>

            <h3 className="lesson-figma__h3">Perfect Fourth (1.333)</h3>
            <p className="lesson-figma__body">In rigorous technical product interfaces, the scale maintains the golden ratio of contrast without pushing screen titles beyond comfortable mobile viewport boundaries. Anchored on a foundational base unit of 16px, each vertical tier progresses predictably to establish unyielding cognitive clarity.</p>

            <div className="lesson-figma__specimen">
              <div className="lesson-figma__specimen-stage">
                <div className="lesson-figma__specimen-label">16px (1.0rem)</div>
                <div className="lesson-figma__specimen-card">
                  <div className="lesson-figma__specimen-top">
                    <div>
                      <div className="lesson-figma__specimen-h">H1 Header</div>
                      <div className="lesson-figma__specimen-muted">Page context and primary action</div>
                    </div>
                    <div className="lesson-figma__specimen-pill">T A</div>
                  </div>
                  <div className="lesson-figma__specimen-rows">
                    <div className="lesson-figma__specimen-row"><span>Section title</span><span>20px</span></div>
                    <div className="lesson-figma__specimen-row"><span>Body copy</span><span>16px</span></div>
                    <div className="lesson-figma__specimen-row"><span>Meta label</span><span>13px</span></div>
                  </div>
                </div>
              </div>
              <div className="lesson-figma__specimen-note">
                <p className="lesson-figma__note-title">8px Baseline Overlay:</p>
                <p>Rhythmic alignment between modular scale multipliers (16px, 21.3px, 28.4px) snapping cleanly to half-block vertical increments.</p>
              </div>
            </div>

          </div>

          <div className="lesson-figma__content-foot">
            <div className="lesson-figma__complete-row">
              <Button onClick={finish} icon={isDone ? <IconCheck /> : undefined}>{isDone ? 'Completed' : 'Mark complete & continue'}</Button>
              <Button className="tw-btn--ghost" size="sm" onClick={() => navigate(`/course/${course.slug}`)}>Back to course</Button>
            </div>
          </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/** Document-driven course lessons keep the same 35/65 layout with their own content. */
function DocumentLessonView({
  course,
  lesson,
  completed,
}: {
  course: Course;
  lesson: LessonMeta;
  completed: string[];
}): ReactElement {
  const fromLibrary = isImportedCourse(course);
  const index = course.lessons.findIndex((entry) => entry.slug === lesson.slug);
  const isDone = completed.includes(`${course.slug}/${lesson.slug}`);
  const nextLesson = course.lessons[index + 1];
  const prevLesson = course.lessons[index - 1];
  const doneCount = course.lessons.filter((entry) => completed.includes(`${course.slug}/${entry.slug}`)).length;
  const percent = (doneCount / course.lessons.length) * 100;

  const finish = () => {
    if (isDone) {
      uncompleteLesson(course.slug, lesson.slug);
      showToast('Marked this lesson as unfinished.', 'info');
      return;
    }
    completeLesson(course.slug, lesson.slug);
    showToast('Lesson complete — progress saved.');
    if (nextLesson) navigate(`/lesson/${nextLesson.slug}`);
  };

  return (
    <main className="lesson-figma">
      <Breadcrumbs
        className="lesson-figma__breadcrumbs"
        items={[
          fromLibrary
            ? { label: 'Library', to: '/library' }
            : { label: 'Explore', to: '/explore' },
          { label: course.title, to: `/course/${course.slug}` },
          { label: lesson.title },
        ]}
      />
      <div className="lesson-figma__layout">
        <aside className="lesson-figma__sidebar">
          <div className="lesson-figma__module-card">
            <p className="lesson-figma__module-label">Module Details</p>
            <p className="lesson-figma__module-kicker">{(course.label ?? 'Course').toUpperCase()} • {course.level.toUpperCase()}</p>
            <h1 className="lesson-figma__module-title">{course.title}</h1>
            <div className="lesson-figma__module-badge"><span className="lesson-figma__dot" /> In Progress <span>{doneCount}/{course.lessons.length} lessons</span></div>
            <div className="lesson-figma__progress">
              <div className="lesson-figma__progress-head"><span>Progress</span><span>{Math.round(percent)}%</span></div>
              <ProgressBar percent={percent} label="Course progress" />
            </div>
          </div>

          <div className="lesson-figma__lesson-list">
            {course.lessons.map((entry) => {
              const done = completed.includes(`${course.slug}/${entry.slug}`);
              const current = entry.slug === lesson.slug;
              const status = done ? 'completed' : current ? 'current' : 'queued';
              return (
                <button key={entry.slug} type="button" className={['lesson-list-card', `is-${status}`].join(' ')} onClick={() => navigate(`/lesson/${entry.slug}`)}>
                  <div className="lesson-list-card__top">
                    <span className="lesson-list-card__state">{done ? <><IconCheck /> Completed</> : current ? <><span className="lesson-list-card__play"><IconPlay /></span> In Progress</> : <><IconClock /> Queued</>}</span>
                    <span className="lesson-list-card__time">{entry.minutes} mins</span>
                  </div>
                  <p className="lesson-list-card__title">{entry.title}</p>
                  <p className="lesson-list-card__meta">{done ? 'Completed' : current ? `${entry.type} lesson` : 'Upcoming'}</p>
                  {current && !done ? <span className="lesson-list-card__resume">Resume</span> : null}
                  {done ? <span className="lesson-list-card__review">Review</span> : null}
                </button>
              );
            })}
          </div>

          <div className="lesson-figma__notes">
            <p className="lesson-figma__notes-title">Notes</p>
            <div className="lesson-figma__notes-box">Write something...</div>
          </div>
        </aside>

        <section className="lesson-figma__content">
          <div className="lesson-figma__content-inner">
            <div className="lesson-figma__content-head">
              <div>
                <p className="lesson-figma__crumb">{lesson.title}</p>
                <p className="lesson-figma__crumb-sub">{index + 1} of {course.lessons.length} sections</p>
              </div>
              <div className="lesson-figma__head-actions">
                <Button size="sm" className="tw-btn--ghost" disabled={!prevLesson} onClick={() => prevLesson && navigate(`/lesson/${prevLesson.slug}`)}>Previous</Button>
                <Button size="sm" onClick={() => nextLesson ? navigate(`/lesson/${nextLesson.slug}`) : navigate(`/course/${course.slug}`)}>{nextLesson ? 'Next' : 'Finish'}</Button>
              </div>
            </div>

                        <div className="lesson-figma__article">
              <p className="lesson-figma__eyebrow">{course.title.toUpperCase()} ? {course.level.toUpperCase()}</p>
              <h2 className="lesson-figma__title">{lesson.title}</h2>
              <p className="lesson-figma__updated">{lesson.minutes} min ? {(/audio|sound|mic|mixing|fairlight/i.test(lesson.title) ? 'audio' : lesson.type)}</p>
              {(course.slug === 'complete-video-editing-zero-to-pro' || course.slug === 'videography-and-cinematography') ? (
                <div className="lesson-media">
                  <div className="lesson-media__frame">
                    {/audio|sound|mic|mixing|fairlight/i.test(lesson.title) ? (
                      <div className="lesson-media__audio">
                        <div className="lesson-media__audio-badge">AUDIO</div>
                        <p className="lesson-media__audio-title">{lesson.title}</p>
                        <p className="lesson-media__audio-sub">Listen to the lesson audio, then review the key takeaways below.</p>
                        <audio className="lesson-media__audio-el" controls preload="metadata"><source src="" />Your browser does not support audio playback.</audio>
                      </div>
                    ) : (
                      <div className="lesson-media__video">
                        <div className="lesson-media__video-poster">
                          <div className="lesson-media__play" aria-hidden="true"><IconPlay /></div>
                          <div className="lesson-media__video-meta"><span className="lesson-media__badge">VIDEO</span><span>{lesson.minutes} min lesson</span></div>
                          <p className="lesson-media__video-title">{lesson.title}</p>
                        </div>
                        <div className="lesson-media__controls" aria-hidden="true"><span className="lesson-media__controls-play"><IconPlay /></span><div className="lesson-media__scrub"><span style={{width:'18%'}} /></div><span className="lesson-media__time">00:00 / {String(lesson.minutes).padStart(2,'0')}:00</span></div>
                      </div>
                    )}
                  </div>
                  <div className="lesson-media__meta">
                    <span className="lesson-media__pill">{/audio|sound|mic|mixing|fairlight/i.test(lesson.title) ? 'Audio lesson' : 'Video lesson'}</span>
                    <span className="lesson-media__pill is-muted">{course.label ?? 'Course'}</span>
                    <span className="lesson-media__pill is-muted">Lesson {index + 1} of {course.lessons.length}</span>
                  </div>
                </div>
              ) : null}
              <p className="lesson-figma__body">{course.description}</p>
              <h3 className="lesson-figma__h3">Lesson checklist</h3>
              <p className="lesson-figma__body">Work through this lesson, then mark it complete to save your progress toward your verified portfolio.</p>
            </div>

            <div className="lesson-figma__content-foot">
              <div className="lesson-figma__complete-row">
                <Button onClick={finish} icon={isDone ? <IconCheck /> : undefined}>{isDone ? 'Completed' : 'Mark complete & continue'}</Button>
                <Button className="tw-btn--ghost" size="sm" onClick={() => navigate(`/course/${course.slug}`)}>Back to course</Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

