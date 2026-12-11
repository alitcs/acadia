import { useEffect, useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { business, clients, projects, services } from './content';
import { Clients } from './components/Clients';
import { EstimateForm } from './components/EstimateForm';
import { Portfolio } from './components/Portfolio';
import { Privacy, ResultPage } from './components/SupportingPages';

export type Page = 'home' | 'estimate' | 'privacy' | 'thank-you' | 'not-found';
export function getPage(path: string): Page {
  if (path === '/estimate' || path === '/estimate/') return 'estimate';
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

function Header({ intake = false }: { intake?: boolean }) {
  return <header className="site-header">
    <div className="container header-inner">
      <Brand/>
      <div className="header-actions">
        <a href={`tel:${business.telephone}`} className="header-phone" aria-label={`Call Acadia at ${business.phone}`}><Phone size={16} strokeWidth={1.6} aria-hidden="true"/><span>{business.phone}</span></a>
        {!intake && <a href="/estimate/" className="button button-small button-gold">Get an estimate</a>}
      </div>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="container">
      <div className="hero-copy">
        <p className="eyebrow">{business.serviceArea || 'ACADIA DRYWALL'}</p>
        <h1 id="hero-heading">A better finish.<br/>A simpler start.</h1>
        <p className="hero-description">Drywall, framing and interior finishing for your home or business. Tell us what you’re planning. We’ll take it from there.</p>
        <a href="/estimate/" className="hero-cta button button-gold" aria-label="Get an estimate for your project">Get an estimate</a>
        <p className="hero-reassurance">A few details. A personal conversation.</p>
      </div>
    </div>
  </section>;
}

function ProjectDetails() {
  return <section className="project-details" aria-label="About Acadia and our services">
    <div className="container details-layout">
      <p className="about-copy">Acadia Drywall specializes in drywall, framing and complete interior finishing. We work on homes, commercial spaces and industrial interiors. {business.serviceArea ? `Serving ${business.serviceArea}.` : ''}</p>
      <details className="services-disclosure">
        <summary>Services & project details <ChevronDown size={17} aria-hidden="true"/></summary>
        <div className="services-content">
          {services.map(service => <div key={service.id}><h3>{service.title}</h3><p>{service.description}</p></div>)}
          <div><h3>For contractors & businesses</h3><p>Medical centres, dental offices, retail spaces and business offices. Share your scope, location and bid deadline. We’ll discuss capacity, scheduling and the prequalification documents your project needs.</p></div>
          <div><h3>Where we work</h3><p>{business.serviceArea ? `We currently serve ${business.serviceArea}. ` : ''}Include your project’s city or town when requesting an estimate so we can confirm availability.</p></div>
        </div>
      </details>
    </div>
  </section>;
}

function NextStep() {
  return <section className="next-step" id="next-step" aria-labelledby="next-heading">
    <div className="container">
      <h2 id="next-heading">Let’s get your project started.</h2>
      <a href="/estimate/" className="button button-gold">Get an estimate</a>
    </div>
  </section>;
}

function EstimatePage() {
  return <main id="main" className="estimate-page">
    <div className="intake-container">
      <a href="/" className="intake-back">Back to Acadia</a>
      <h1>Tell us about<br/>your project.</h1>
      <p className="intake-description">A little about the space, a way to reach you.<br/>We’ll get in touch to discuss your estimate.</p>
      <EstimateForm/>
    </div>
  </main>;
}

function Footer({ compact = false }: { compact?: boolean }) {
  return <footer className={compact ? 'site-footer site-footer--compact' : 'site-footer'}><div className="container">
    {!compact && <div className="footer-top"><Brand/><a href={`tel:${business.telephone}`}>{business.phone}</a></div>}
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Acadia Drywall</span><a href="/privacy/">Privacy policy</a></div>
  </div></footer>;
}

function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const primary = document.querySelector('.hero-cta');
    const nextStep = document.querySelector('#next-step .button');
    if (!primary || !nextStep || !('IntersectionObserver' in window)) return;
    let primaryVisible = true;
    let nextVisible = false;
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target === primary) primaryVisible = entry.isIntersecting;
        if (entry.target === nextStep) nextVisible = entry.isIntersecting;
      });
      setVisible(!primaryVisible && !nextVisible);
    }, { rootMargin: `-${Math.ceil(headerHeight)}px 0px 0px` });
    observer.observe(primary);
    observer.observe(nextStep);
    return () => observer.disconnect();
  }, []);
  if (!visible) return null;
  return <div className="mobile-contact"><a href="/estimate/" className="button button-gold">Get an estimate</a></div>;
}

export default function App({ page = 'home' }: { page?: Page }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header intake={page === 'estimate'}/>
    {page === 'home' ? <>
      <main id="main"><Hero/><Clients records={clients}/><Portfolio records={projects}/><ProjectDetails/><NextStep/></main>
      <MobileContact/>
    </> : page === 'estimate' ? <EstimatePage/> : page === 'privacy' ? <Privacy/> : <ResultPage notFound={page === 'not-found'}/>}
    <Footer compact={page === 'estimate'}/>
  </>;
}
