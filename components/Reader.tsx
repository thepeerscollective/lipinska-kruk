'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LETTERS } from '@/lib/letters';
import { PHONE, href, tel } from '@/lib/base';

/** The hero. A real-looking letter, read as you scroll: the marker goes over the legal words,
 *  the red pen crosses them out and writes what they mean. At the end: how many days you have. */
export default function Reader() {
  const [k, setK] = useState(0);
  const [step, setStep] = useState(0);
  const [notes, setNotes] = useState<{ n: number; y: number }[]>([]);
  const sec = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const L = LETTERS[k];
  const legal = L.body.filter(c => typeof c !== 'string').length;
  const total = legal + 1;

  useEffect(() => {
    const f = () => {
      const el = sec.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const run = el.offsetHeight - innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
      setStep(Math.min(total, Math.floor(p * (total + .6))));
    };
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f);
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, [total]);

  /** margin notes sit level with the words they explain */
  const place = useCallback(() => {
    const s = sheet.current; if (!s) return;
    const top = s.getBoundingClientRect().top;
    let last = -99;
    const out: { n: number; y: number }[] = [];
    s.querySelectorAll<HTMLElement>('.ch.done[data-n]').forEach(el => {
      const y = Math.max(el.getBoundingClientRect().top - top - 4, last + 8);
      const li = s.querySelector<HTMLElement>(`.mg li[data-n="${el.dataset.n}"]`);
      last = y + (li?.offsetHeight ?? 44);
      out.push({ n: +el.dataset.n!, y });
    });
    setNotes(out);
  }, []);
  useLayoutEffect(() => { place(); }, [step, k, place]);
  useEffect(() => { addEventListener('resize', place); document.fonts?.ready.then(place); return () => removeEventListener('resize', place); }, [place]);

  const toEnd = () => { const el = sec.current; if (el) scrollTo({ top: el.offsetTop + el.offsetHeight - innerHeight, behavior: 'smooth' }); };
  let li = -1;

  return (
    <section className="read" ref={sec} style={{ height: `calc(100svh + ${total} * 46svh)` }}>
      <div className="stage"><div className="wrap stage-in">
        <div className="st-text">
          <h1>Przyszło pismo. Przeczytamy je z Tobą.</h1>
          <p className="lead">Wybierz, co leży na Twoim stole, i przewijaj. Zakreślamy to, co ważne, i piszemy obok, co to naprawdę znaczy.</p>
          <div className="picker" role="group" aria-label="Jakie pismo przyszło?">
            {LETTERS.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={i === k} onClick={() => setK(i)}><b>{x.pick}</b><span>{x.from}</span></button>
            ))}
          </div>
          <div className="st-foot">
            <p className="st-step" aria-hidden>{step === 0 ? 'przewiń w dół' : step < total ? `zakreślone ${step} z ${legal}` : 'przeczytane'}</p>
            {step < total && <button type="button" className="st-skip" onClick={toEnd}>pokaż od razu</button>}
          </div>
          <div className="row"><a className="btn b-red" href={href('/kontakt/')}>Wyślij nam swoje pismo</a><a className="link" href={tel(PHONE)}>{PHONE}</a></div>
        </div>

        <article className={`sheet-big${step >= total ? ' end' : ''}`} ref={sheet} aria-label={`Przykładowe pismo: ${L.pick}`}>
          <div className="sb-paper" data-notr>
            <header className="sb-head"><p>{L.sender.slice(0, 2).map(s => <span key={s}>{s}<br /></span>)}</p><p className="sb-date">{L.date}</p></header>
            <p className="sb-sig">{L.sig}</p>
            <h2 className="sb-title">{L.title}</h2>
            <p className="sb-body" aria-live="polite">
              {L.body.map((c, i) => {
                if (typeof c === 'string') return <span key={i}>{c}</span>;
                li++;
                const st = li < step ? 'done' : li === step ? 'now' : '';
                return (
                  <span key={`${k}-${i}`} className={`ch ${st}`} data-n={c[2] ?? undefined}>
                    <span className="lg">{c[0]}</span>
                    {st === 'done' && <span className="pl"> {c[1]}</span>}
                  </span>
                );
              })}
            </p>
            <p className="sb-foot">Przykładowe pismo, dane zmyślone.</p>
          </div>
          <ol className="mg" aria-label="Na marginesie">
            {L.notes.map((t, i) => {
              const n = notes.find(x => x.n === i);
              return <li key={`${k}-${i}`} data-n={i} className={n ? 'on' : ''} style={n ? { top: n.y } : undefined}>{t}</li>;
            })}
          </ol>
          <div className={`verdict${step >= total ? ' on' : ''}`} aria-hidden={step < total}>
            <p className="v-top">{L.top}</p>
            <p className="v-days"><span>{L.days}</span></p>
            <p className="v-what">{L.what}</p>
          </div>
        </article>
      </div></div>
    </section>
  );
}
