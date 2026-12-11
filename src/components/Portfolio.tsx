import { useEffect, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { categories } from '../content';
import type { Project } from '../models';
import { AssetImage } from './AssetImage';

export function Portfolio({ records }: { records: Project[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const restoreFocus = useRef(true);
  const collection = records.filter(project => project.published).sort((a, b) => a.order - b.order);
  const featured = collection.slice(0, 3);
  // Featured cards are a mixed preview; browsing follows complete category groups.
  const gallery = [...collection].sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category) || a.order - b.order);
  const archive = gallery.filter(project => !featured.some(item => item.id === project.id));
  const selected = gallery.find(project => project.id === selectedId);
  const selectedIndex = gallery.findIndex(project => project.id === selectedId);
  const isOpen = selectedId !== null;

  useEffect(() => {
    if (!isOpen || !dialog.current) return;
    trigger.current = document.activeElement as HTMLElement;
    restoreFocus.current = true;
    if (!dialog.current.open) dialog.current.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      if (dialog.current?.open) dialog.current.close();
      if (restoreFocus.current) trigger.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function changeProject(direction: number) {
    setSelectedId(gallery[(selectedIndex + direction + gallery.length) % gallery.length].id);
    setPhotoIndex(0);
  }

  function renderProject(project: Project, featured = false) {
    return <a className="project-card" key={project.id} href={project.cover.src}
      onClick={event => { event.preventDefault(); setSelectedId(project.id); setPhotoIndex(0); }}
      aria-label={`View ${project.category.toLowerCase()} project: ${project.title}`}>
      <div className="project-photo"><AssetImage image={project.cover} sizes={featured ? '(max-width: 700px) 30vw, 320px' : '(max-width: 700px) 44vw, 320px'}/></div>
      <div className="project-caption"><span>{project.category}</span><h3 className={featured ? 'sr-only' : undefined}>{project.title}</h3></div>
    </a>;
  }

  if (!collection.length) return null;

  return <section className="work section" id="work" tabIndex={-1} aria-labelledby="work-heading">
    <div className="container">
      <div className="work-heading">
        <h2 id="work-heading">A little of what we do.</h2>
      </div>
      <div className="project-grid project-grid--featured">
        {featured.map(project => renderProject(project, true))}
      </div>
      {archive.length > 0 && <details className="work-archive"><summary>More project photos <ChevronDown size={15} aria-hidden="true"/></summary><div className="project-grid">{archive.map(project => renderProject(project))}</div></details>}
    </div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedId(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); changeProject(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); changeProject(-1); } }}>
      {selected && <div className="dialog-content">
        <button className="dialog-close icon-button" aria-label="Close project photo" onClick={() => dialog.current?.close()} autoFocus><X size={23}/></button>
        <div className="dialog-image"><AssetImage image={selected.images[photoIndex] || selected.cover} priority sizes="(max-width: 899px) 90vw, 640px"/></div>
        <div className="dialog-info">
          <p className="eyebrow">{selected.category}</p><h3 id="project-dialog-title">{selected.title}</h3><p>{selected.description}</p>
          {selected.images.length > 1 && <div className="photo-choices" role="group" aria-label="Project photos">{selected.images.map((image, index) => <button key={image.src} aria-pressed={index === photoIndex} aria-label={`Photo ${index + 1}`} onClick={() => setPhotoIndex(index)}><AssetImage image={image} sizes="80px"/></button>)}</div>}
          <div className="dialog-controls"><button onClick={() => changeProject(-1)}>Previous</button><span>{selectedIndex + 1} / {gallery.length}</span><button onClick={() => changeProject(1)}>Next</button></div>
          <a className="dialog-cta" href="/estimate/" onClick={() => { restoreFocus.current = false; dialog.current?.close(); }}>Get an estimate</a>
        </div>
      </div>}
    </dialog>
  </section>;
}
