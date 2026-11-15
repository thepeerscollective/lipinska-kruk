import type { Metadata } from 'next';
import { Lines, Note } from '@/components/ui';
import Glossary from '@/components/Glossary';

export const metadata: Metadata = { title: 'Słownik po ludzku' };

export default function Dict() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0, paddingBottom: 'clamp(16px,3vh,32px)' }}>
        <div className="doc">
          <div className="main"><span className="par">§ 7.</span><Lines as="h1" className="in h2" lines={['Słownik', <em key="e">po ludzku.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Słowa z pism sądowych, przetłumaczone na polski. Dopisujemy nowe, gdy klient zapyta „a co to znaczy?”.</Note></aside>
        </div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><Glossary /></section>
    </>
  );
}
