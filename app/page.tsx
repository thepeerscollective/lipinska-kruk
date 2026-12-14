import Reader from '@/components/Reader';
import { Img } from '@/components/ui';
import { AREAS, DEADLINES, FILE, PARTNERS } from '@/lib/data';
import { PHONE, href, tel } from '@/lib/base';

export default function Home() {
  return (
    <>
      <Reader />

      <section className="sec"><div className="wrap">
        <div className="sec-head"><h2>Terminy, które najłatwiej przegapić</h2><p className="lead">Prowadzimy sprawy osób prywatnych, nie firm. W każdej jest jeden termin, po którym robi się naprawdę trudno.</p></div>
        <ul className="dl">
          {DEADLINES.map(d => {
            const a = AREAS.find(x => x.slug === d.area)!;
            return (
              <li key={d.what}>
                <a href={href(`/sprawy/#${a.slug}`)}>
                  <span className="dl-n"><b>{d.n}</b>{d.unit}</span>
                  <span className="dl-what">{d.what}</span>
                  <span className="dl-area">{a.title}<i>od {a.from}</i></span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="gl-more">Pismo pełne słów, których nie rozumiesz? Zajrzyj do <a className="link" href={href('/slownik/')}>słownika z prawniczego na ludzki</a>.</p>
      </div></section>

      <section className="sec file-bg"><div className="wrap file-wrap">
        <div className="file-text">
          <h2>Jedna sprawa, od pierwszej kawy do wyroku</h2>
          <p className="lead">Rozwód pani M., opisany za jej zgodą. Na marginesie: co dostała od nas po każdym kroku.</p>
          <Img n="p04" alt="Dwie filiżanki kawy na biurku kancelarii, obok akta" className="file-ph" />
        </div>
        <article className="sheet">
          <header className="sheet-head"><span>Akta sprawy</span><span>Sygn. akt XI C 512/26</span></header>
          <ol className="docket">
            {FILE.map(f => (
              <li key={f.d}>
                <span className="dk-d">{f.d}</span>
                <div><b>{f.t}</b><p>{f.p}</p></div>
                <p className="dk-you pen">{f.you}</p>
              </li>
            ))}
          </ol>
        </article>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="sec-head"><h2>Kto podpisuje pisma</h2><a className="link" href={href('/zespol/')}>Cały zespół</a></div>
        <div className="partners">
          {PARTNERS.map(p => (
            <figure key={p.name} className="partner">
              <Img n={p.img} alt={p.alt} />
              <figcaption>
                <p className="p-line">{p.line}</p>
                <p className="p-sign" aria-hidden data-notr>{p.sign}</p>
                <p className="p-name"><b>{p.name}</b>{p.role}<br />{p.since}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div></section>

      <section className="sec ink-bg"><div className="wrap cta">
        <div>
          <h2>Masz pismo na stole?</h2>
          <p className="lead">Zrób zdjęcie i wyślij. W dzień roboczy odpiszemy w ciągu 24 godzin: co to jest, ile masz czasu i czy potrzebujesz adwokata. Za tę odpowiedź nic nie płacisz.</p>
          <p className="quiet">Albo zadzwoń: <a className="link" href={tel(PHONE)}>{PHONE}</a>. Pierwsza rozmowa trwa 30 minut i nic nie kosztuje.</p>
        </div>
        <a className="slot" href={href('/kontakt/')}>
          <span className="slot-in"><b>Wrzuć tu zdjęcie pisma</b><span>zdjęcie z telefonu albo PDF, przejdziesz do formularza</span></span>
        </a>
      </div></section>
    </>
  );
}
