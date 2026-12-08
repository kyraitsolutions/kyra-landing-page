export const site = {
  name: 'Kyra IT Solutions',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://kyraitsolutions.com',
  whatsapp: '917906351589', // country code + number, no "+"
  whatsappDisplay: '+91 79063 51589',
  email: 'support@kyraitsolutions.com',
  waMessage:
    "Hi Kyra! I'd like to see how Kyra CRM (WhatsApp chatbot + follow-ups) and a high-converting website can help my business.",
  showPlaceholders: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === 'true',
};

export function waLink(extra?: string) {
  const text = extra ? `${site.waMessage}\n\n${extra}` : site.waMessage;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
