'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LETTERS } from '@/lib/letters';
import { PHONE, href, tel } from '@/lib/base';

/** The hero. A letter pulled out of its envelope, read for you on the spot:
 *  the marker goes over the legal words, the red pen crosses them out and writes what they mean,
 *  and a sticky note at the end says how many days you have. No scroll tricks: it plays by itself
 *  when you see it, and you can click through it. */
export default function Reader() {
  const [k, setK] = useState(0);
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(false);
  const [notes, setNotes] = useState<{ n: number; y: number }[]>([]);
  const sec = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const L = LETTERS[k];
  const legal = L.body.filter(c => typeof c !== 'string').length;
  const total = legal + 1;

  /** start when the letter is on screen; reduced motion shows it read */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(99); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { threshold: .35 });
    if (sec.current) io.observe(sec.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!play || step >= total) return;
    const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 600 : 1150);
    return () => clearTimeout(t);
  }, [play, step, total]);

  const pick = (i: number) => { setK(i); setStep(0); setPlay(true); };
  const next = () => { setPlay(false); setStep(s => (s >= total ? 0 : s + 1)); };
  const again = () => { setStep(0); setPlay(true); };

  /** red notes sit in the paper's margin, level with the words they explain */
  const place = useCallback(() => {
    const b = body.current; const mg = b?.closest('.paper')?.querySelector('.mg'); if (!b || !mg) return;
    const top = mg.getBoundingClientRect().top;
    let last = -99;
    const out: { n: number; y: number }[] = [];
    b.querySelectorAll<HTMLElement>('.ch.done[data-n]').forEach(el => {
      const y = Math.max(el.getBoundingClientRect().top - top - 2, last + 6);
      const li = b.closest('.paper')?.querySelector<HTMLElement>(`.mg li[data-n="${el.dataset.n}"]`);
      last = y + (li?.offsetHeight ?? 40);
      out.push({ n: +el.dataset.n!, y });
    });
    setNotes(out);
  }, []);
  useLayoutEffect(() => { place(); }, [step, k, place]);
  useEffect(() => { addEventListener('resize', place); document.fonts?.ready.then(place); return () => removeEventListener('resize', place); }, [place]);

  const done = step >= total;
  const shown = Math.min(step, legal);
  let li = -1;

  return (
    <section className="hero" ref={sec}>
      <div className="wrap hero-in">
        <div className="h-text">
          <h1>Przyszło pismo. Przeczytamy je z Tobą.</h1>
          <p className="lead">Wybierz, co leży na Twoim stole. Zakreślamy to, co ważne, i piszemy obok, co to znaczy po ludzku.</p>
          <ul className="picker" aria-label="Jakie pismo przyszło?">
            {LETTERS.map((x, i) => (
              <li key={x.id}><button type="button" aria-pressed={i === k} onClick={() => pick(i)}><b>{x.pick}</b><span>{x.from}</span></button></li>
            ))}
          </ul>
          <div className="row"><a className="btn b-red" href={href('/kontakt/')}>Wyślij nam swoje pismo</a><a className="link" href={tel(PHONE)}>{PHONE}</a></div>
        </div>

        <div className="desk">
          <div className="env" aria-hidden data-notr>
            <span className="env-from">{L.sender.map(s => <span key={s}>{s}<br /></span>)}</span>
            <span className="env-stamp">{L.stamp}</span>
          </div>

          <article className="paper" aria-label={`Przykładowe pismo: ${L.pick}`} onClick={next}>
            <div className="pp-main" data-notr>
              <header className="pp-head"><p>{L.sender.slice(0, 2).map(s => <span key={s}>{s}<br /></span>)}</p><p className="pp-date">{L.date}</p></header>
              <p className="pp-sig">{L.sig}</p>
              <h2 className="pp-title">{L.title}</h2>
              <div className="pp-body" ref={body} aria-live="polite">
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
              </div>
              <p className="pp-foot">Przykładowe pismo, dane zmyślone.</p>
            </div>
            <ol className="mg" aria-label="Na marginesie">
              {L.notes.map((t, i) => {
                const n = notes.find(x => x.n === i);
                return <li key={`${k}-${i}`} data-n={i} className={n ? 'on' : ''} style={n ? { top: n.y } : undefined}>{t}</li>;
              })}
            </ol>
          </article>

          <div className={`postit${done ? ' on' : ''}`} aria-hidden={!done}>
            <p className="pi-top">{L.top}</p>
            <p className="pi-days"><span>{L.days}</span></p>
            <p className="pi-what">{L.what}</p>
          </div>

          <div className="ctrl">
            <p className="c-step" aria-hidden>{done ? 'przeczytane' : `zakreślone ${shown} z ${legal}`}</p>
            <span className="c-bar" aria-hidden><i style={{ width: `${(Math.min(step, total) / total) * 100}%` }} /></span>
            {done
              ? <button type="button" onClick={again}>od nowa</button>
              : <button type="button" onClick={next}>dalej</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
