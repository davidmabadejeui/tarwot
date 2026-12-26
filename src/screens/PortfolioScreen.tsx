import type { ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card, EmptyState, Page } from '../components';
import {
  IconArrowRight,
  IconCopy,
  IconExternal,
  IconEye,
  IconGrid,
  IconPortfolio,
} from '../components/icons';
import { showToast } from '../app/toast';
import { removePortfolioProject, usePortfolioProjects } from '../app/portfolioProjects';
import { Link as InternalLink, navigate } from '../app/router';
import { CERTIFICATE, OWNER, PROJECTS, PUBLIC_HOST, PUBLIC_URL } from '../data/portfolio';

async function copyPublicLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(PUBLIC_URL);
    showToast('Public link copied to your clipboard.');
  } catch {
    showToast('Copy is blocked in this browser — select the link manually.', 'info');
  }
}

function ContactLink({
  icon,
  label,
  href,
}: {
  icon: ReactElement;
  label: string;
  href?: string;
}) {
  if (href) {
    return (
      <a className="pf-contact__link" href={href}>
        <span className="pf-contact__icon">{icon}</span>
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      className="pf-contact__link"
      onClick={() => showToast(`${label} is a Figma demo link.`, 'info')}
    >
      <span className="pf-contact__icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

export default function PortfolioScreen(): ReactElement {
  const userProjects = usePortfolioProjects();
  const featured = PROJECTS[0];

  return (
    <Page
      className="pf-page"
      eyebrow={<Breadcrumbs items={[{ label: 'Portfolio' }]} />}
      title="Portfolio"
    >
      <div className="pf-overview">
        <section className="pf-hero" aria-label="Public portfolio profile">
          <div className="pf-hero__identity">
            <span className="pf-avatar">
              <img src="/frame-image-0.jpg" alt={OWNER.name} />
            </span>
            <div className="pf-hero__id">
              <h2>{OWNER.name}</h2>
              <p>{OWNER.handle}</p>
            </div>
          </div>
          <Button className="tw-btn--ghost pf-hero__edit" onClick={() => navigate('/portfolio/edit')}>
            Edit
          </Button>
          <p className="pf-hero__bio">{OWNER.bio}</p>
          <div className="pf-hero__url">
            <a href={PUBLIC_URL} onClick={(event) => { event.preventDefault(); void copyPublicLink(); }}>
              {PUBLIC_HOST}
            </a>
            <Button size="sm" className="tw-btn--ghost" icon={<IconCopy />} onClick={copyPublicLink}>
              Copy
            </Button>
          </div>
          <div className="pf-hero__contact">
            <ContactLink icon={<IconExternal />} label="Send Email" href={`mailto:${OWNER.email}`} />
            <ContactLink icon={<IconGrid />} label="Dribbble" />
            <ContactLink icon={<IconPortfolio />} label="Read.cv" />
          </div>
        </section>

        <div className="pf-columns">
          <section className="pf-projects">
            <div className="pf-section-head">
              <h2>Projects</h2>
            </div>

            {featured ? (
              <InternalLink to={`/portfolio/project/${featured.id}`} className="pf-feature">
                <span className="pf-feature__art" aria-hidden="true">
                  <span className="pf-feature__tile pf-feature__tile--a">Aa</span>
                  <span className="pf-feature__tile pf-feature__tile--b">01</span>
                  <span className="pf-feature__tile pf-feature__tile--c">00</span>
                  <span className="pf-feature__tile pf-feature__tile--d">AA</span>
                </span>
                <span className="pf-feature__body">
                  <span className="pf-feature__top">
                    <Badge tone="ui">{featured.tags[0]}</Badge>
                    <span className="pf-feature__year">{featured.year}</span>
                  </span>
                  <strong>{featured.title}</strong>
                  <span className="pf-feature__summary">{featured.summary}</span>
                  <span className="pf-feature__cta">
                    View Project <IconArrowRight />
                  </span>
                </span>
              </InternalLink>
            ) : (
              <EmptyState
                icon={<IconPortfolio />}
                title="No projects yet"
                body="Add your first project to start building a public portfolio."
                action={<Button size="sm" onClick={() => navigate('/portfolio/add')}>Add project</Button>}
              />
            )}

            {PROJECTS.length > 1 || userProjects.length > 0 ? (
              <div className="pf-mini-grid">
                {PROJECTS.slice(1).map((project) => (
                  <InternalLink
                    key={project.id}
                    to={`/portfolio/project/${project.id}`}
                    className="pf-mini"
                  >
                    <span className={`pf-mini__art pf-mini__art--${project.tone}`} aria-hidden="true">
                      {project.title.slice(0, 1)}
                    </span>
                    <span className="pf-mini__body">
                      <strong>{project.title}</strong>
                      <small>{project.description}</small>
                    </span>
                  </InternalLink>
                ))}
                {userProjects.map((project) => (
                  <div key={project.id} className="pf-mini pf-mini--user">
                    <span className={`pf-mini__art pf-mini__art--${project.tone}`} aria-hidden="true">
                      {project.title.slice(0, 1)}
                    </span>
                    <span className="pf-mini__body">
                      <strong>{project.title}</strong>
                      <small>{project.description}</small>
                    </span>
                    <button
                      type="button"
                      className="pf-mini__remove"
                      aria-label={`Remove ${project.title}`}
                      onClick={() => {
                        removePortfolioProject(project.id);
                        showToast(`Removed "${project.title}" from your portfolio.`, 'info');
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          <aside className="pf-certificates">
            <div className="pf-section-head">
              <h2>Certificates</h2>
            </div>
            <Card className="pf-certificate">
              <div className="pf-certificate__mark" aria-hidden="true">T</div>
              <h3>{CERTIFICATE.title}</h3>
              <p className="pf-certificate__date">{CERTIFICATE.date}</p>
              <p className="pf-certificate__desc">{CERTIFICATE.description}</p>
              <p className="pf-certificate__meta">{CERTIFICATE.meta}</p>
              <Button size="sm" className="tw-btn--ghost" onClick={() => showToast('Certificate preview is a Figma demo.', 'info')}>
                View Certificate
              </Button>
            </Card>
            <div className="pf-stat">
              <IconEye />
              <strong>0</strong>
              <span>profile views</span>
            </div>
          </aside>
        </div>

        <div className="pf-footer-link">
          <InternalLink to="/profile">
            Profile &amp; Settings <IconArrowRight />
          </InternalLink>
        </div>
      </div>
    </Page>
  );
}
