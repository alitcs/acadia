import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, CheckCheck, ChevronDown, CircleCheck, Layers3, Menu, MessageSquare, PanelsTopLeft, Phone, Plus, Ruler, ShieldCheck, SquareStack, X } from 'lucide-react';
import { business, categories, faqs, projects, services, type Category } from './content';

export type Page = 'home' | 'privacy' | 'thank-you' | 'not-found';
export function getPage(path: string): Page {
  if (path === '/privacy' || path === '/privacy/') return 'privacy';
  if (path === '/thank-you' || path === '/thank-you/') return 'thank-you';
  if (path === '/' || path === '/index.html') return 'home';
  return 'not-found';
}

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand--light' : ''}`} href="/" aria-label="Acadia Drywall home">
    <svg viewBox="0 0 49 54" className="brand-mark" aria-hidden="true"><path d="M21 2h10l18 50H36L24 17 12 52H0L19 3Z" fill="currentColor"/><path d="M12 31c8 11 20 16 31 16l3 7C24 54 11 45 6 36Z" fill="var(--gold)"/></svg>
    <span className="brand-name">ACADIA<span>DRYWALL</span></span>
  </a>;
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const link = (anchor: string) => `${home ? '' : '/'}#${anchor}`;
  return <>
    <div className="topline"><div className="container topline-inner"><span>CRAFTSMANSHIP YOU CAN BUILD ON.</span><a href={`tel:${business.telephone}`}><Phone size={12} aria-hidden="true"/> Let’s talk. <strong>{business.phone}</strong></a></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>
          <a onClick={() => setOpen(false)} href={link('services')}>Our services</a>
          <a onClick={() => setOpen(false)} href={link('work')}>Our work</a>
          <a onClick={() => setOpen(false)} href={link('about')}>About Acadia</a>
          <a onClick={() => setOpen(false)} className="nav-contact" href={link('contact')}>Contact</a>
          <a onClick={() => setOpen(false)} className="button button-dark nav-cta" href={link('contact')}>Request an estimate <Plus size={16} aria-hidden="true"/></a>
        </nav>
      </div>
    </header>
  </>;
}

function ProjectImage({ id, alt, className, priority = false }: { id: string; alt: string; className?: string; priority?: boolean }) {
  return <img src={`/images/${id}.webp`} srcSet={`/images/${id}-small.webp 360w, /images/${id}.webp 600w`} sizes="(max-width: 600px) 94vw, (max-width: 900px) 47vw, 600px" alt={alt} width={600} height={450} className={className} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"/>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="container hero-layout">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line"/> COMPLETE INTERIOR FINISHING</p>
        <h1 id="hero-heading">A better finish.<br/>From the<br/><span className="accent-word">inside out.</span></h1>
        <p className="hero-description">Great spaces start with what’s underneath. Drywall, framing and interior finishing, with care in every detail.</p>
        <div className="hero-actions"><a className="button button-gold" href="#contact">Request an estimate <Plus size={18} aria-hidden="true"/></a><a className="text-link" href="#work">View our work <span className="link-line"/></a></div>
        <div className="hero-assurances"><span><Check size={16} aria-hidden="true"/> Residential & commercial</span><span><Check size={16} aria-hidden="true"/> Direct, personal service</span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-image"><ProjectImage id="residential-1" alt="Acadia residential project with sweeping drywall ceiling details and arched windows" priority/><div className="hero-photo-caption"><span>BUILT WITH CARE. FINISHED WITH PRIDE.</span><span>Acadia project archive</span></div></div>
        <div className="hero-detail"><span className="detail-symbol" aria-hidden="true"><svg viewBox="0 0 72 72"><path d="M12 60V12h48v48H24V24h24v24H36V36"/></svg></span><div>It’s all in<br/><strong>the details.</strong></div></div>
        <span className="hero-side-note" aria-hidden="true">FRAMING · DRYWALL · FINISHING</span>
      </div>
    </div>
    <div className="hero-bottom container"><span>RESIDENTIAL</span><i/><span>COMMERCIAL</span><i/><span>INDUSTRIAL</span><a href="#services" aria-label="Discover our interior finishing services"><ChevronDown size={18} aria-hidden="true"/></a></div>
  </section>;
}

