'use client';
import { useState } from 'react';
const ITEMS = ['odpis skrócony aktu małżeństwa', 'odpisy aktów urodzenia dzieci', 'zaświadczenie o zarobkach (Twoje)', 'wyciągi z konta z ostatnich 3 miesięcy', 'lista stałych kosztów dzieci: szkoła, zajęcia, leki', 'jeśli są: umowy majątkowe, akty notarialne'];
/** A checklist you can tick off while you gather papers. */
export default function Todo() {
  const [done, setDone] = useState<boolean[]>([false, false, false, false, false, false]);
  const n = done.filter(Boolean).length;
  return (
    <>
      <ul className="todo">{ITEMS.map((t, i) => <li key={t}><label><input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((d, j) => j === i ? !d : d))} /><span>{t}</span></label></li>)}</ul>
      <p className="m" style={{ marginTop: 12 }} aria-live="polite">Masz {n} z {ITEMS.length}{n === ITEMS.length ? ' · możesz przyjść' : ''}</p>
    </>
  );
}
