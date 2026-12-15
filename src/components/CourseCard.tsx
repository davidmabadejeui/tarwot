import type { ReactNode } from 'react';
import Badge from './Badge';
import Button from './Button';
import ProgressBar from './ProgressBar';
import Text from './Text';
import { IconClock } from './icons';
import type { BadgeTone } from './Badge';

type Props = {
  tag: BadgeTone;
  tagLabel: string;
  duration: string;
  title: string;
  description: string;
  meta: string;
  /** 0–100. Shows a progress row when provided. */
  progress?: number;
  href: string;
  cta?: string;
  onOpen: () => void;
  className?: string;
  children?: ReactNode;
};

/** Catalog tile: category, length, title, blurb, meta and a primary action. */
export default function CourseCard({
  tag,
  tagLabel,
  duration,
  title,
  description,
  meta,
  progress,
  href,
  cta = 'Start',
  onOpen,
  className,
}: Props) {
  return (
    <article className={['tw-course-card', className ?? ''].filter(Boolean).join(' ')}>
      <div className="tw-course-card__top">
        <Badge tone={tag}>{tagLabel}</Badge>
        <span className="tw-course-card__duration">
          <IconClock />
          <span>{duration}</span>
        </span>
      </div>

      <h3 className="tw-course-card__title">
        <a
          href={href}
          onClick={(event) => {
            event.preventDefault();
            onOpen();
          }}
        >
          {title}
        </a>
      </h3>
      <p className="tw-course-card__desc">{description}</p>

      {progress !== undefined ? (
        <div className="tw-course-card__progress">
          <ProgressBar percent={progress} label={`${Math.round(progress)} percent complete`} />
          <span>{Math.round(progress)}%</span>
        </div>
      ) : null}

      <div className="tw-course-card__foot">
        <Text variant="xs">{meta}</Text>
        <Button size="sm" onClick={onOpen}>
          {cta}
        </Button>
      </div>
    </article>
  );
}
