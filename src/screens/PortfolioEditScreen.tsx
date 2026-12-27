import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useState } from 'react';
import type { ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card, Page } from '../components';
import { IconCopy, IconExternal, IconGrid, IconPortfolio } from '../components/icons';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';
import { OWNER, PROJECTS, PUBLIC_HOST, PUBLIC_URL } from '../data/portfolio';

export default function PortfolioEditScreen(): ReactElement {
  const [bio, setBio] = useState(OWNER.bio);
  const [showAddLink, setShowAddLink] = useState(false);
  const [link, setLink] = useState('www.website.com');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_URL);
      showToast('Public link copied to your clipboard.');
    } catch {
      showToast('Copy is blocked in this browser — select the link manually.', 'info');
    }
  };

  return (
    <Page
      className="pf-edit-page"
      eyebrow={<Breadcrumbs items={[{ label: 'Portfolio', to: '/portfolio' }, { label: 'Edit' }]} />}
      title="Portfolio"
      actions={<Button onClick={() => showToast('Portfolio changes saved.')}>Save</Button>}
    >
      <div className="pf-edit-layout">
        <Card className="pf-edit-card">
          <div className="pf-edit-profile">
            <span className="pf-avatar pf-avatar--sm">
              <img src="/frame-image-0.jpg" alt={OWNER.name} />
            </span>
            <div>
              <h2>{OWNER.name}</h2>
              <p>{OWNER.handle}</p>
            </div>
          </div>

          <div className="pf-editor__field pf-edit-bio">
            <div className="pf-editor__label-row">
              <label htmlFor="pf-edit-bio">Bio</label>
              <span>{bio.length}/500 Characters</span>
            </div>
            <Textarea id="pf-edit-bio" maxLength={500} value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>

          <div className="pf-edit-urlrow">
            <span className="pf-edit-urlrow__url">{PUBLIC_HOST}</span>
            <div className="pf-edit-urlrow__actions">
              <Button variant="ghost" type="button" className="pf-inline-action" onClick={copy}><IconCopy /><span>Copy</span></Button>
              <Button variant="ghost" type="button" className="pf-inline-action" onClick={() => showToast('Email action is a Figma demo.', 'info')}><IconExternal /><span>Send Email</span></Button>
              <Button variant="ghost" size="icon" type="button" className="pf-inline-action" onClick={() => showToast('Dribbble is a Figma demo.', 'info')}><IconGrid /><span className="sr-only">Dribbble</span></Button>
              <Button variant="ghost" size="icon" type="button" className="pf-inline-action" onClick={() => showToast('Read.cv is a Figma demo.', 'info')}><IconPortfolio /><span className="sr-only">Read.cv</span></Button>
              <Button variant="ghost" type="button" className="pf-add-link pf-add-link--inline" onClick={() => setShowAddLink(true)}>+ Add Link</Button>
            </div>
          </div>
        </Card>

        <section className="pf-edit-section">
          <div className="pf-edit-section__head">
            <h2>Projects</h2>
          </div>
          <div className="pf-edit-projects">
            {PROJECTS.map((project, i) => (
              <button key={project.id} type="button" className="pf-edit-project" onClick={() => navigate(`/portfolio/project/${project.id}`)}>
                <span className={`pf-edit-project__art pf-edit-project__art--${project.tone}`} aria-hidden="true">
                  <span className="pf-edit-project__glyph">{i === 0 ? 'Aa' : project.title.slice(0, 1)}</span>
                </span>
                <span className="pf-edit-project__body">
                  <span className="pf-edit-project__meta">
                    {project.tags[0] ? <Badge tone="ui">{project.tags[0]}</Badge> : null}
                  </span>
                  <strong>{project.title}</strong>
                  <small>{project.summary}</small>
                </span>
              </button>
            ))}
            <button type="button" className="pf-edit-project pf-edit-project--add" onClick={() => navigate('/portfolio/add')}>
              <span className="pf-edit-project__add-inner">
                <span className="pf-edit-project__add-plus">+</span>
                <span>Add Project</span>
              </span>
            </button>
          </div>
        </section>
      </div>

      {showAddLink ? (
        <div className="pf-modal" role="dialog" aria-modal="true" aria-label="Add Link">
          <button type="button" className="pf-modal__backdrop" aria-label="Close" onClick={() => setShowAddLink(false)} />
          <Card className="pf-modal__card pf-modal__card--link">
            <div className="pf-modal__head">
              <h3>Add Link</h3>
            </div>
            <p className="pf-modal__copy">Paste your link below (website, portfolio, contact form etc)</p>
            <Input className="pf-modal__input" value={link} onChange={(e) => setLink(e.target.value)} placeholder="www.website.com" />
            <div className="pf-modal__actions">
              <Button onClick={() => { setShowAddLink(false); showToast(`Link added: ${link}`); }}>Add Link</Button>
            </div>
          </Card>
        </div>
      ) : null}
    </Page>
  );
}
