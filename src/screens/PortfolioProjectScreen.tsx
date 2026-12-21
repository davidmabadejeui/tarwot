import type { ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card, Page } from '../components';
import { IconArrowLeft, IconArrowRight, IconCopy } from '../components/icons';
import { showToast } from '../app/toast';
import { navigate, useRoute } from '../app/router';
import { PROJECTS, PUBLIC_HOST, PUBLIC_URL, projectById } from '../data/portfolio';

async function copyPublicLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(PUBLIC_URL);
    showToast('Public link copied to your clipboard.');
  } catch {
    showToast('Copy is blocked in this browser — select the link manually.', 'info');
  }
}

export default function PortfolioProjectScreen(): ReactElement {
  const { segments } = useRoute();
  const project = projectById(segments[2]);
  const index = PROJECTS.findIndex((entry) => entry.id === project?.id);
  const previous = index > 0 ? PROJECTS[index - 1] : undefined;
  const next = index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined;

  if (!project) {
    return (
      <Page
        eyebrow={
          <Breadcrumbs
            items={[
              { label: 'Portfolio', to: '/portfolio' },
              { label: 'Project not found' },
            ]}
          />
        }
        title="Project not found"
      >
        <Button onClick={() => navigate('/portfolio')}>Back to portfolio</Button>
      </Page>
    );
  }

  return (
    <Page
      className="pf-detail-page"
      eyebrow={
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Portfolio', to: '/portfolio' },
            { label: project.title },
          ]}
        />
      }
      title={project.title}
      subtitle={project.description}
    >
      <div className="pf-detail">
        <div className="pf-detail__intro">
          <div className="pf-detail__heading">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </div>
          <div className="pf-detail__url">
            <a href={PUBLIC_URL} onClick={(event) => { event.preventDefault(); void copyPublicLink(); }}>
              {PUBLIC_HOST}
            </a>
            <Button size="sm" className="tw-btn--ghost" icon={<IconCopy />} onClick={copyPublicLink}>
              Copy
            </Button>
          </div>
        </div>

        <div className="pf-detail__grid">
          <div className="pf-detail__stage">
            <div className="pf-detail__stage-main">
              <span className="pf-detail__tile pf-detail__tile--main">Aa</span>
              <span className="pf-detail__tile pf-detail__tile--overlay">01</span>
              <span className="pf-detail__stage-caption">{project.blocks[0]?.title ?? 'Phase 1 Pass B'}</span>
            </div>
            <div className="pf-detail__stage-strip">
              <span className="pf-detail__tile pf-detail__tile--strip">Aa</span>
              <span className="pf-detail__tile pf-detail__tile--strip">02</span>
              <span className="pf-detail__tile pf-detail__tile--strip is-muted">Aa</span>
            </div>
          </div>

          <Card className="pf-detail__details">
            <p className="pf-details__label">Details</p>
            <h3>{project.title}</h3>
            <p className="pf-details__summary">{project.summary}</p>
            <div className="pf-details__tags">
              {project.tags.map((tag) => <Badge key={tag} tone="ui">{tag}</Badge>)}
              <span>{project.year}</span>
            </div>
            <div className="pf-details__blocks">
              {project.blocks.length === 0 ? (
                <p className="pf-detail-block__empty">No project details added yet.</p>
              ) : null}
              {project.blocks.map((block) => (
                <div key={block.title} className="pf-detail-block">
                  <span className="pf-detail-block__type">{block.type}</span>
                  <strong>{block.title}</strong>
                  <p>{block.body}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="pf-detail__pager">
          <button
            type="button"
            disabled={!previous}
            onClick={() => previous && navigate(`/portfolio/project/${previous.id}`)}
          >
            <IconArrowLeft />
            <span>
              <small>Previous</small>
              <strong>{previous?.title ?? '—'}</strong>
            </span>
          </button>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && navigate(`/portfolio/project/${next.id}`)}
          >
            <span>
              <small>Next Project</small>
              <strong>{next?.title ?? '—'}</strong>
            </span>
            <IconArrowRight />
          </button>
        </div>
      </div>
    </Page>
  );
}