function Clients() {
  return <section className="clients" aria-label="Past clients"><div className="container clients-inner"><p>Good company.<br/><strong>Great projects.</strong><span>A selection of past clients</span></p><div className="client-names"><span className="client-servicemaster">ServiceMaster<span>RESTORE</span></span><span className="client-living">LIVING<span>REALTY</span></span><span className="client-meridian">meridian<span>CONSTRUCTION</span></span><span className="client-antham">ANTHAM<span>CONSTRUCTION GROUP</span></span><span className="client-symposium">Symposium<span>CAFÉ · RESTAURANT</span></span></div></div></section>;
}

const serviceIcons = [PanelsTopLeft, Ruler, SquareStack, Layers3, ShieldCheck];
function Services() {
  return <section className="section services" id="services" aria-labelledby="services-heading"><div className="container">
    <div className="section-heading"><div><p className="eyebrow">THE WORK BEHIND THE FINISH</p><h2 id="services-heading">From bare studs<br/>to something <span className="serif-word">special.</span></h2></div><div className="section-intro"><p>One team. The right skills. Interior services that bring your space together, from the first partition to the final surface.</p><a className="text-link" href="#contact">Talk through your project <Plus size={16} aria-hidden="true"/></a></div></div>
    <div className="service-grid">{services.map((service, index) => { const Icon = serviceIcons[index]; return <article className="service-card" key={service.id}><Icon className="service-icon" size={35} strokeWidth={1.2} aria-hidden="true"/><h3>{service.title}</h3><p>{service.description}</p><span className="service-detail">{service.detail}</span></article>; })}<a href="#contact" className="service-card service-card-cta"><span className="small-label">YOUR PROJECT STARTS HERE</span><h3>A space in mind?<br/>Let’s make it happen.</h3><span className="service-cta-bottom">Request an estimate <Plus size={23} aria-hidden="true"/></span></a></div>
  </div></section>;
}

function Gallery() {
  const [category, setCategory] = useState<Category>('All work');
  const [visible, setVisible] = useState(6);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const filtered = projects.filter(project => category === 'All work' || project.category === category);
  const selected = projects.find(project => project.id === selectedId);
  const selectedIndex = filtered.findIndex(project => project.id === selectedId);
  useEffect(() => {
    if (!selectedId || !dialog.current) return;
    previousFocus.current = document.activeElement as HTMLElement;
    dialog.current.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = original; previousFocus.current?.focus(); };
  }, [!!selectedId]);
  function changeProject(direction: number) { setSelectedId(filtered[(selectedIndex + direction + filtered.length) % filtered.length].id); }
  return <section className="section work" id="work" aria-labelledby="work-heading"><div className="container">
    <div className="section-heading"><div><p className="eyebrow">THE PROOF IS IN THE PROJECTS</p><h2 id="work-heading">Real spaces.<br/><span className="serif-word">Real craftsmanship.</span></h2></div><p className="section-intro">Look closer. From the structure you don’t see to the details you do, this is what care looks like.</p></div>
    <div className="work-toolbar"><div className="filters" role="group" aria-label="Filter projects by category">{categories.map(item => <button key={item} className={category === item ? 'filter active' : 'filter'} aria-pressed={category === item} onClick={() => { setCategory(item); setVisible(6); }}>{item}</button>)}</div><span className="project-count" aria-live="polite">{filtered.length} projects</span></div>
    <div className="project-grid">{filtered.slice(0, visible).map(project => <a className="project-card" href={`/images/${project.id}.webp`} key={project.id} onClick={event => { event.preventDefault(); setSelectedId(project.id); }} aria-label={`View ${project.category.toLowerCase()} project: ${project.title}`}><div className="project-photo"><ProjectImage id={project.id} alt={project.alt}/><span className="project-expand" aria-hidden="true"><Plus size={22}/></span><span className="project-type">{project.category}</span></div><span className="project-title">{project.title}</span><span className="project-description">{project.description}</span></a>)}</div>
    {visible < filtered.length && <div className="work-more"><button className="button button-outline" onClick={() => setVisible(filtered.length)}>View all {filtered.length} projects <Plus size={17} aria-hidden="true"/></button><span>All photography from Acadia’s project archive.</span></div>}
    <div className="work-bottom"><span>Your space could be next.</span><a href="#contact" className="text-link">Tell us what you have in mind <Plus size={17} aria-hidden="true"/></a></div>
  </div>
  <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedId(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === 'ArrowRight') changeProject(1); if (event.key === 'ArrowLeft') changeProject(-1); }}>
    {selected && <div className="dialog-content"><button className="dialog-close icon-button" aria-label="Close project photo" onClick={() => dialog.current?.close()} autoFocus><X size={22}/></button><img src={`/images/${selected.id}.webp`} alt={selected.alt} width={600} height={450}/><div className="dialog-info"><span className="eyebrow">{selected.category}</span><h3 id="project-dialog-title">{selected.title}</h3><p>{selected.description}</p><div className="dialog-controls"><button onClick={() => changeProject(-1)}>Previous</button><span>{selectedIndex + 1} / {filtered.length}</span><button onClick={() => changeProject(1)}>Next</button></div></div></div>}
  </dialog></section>;
}

