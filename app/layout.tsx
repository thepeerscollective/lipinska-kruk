import type { Metadata, Viewport } from 'next';
import '@fontsource/libre-caslon-display/400.css';
import '@fontsource/libre-caslon-text/400.css';
import '@fontsource/libre-caslon-text/400-italic.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './globals.css';
import { LANG_BOOT } from '@/components/Lang';
import { Footer, Header, Reveal } from '@/components/chrome';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Lipińska Kruk · kancelaria adwokacka, Kraków', template: '%s · Lipińska Kruk' },
  description: 'Rozwody, spadki, umowy, spory z pracodawcą. Prawo, napisane tak, żeby dało się je przeczytać. Pierwsza rozmowa 30 minut, bezpłatnie.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Lipińska Kruk · kancelaria adwokacka', description: 'Prawo, napisane tak, żeby dało się je przeczytać.', images: [`${BASE}/img/p01.webp`] },
};
export const viewport: Viewport = { themeColor: '#F3EEE3', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
