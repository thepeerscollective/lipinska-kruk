'use client';
import { useMemo, useState } from 'react';
import { href } from '@/lib/base';

const KINDS: [string, number, string][] = [
  ['Nakaz zapłaty', 14, 'sprzeciw albo zarzuty'],
  ['Wyrok z uzasadnieniem', 14, 'apelacja'],
  ['Wypowiedzenie z pracy', 21, 'odwołanie do sądu pracy'],
  ['Pozew do odpowiedzi', 14, 'odpowiedź na pozew, jeśli sąd tak zarządził'],
  ['Postanowienie', 7, 'zażalenie'],
];
const MON = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const DAY = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];

/** §8: what letter did you get and when did it arrive. We count the deadline, the way a court would. */
export default function Deadline() {
  const [k, setK] = useState<number | null>(null);
  const [got, setGot] = useState('');
  const today = useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; }, []);
  const res = useMemo(() => {
    if (k === null || !got) return null;
    const g = new Date(got + 'T00:00:00'); const due = new Date(g); due.setDate(g.getDate() + KINDS[k][1]);
    let moved = false; // a deadline ending on Sunday or Saturday moves to the next working day
    while (due.getDay() === 0 || due.getDay() === 6) { due.setDate(due.getDate() + 1); moved = true; }
    const left = Math.round((due.getTime() - today.getTime()) / 864e5);
    return { due, left, moved };
  }, [k, got, today]);
  const max = today.toISOString().slice(0, 10);
  return (
    <div className="dl">
      <div className="dl-q">
        <span className="m">1 · Co dostałeś?</span>
        <div className="chips">{KINDS.map(([l], i) => <button key={l} className="chip" aria-pressed={k === i} onClick={() => setK(k === i ? null : i)}>{l}</button>)}</div>
        <label className="m" htmlFor="dl-got" style={{ marginTop: 18, display: 'block' }}>2 · Kiedy je odebrałeś? (data z awizo albo od listonosza)</label>
        <input id="dl-got" type="date" className="input" max={max} value={got} onChange={e => setGot(e.target.value)} />
      </div>
      <div className={`dl-r${res ? '' : ' empty'}`} aria-live="polite">
        {res && k !== null ? <>
          <span className="m">Termin na {KINDS[k][2]}</span>
          <p className="big">{res.left < 0 ? 'minął' : res.left === 0 ? 'dziś' : <>{res.left} <em>{res.left === 1 ? 'dzień' : 'dni'}</em></>}</p>
          <p>Ostatni dzień: <b>{DAY[res.due.getDay()]}, {res.due.getDate()} {MON[res.due.getMonth()]}</b>, do północy, nadane na poczcie.{res.moved ? ' Termin wypadał w weekend, więc przesuwa się na poniedziałek.' : ''}</p>
          <a className="btn b-green" href={href('/kontakt/?pilne=1')} style={{ marginTop: 14 }}>{res.left < 0 ? 'Termin minął. Zadzwoń, czasem da się go przywrócić' : 'Umów rozmowę jeszcze w tym tygodniu'}</a>
        </> : <>
          <span className="m">Twój termin</span>
          <p className="big" style={{ opacity: .3 }}>— dni</p>
          <p className="grey">Wybierz rodzaj pisma i datę odbioru. Policzymy termin tak, jak liczy go sąd, łącznie z weekendami.</p>
        </>}
      </div>
    </div>
  );
}