function About() {
  return <section className="about" id="about" aria-labelledby="about-heading"><div className="container about-layout"><div className="about-photo"><ProjectImage id="commercial-9" alt="Acadia commercial interior with sculpted ceilings and a finished reception area"/><div className="about-photo-note"><span>THE ACADIA APPROACH</span><strong>Care you can see.<br/>People you can talk to.</strong></div></div><div className="about-copy"><p className="eyebrow">GOOD PEOPLE. GOOD WORK.</p><h2 id="about-heading">We care about<br/>what goes <span className="serif-word">into it.</span></h2><p className="about-lead">Because the best finish starts long before the final coat.</p><p>Acadia Drywall brings decades of Canadian construction experience to complete interior finishing. We work on homes, commercial spaces and industrial interiors, with a hands-on approach to every project.</p><p>You get direct attention, practical expertise and open communication. From the first conversation to the finishing details, we keep the focus on your space.</p><div className="about-values"><span><MessageSquare size={19} aria-hidden="true"/> Open communication</span><span><CheckCheck size={20} aria-hidden="true"/> Hands-on expertise</span><span><Layers3 size={19} aria-hidden="true"/> Complete interior services</span></div><a className="text-link" href="#contact">Get to know your project team <Plus size={17} aria-hidden="true"/></a></div></div></section>;
}

function Commercial() {
  return <section className="commercial" aria-labelledby="commercial-heading"><div className="container commercial-layout"><div><p className="eyebrow">FOR CONTRACTORS & BUSINESS OWNERS</p><h2 id="commercial-heading">Your plans.<br/>Our <span className="serif-word">know-how.</span></h2><p>Putting a team together for an interior build-out? Let’s talk scope, schedules and the details that matter to your project.</p><a className="button button-gold" href="#contact">Discuss a commercial project <Plus size={18} aria-hidden="true"/></a></div><div className="commercial-details"><div className="commercial-sectors"><span>Medical centres</span><span>Dental offices</span><span>Retail spaces</span><span>Business offices</span></div><div className="commercial-note"><PanelsTopLeft size={28} strokeWidth={1.3} aria-hidden="true"/><div><h3>Planning a tender or build-out?</h3><p>Include your scope, project location and bid deadline. Ask us about project capacity, scheduling and the prequalification documents you need.</p></div></div></div></div></section>;
}

function Process() {
  return <section className="section process" aria-labelledby="process-heading"><div className="container"><div className="section-heading"><div><p className="eyebrow">LESS BACK-AND-FORTH. MORE PROGRESS.</p><h2 id="process-heading">A good project starts<br/>with a <span className="serif-word">conversation.</span></h2></div><p className="section-intro">You don’t need every detail figured out.<br/>Just a place to start.</p></div><div className="process-grid"><article><span className="process-icon"><MessageSquare size={25} strokeWidth={1.4}/></span><h3>Tell us what’s ahead.</h3><p>A new space, a renovation, an upcoming tender. Send the location and a little about the work.</p></article><article><span className="process-icon"><Ruler size={25} strokeWidth={1.4}/></span><h3>Work through the details.</h3><p>We’ll discuss the scope, timing and any drawings or site visit needed to prepare an estimate.</p></article><article><span className="process-icon"><CircleCheck size={25} strokeWidth={1.4}/></span><h3>Build a clear way forward.</h3><p>Review the proposed work together, agree on the next steps and get your project moving.</p></article></div></div></section>;
}

