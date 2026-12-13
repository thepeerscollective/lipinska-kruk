'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LETTERS } from '@/lib/letters';

type Rect = { x: number; y: number; w: number; h: number };
type Mark = { n: number; rects: Rect[] };
type Pos = { marks: Mark[]; notes: { n: number; y: number }[]; nx: number; h: number };

const wob = (seed: number, k: number) => Math.sin(seed * 7.3 + k * 2.1) * 2.2;
/** A hand-drawn loop around one line of words: slightly off, never a perfect ellipse. */
function loop(r: Rect, seed: number) {
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2, rx = r.w / 2 + 8, ry = r.h / 2 + 4;
  const j = (k: number) => wob(seed, k);
  return `M${cx - rx + j(1)} ${cy + j(2)} C${cx - rx + j(3)} ${cy - ry - 2} ${cx + rx + j(4)} ${cy - ry + j(5)} ${cx + rx + 2} ${cy + j(6)} S${cx - rx * .6} ${cy + ry + 4 + j(7)} ${cx - rx + 6} ${cy - 3 + j(8)}`;
}
/** A pen underline that wobbles a little. */
function under(r: Rect, seed: number) {
  const y = r.y + r.h - 1; const n = Math.max(2, Math.round(r.w / 60)); let d = `M${r.x - 2} ${y + wob(seed, 1)}`;
  for (let i = 1; i <= n; i++) d += ` L${r.x + (r.w + 4) * i / n - 2} ${y + wob(seed, i + 3)}`;
  return d;
}
const marksPath = (m: Mark, seed: number) => m.rects.length === 1 ? loop(m.rects[0], seed) : m.rects.map((r, i) => under(r, seed + i)).join(' ');

/** The hero: pick the letter you got, it comes out of the envelope, and the lawyer marks it up in red. */
export default function Letter({ onPick }: { onPick?: (i: number) => void }) {
  const [k, setK] = useState(0);
  const [plain, setPlain] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const desk = useRef<HTMLDivElement>(null);
  const lastH = useRef(0);
  const L = LETTERS[k];

  const measure = useCallback(() => {
    const d = desk.current; if (!d) return;
    const r0 = d.getBoundingClientRect();
    const paper = d.querySelector<HTMLElement>('.paper'); if (!paper) return;
    const pr = paper.getBoundingClientRect();
    const marks: Mark[] = [];
    d.querySelectorAll<HTMLElement>('.mk[data-n]').forEach(el => {
      const rects = [...el.getClientRects()].filter(r => r.width > 4).map(r => ({ x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height }));
      if (rects.length) marks.push({ n: +el.dataset.n!, rects });
    });
    marks.sort((a, b) => a.n - b.n);
    const lis = [...d.querySelectorAll<HTMLElement>('.margin li')];
    let last = -999;
    const notes = marks.map((m, i) => { const y = Math.max(m.rects[0].y - 12, last + 10); last = y + (lis[i]?.offsetHeight ?? 60); return { n: m.n, y }; });
    setPos({ marks, notes, nx: pr.right - r0.left, h: Math.max(pr.bottom - r0.top, last) + 8 });
  }, []);

  useLayoutEffect(() => { setPos(null); const t = setTimeout(measure, plain ? 60 : 950); return () => clearTimeout(t); }, [k, plain, measure]);
  useEffect(() => {
    let t = 0; const f = () => { clearTimeout(t); t = window.setTimeout(measure, 120); };
    addEventListener('resize', f); document.fonts?.ready.then(measure);
    return () => { removeEventListener('resize', f); clearTimeout(t); };
  }, [measure]);

  const pick = (i: number) => { setK(i); setPlain(false); onPick?.(i); };

  return (
    <div className="letter-wrap">
      <div className="picker" role="group" aria-label="Jakie pismo przyszło?">
        {LETTERS.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === k} onClick={() => pick(i)}><b>{x.pick}</b><span>{x.from}</span></button>
        ))}
      </div>
      <div className="desk" ref={desk} style={{ minHeight: pos ? (lastH.current = pos.h) : lastH.current || undefined }}>
        <div className="envelope" aria-hidden>
          <p className="env-from" data-notr>{L.sender.map(s => <span key={s}>{s}<br /></span>)}</p>
          <p className="env-stamp" data-notr>{L.stamp}</p>
        </div>
        <article key={L.id} className="paper" aria-label={`Przykładowe pismo: ${L.pick}`}>
          <header className="p-head" data-notr>
            <p className="p-from">{L.sender.slice(0, 2).map(s => <span key={s}>{s}<br /></span>)}</p>
            <p className="p-date">{L.date}</p>
          </header>
          <p className="p-sig" data-notr>{L.sig}</p>
          <h3 className="p-title" data-notr>{L.title}</h3>
          <p className="p-body" aria-live="polite" data-notr>
            {L.body.map((c, i) => typeof c === 'string'
              ? <span key={i}>{c}</span>
              : <span key={i} className={`mk${plain ? ' pl' : ''}`} data-n={c[2] ?? undefined}>{plain ? c[1] : c[0]}{c[2] !== undefined && <sup className="mk-n" aria-hidden>{c[2] + 1}</sup>}</span>)}
          </p>
          <p className="p-top pen" aria-hidden>{L.top}</p>
        </article>
        {pos && (
          <svg className="ink" aria-hidden>
            {pos.marks.map((m, i) => <path key={`${L.id}${plain}${m.n}`} className="draw" style={{ animationDelay: `${.1 + i * .35}s` }} d={marksPath(m, m.n + k)} />)}
            {pos.marks.map((m, i) => { const n = pos.notes[i]; const r = m.rects[m.rects.length - 1]; const x1 = r.x + r.w + (m.rects.length === 1 ? 10 : 2), y1 = r.y + r.h / 2, x2 = pos.nx + 22, y2 = n.y + 12;
              return <path key={`l${L.id}${plain}${m.n}`} className="draw thin" style={{ animationDelay: `${.3 + i * .35}s` }} d={`M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2 - 10} ${y2} ${x2} ${y2}`} />; })}
          </svg>
        )}
        <ol className="margin">
          {L.notes.map((t, i) => (
            <li key={`${L.id}${i}`} className="pen" style={pos ? { top: pos.notes.find(n => n.n === i)?.y ?? 0, animationDelay: `${.45 + i * .35}s` } : { visibility: 'hidden' }}><span className="pen-n">{i + 1}</span>{t}</li>
          ))}
        </ol>
      </div>
      <div className="flip-row">
        <button className="flip" type="button" onClick={() => setPlain(p => !p)} aria-pressed={plain}>
          <span className={!plain ? 'on' : ''}>jak w piśmie</span><i aria-hidden /><span className={plain ? 'on' : ''}>po ludzku</span>
        </button>
        <p className="flip-note">Przykładowe pismo, dane zmyślone.</p>
      </div>
    </div>
  );
}
