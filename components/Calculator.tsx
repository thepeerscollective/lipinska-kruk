'use client';
import { useMemo, useState } from 'react';
import { href, MAIL } from '@/lib/base';

type T = 'rozwod' | 'alimenty' | 'spadek' | 'praca' | 'umowa' | 'kredyt';
const TYPES: [T, string, number][] = [['rozwod', 'Rozwód', 3500], ['alimenty', 'Alimenty', 2000], ['spadek', 'Spadek / zachowek', 1800], ['praca', 'Prawo pracy', 2400], ['umowa', 'Umowa / mieszkanie', 900], ['kredyt', 'Kredyt / nakaz zapłaty', 1500]];
const AGREE: [string, number][] = [['Tak, chcemy oboje', 1], ['Raczej tak', 1.15], ['Nie', 1.9], ['Nie wiem', 1.4]];
const VALUE: [string, number][] = [['do 20 000 zł', 0], ['20–100 tys. zł', 1], ['ponad 100 tys. zł', 2]];
const FEE: Record<T, number[]> = { rozwod: [600, 600, 600], alimenty: [0, 0, 0], spadek: [100, 1000, 2000], praca: [0, 0, 3000], umowa: [500, 2500, 5000], kredyt: [300, 1000, 1000] };
const fam = (t: T) => t === 'rozwod' || t === 'alimenty';
const zl = (n: number) => Math.round(n / 100) * 100 === 0 ? '0' : (Math.round(n / 100) * 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Four questions, one honest range. The price that matters is the one in the contract. */
export default function Calculator({ mini = false }: { mini?: boolean }) {
  const [t, setT] = useState<T | null>(null);
  const [a, setA] = useState<number | null>(null);
  const [kids, setKids] = useState<boolean | null>(null);
  const [prop, setProp] = useState<number | null>(null);
  const [val, setVal] = useState<number | null>(null);
  const [urgent, setUrgent] = useState<boolean | null>(null);
  const ready = t !== null && a !== null && (mini || (fam(t) ? kids !== null && prop !== null : val !== null && urgent !== null));
  const r = useMemo(() => {
    if (!ready || t === null || a === null) return null;
    const K = mini ? false : !!kids, P = prop ?? 1, V = val ?? 0, U = !!urgent;
    const base = TYPES.find(x => x[0] === t)![2] * AGREE[a][1];
    let add = 0;
    if (fam(t)) { if (K) add += t === 'rozwod' ? 2000 : 0; if (t === 'rozwod' && P === 0) add += 3000; }
    else { add += [0, 1200, 3500][V]; if (U) add += 300; }
    const fee = fam(t) ? FEE[t][0] : FEE[t][V];
    const lo = base + add + fee, hi = (base + add) * 1.11 + fee;
    const months = a === 0 ? (K && fam(t) ? '4–7' : '3–6') : a === 1 ? '4–8' : a === 2 ? '9–18' : '6–12';
    const hearings = a === 0 ? (K && fam(t) ? '1–2' : '1') : a === 1 ? '1–2' : '2–4';
    return { lo, hi, fee, months, hearings };
  }, [ready, mini, t, a, kids, prop, val, urgent]);
  const label = t ? TYPES.find(x => x[0] === t)![1] : '';
  const summary = r ? `${label}: ${zl(r.lo)}–${zl(r.hi)} zł (w tym ${zl(r.fee)} zł opłaty sądowej), ${r.months} mies.` : '';
  const N = mini ? 2 : 4;
  const answered = [t, a, ...(t && fam(t) ? [kids, prop] : [val, urgent])].slice(0, N).filter(x => x !== null).length;
  const Q = ({ n, q, children }: { n: number; q: string; children: React.ReactNode }) => <div className="q"><span className="m">Pytanie {n} z {N}</span><h3>{q}</h3>{children}</div>;
  return (
    <div className={`calc${mini ? " mini" : ""}`}>
      <Q n={1} q="Czego dotyczy sprawa?"><div className="chips">{TYPES.map(([k, l]) => <button key={k} className="chip" aria-pressed={t === k} onClick={() => setT(t === k ? null : k)}>{l}</button>)}</div></Q>
      <Q n={2} q="Czy druga strona się zgadza?"><div className="chips">{AGREE.map(([l], i) => <button key={l} className="chip" aria-pressed={a === i} onClick={() => setA(a === i ? null : i)}>{l}</button>)}</div></Q>
      {mini || t === null ? null : fam(t) ? (
        <>
          <Q n={3} q="Czy macie wspólne małoletnie dzieci?"><div className="chips">{[['Tak', true], ['Nie', false]].map(([l, v]) => <button key={String(l)} className="chip" aria-pressed={kids === v} onClick={() => setKids(kids === v ? null : v as boolean)}>{l as string}</button>)}</div></Q>
          <Q n={4} q={t === 'rozwod' ? 'Czy chcesz od razu podzielić majątek?' : 'Czy chodzi o pierwsze ustalenie alimentów?'}><div className="chips">{(t === 'rozwod' ? ['Tak', 'Nie, osobno', 'Nie mamy wspólnego majątku'] : ['Tak, pierwszy raz', 'Nie, zmiana kwoty']).map((l, i) => <button key={l} className="chip" aria-pressed={prop === i} onClick={() => setProp(prop === i ? null : i)}>{l}</button>)}</div></Q>
        </>
      ) : (
        <>
          <Q n={3} q="Jaka jest mniej więcej wartość sporu?"><div className="chips">{VALUE.map(([l], i) => <button key={l} className="chip" aria-pressed={val === i} onClick={() => setVal(val === i ? null : i)}>{l}</button>)}</div></Q>
          <Q n={4} q="Czy biegnie jakiś termin?"><div className="chips">{[['Tak, mam pismo z terminem', true], ['Nie', false]].map(([l, v]) => <button key={String(l)} className="chip" aria-pressed={urgent === v} onClick={() => setUrgent(urgent === v ? null : v as boolean)}>{l as string}</button>)}</div></Q>
        </>
      )}
      <div className={`res${r ? '' : ' empty'}`} aria-live="polite">
        <span className="m">Wynik</span>
        {r ? <>
          <p className="sum">{zl(r.lo)} – {zl(r.hi)} zł</p>
          <p className="m" style={{ marginTop: 8 }}>w tym {zl(r.fee)} zł opłaty sądowej · czas {r.months} miesięcy · zwykle {r.hearings} {r.hearings === '1' ? 'rozprawa' : 'rozprawy'}</p>
          <div className="row" style={{ marginTop: 18 }}>
            {mini
              ? <a className="btn b-line" style={{ background: 'var(--paper)', color: 'var(--green)' }} href={href('/kalkulator/')}>Doprecyzuj w pełnym kalkulatorze</a>
              : <><a className="btn b-line" style={{ background: 'var(--paper)', color: 'var(--green)' }} href={href(`/kontakt/?sprawa=${t}&wynik=${encodeURIComponent(summary)}`)}>Zapisz wynik i umów rozmowę</a>
                <a className="btn b-line" href={`mailto:?subject=${encodeURIComponent('Wycena sprawy · Lipińska Kruk')}&body=${encodeURIComponent(summary + `\n\nPytania: ${MAIL}`)}`}>Wyślij mi na e-mail</a></>}
          </div>
        </> : <>
          <p className="sum" style={{ opacity: .35 }}>— zł</p>
          <p className="m" style={{ marginTop: 8 }}>Odpowiedz na {N - answered === N ? `${N} pytania` : `jeszcze ${N - answered} z ${N}`}, a pokażemy widełki: honorarium, opłatę sądową i czas.</p>
        </>}
      </div>
    </div>
  );
}
