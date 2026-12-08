import { createHash } from 'node:crypto';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
const sha = (v: string) => createHash('sha256').update(v.trim().toLowerCase()).digest('hex');

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 300) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'bad_json' }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (clean(body.company_website)) return Response.json({ ok: true });

  const name = clean(body.name, 100);
  const phoneDigits = clean(body.phone, 30).replace(/\D/g, '');
  if (name.length < 2 || phoneDigits.length < 10 || phoneDigits.length > 15) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const lead = {
    name,
    phone: phoneDigits.length === 10 ? '91' + phoneDigits : phoneDigits,
    business: clean(body.business, 150),
    need: clean(body.need, 100),
    message: clean(body.message, 600),
    source: 'kyra-landing',
    page_url: clean(body.pageUrl, 500),
    attribution: typeof body.attribution === 'object' && body.attribution ? body.attribution : {},
    event_id: clean(body.eventId, 80),
    received_at: new Date().toISOString(),
  };

  let delivered = false;

  // 1) Push to Kyra CRM / any webhook
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      delivered = r.ok;
      if (!r.ok) console.error('[lead] webhook responded', r.status);
    } catch (e) {
      console.error('[lead] webhook failed', e);
    }
  } else {
    console.warn('[lead] LEAD_WEBHOOK_URL not set. Lead was NOT stored:', { ...lead, phone: '***' });
  }

  // 2) Meta Conversions API (server-side Lead, de-duplicated with the browser pixel via event_id)
  const pixel = process.env.META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (pixel && token) {
    try {
      const [fn, ...rest] = name.split(/\s+/);
      await fetch(`https://graph.facebook.com/v21.0/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            {
              event_name: 'Lead',
              event_time: Math.floor(Date.now() / 1000),
              event_id: lead.event_id || undefined,
              action_source: 'website',
              event_source_url: lead.page_url,
              user_data: {
                ph: [sha(lead.phone)],
                fn: [sha(fn)],
                ...(rest.length ? { ln: [sha(rest.join(' '))] } : {}),
                client_ip_address: ip !== 'unknown' ? ip : undefined,
                client_user_agent: req.headers.get('user-agent') || undefined,
                fbp: clean(body.fbp, 120) || undefined,
                fbc: clean(body.fbc, 200) || undefined,
              },
            },
          ],
          ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
        }),
        signal: AbortSignal.timeout(6000),
      });
    } catch (e) {
      console.error('[lead] meta capi failed', e);
    }
  }

  return Response.json({ ok: true, delivered });
}
