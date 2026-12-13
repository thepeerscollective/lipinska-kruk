import Letter from '@/components/Letter';
import { Img } from '@/components/ui';
import { AREAS, FILE, PARTNERS } from '@/lib/data';
import { PHONE, href, tel } from '@/lib/base';

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <div className="hero-text">
          <h1>Przyszło pismo. Przeczytamy je z Tobą.</h1>
          <p className="lead">Z sądu, od komornika, od pracodawcy. Wybierz, co leży na Twoim stole, a pokażemy, co naprawdę jest w środku i ile masz czasu.</p>
          <div className="row">
            <a className="btn b-ink" href={href('/kontakt/')}>Wyślij nam swoje pismo</a>
            <a className="link" href={tel(PHONE)}>{PHONE}</a>
          </div>
          <p className="quiet">Pierwsza rozmowa trwa 30 minut i nic nie kosztuje.</p>
        </div>
        <Letter />
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="sec-head"><h2>Z czym ludzie do nas przychodzą</h2><p className="lead">Prowadzimy sprawy osób prywatnych, nie firm. Przy każdej sprawie jest termin, który najłatwiej przegapić.</p></div>
        <ul className="areas">
          {AREAS.map(a => (
            <li key={a.slug}>
              <a href={href(`/sprawy/#${a.slug}`)}>
                <h3>{a.title}</h3>
                <p className="a-items">{a.items.slice(0, 3).join(', ')}</p>
                <p className="a-dl pen">{a.deadline}</p>
                <p className="a-from">od {a.from}</p>
              </a>
            </li>
          ))}
        </ul>
      </div></section>

      <section className="sec desk-bg"><div className="wrap file-wrap">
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
          <div className="row"><a className="btn b-paper" href={href('/kontakt/')}>Wyślij zdjęcie pisma</a><a className="link" href={tel(PHONE)}>{PHONE}</a></div>
        </div>
        <Img n="p08" alt="Brama kamienicy przy ulicy Wielopole 8" className="cta-ph" />
      </div></section>
    </>
  );
}
