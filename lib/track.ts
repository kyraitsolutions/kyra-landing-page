/* Client-side tracking helpers: attribution capture + event fan-out (Meta, GA4, Google Ads, Clarity). */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'wbraid', 'gbraid'];
const STORE = 'kyra_attr';

export function captureAttribution() {
  try {
    const q = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    KEYS.forEach((k) => {
      const v = q.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) {
      sessionStorage.setItem(STORE, JSON.stringify({ ...found, landing: window.location.href, ts: Date.now() }));
    } else if (!sessionStorage.getItem(STORE)) {
      sessionStorage.setItem(STORE, JSON.stringify({ landing: window.location.href, referrer: document.referrer, ts: Date.now() }));
    }
  } catch {
    /* storage blocked: ignore */
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) || '{}');
  } catch {
    return {};
  }
}

export function getCookie(name: string) {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export function newEventId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : String(Date.now()) + Math.random().toString(16).slice(2);
}

type Kind = 'whatsapp_click' | 'lead_submit' | 'cta_click' | 'calculator_use';

const META_MAP: Partial<Record<Kind, string>> = { whatsapp_click: 'Contact', lead_submit: 'Lead' };

export function track(kind: Kind, params: Params = {}, eventId?: string) {
  if (typeof window === 'undefined') return;
  const id = eventId || newEventId();
  const attr = getAttribution();
  const payload = { ...params, utm_source: attr.utm_source, utm_campaign: attr.utm_campaign };
  try {
    // Meta Pixel (event_id lets Meta de-duplicate against the Conversions API call)
    if (window.fbq) {
      const std = META_MAP[kind];
      if (std) window.fbq('track', std, payload, { eventID: id });
      else window.fbq('trackCustom', kind, payload, { eventID: id });
    }
    // GA4
    if (window.gtag) {
      window.gtag('event', kind === 'lead_submit' ? 'generate_lead' : kind, payload);
      // Google Ads conversions
      const adsId = process.env.NEXT_PUBLIC_GADS_ID;
      const label =
        kind === 'whatsapp_click'
          ? process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP
          : kind === 'lead_submit'
            ? process.env.NEXT_PUBLIC_GADS_LABEL_LEAD
            : undefined;
      if (adsId && label) window.gtag('event', 'conversion', { send_to: `${adsId}/${label}` });
    }
    // Clarity
    if (window.clarity) window.clarity('event', kind);
  } catch {
    /* never let tracking break the page */
  }
  return id;
}
