import type { ReactNode } from 'react';
import { IconCheck } from './icons';

export type LessonStatus = 'done' | 'current' | 'todo';

type Props = {
  index: number;
  title: string;
  status: LessonStatus;
  meta?: ReactNode;
  duration: string;
  href: string;
  onOpen: () => void;
  className?: string;
};

/** One lesson in a course / library list. */
export default function LessonRow({ index, title, status, meta, duration, href, onOpen, className }: Props) {
  return (
    <li className={['tw-lesson', `tw-lesson--${status}`, className ?? ''].filter(Boolean).join(' ')}>
      <a
        href={href}
        className="tw-lesson__link"
        onClick={(event) => {
          event.preventDefault();
          onOpen();
        }}
      >
        <span className="tw-lesson__marker" aria-hidden="true">
          {status === 'done' ? <IconCheck /> : String(index).padStart(2, '0')}
        </span>
        <span className="tw-lesson__body">
          <span className="tw-lesson__title">{title}</span>
          {meta ? <span className="tw-lesson__meta">{meta}</span> : null}
        </span>
        <span className="tw-lesson__duration">{duration}</span>
      </a>
    </li>
  );
}
