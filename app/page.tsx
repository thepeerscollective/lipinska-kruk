import { href } from '@/lib/base';
import { SPECS, STEPS, PARTNERS, CASES } from '@/lib/data';
import { Img, Lines, Note, SecHead } from '@/components/ui';
import Clause from '@/components/Clause';
import Calculator from '@/components/Calculator';
import Deadline from '@/components/Deadline';

const TOC: [string, string, string, string][] = [
  ['§ 2', 'W czym pomagamy', '/specjalizacje/', 'str. 2'],
  ['§ 3', 'Ile to kosztuje', '/kalkulator/', 'str. 4'],
  ['§ 4', 'Jak pracujemy', '#jak', 'str. 1'],
  ['§ 5', 'Kto prowadzi sprawę', '/zespol/', 'str. 5'],
  ['§ 6', 'Sprawy, które wygraliśmy', '/sprawy/', 'str. 6'],
  ['§ 7', 'Słownik po ludzku', '/slownik/', 'str. 7'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="doc">
          <div className="main hgrid">
            <div className="htext">
              <p className="m">Kancelaria adwokacka · Kraków · od 2009</p>
              <span className="par" style={{ marginTop: 'clamp(10px,2vh,22px)' }}>§ 1.</span>
              <Lines as="h1" className="in" lines={['Prawo,', 'napisane tak,', 'żeby dało się je', <em key="e">przeczytać.</em>]} />
              <p className="lead">Rozwody, spadki, umowy, spory z pracodawcą. Prowadzimy sprawy ludzi, nie korporacji, więc tłumaczymy każde pismo, zanim je podpiszesz.</p>
              <div className="row">
                <a className="btn b-green" href={href('/kontakt/')}>Umów bezpłatną rozmowę</a>
                <a className="btn b-line" href={href('/kalkulator/')}>Policz koszt sprawy</a>
              </div>
            </div>
            <Clause />
          </div>
          <aside className="side">
            <div className="note wr in"><span className="m">Po ludzku</span>Jesteśmy kancelarią dla osób prywatnych. Pierwsza rozmowa trwa 30 minut i nic nie kosztuje. Po niej wiesz, czy masz sprawę i ile to może kosztować.</div>
            <Img n="p01" alt="Biurko kancelarii: akta, mosiężna lampa, okno na ulicę Wielopole" />
            <p className="cap" style={{ marginTop: -6 }}>P01 · biurko kancelarii, okno na Wielopole</p>
          </aside>
        </div>
      </section>

      <section className="sec" aria-label="Spis treści">
        <div className="doc">
          <div className="main">
            <p className="m" style={{ marginBottom: 14 }}>Spis treści</p>
            <ol className="toc">{TOC.map(([p, t, h, s]) => <li key={p}><a href={h.startsWith('#') ? h : href(h)}><span className="par">{p}</span><b>{t}</b><span className="m">{s}</span></a></li>)}</ol>
          </div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}>
            <Note label="Jak czytać tę stronę">Tekst po lewej jest dokładny. Notki na marginesie mówią to samo prostszymi słowami. Czytaj, które wolisz.</Note>
          </aside>
        </div>
      </section>

      <section className="sec" id="pomagamy">
        <div className="doc"><div className="main"><SecHead par="§ 2." lines={['W czym pomagamy.']} /></div></div>
        <div className="wrap" style={{ padding: 0 }}>
          <div className="specs" style={{ padding: '0 var(--pad)' }}>
            {SPECS.map(s => (
              <div className="spec" key={s.n}>
                <a className="mainc" href={href(s.page ?? `/specjalizacje/#${s.slug}`)}><span className="num">{s.n}</span><span><h3>{s.title}</h3><p className="sub">{s.short}</p></span><span className="arr" aria-hidden>→</span></a>
                <div className="side"><div className="note wr rv"><span className="m">Po ludzku</span>{s.note}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark" id="koszty">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 3." lines={['Ile to kosztuje.']}><p className="lead" style={{ marginTop: 12, color: '#D8E2DA' }}>Pytanie, które każdy chce zadać, a mało kto zadaje. Odpowiadamy przed podpisaniem pełnomocnictwa.</p></SecHead>
            <div className="rv"><Calculator mini /></div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <div className="note wr rv"><span className="m">Po ludzku</span>Ryczałt znaczy: jedna cena za całość. Nie płacisz osobno za każdy telefon czy pismo.</div>
            <div className="note fn wr rv"><span className="m">Przypis ²</span>Opłata sądowa to koszt, który ponosisz niezależnie od tego, czy masz adwokata.</div>
            <a className="btn b-line" href={href('/kalkulator/')} style={{ alignSelf: 'flex-start' }}>Otwórz pełny kalkulator</a>
          </aside>
        </div>
      </section>

      <section className="sec" id="jak">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 4." lines={['Jak pracujemy.']} />
            <ol className="tline">{STEPS.map((s, i) => <li className="rv" key={s.n} style={{ transitionDelay: `${i * 90}ms` }}><span className="tn">{i + 1}</span><span className="m">{['dzień 1', 'w tygodniu', 'od 2 tygodnia', 'koniec'][i]}</span><h3>{s.t}</h3><p className="grey">{s.d}</p></li>)}</ol>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Img n="p04" alt="Dwie filiżanki kawy na biurku kancelarii, obok akta" />
            <p className="cap" style={{ marginTop: -6 }}>P04 · tak zaczyna się każda pierwsza rozmowa</p>
            <Note>Po każdej rozprawie dostajesz e-mail: co się wydarzyło, co dalej, czy musisz coś zrobić. Trzy zdania, bez łaciny.</Note>
          </aside>
        </div>
      </section>

      <section className="sec paper">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 5." lines={['Kto prowadzi Twoją sprawę.']} />
            <div className="duo">{PARTNERS.map(p => (
              <figure key={p.name}><Img n={p.img} alt={`Portret: ${p.name}`} /><h3>{p.name}</h3><p className="m" style={{ marginTop: 4 }}>{p.role}</p><p className="quote">{p.short}</p></figure>
            ))}</div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Note>Adwokat to zawód zaufania publicznego. Wszystko, co nam powiesz, objęte jest tajemnicą, także przed sądem.</Note>
            <a className="btn b-line" href={href('/zespol/')} style={{ alignSelf: 'flex-start' }}>Cały zespół →</a>
          </aside>
        </div>
      </section>

      <section className="sec">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 6." lines={['Sprawy, które się udały.']} />
            <div className="cbig">{CASES.slice(0, 3).map(c => <article className="rv" key={c.sig}><p className="res">{c.res}</p><h3>{c.t}</h3><p className="m">{c.time} · {c.sig}</p></article>)}</div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Note label="Zastrzeżenie">Opisujemy sprawy za zgodą klientów i bez nazwisk. Każda sprawa jest inna, więc to nie obietnica, tylko przykład.</Note>
            <a className="ul" href={href('/sprawy/')} style={{ fontFamily: 'var(--mono)', fontSize: 12, alignSelf: 'flex-start' }}>Wszystkie sprawy →</a>
          </aside>
        </div>
      </section>

      <section className="sec paper">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 7." lines={['Pierwsza rozmowa', 'nic nie kosztuje.']} />
            <p className="lead">30 minut. Przynieś dokumenty, które masz. Po rozmowie wiesz, czy warto iść dalej.</p>
            <div className="row" style={{ marginTop: 'clamp(16px,3vh,32px)' }}><a className="btn b-green" href={href('/kontakt/')}>Wybierz termin rozmowy</a><a className="btn b-line" href="tel:+48122222222">+48 12 222 22 22</a></div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Img n="p08" alt="Wejście do kamienicy przy Wielopolu 8" />
            <p className="cap" style={{ marginTop: -6 }}>P08 · Wielopole 8, brama od ulicy</p>
            <div className="sign rv"><span className="name wr">A. Lipińska</span><span className="m" style={{ marginTop: 8 }}>Podpis · adw. Anna Lipińska</span><span className="quote" style={{ marginTop: 18 }}>Kraków, dnia 14 listopada 2026 r.</span></div>
          </aside>
        </div>
      </section>

      <section className="sec" id="pismo">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 8." lines={['Dostałeś pismo z sądu?', <em key="e">Policz, ile masz czasu.</em>]} />
            <Deadline />
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Note label="Przypis ³">Termin liczy się od dnia odbioru, nie od daty na piśmie. Jeśli listu nie odebrałeś, po 14 dniach od awizo sąd uznaje go za doręczony.</Note>
          </aside>
        </div>
      </section>
    </>
  );
}
