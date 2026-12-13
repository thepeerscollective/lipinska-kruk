import type { Metadata } from 'next';
import { Img } from '@/components/ui';
import { OFFICE, PARTNERS } from '@/lib/data';

export const metadata: Metadata = { title: 'Zespół', description: 'Adw. Anna Lipińska, adw. Michał Kruk i osoby, które odbierają telefon, piszą pisma i pilnują terminów.' };

export default function Team() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Zespół</h1>
        <p className="lead">Dwoje adwokatów, którzy podpisują pisma, i trzy osoby, bez których żadne pismo nie wyszłoby na czas.</p>
      </div></section>
      <section className="sec"><div className="wrap">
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
      <section className="sec desk-bg"><div className="wrap">
        <h2>Kto jeszcze tu pracuje</h2>
        <ul className="office">
          {OFFICE.map(o => <li key={o.name}><Img n={o.img} alt={o.alt} /><p><b>{o.name}</b>{o.role}</p></li>)}
        </ul>
      </div></section>
    </>
  );
}
