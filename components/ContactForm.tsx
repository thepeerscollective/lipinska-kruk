'use client';
import { useEffect, useState } from 'react';

const TOPICS: [string, string][] = [['rodzina', 'Rozwód / rodzina'], ['spadki', 'Spadek'], ['praca', 'Praca'], ['umowy', 'Umowa / mieszkanie'], ['kredyty', 'Kredyt / dług'], ['inne', 'Inne']];
const MAP: Record<string, string> = { rozwod: 'rodzina', alimenty: 'rodzina', spadek: 'spadki', umowa: 'umowy', kredyt: 'kredyty' };
const HOW = ['W kancelarii', 'Telefonicznie', 'Online (wideo)'];

/** The request for a first talk. Two minutes, nothing to sign. */
export default function ContactForm() {
  const [topic, setTopic] = useState('');
  const [how, setHow] = useState<number | null>(null);
  const [urgent, setUrgent] = useState(false);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const s = p.get('sprawa'); if (s) setTopic(MAP[s] ?? s);
    if (p.get('pilne')) setUrgent(true);
    const w = p.get('wynik'); if (w) setNote(`Wynik z kalkulatora: ${w}`);
  }, []);
  if (sent) return (
    <div className="bill" style={{ padding: 'clamp(20px,4vh,40px)' }}>
      <p className="m">Wniosek przyjęty</p>
      <h2 style={{ margin: '10px 0 14px' }}>Dziękujemy. <em>Oddzwonimy w ciągu 4 godzin.</em></h2>
      <p>Zaproponujemy dwa terminy do wyboru{urgent ? ', w tym jutrzejszy' : ''}. {how !== null && HOW[how] === 'Online (wideo)' ? 'Link do rozmowy wyślemy SMS-em.' : ''}</p>
    </div>
  );
  return (
    <form className="bill" onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: 'grid', gap: 'clamp(14px,2.6vh,24px)' }}>
      <div><h2 className="h3">Wniosek o rozmowę</h2><p className="m" style={{ marginTop: 6 }}>Wypełniasz w 2 minuty · nic nie podpisujesz</p></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="field"><label htmlFor="n">Imię i nazwisko</label><input id="n" className="input" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="t">Telefon</label><input id="t" className="input" type="tel" required autoComplete="tel" /></div>
      </div>
      <div className="field"><label htmlFor="e">E-mail</label><input id="e" className="input" type="email" autoComplete="email" /></div>
      <div className="field"><span className="lbl">Czego dotyczy sprawa?</span><div className="chips">{TOPICS.map(([k, l]) => <button type="button" key={k} className="chip" aria-pressed={topic === k} onClick={() => setTopic(topic === k ? '' : k)}>{l}</button>)}</div></div>
      <div className="field"><span className="lbl">Jak chcesz rozmawiać?</span><div className="chips">{HOW.map((l, i) => <button type="button" key={l} className="chip" aria-pressed={how === i} onClick={() => setHow(how === i ? null : i)}>{l}</button>)}</div></div>
      <div className="field"><label htmlFor="d">Kilka zdań o sprawie (opcjonalnie)</label><textarea id="d" className="input" rows={3} placeholder="np. „Dostałem wypowiedzenie 10 dni temu, nie podali przyczyny”" value={note} onChange={e => setNote(e.target.value)} /></div>
      <label className="check"><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} />Sprawa jest pilna, biegnie termin</label>
      <label className="check"><input type="checkbox" required />Zgadzam się na kontakt w sprawie rozmowy. Dane przetwarzamy tylko w tym celu.</label>
      <div><button className="btn b-green" type="submit">Wyślij wniosek</button></div>
    </form>
  );
}