function FAQ() {
  return <section className="faq section" aria-labelledby="faq-heading"><div className="container faq-layout"><div><p className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</p><h2 id="faq-heading">Good questions.<br/><span className="serif-word">Straight answers.</span></h2><p>Prefer a conversation?<br/><a className="text-link" href={`tel:${business.telephone}`}><Phone size={16} aria-hidden="true"/>{business.phone}</a></p></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<Plus size={18} aria-hidden="true"/></summary><p>{faq.answer}</p></details>)}</div></div></section>;
}

function EstimateForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const errorRef = useRef<HTMLDivElement>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus('submitting');
    try {
      if (import.meta.env.DEV) throw new Error('Netlify Forms requires a deployed site.');
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.append(key, String(value)));
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!response.ok) throw new Error('Submission failed');
      window.location.assign('/thank-you/');
    } catch {
      setStatus('error');
      requestAnimationFrame(() => errorRef.current?.focus());
    }
  }
  return <form className="estimate-form" name="project-inquiry" method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} aria-label="Request a project estimate">
    <input type="hidden" name="form-name" value="project-inquiry"/>
    <input type="hidden" name="subject" value="New project inquiry — Acadia Drywall"/>
    <p className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p>
    <div className="form-heading"><h3>A little about your project.</h3><span>Fields marked * are required.</span></div>
    <div className="form-grid"><label>Your name *<input name="name" autoComplete="name" placeholder="Full name" required maxLength={120}/></label><label>Email address *<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/></label><label>Phone <span className="optional">(optional)</span><input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" maxLength={40}/></label><label>Project location *<input name="location" autoComplete="address-level2" placeholder="City or town" required maxLength={160}/></label></div>
    <label className="form-full">What kind of space?<span className="select-wrap"><select name="project-type" defaultValue=""><option value="">Select project type (optional)</option><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Not sure yet</option></select><ChevronDown size={17} aria-hidden="true"/></span></label>
    <label className="form-full">What do you have in mind? *<textarea name="message" placeholder="Tell us a little about the work, the space and when you’d like to get started." required rows={4} maxLength={5000}/></label>
    <details className="form-extra"><summary>Add company or timeline details <span className="optional">(optional)</span><Plus size={16} aria-hidden="true"/></summary><div className="form-grid"><label>Company<input name="company" autoComplete="organization" placeholder="Company name" maxLength={160}/></label><label>Timeline or bid deadline<input name="timeline" placeholder="e.g. Spring, or a bid due date" maxLength={160}/></label></div></details>
    {status === 'error' && <div className="form-error" ref={errorRef} role="alert" tabIndex={-1}><strong>Your inquiry hasn’t been sent.</strong><p>Your details are still here. Please try again, or call <a href={`tel:${business.telephone}`}>{business.phone}</a>.</p></div>}
    <button className="button button-gold form-submit" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending your inquiry…' : 'Request my estimate'}{status === 'submitting' ? <span className="spinner" aria-hidden="true"/> : <Plus size={20} aria-hidden="true"/>}</button>
    <p className="form-privacy"><ShieldCheck size={15} aria-hidden="true"/><span>We’ll only use your details to respond to your inquiry. <a href="/privacy/">Privacy policy</a></span></p>
    <span className="sr-only" role="status">{status === 'submitting' ? 'Your inquiry is being sent.' : ''}</span>
  </form>;
}

