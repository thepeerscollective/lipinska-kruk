'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL, HOURS } from '@/lib/base';

const NAV = [
  ['2', 'Specjalizacje', '/specjalizacje/'],
  ['3', 'Koszty', '/kalkulator/'],
  ['5', 'Zespół', '/zespol/'],
  ['6', 'Sprawy', '/sprawy/'],
  ['7', 'Słownik', '/slownik/'],
  ['8', 'Kontakt', '/kontakt/'],
];
const PAGES: Record<string, number> = { '/': 1, '/specjalizacje/': 2, '/specjalizacje/rozwod/': 3, '/kalkulator/': 4, '/zespol/': 5, '/sprawy/': 6, '/slownik/': 7, '/kontakt/': 8 };

function usePath() {
  const p = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE ?? '';
  const s = p.startsWith(base) ? p.slice(base.length) || '/' : p;
  return s.endsWith('/') ? s : s + '/';
}

export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const page = PAGES[path] ?? 1;
  return (
    <>
      <div className="metabar"><div className="wrap">
        <span>Sygn. LK/2026 · Kraków, ul. Wielopole 8 · <b>str. {page}/8</b></span>
        <span className="r">Pierwsza rozmowa 30 min · bezpłatnie</span>
      </div></div>
      <header className={`nav${open ? ' open' : ''}`}>
        <div className="wrap">
          <a className="logo" href={href('/')} aria-label="Lipińska Kruk, strona główna"><b>Lipińska Kruk</b><span>KANCELARIA ADWOKACKA · SP.P.</span></a>
          <nav aria-label="Główna"><ul>
            {NAV.map(([n, l, h]) => <li key={h}><a href={href(h)} aria-current={path.startsWith(h) ? 'page' : undefined}><i>§</i>{l}</a></li>)}
          </ul></nav>
          <Lang />
        <a className="btn b-green" href={href('/kontakt/')}>Umów rozmowę</a>
          <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Zamknij' : 'Menu'}</button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo"><b>Lipińska Kruk</b></div>
            <span className="it">Prawo, napisane tak, żeby dało się je przeczytać.</span>
            <p className="m" style={{ marginTop: 28 }}>Kancelaria</p>
            <p style={{ marginTop: 6, lineHeight: 1.7 }}>{ADDRESS}<br />{HOURS}<br />{PHONE} · {MAIL}</p>
          </div>
          <ul><li><a href={href('/specjalizacje/')}>Specjalizacje</a></li><li><a href={href('/kalkulator/')}>Koszty</a></li><li><a href={href('/kalkulator/')}>Kalkulator</a></li></ul>
          <ul><li><a href={href('/zespol/')}>Zespół</a></li><li><a href={href('/sprawy/')}>Sprawy</a></li><li><a href={href('/slownik/')}>Słownik</a></li></ul>
          <ul><li><a href={href('/kontakt/')}>Kontakt</a></li><li><a href={href('/kontakt/#rodo')}>RODO</a></li><li><a href={href('/slownik/#mediacja')}>Informacja o mediacji</a></li></ul>
        </div>
        <div className="foot-bottom">ADW. ANNA LIPIŃSKA · ADW. MICHAŁ KRUK · IZBA ADWOKACKA W KRAKOWIE · NIP 000-000-00-00 · PROJEKT KONCEPCYJNY</div>
      </div>
    </footer>
  );
}

export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    // margin notes are clipped shut until they are written in, so we watch their column instead of the note itself
    const map = new Map<Element, Element[]>();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (map.get(e.target) ?? []).forEach(el => el.classList.add('in')); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll('.rv:not(.in)').forEach(el => { const t = el.classList.contains('wr') ? el.parentElement ?? el : el; map.set(t, [...(map.get(t) ?? []), el]); io.observe(t); });
    return () => io.disconnect();
  }, [path]);
  return null;
}
