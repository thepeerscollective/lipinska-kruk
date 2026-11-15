'use client';
import { useEffect, useState } from 'react';

type W = string | [string, string]; // plain chunk, or [legal, plain]
const CL: { k: string; src: string; legal: W[] }[] = [
  { k: 'Rozwód', src: 'Pozew o rozwód · art. 56 § 1 k.r.o.', legal: ['Wnoszę o ', ['rozwiązanie małżeństwa przez rozwód', 'zakończenie małżeństwa'], ' ', ['bez orzekania o winie', 'bez szukania winnego'], ', z uwagi na ', ['zupełny i trwały rozkład pożycia', 'to, że od dawna nie jesteście już parą'], '.'] },
  { k: 'Spadek', src: 'Oświadczenie przed notariuszem · art. 1012 k.c.', legal: ['Oświadczam, że ', ['przyjmuję spadek z dobrodziejstwem inwentarza', 'biorę spadek, ale długi spłacam tylko do jego wartości'], ' po ', ['spadkodawcy', 'zmarłym'], '.'] },
  { k: 'Umowa', src: 'Umowa najmu lokalu · § 9 ust. 2', legal: [['Wynajmujący', 'Właściciel'], ' może ', ['wypowiedzieć umowę ze skutkiem natychmiastowym', 'kazać Ci się wyprowadzić od razu'], ', jeżeli ', ['Najemca', 'Ty'], ' ', ['zalega z zapłatą czynszu za dwa pełne okresy płatności', 'nie zapłacisz za dwa miesiące'], '.'] },
  { k: 'Praca', src: 'Wypowiedzenie umowy o pracę · art. 30 § 4 k.p.', legal: [['Przyczyną wypowiedzenia', 'Powodem zwolnienia'], ' jest ', ['utrata zaufania do pracownika', 'ogólnik, który sąd często uznaje za za mało'], '. ', ['Przysługuje Panu odwołanie do sądu pracy', 'Możesz to zaskarżyć'], ' w terminie ', ['21 dni od doręczenia', '3 tygodni od dnia, w którym to dostałeś'], '.'] },
];

/** Hero: one real clause per practice area, flipped between legalese and plain Polish. The headline, shown working. */
export default function Clause() {
  const [i, setI] = useState(0);
  const [plain, setPlain] = useState(false);
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (touched) return; const t = setInterval(() => setPlain(p => { if (p) setI(x => (x + 1) % CL.length); return !p; }), 2600); return () => clearInterval(t); }, [touched]);
  const c = CL[i];
  const pick = (n: number) => { setTouched(true); setI(n); setPlain(false); };
  return (
    <figure className="clause" onMouseEnter={() => setTouched(true)}>
      <div className="ctabs" role="tablist" aria-label="Przykładowe pisma">
        {CL.map((x, n) => <button key={x.k} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => pick(n)}>{x.k}</button>)}
      </div>
      <div className="cpaper">
        <p className="m">{c.src}</p>
        <p className={`ctext${plain ? ' pl' : ''}`} aria-live="polite">
          {c.legal.map((w, n) => typeof w === 'string' ? <span key={n}>{w}</span> : <mark key={n}><span className="lg">{w[0]}</span><span className="pp">{w[1]}</span></mark>)}
        </p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <button className="cflip" onClick={() => { setTouched(true); setPlain(p => !p); }} aria-pressed={plain}>
        <span className={!plain ? 'on' : ''}>Jak w piśmie</span><i aria-hidden /><span className={plain ? 'on' : ''}>Po ludzku</span>
      </button>
      <figcaption className="cnote">Każde pismo dostajesz w obu wersjach.</figcaption>
      </div>
    </figure>
  );
}
