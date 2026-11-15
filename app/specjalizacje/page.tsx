import type { Metadata } from 'next';
import { href } from '@/lib/base';
import { SPECS, SPEC_NOTES } from '@/lib/data';
import { Lines, Note } from '@/components/ui';

export const metadata: Metadata = { title: 'Specjalizacje' };
const L = ['a', 'b', 'c', 'd', 'e'];

export default function Specs() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0 }}>
        <div className="doc">
          <div className="main"><span className="par">§ 2.</span><Lines as="h1" className="in h2" lines={['Pięć dziedzin.', <em key="e">Robimy je dobrze.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Nie bierzemy spraw karnych ani podatkowych. Jeśli przyjdziesz z taką, polecimy kogoś, komu ufamy.</Note></aside>
        </div>
      </section>
      {SPECS.map(s => (
        <section className="sec" id={s.slug} key={s.slug} style={{ paddingTop: 'clamp(24px,5vh,56px)', paddingBottom: 'clamp(24px,5vh,56px)' }}>
          <div className="doc">
            <div className="main" style={{ display: 'grid', gridTemplateColumns: '64px 1fr 200px', gap: 16, alignItems: 'start' }}>
              <span className="m" style={{ paddingTop: 10 }}>{s.n}</span>
              <div>
                <h2 className="h3" style={{ fontSize: 'clamp(26px,5vh,40px)' }}>{s.title}</h2>
                <ul className="alist">{s.items.map((it, i) => <li key={it}><span>({L[i]})</span>{it}</li>)}</ul>
              </div>
              <div style={{ paddingTop: 8 }}>
                <p className="m">od</p><p className="h3">{s.from}</p>
                <a className="ul" style={{ display: 'inline-block', marginTop: 14, fontFamily: 'var(--mono)', fontSize: 12 }} href={href(s.page ?? `/kontakt/?sprawa=${s.slug}`)}>{s.page ? `Czytaj §${s.n} →` : 'Zapytaj o sprawę →'}</a>
              </div>
            </div>
            <aside className="side" style={{ justifyContent: 'center' }}><Note>{SPEC_NOTES[s.slug]}</Note></aside>
          </div>
        </section>
      ))}
    </>
  );
}
