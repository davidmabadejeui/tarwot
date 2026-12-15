import type { ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card, Page, Text } from '../components';
import {
  IconCopy,
  IconExternal,
  IconEye,
  IconGrid,
  IconLayers,
  IconShare,
  IconSparkle,
  IconTarget,
} from '../components/icons';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';
import { PORTFOLIO_PROJECTS } from '../data/catalog';

const PUBLIC_URL = 'https://tarwot.dev/p/amara-okafor';

async function copyPublicLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(PUBLIC_URL);
    showToast('Public link copied to your clipboard.');
  } catch {
    showToast('Copy is blocked in this browser â€” select the link manually.', 'info');
  }
}

export default function PortfolioScreen(): ReactElement {
  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]} />}
      title="Portfolio"
      subtitle="A public, always-current page built from the work you finish in TARWOT."
      actions={
        <>
          <Button className="tw-btn--ghost" onClick={() => showToast('Profile editing arrives in the next build.', 'info')}>
            Edit profile
          </Button>
          <Button icon={<IconShare />} onClick={copyPublicLink}>
            Share portfolio
          </Button>
        </>
      }
    >
      <div className="folio-url">
        <span className="folio-url__label">Public URL</span>
        <code className="folio-url__value">tarwot.dev/p/amara-okafor</code>
        <span className="folio-url__state">Live</span>
        <div className="folio-url__actions">
          <Button size="sm" className="tw-btn--ghost" icon={<IconCopy />} onClick={copyPublicLink}>
            Copy
          </Button>
          <Button
            size="sm"
            className="tw-btn--ghost"
            icon={<IconExternal />}
            onClick={() => showToast('Opening the public preview in a new tab (demo).', 'info')}
          >
            Preview
          </Button>
        </div>
      </div>

      <Card className="folio-profile">
        <div className="folio-profile__head">
          <span className="folio-profile__avatar">
            <img src="/frame-image-0.jpg" alt="Hakim Okafor" />
          </span>
          <div className="folio-profile__id">
            <h2>Hakim Okafor</h2>
            <p>Product designer in training Â· UI/UX apprenticeship</p>
            <div className="folio-profile__tags">
              <Badge tone="progress">UI/UX Design</Badge>
              <Badge tone="neutral">Coding</Badge>
              <Badge tone="neutral">Graphic Design</Badge>
            </div>
          </div>
          <div className="folio-profile__stats">
            <div>
              <span className="folio-profile__value">0</span>
              <span className="folio-profile__label">Views</span>
            </div>
            <div>
              <span className="folio-profile__value">3</span>
              <span className="folio-profile__label">Projects</span>
            </div>
            <div>
              <span className="folio-profile__value">14</span>
              <span className="folio-profile__label">Day streak</span>
            </div>
          </div>
        </div>
        <p className="folio-profile__bio">
          I turn dense product requirements into quiet, legible interfaces. Currently deep in type
          systems and layout mechanics â€” every project below started as a TARWOT exercise.
        </p>
      </Card>

      <div className="section-row">
        <h2 className="section-row__title">Featured projects</h2>
        <Text variant="sm">Auto-published from completed work</Text>
      </div>

      <div className="folio-grid">
        {PORTFOLIO_PROJECTS.map((project) => (
          <Card className="folio-project" key={project.id}>
            <div className={`folio-project__art folio-project__art--${project.tone}`} aria-hidden="true">
              <span>{project.title.slice(0, 1)}</span>
            </div>
            <div className="folio-project__body">
              <div className="folio-project__top">
                <h3>{project.title}</h3>
                <span className="folio-project__year">{project.year}</span>
              </div>
              <p>{project.summary}</p>
              <div className="folio-project__tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Card>
        ))}

      </div>

      <Card className="folio-add">
        <button type="button" onClick={() => showToast('Adding a project is coming next.', 'info')}>
          <span className="folio-add__icon">
            <IconGrid />
          </span>
          <span className="folio-add__text">
            <span className="folio-add__title">Add a project</span>
            <span className="folio-add__body">Publish a finished exercise or a personal piece.</span>
          </span>
        </button>
      </Card>

      <div className="folio-notes">
        <Card className="folio-note">
          <span className="folio-note__icon">
            <IconEye />
          </span>
          <div>
            <p className="folio-note__title">Nobody has seen it yet</p>
            <p className="folio-note__body">
              Share the public link once two projects are finished â€” portfolios with three or more
              pieces get 4Ã— more recruiter replies.
            </p>
          </div>
        </Card>
        <Card className="folio-note">
          <span className="folio-note__icon">
            <IconTarget />
          </span>
          <div>
            <p className="folio-note__title">Next best action</p>
            <p className="folio-note__body">Finish the current course to auto-publish its capstone.</p>
          </div>
          <Button size="sm" onClick={() => navigate('/library')}>
            Continue
          </Button>
        </Card>
      </div>

      <div className="folio-footer">
        <span className="folio-footer__icon">
          <IconLayers />
        </span>
        <p>
          Portfolio pages are generated from your course work â€” <span>no separate upload step</span>.
          You can still add external pieces any time.
        </p>
        <Button className="tw-btn--ghost" size="sm" icon={<IconSparkle />} onClick={() => showToast('Theme options arrive with the editor.', 'info')}>
          Theme
        </Button>
      </div>
    </Page>
  );
}
