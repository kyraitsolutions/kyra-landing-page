import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';
import Tracking from '@/components/Tracking';
import ClientInit from '@/components/ClientInit';
import { site } from '@/lib/config';

const title = 'Kyra CRM: WhatsApp & AI Chatbot CRM + High-Converting Websites | Kyra IT Solutions';
const description =
  'Reply to every lead in seconds with an AI WhatsApp chatbot, never miss a follow-up, and track every deal in one pipeline. Kyra CRM plus websites built to convert paid traffic.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: { title, description, url: site.url, siteName: site.name, type: 'website', images: ['/reluxe-partnership.jpg'] },
  twitter: { card: 'summary_large_image', title, description },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A0B10' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ClientInit />
        <Tracking />
      </body>
    </html>
  );
}
