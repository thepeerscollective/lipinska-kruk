'use client';
import { useEffect, useRef, useState } from 'react';
import { href } from '@/lib/base';

const SENT = [
  { t: 'Sąd nakazuje pozwanemu, aby zapłacił powodowi kwotę 4 870,00 zł wraz z ustawowymi odsetkami za opóźnienie', f: 'Ktoś twierdzi, że jesteś mu winien 4 870 zł. Sąd na razie mu uwierzył, bez sprawdzania.' },
  { t: 'w terminie dwóch tygodni od doręczenia niniejszego nakazu albo wniósł w tymże terminie sprzeciw do tutejszego Sądu.', f: 'To najważniejsze zdanie. Masz 14 dni od dnia, w którym odebrałeś list. Liczymy je dla Ciebie obok.' },
  { t: 'Sprzeciw należy wnieść na urzędowym formularzu, w przeciwnym wypadku zostanie on odrzucony.', f: 'Formularz pobierzesz u nas. Wypełnimy go z Tobą w 20 minut, w kancelarii albo przez telefon.' },
  { t: 'W razie niewniesienia sprzeciwu nakaz uprawomocni się i będzie podstawą do wszczęcia egzekucji komorniczej.', f: 'Jeśli nic nie zrobisz, za kilka tygodni może przyjść komornik. Sprzeciw zatrzymuje to od razu.' },
];
const SUP = ['¹', '²', '³', '⁴'];
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const fmt = (d: Date) => `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;

/** The court-letter translator: a real-looking payment order, every sentence footnoted in plain Polish, and the deadline counted for you. */
export default function Letter() {
  const [on, setOn] = useState(1);
  const [dates, setDates] = useState<{ got: Date; due: Date; left: number } | null>(null);
  const [file, setFile] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const got = new Date(t); got.setDate(t.getDate() - 8);
    const due = new Date(got); due.setDate(got.getDate() + 14);
    setDates({ got, due, left: Math.round((due.getTime() - t.getTime()) / 864e5) });
  }, []);
  const pickFile = (f?: File) => { if (!f) return; setBusy(true); setFile(f.name); setTimeout(() => { setBusy(false); setOn(1); }, 1400); };

  return (
    <div className="doc">
      <div className="main">
        <span className="par">§ 8.</span>
        <h2 className="rv" style={{ margin: '10px 0 clamp(14px,2.6vh,28px)' }}><span className="ln"><span>Dostałeś pismo z sądu?</span></span><span className="ln"><span><em>Zrób mu zdjęcie.</em></span></span></h2>
        <article className="letter" aria-label="Przykładowe pismo: nakaz zapłaty">
          <p className="m" style={{ fontSize: 9, marginBottom: 8 }}>Sąd Rejonowy dla Krakowa-Podgórza · I Wydział Cywilny · Sygn. I Nc 1184/26</p>
          <h4>NAKAZ ZAPŁATY</h4>
          <p className="sub">W POSTĘPOWANIU UPOMINAWCZYM</p>
          {SENT.map((s, i) => (
            <p key={i} className={`s${on === i ? ' on' : ''}`} tabIndex={0} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              {s.t}<sup>{SUP[i]}</sup>
            </p>
          ))}
          <div className="sig"><span className="m" style={{ fontSize: 9 }}>Sędzia · podpis nieczytelny</span><span className="m" style={{ fontSize: 9 }}>{file ? `Wersja pokazowa · ${file}` : 'Najedź na zdanie, żeby zobaczyć, co znaczy'}</span></div>
        </article>
      </div>
      <aside className="side" aria-live="polite">
        <div className="count">
          <span className="m">Rozpoznano: nakaz zapłaty · doręczono {dates ? fmt(dates.got) : '…'}</span>
          <div className="big"><b>{dates ? dates.left : 6}</b><span>{dates && dates.left === 1 ? 'dzień' : 'dni'}</span></div>
          <p>na sprzeciw. Termin mija {dates ? `${dates.due.getDate()} ${MONTHS[dates.due.getMonth()]}` : '…'} o północy.</p>
        </div>
        <div className="note fnote" key={on}>
          <span className="m">Przypis {SUP[on]}</span>{busy ? 'Czytam Twoje pismo…' : SENT[on].f}
        </div>
        <label className="drop">
          <input ref={inp} type="file" accept="image/*,application/pdf" hidden onChange={e => pickFile(e.target.files?.[0])} />
          <b>{busy ? 'Rozpoznaję…' : '+  Zrób zdjęcie swojego pisma'}</b>
          <small>JPG, PDF · usuwamy po 24 h · adwokat oddzwania tylko, jeśli o to poprosisz</small>
        </label>
        <a className="ul" href={href('/kontakt/?pilne=1')} style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>Termin biegnie? Przyjmiemy Cię jutro →</a>
      </aside>
    </div>
  );
}
