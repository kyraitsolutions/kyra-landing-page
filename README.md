# Kyra CRM landing page (Next.js)

Performance-marketing landing page for Kyra IT Solutions: Kyra CRM (WhatsApp chatbot, AI chatbot, follow-ups, tasks, pipeline, team management) + website development, with Reluxe Mobility as the newest client.

## Run
```
npm install
cp .env.example .env.local   # fill in the values you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## What to configure (.env.local)
- `LEAD_WEBHOOK_URL` (+ optional `LEAD_WEBHOOK_SECRET`): where form leads are POSTed as JSON (Kyra CRM endpoint, Zapier, Make, n8n). Without it, leads are NOT stored; they only go to WhatsApp.
- `META_PIXEL_ID` + `META_CAPI_TOKEN`: server-side Meta Lead event (de-duplicated with the browser pixel).
- `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GADS_ID` (+ `_LABEL_WHATSAPP`, `_LABEL_LEAD`), `NEXT_PUBLIC_CLARITY_ID`: tags load only when set.
- `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` shows the marked placeholder testimonial block in the Reluxe section. Keep `false` in production until you have real proof.

## Events fired
- WhatsApp click: Meta `Contact`, GA4 `whatsapp_click`, Google Ads conversion (if label set), Clarity event
- Form submit: Meta `Lead` (+ CAPI), GA4 `generate_lead`, Google Ads conversion, Clarity event
- UTM, gclid and fbclid are captured on landing and sent with the lead; the WhatsApp message also carries the campaign ref.

## Edit content
- Numbers, email, default WhatsApp message: `lib/config.ts`
- Copy, features, FAQ: `app/page.tsx`
- Colors/spacing: `app/globals.css`

## Copy to confirm before launch
- "Free demo walkthrough / No obligation" offer
- FAQ claims: WhatsApp Business Platform setup help, human handover, data ownership
- Feature list matches what Kyra CRM ships today (call management and website chatbot were intentionally left out)
- The "slow follow-ups" calculator uses visitor-entered inputs only; no claims about results
