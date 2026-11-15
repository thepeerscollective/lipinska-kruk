'use client';
import { useMemo, useState } from 'react';
import { GLOSSARY } from '@/lib/data';

const ABC = 'ABCDEFGHIJKLMNOPRSTUWZ'.split('');
/** Court words translated into Polish. Pick a letter or just type. */
export default function Glossary() {
  const [q, setQ] = useState('');
  const [L, setL] = useState<string | null>(null);
  const [sent, setSent] = useState('');
  const [word, setWord] = useState('');
  const have = new Set(GLOSSARY.map(g => g.w[0].toUpperCase()));
  const list = useMemo(() => GLOSSARY.filter(g => (!L || g.w[0].toUpperCase() === L) && (!q || (g.w + g.def + g.plain).toLowerCase().includes(q.toLowerCase()))).sort((a, b) => a.w.localeCompare(b.w, 'pl')), [q, L]);
  return (
    <>
      <div className="doc" style={{ alignItems: 'end' }}>
        <div className="main">
          <div className="letters" role="group" aria-label="Litery">{ABC.map(c => <button key={c} disabled={!have.has(c)} aria-pressed={L === c} onClick={() => setL(L === c ? null : c)}>{c}</button>)}</div>
        </div>
        <div className="side" style={{ marginBottom: 'clamp(14px,3vh,28px)' }}>
          <label className="lbl" htmlFor="q">Szukaj słowa</label>
          <input id="q" className="input" placeholder="np. „doręczenie”" value={q} onChange={e => { setQ(e.target.value); setL(null); }} />
        </div>
      </div>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 var(--pad)' }}>
        {list.map(g => (
          <div className="gl" key={g.w} id={g.w.toLowerCase()}>
            <div><h3>{g.w}</h3><p>{g.def}</p></div>
            <div className="side" style={{ justifyContent: 'center' }}><div className="note"><span className="m">Po ludzku</span>{g.plain}</div></div>
          </div>
        ))}
        {list.length === 0 && <p className="lead" style={{ padding: '24px 0' }}>Nie mamy jeszcze tego słowa. Dopisz je niżej.</p>}
      </div>
      <div className="doc" style={{ marginTop: 'var(--secpad)' }}>
        <form className="main" onSubmit={e => { e.preventDefault(); if (word.trim()) { setSent(word.trim()); setWord(''); } }}>
          <h2 className="h3" style={{ fontSize: 'clamp(26px,5vh,40px)' }}>Nie ma tu Twojego słowa?</h2>
          <p className="grey" style={{ margin: '6px 0 16px' }}>Wpisz je, dopiszemy definicję w ciągu tygodnia.</p>
          <div className="row" style={{ flexWrap: 'nowrap' }}><input className="input" aria-label="Słowo" placeholder="np. „kurator”" value={word} onChange={e => setWord(e.target.value)} style={{ maxWidth: 420 }} /><button className="btn b-green" type="submit">Wyślij</button></div>
          {sent && <p className="m" style={{ marginTop: 12, color: 'var(--green)' }} aria-live="polite">Dziękujemy. „{sent}” trafia na listę do dopisania.</p>}
        </form>
      </div>
    </>
  );
}