function Contact() {
  return <section className="contact section" id="contact" aria-labelledby="contact-heading"><div className="container contact-layout"><div className="contact-copy"><p className="eyebrow">LET’S MAKE SOMETHING SOLID.</p><h2 id="contact-heading">Your project.<br/>Our next<br/><span className="serif-word">conversation.</span></h2><p>Tell us a little about your space. We’ll get in touch to discuss the work and the next steps toward an estimate.</p><a className="contact-phone" href={`tel:${business.telephone}`}><span className="phone-circle"><Phone size={23} strokeWidth={1.5} aria-hidden="true"/></span><span><small>RATHER TALK IT THROUGH?</small><strong>{business.phone}</strong></span></a><div className="contact-area"><span className="small-label">IS YOUR PROJECT A GOOD FIT?</span><p>Share your city or town. We’ll confirm service availability and discuss your scope before you prepare a detailed brief.</p></div><div className="contact-promise"><Check size={17} aria-hidden="true"/> No commitment. Just a conversation.</div></div><EstimateForm/></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div><Brand light/><p>Built with care.<br/>Finished with pride.</p></div><div><span className="footer-label">EXPLORE</span><a href="/#services">Our services</a><a href="/#work">Our work</a><a href="/#about">About Acadia</a></div><div><span className="footer-label">LET’S TALK</span><a href={`tel:${business.telephone}`}>{business.phone}</a><a href="/#contact">Request an estimate</a><a href="/#contact">Contractor inquiries</a></div><div className="footer-statement">Good work.<br/><span>From the inside out.</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Acadia Drywall. All rights reserved.</span><span>Residential · Commercial · Industrial</span><a href="/privacy/">Privacy policy</a></div></div></footer>;
}

function Privacy() {
  return <main id="main" className="legal-page container"><p className="eyebrow">YOUR INFORMATION</p><h1>Privacy policy.</h1><p className="legal-intro">When you tell us about a project, we use that information to respond to you.</p><h2>Information you share</h2><p>Our inquiry form asks for your name, email address, project location and project description. You may also share a phone number, project type, company and timeline. Please do not include sensitive personal information, payment details or confidential documents.</p><h2>How we use it</h2><p>Acadia Drywall uses inquiry information to contact you, discuss your project, prepare an estimate and manage related project communications. Submitting an inquiry does not sign you up for a marketing mailing list.</p><h2>Form processing</h2><p>Our website is designed to use Netlify Forms to process and store submissions and send inquiry notifications to Acadia Drywall. Netlify may process information outside Canada. See <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">Netlify’s privacy policy</a> for information about its processing practices.</p><h2>Cookies and measurement</h2><p>This website does not set advertising cookies or include third-party marketing trackers. The hosting provider may process technical information, including IP addresses and request logs, to deliver and protect the website. Fonts and project images are served with the website rather than loaded from third-party font or photo services.</p><h2>Your questions</h2><p>To ask about information you have provided, or request access, a correction or deletion, contact Acadia Drywall at <a href={`tel:${business.telephone}`}>{business.phone}</a>. Inquiry information should be kept only for as long as needed for the inquiry, related work and applicable recordkeeping obligations.</p><p className="legal-date">Updated December 9, 2026</p><a href="/" className="button button-dark">Back to Acadia</a></main>;
}

function ResultPage({ notFound = false }: { notFound?: boolean }) {
  return <main id="main" className="result-page container">{notFound ? <PanelsTopLeft size={46} strokeWidth={1.3} aria-hidden="true"/> : <CircleCheck size={48} strokeWidth={1.3} aria-hidden="true"/>}<p className="eyebrow">{notFound ? 'LET’S GET YOU BACK ON TRACK' : 'THANK YOU FOR GETTING IN TOUCH'}</p><h1>{notFound ? <>This space is<br/>still unfinished.</> : <>Your inquiry is in.<br/>Let’s build from here.</>}</h1><p>{notFound ? 'We couldn’t find that page. Explore our work or tell us about the space you have in mind.' : 'Thanks for sharing your project with Acadia Drywall. We’ll review the details and get in touch using the contact information you provided.'}</p><div className="result-actions"><a href={notFound ? '/' : '/#work'} className="button button-dark">{notFound ? 'Back to the homepage' : 'Explore our work'}</a><a href={`tel:${business.telephone}`} className="text-link"><Phone size={17} aria-hidden="true"/>{business.phone}</a></div></main>;
}

export default function App({ page = 'home' }: { page?: Page }) {
  return <><a className="skip-link" href="#main">Skip to content</a><Header home={page === 'home'}/>{page === 'home' ? <><main id="main"><Hero/><Clients/><Services/><Gallery/><About/><Commercial/><Process/><FAQ/><Contact/></main><div className="mobile-contact"><a href={`tel:${business.telephone}`}><Phone size={18} aria-hidden="true"/>Call Acadia</a><a href="#contact">Request an estimate <Plus size={17} aria-hidden="true"/></a></div></> : page === 'privacy' ? <Privacy/> : <ResultPage notFound={page === 'not-found'}/>}<Footer/></>;
}
