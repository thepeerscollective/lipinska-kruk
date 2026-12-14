'use client';
import { useMemo, useState } from 'react';
import { GLOSSARY } from '@/lib/data';

/** Court words crossed out in red pen, the plain meaning written next to them. Type to find one. */
export default function Glossary() {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GLOSSARY.filter(g => !s || (g.w + ' ' + g.plain + ' ' + g.def).toLowerCase().includes(s));
  }, [q]);
  return (
    <>
      <div className="gl-search">
        <label htmlFor="gl-q">Szukaj słowa z pisma</label>
        <input id="gl-q" type="search" placeholder="np. doręczenie" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" />
      </div>
      <ul className="gl">
        {list.map(g => (
          <li key={g.w} id={g.w.toLowerCase().replace(/ /g, '-')}>
            <p className="gl-w"><s>{g.w}</s> <span className="pen">{g.plain}</span></p>
            <p className="gl-def">{g.def}</p>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="lead gl-none" aria-live="polite">Tego słowa jeszcze tu nie ma.</p>}
    </>
  );
}
