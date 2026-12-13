import type { Metadata } from 'next';
import { AREAS, DEADLINES } from '@/lib/data';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Sprawy, które prowadzimy', description: 'Rozwody, alimenty, spadki, zachowek, prawo pracy, umowy deweloperskie, nakazy zapłaty i komornik. Terminy, ceny i przykładowe sprawy.' };

export default function Areas() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Sprawy, które prowadzimy</h1>
        <p className="lead">Pięć rodzajów spraw, w których dobrze znamy sądy i drobny druk. Przy każdej: termin, który ludzie przegapiają, cena od której zaczynamy i jedna sprawa z ostatnich lat.</p>
      </div></section>
      <section className="sec"><div className="wrap">
        {AREAS.map(a => {
          const d = DEADLINES.find(x => x.area === a.slug)!;
          return (
            <article key={a.slug} id={a.slug} className="area">
              <p className="dl-n area-n"><b>{d.n}</b>{d.unit}</p>
              <div>
                <h2>{a.title}</h2>
                <p className="pen big">{a.deadline}</p>
                <ul className="area-items">{a.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="area-side">
                <dl><dt>Ryczałt za sprawę</dt><dd>od {a.from}</dd></dl>
                <p className="area-story"><b>Z ostatnich spraw.</b> {a.story}</p>
                <a className="btn b-ink" href={href(`/kontakt/?sprawa=${a.slug}`)}>Opisz nam swoją sprawę</a>
              </div>
            </article>
          );
        })}
        <p className="quiet note-bottom">Ryczałt to jedna cena za całą sprawę w pierwszej instancji. Opłaty sądowe płaci się osobno, podajemy je w planie przed podpisaniem pełnomocnictwa. Opisujemy sprawy za zgodą klientów i bez nazwisk. Każda sprawa jest inna, więc to przykład, nie obietnica.</p>
      </div></section>
    </>
  );
}
