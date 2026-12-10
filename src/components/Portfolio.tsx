import { useEffect, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { categories } from '../content';
import type { Category, Project } from '../models';
import { AssetImage } from './AssetImage';

export function Portfolio({ records }: { records: Project[] }) {
  const [category, setCategory] = useState<Category>('All work');
  const [expanded, setExpanded] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const restoreFocus = useRef(true);
  const filtered = records.filter(project => project.published && (category === 'All work' || project.category === category)).sort((a, b) => a.order - b.order);
  const selected = filtered.find(project => project.id === selectedId);
  const selectedIndex = filtered.findIndex(project => project.id === selectedId);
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
    setSelectedId(filtered[(selectedIndex + direction + filtered.length) % filtered.length].id);
    setPhotoIndex(0);
  }

  return <section className="work section" id="work" tabIndex={-1} aria-labelledby="work-heading">
    <div className="container">
      <div className="work-heading">
        <h2 id="work-heading">Selected work.</h2>
      </div>
      <div className="work-toolbar">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {categories.map(item => <button key={item} className={category === item ? 'filter active' : 'filter'} aria-pressed={category === item} onClick={() => { setCategory(item); setExpanded(false); }}>{item}</button>)}
        </div>
        <span className="project-count" aria-live="polite">{filtered.length} projects</span>
      </div>
      <div className="project-grid" key={category}>
        {(expanded ? filtered : filtered.slice(0, 4)).map(project => <a
          className="project-card" key={project.id} href={project.cover.src}
          onClick={event => { event.preventDefault(); setSelectedId(project.id); setPhotoIndex(0); }}
          aria-label={`View ${project.category.toLowerCase()} project: ${project.title}`}
        >
          <div className="project-photo"><AssetImage image={project.cover}/><span className="project-expand" aria-hidden="true"><Plus size={24} strokeWidth={1.3}/></span></div>
          <div className="project-caption"><h3>{project.title}</h3><span>{project.category}</span></div>
        </a>)}
      </div>
      {!expanded && filtered.length > 4 && <div className="work-more"><button className="quiet-button" onClick={() => setExpanded(true)}>View all {filtered.length} projects <Plus size={18} aria-hidden="true"/></button></div>}
    </div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedId(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); changeProject(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); changeProject(-1); } }}>
      {selected && <div className="dialog-content">
        <button className="dialog-close icon-button" aria-label="Close project photo" onClick={() => dialog.current?.close()} autoFocus><X size={23}/></button>
        <AssetImage image={selected.images[photoIndex] || selected.cover} priority sizes="90vw"/>
        <div className="dialog-info">
          <p className="eyebrow">{selected.category}</p><h3 id="project-dialog-title">{selected.title}</h3><p>{selected.description}</p>
          {selected.images.length > 1 && <div className="photo-choices" role="group" aria-label="Project photos">{selected.images.map((image, index) => <button key={image.src} aria-pressed={index === photoIndex} aria-label={`Photo ${index + 1}`} onClick={() => setPhotoIndex(index)}><AssetImage image={image} sizes="80px"/></button>)}</div>}
          <div className="dialog-controls"><button onClick={() => changeProject(-1)}>Previous</button><span>{selectedIndex + 1} / {filtered.length}</span><button onClick={() => changeProject(1)}>Next</button></div>
          <a className="dialog-cta" href="#contact" onClick={() => { restoreFocus.current = false; dialog.current?.close(); }}>Have a project in mind? Get an estimate.</a>
        </div>
      </div>}
    </dialog>
  </section>;
}
