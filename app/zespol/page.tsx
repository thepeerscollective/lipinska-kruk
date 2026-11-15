import type { Metadata } from 'next';
import { PARTNERS, OFFICE } from '@/lib/data';
import { Img, Lines, Note, SecHead } from '@/components/ui';

export const metadata: Metadata = { title: 'Zespół' };

export default function Team() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0 }}>
        <div className="doc">
          <div className="main"><span className="par">§ 5.</span><Lines as="h1" className="in h2" lines={['Dwoje adwokatów,', <em key="e">troje ludzi obok.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Mała kancelaria to zaleta: Twoją sprawę zawsze prowadzi partner, nie stażysta.</Note></aside>
        </div>
      </section>
      {PARTNERS.map((p, i) => (
        <section className="sec" key={p.name} style={i % 2 ? { background: 'var(--paper)' } : undefined}>
          <div className="doc">
            <div className="main" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.1fr)', gap: 'clamp(20px,3vw,44px)', alignItems: 'center' }}>
              <figure><Img n={p.img} alt={`Portret: ${p.name}`} style={{ height: 'clamp(220px,58vh,560px)' }} /><figcaption className="cap">P0{i + 2} · portret · {p.name}</figcaption></figure>
              <div>
                <h2>{p.name}</h2>
                <p className="m" style={{ margin: '8px 0 16px' }}>{p.role}</p>
                <p>{p.bio}</p>
                <dl style={{ display: 'grid', gridTemplateColumns: '130px 1fr', rowGap: 8, marginTop: 18, borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                  <dt className="m">Wpis na listę</dt><dd>{p.since}</dd><dt className="m">Języki</dt><dd>{p.lang}</dd><dt className="m">Często</dt><dd>{p.often}</dd>
                </dl>
                <p className="quote" style={{ marginTop: 18 }}>{p.quote}</p>
              </div>
            </div>
            <aside className="side" style={{ justifyContent: 'center' }}><Note label="Przypis" kind="fn">Na adwokata możesz złożyć skargę do Izby Adwokackiej. Nie musisz, ale dobrze wiedzieć, że możesz.</Note></aside>
          </div>
        </section>
      ))}
      <section className="sec">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 5.1" lines={['Biuro.']} />
            <div className="three">{OFFICE.map(o => <figure key={o.name}><Img n={o.img} alt={`Portret: ${o.name}`} style={{ height: 'clamp(150px,30vh,300px)' }} /><h3 style={{ marginTop: 12 }}>{o.name}</h3><p className="m" style={{ marginTop: 4 }}>{o.role}</p></figure>)}</div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}><Note>Aplikant to przyszły adwokat w trakcie szkolenia. Pracuje pod nadzorem partnera i nigdy nie prowadzi sprawy sam.</Note></aside>
        </div>
      </section>
    </>
  );
}
