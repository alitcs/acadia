import { useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { business } from '../content';

export function EstimateForm() {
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
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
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
    <p className="form-intro">A few details. A good place to start.<span>* Required</span></p>
    <div className="form-grid">
      <label>Your name *<input name="name" autoComplete="name" placeholder="Full name" required maxLength={120}/></label>
      <label>Email address *<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/></label>
    </div>
    <label>Project location *<input name="location" autoComplete="address-level2" placeholder="City or town" required maxLength={160}/></label>
    <label>What do you have in mind? *<textarea name="message" placeholder="A little about your space and the work you need." required rows={2} maxLength={5000}/></label>
    <details className="form-extra">
      <summary>More details <span>(optional)</span><Plus size={17} aria-hidden="true"/></summary>
      <div className="extra-fields">
        <div className="form-grid">
          <label>Phone<input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" maxLength={40}/></label>
          <label>Company<input name="company" autoComplete="organization" placeholder="Company name" maxLength={160}/></label>
        </div>
        <div className="form-grid">
          <label>Project type<span className="select-wrap"><select name="project-type" defaultValue=""><option value="">Choose a type</option><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Not sure yet</option></select><ChevronDown size={16} aria-hidden="true"/></span></label>
          <label>Timeline<input name="timeline" placeholder="Start date or bid deadline" maxLength={160}/></label>
        </div>
      </div>
    </details>
    {status === 'error' && <div className="form-error" ref={errorRef} role="alert" tabIndex={-1}><strong>Your inquiry hasn’t been sent.</strong><p>Your details are still here. Try again, or call <a href={`tel:${business.telephone}`}>{business.phone}</a>.</p></div>}
    <button className="button button-gold form-submit" type="submit" disabled={status === 'submitting'}>
      {status === 'submitting' ? 'Sending your inquiry…' : 'Get my estimate'}
      {status === 'submitting' && <span className="spinner" aria-hidden="true"/>}
    </button>
    <p className="form-privacy">Only used to respond to your project. <a href="/privacy/">Privacy policy</a></p>
    <span className="sr-only" role="status">{status === 'submitting' ? 'Your inquiry is being sent.' : ''}</span>
  </form>;
}
