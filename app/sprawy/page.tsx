import type { Metadata } from 'next';
import { CASES } from '@/lib/data';
import { Lines, Note } from '@/components/ui';

export const metadata: Metadata = { title: 'Sprawy, które się udały' };

export default function Cases() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0 }}>
        <div className="doc">
          <div className="main"><span className="par">§ 6.</span><Lines as="h1" className="in h2" lines={['Sprawy,', <em key="e">które się udały.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Opisujemy je za zgodą klientów, bez nazwisk i z kilkoma zmienionymi szczegółami.</Note></aside>
        </div>
      </section>
      {CASES.map((c, i) => (
        <section className="sec" key={c.sig} style={{ paddingTop: 'clamp(24px,5vh,56px)', paddingBottom: 'clamp(24px,5vh,56px)', ...(i % 2 ? { background: 'var(--paper)' } : {}) }}>
          <div className="doc">
            <div className="main" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 220px', gap: 'clamp(20px,3vw,44px)' }}>
              <div>
                <p className="m">{c.sig}</p>
                <h2 className="h3" style={{ fontSize: 'clamp(26px,5vh,40px)', margin: '8px 0 14px' }}>{c.t}</h2>
                <p style={{ maxWidth: 620 }}>{c.d}</p>
              </div>
              <dl>
                <dt className="m">Wynik</dt><dd className="res" style={{ fontFamily: 'var(--disp)', fontSize: 'clamp(26px,5vh,36px)', color: 'var(--green)', lineHeight: 1.1, margin: '4px 0 16px' }}>{c.res}</dd>
                <dt className="m">Czas</dt><dd style={{ fontFamily: 'var(--disp)', fontSize: 22, marginTop: 4 }}>{c.time}</dd>
              </dl>
            </div>
            <aside className="side" style={{ justifyContent: 'center' }}><Note>{c.note}</Note></aside>
          </div>
        </section>
      ))}
    </>
  );
}
