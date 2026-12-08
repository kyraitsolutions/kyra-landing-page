'use client';

import { useState } from 'react';
import { track, newEventId, getAttribution, getCookie } from '@/lib/track';
import { waLink } from '@/lib/config';

export default function LeadForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [err, setErr] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const business = String(fd.get('business') || '').trim();
    const need = String(fd.get('need') || '');
    const message = String(fd.get('message') || '').trim();

    if (name.length < 2) return fail('Please enter your name.');
    if (phone.replace(/\D/g, '').length < 10) return fail('Please enter a valid WhatsApp number.');

    setState('sending');
    setErr('');
    const eventId = newEventId();
    const payload = {
      name,
      phone,
      business,
      need,
      message,
      company_website: String(fd.get('company_website') || ''), // honeypot
      eventId,
      pageUrl: window.location.href,
      attribution: getAttribution(),
      fbp: getCookie('_fbp'),
      fbc: getCookie('_fbc'),
    };

    // Open WhatsApp tab right away (inside the click handler) so popup blockers allow it.
    const summary = `Hi Kyra, I'm ${name}${business ? ` from ${business}` : ''}. Interested in: ${need || 'Kyra CRM + website'}.${message ? ` ${message}` : ''}`;
    const wa = window.open(waLink(summary), '_blank', 'noopener');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('bad status');
      track('lead_submit', { need }, eventId);
      setState('done');
      form.reset();
    } catch {
      // Lead still reaches us on WhatsApp if the tab opened; make sure the user knows what to do otherwise.
      if (wa) {
        track('lead_submit', { need, delivery: 'whatsapp_only' }, eventId);
        setState('done');
      } else {
        setState('error');
        setErr('Something went wrong. Please tap the WhatsApp button instead.');
      }
    }
  }

  function fail(msg: string) {
    setErr(msg);
    setState('error');
  }

  if (state === 'done') {
    return (
      <div className="form-done" role="status">
        <b>Thanks, we've got your details ✅</b>
        <p>We've opened WhatsApp so you can send your message. If it didn't open, tap the green button and we'll reply there.</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <h3>Get your free demo walkthrough</h3>
      <div className="grid2">
        <label>
          Your name
          <input name="name" autoComplete="name" required placeholder="Rahul Sharma" />
        </label>
        <label>
          WhatsApp number
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91 98XXX XXXXX" />
        </label>
      </div>
      <div className="grid2">
        <label>
          Business name
          <input name="business" autoComplete="organization" placeholder="Your company" />
        </label>
        <label>
          I'm interested in
          <select name="need" defaultValue="Kyra CRM + Website">
            <option>Kyra CRM + Website</option>
            <option>Kyra CRM (WhatsApp chatbot / AI)</option>
            <option>New website / landing page</option>
            <option>Not sure, need advice</option>
          </select>
        </label>
      </div>
      <label>
        Anything we should know? (optional)
        <textarea name="message" rows={2} placeholder="e.g. We run Meta ads and miss many WhatsApp enquiries" />
      </label>
      {/* honeypot: hidden from humans */}
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {err && (
        <p className="form-err" role="alert">
          {err}
        </p>
      )}
      <button className="btn btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send & continue on WhatsApp →'}
      </button>
      <small className="fine">We only use your details to contact you about Kyra. No spam.</small>
    </form>
  );
}
