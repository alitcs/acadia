import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, Plus, X } from 'lucide-react';
import { business, clients, projects, services } from './content';
import { AssetImage } from './components/AssetImage';
import { Clients } from './components/Clients';
import { EstimateForm } from './components/EstimateForm';
import { Portfolio } from './components/Portfolio';
import { Privacy, ResultPage } from './components/SupportingPages';

export type Page = 'home' | 'privacy' | 'thank-you' | 'not-found';
export function getPage(path: string): Page {
  if (path === '/privacy' || path === '/privacy/') return 'privacy';
  if (path === '/thank-you' || path === '/thank-you/') return 'thank-you';
  if (path === '/' || path === '/index.html') return 'home';
  return 'not-found';
}

function Brand() {
  return <a className="brand" href="/" aria-label="Acadia Drywall home">
    <svg viewBox="201 276 832 741" className="brand-mark" aria-hidden="true" focusable="false"><image href="/images/acadialogo.png" width="1254" height="1254"/></svg>
    <span className="brand-name">ACADIA<span>DRYWALL</span></span>
  </a>;
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const link = (anchor: string) => `${home ? '' : '/'}#${anchor}`;
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="site-header">
    <div className="container header-inner">
      <Brand/>
      <nav ref={navigation} aria-label="Main navigation" id="main-navigation" className={open ? 'navigation is-open' : 'navigation'}>
        <a href={link('work')} onClick={() => setOpen(false)}>Work</a>
        <a href={link('clients')} onClick={() => setOpen(false)}>Clients</a>
        <a href={link('services')} onClick={() => setOpen(false)}>Services</a>
      </nav>
      <div className="header-actions">
        <a href={`tel:${business.telephone}`} className="header-phone" aria-label={`Call Acadia at ${business.phone}`}><Phone size={17} strokeWidth={1.6}/><span>{business.phone}</span></a>
        <a href={link('contact')} className="button button-small button-gold">Get an estimate</a>
        <button ref={toggle} className="menu-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={open} onClick={() => {
          setOpen(!open);
          if (!open) requestAnimationFrame(() => navigation.current?.querySelector('a')?.focus());
        }}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
      </div>
    </div>
  </header>;
}

function Hero() {
  const published = projects.filter(project => project.published);
  const space = published.find(project => project.id === 'commercial-9') || published.find(project => project.category === 'Commercial') || published[0];
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="container hero-layout">
      <div className="hero-copy">
        <p className="eyebrow">{business.serviceArea ? business.serviceArea.toUpperCase() : business.name.toUpperCase()}</p>
        <h1 id="hero-heading">Interior finishing.<br/>Done with care.</h1>
        <p className="hero-description">Drywall, framing and finishing for homes and commercial spaces. Tell us what you’re planning.</p>
        <a href="#contact" className="hero-cta button button-gold" aria-label="Get an estimate for your project">Get an estimate</a>
        <a className="hero-phone" href={`tel:${business.telephone}`}>Or call {business.phone}</a>
      </div>
      {space && <figure className="hero-photo"><AssetImage image={space.cover} priority sizes="(max-width: 700px) 90vw, 480px"/></figure>}
    </div>
  </section>;
}

function Craft() {
  return <section className="craft section" id="services" tabIndex={-1} aria-labelledby="craft-heading">
    <div className="container craft-layout">
      <div className="craft-intro">
        <h2 id="craft-heading">About Acadia.</h2>
        <p>Acadia Drywall specializes in drywall, framing and complete interior finishing. We work on homes, commercial spaces and industrial interiors. {business.serviceArea ? `Serving ${business.serviceArea}.` : 'Share your project location to confirm service availability.'}</p>
      </div>
      <div className="craft-list">
        {services.map(service => <details key={service.id}><summary>{service.title}<Plus size={20} strokeWidth={1.4} aria-hidden="true"/></summary><p>{service.description}</p></details>)}
        <details><summary>For contractors & businesses<Plus size={20} strokeWidth={1.4} aria-hidden="true"/></summary><p>Medical centres, dental offices, retail spaces and business offices. Share your scope, location and bid deadline. We’ll discuss capacity, scheduling and the prequalification documents your project needs.</p></details>
        <details><summary>Where we work<Plus size={20} strokeWidth={1.4} aria-hidden="true"/></summary><p>{business.serviceArea ? `We currently serve ${business.serviceArea}. ` : ''}Include your project’s city or town when requesting an estimate so we can confirm availability.</p></details>
      </div>
    </div>
  </section>;
}

function Contact() {
  return <section className="contact section" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
    <div className="container contact-layout">
      <div className="contact-copy">
        <h2 id="contact-heading">Tell us about<br/>your project.</h2>
        <p>A few details are all we need to start.<br/>We’ll get in touch to talk it through.</p>
        <a className="contact-phone" href={`tel:${business.telephone}`}><span>Prefer a conversation?</span><strong>{business.phone}</strong></a>
      </div>
      <EstimateForm/>
    </div>
  </section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-top"><Brand/><a href={`tel:${business.telephone}`}>{business.phone}</a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Acadia Drywall</span><a href="/privacy/">Privacy policy</a></div>
  </div></footer>;
}

function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const seal = document.querySelector('.hero-cta');
    const contact = document.getElementById('contact');
    if (!seal || !contact || !('IntersectionObserver' in window)) return;
    let sealVisible = true;
    let contactVisible = false;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target === seal) sealVisible = entry.isIntersecting;
        if (entry.target === contact) contactVisible = entry.isIntersecting;
      });
      setVisible(!sealVisible && !contactVisible);
    });
    observer.observe(seal);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);
  if (!visible) return null;
  return <div className="mobile-contact"><a href={`tel:${business.telephone}`} className="mobile-call" aria-label="Call Acadia"><Phone size={20} strokeWidth={1.5}/></a><a href="#contact" className="button button-gold">Get an estimate</a></div>;
}

export default function App({ page = 'home' }: { page?: Page }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header home={page === 'home'}/>
    {page === 'home' ? <>
      <main id="main"><Hero/><Clients records={clients}/><Portfolio records={projects}/><Craft/><Contact/></main>
      <MobileContact/>
    </> : page === 'privacy' ? <Privacy/> : <ResultPage notFound={page === 'not-found'}/>}
    <Footer/>
  </>;
}
