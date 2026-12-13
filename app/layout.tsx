import type { Metadata, Viewport } from 'next';
import '@fontsource/libre-caslon-display/400.css';
import '@fontsource-variable/public-sans/index.css';
import '@fontsource/tinos/400.css';
import '@fontsource/tinos/700.css';
import '@fontsource/courier-prime/400.css';
import '@fontsource/kalam/400.css';
import './globals.css';
import { Footer, Header } from '@/components/chrome';
import { BASE, LANG_BOOT } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Lipińska Kruk, kancelaria adwokacka w Krakowie', template: '%s, Lipińska Kruk' },
  description: 'Rozwody, spadki, praca, mieszkania, komornik. Przyszło pismo? Wyślij zdjęcie, w dzień roboczy odpiszemy w 24 godziny, co to jest i ile masz czasu.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Lipińska Kruk, kancelaria adwokacka', description: 'Przyszło pismo. Przeczytamy je z Tobą.', images: [`${BASE}/img/p01.webp`] },
};
export const viewport: Viewport = { themeColor: '#E8E3D8', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
