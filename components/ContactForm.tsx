'use client';
import { useEffect, useRef, useState } from 'react';
import { AREAS } from '@/lib/data';
import { href } from '@/lib/base';

/** Send a photo of the letter. Nothing to sign, an answer within one working day. */
export default function ContactForm() {
  const [files, setFiles] = useState<string[]>([]);
  const [area, setArea] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mail, setMail] = useState('');
  const [note, setNote] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [ok, setOk] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  useEffect(() => { const s = new URLSearchParams(location.search).get('sprawa'); if (s && AREAS.some(a => a.slug === s)) setArea(s); }, []);
  const reach = phone.replace(/\D/g, '').length >= 9 || /.+@.+\..+/.test(mail);
  const missing = [!name.trim() && 'imię', !reach && 'telefon albo e-mail', !(files.length || note.trim()) && 'zdjęcie pisma albo kilka zdań o sprawie', !ok && 'zgodę na kontakt'].filter(Boolean) as string[];
  if (sent) return (
    <div className="sent" aria-live="polite">
      <h2>Dostaliśmy. Odpiszemy w ciągu 24 godzin w dzień roboczy.</h2>
      <p className="lead">Napiszemy, co to za pismo, ile masz czasu i czy potrzebujesz adwokata. Za tę odpowiedź nic nie płacisz.</p>
      {urgent && <p>Zaznaczono, że termin już biegnie, więc zadzwonimy jeszcze dziś.</p>}
      <div className="row"><button type="button" className="btn b-line" onClick={() => setSent(false)}>Popraw coś</button><a className="link" href={href('/')}>Strona główna</a></div>
    </div>
  );
  return (
    <form className="form" noValidate onSubmit={e => { e.preventDefault(); setTried(true); if (!missing.length) setSent(true); }}>
      <div className="drop" onClick={() => inp.current?.click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); setFiles([...e.dataTransfer.files].map(f => f.name)); }}>
        <input ref={inp} type="file" accept="image/*,application/pdf" multiple hidden onChange={e => setFiles([...(e.target.files ?? [])].map(f => f.name))} />
        {files.length ? <p><b>Dodano:</b> {files.join(', ')}</p> : <p><b>Zdjęcie pisma</b>Kliknij albo przeciągnij tu zdjęcie lub PDF. Wystarczy telefon, byle było widać pierwszą stronę i datę.</p>}
      </div>
      <fieldset><legend>Czego dotyczy pismo?</legend>
        <div className="chips">{AREAS.map(a => <button key={a.slug} type="button" aria-pressed={area === a.slug} onClick={() => setArea(area === a.slug ? '' : a.slug)}>{a.title}</button>)}</div>
      </fieldset>
      <div className="two">
        <label className="field"><span>Imię</span><input value={name} onChange={e => setName(e.target.value)} placeholder="np. Ewa" autoComplete="given-name" /></label>
        <label className="field"><span>Telefon</span><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="np. 600 100 200" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label className="field"><span>E-mail (jeśli wolisz odpowiedź na piśmie)</span><input value={mail} onChange={e => setMail(e.target.value)} placeholder="np. ewa@poczta.pl" inputMode="email" autoComplete="email" /></label>
      <label className="field"><span>Kilka zdań o sprawie (nieobowiązkowe, jeśli wysyłasz zdjęcie)</span><textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="np. list odebrany 3 grudnia, nie wiem, o jaki dług chodzi" /></label>
      <label className="check"><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /><span>Termin już biegnie, sprawa jest pilna</span></label>
      <label className="check"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} /><span>Zgadzam się na kontakt w tej sprawie. Szczegóły w <a className="link" href={href('/polityka-prywatnosci/')}>polityce prywatności</a>.</span></label>
      {tried && missing.length > 0 && <p className="miss" role="alert">Brakuje jeszcze: {missing.join(', ')}.</p>}
      <button className="btn b-ink" type="submit">Wyślij</button>
    </form>
  );
}
