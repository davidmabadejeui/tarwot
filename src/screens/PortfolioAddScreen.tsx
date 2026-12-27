import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useState } from 'react';
import type { ReactElement } from 'react';
import { Breadcrumbs, Button, Card, Page } from '../components';
import { IconGrid, IconLayers } from '../components/icons';
import { showToast } from '../app/toast';
import { addPortfolioProject } from '../app/portfolioProjects';
import { href, navigate, useRoute } from '../app/router';

type Panel = 'none' | 'insert' | 'text' | 'link';

const BLOCKS = [
  { id: 'text', label: 'Text', icon: 'T' },
  { id: 'image', label: 'Image', icon: '▢' },
  { id: 'video', label: 'Video', icon: '▷' },
  { id: 'link', label: 'Link', icon: '↗' },
] as const;

function readPanel(value: string | null): Panel {
  return value === 'insert' || value === 'text' || value === 'link' ? value : 'none';
}

export default function PortfolioAddScreen(): ReactElement {
  const route = useRoute();
  const panel = readPanel(route.query.get('panel'));
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('www.website.com');

  const openPanel = (next: Panel) => {
    navigate(href('/portfolio/add', { panel: next === 'none' ? undefined : next }));
  };

  const saveProject = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      showToast('Add a project title before saving.', 'error');
      return;
    }
    addPortfolioProject({ title: cleanTitle, description });
    showToast(`Project "${cleanTitle}" saved to your portfolio.`);
    navigate('/portfolio');
  };

  return (
    <Page
      className="pf-add-page"
      eyebrow={
        <Breadcrumbs
          items={[
            { label: 'Portfolio', to: '/portfolio' },
            { label: 'Add project' },
          ]}
        />
      }
      title="Add Project"
      actions={<Button onClick={saveProject}>Save as draft</Button>}
    >
      <div className={`pf-add-layout ${panel === 'insert' || panel === 'text' ? 'has-panel' : ''}`}>
        <div className="pf-add-main">
          <div className="pf-add-form">
            <label className="pf-add-field">
              <span className="pf-add-label">Title</span>
              <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="" />
            </label>
            <label className="pf-add-field">
              <span className="pf-add-label">Subtitle / Description</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder=""
              />
            </label>
          </div>

          <div className="pf-add-media-wrap">
            <Card className="pf-add-media">
              <span className="pf-add-media__icon"><IconGrid /></span>
              <h3>Add Media</h3>
              <p>Upload image or video asset.</p>
              <p>Max upload of 15mb per file</p>
              <span className="pf-add-media__formats">PNG, JPG, MOV, MP4</span>
            </Card>

            <div className="pf-add-insert-row">
              <button type="button" className="pf-insert-trigger" onClick={() => openPanel(panel === 'insert' ? 'none' : 'insert')}>
                <IconLayers />
                <span>+ Insert Block</span>
              </button>
            </div>
          </div>
        </div>

        {(panel === 'insert' || panel === 'text') ? (
          <Card className="pf-insert-panel">
            <div className="pf-insert-panel__head">
              <h3>{panel === 'text' ? 'Text' : 'Insert Block'}</h3>
              <button type="button" className="pf-insert-panel__close" aria-label="Close" onClick={() => openPanel('none')}>×</button>
            </div>

            {panel === 'insert' ? (
              <div className="pf-insert-options">
                {BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    className="pf-insert-option"
                    onClick={() => {
                      if (block.id === 'text') openPanel('text');
                      else if (block.id === 'link') openPanel('link');
                      else { openPanel('none'); showToast(`${block.label} upload is a Figma demo.`, 'info'); }
                    }}
                  >
                    <span className="pf-insert-option__icon">{block.icon}</span>
                    <span>{block.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="pf-insert-text">
                <div className="pf-insert-options pf-insert-options--compact">
                  {BLOCKS.map((block) => (
                    <Button variant="ghost" key={block.id} type="button" className={`pf-insert-option ${block.id === 'text' ? 'is-active' : ''}`} onClick={() => { if (block.id === 'text') openPanel('text'); else if (block.id === 'link') openPanel('link'); else openPanel('none'); }}>
                      <span className="pf-insert-option__icon">{block.icon}</span>
                      <span>{block.label}</span>
                    </Button>
                  ))}
                </div>
                <label className="pf-add-field"><span className="pf-add-label">Title</span><Input placeholder="" /></label>
                <label className="pf-add-field"><span className="pf-add-label">Subtitle / Description</span><Input placeholder="" /></label>
                <label className="pf-add-field"><span className="pf-add-label">Title</span><Input placeholder="" /></label>
                <label className="pf-add-field"><span className="pf-add-label">Subtitle / Description</span><Input placeholder="" /></label>
              </div>
            )}
          </Card>
        ) : null}
      </div>

      {panel === 'link' ? (
        <div className="pf-modal" role="dialog" aria-modal="true" aria-label="Add Link">
          <button type="button" className="pf-modal__backdrop" aria-label="Close" onClick={() => openPanel('none')} />
          <Card className="pf-modal__card pf-modal__card--link">
            <div className="pf-modal__head"><h3>Add Link</h3></div>
            <p className="pf-modal__copy">Paste your link below (website, portfolio, contact form etc)</p>
            <Input className="pf-modal__input" value={link} onChange={(e) => setLink(e.target.value)} placeholder="www.website.com" />
            <div className="pf-modal__actions">
              <Button onClick={() => { openPanel('none'); showToast(`Link added: ${link}`); }}>Add Link</Button>
            </div>
          </Card>
        </div>
      ) : null}
    </Page>
  );
}
