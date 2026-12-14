'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ADDRESS, HOURS, MAIL, PHONE, href, tel } from '@/lib/base';

const NAV: [string, string][] = [['/sprawy/', 'Sprawy, które prowadzimy'], ['/slownik/', 'Słownik'], ['/zespol/', 'Zespół'], ['/kontakt/', 'Kontakt']];

export function Header() {
  const path = usePathname() ?? '';
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={`nav${open ? ' open' : ''}`}><div className="wrap">
      <a className="logo" href={href('/')} aria-label="Lipińska Kruk, strona główna"><b>Lipińska Kruk</b><span>kancelaria adwokacka</span></a>
      <nav aria-label="Główna"><ul>{NAV.map(([p, l]) => <li key={p}><a href={href(p)} aria-current={path.startsWith(p.slice(0, -1)) ? 'page' : undefined}>{l}</a></li>)}</ul></nav>
      <Lang />
      <a className="btn b-ink" href={href('/kontakt/')}>Wyślij pismo</a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
    </div></header>
  );
}

export function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <div className="foot-grid">
        <div><p className="logo"><b>Lipińska Kruk</b><span>kancelaria adwokacka</span></p>
          <p>{ADDRESS}<br />{HOURS}<br /><a href={tel(PHONE)}>{PHONE}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p></div>
        <ul><li><a href={href('/sprawy/')}>Sprawy, które prowadzimy</a></li><li><a href={href('/slownik/')}>Słownik z prawniczego na ludzki</a></li><li><a href={href('/zespol/')}>Zespół</a></li><li><a href={href('/kontakt/')}>Kontakt</a></li><li><a href={href('/polityka-prywatnosci/')}>Polityka prywatności</a></li></ul>
        <p className="foot-small">Adw. Anna Lipińska i adw. Michał Kruk są członkami Izby Adwokackiej w Krakowie. Wszystko, co nam powiesz, jest objęte tajemnicą adwokacką, także gdy nie zdecydujesz się na współpracę.</p>
      </div>
      <p className="foot-bottom">© {new Date().getFullYear()}, koncept: peers collective</p>
    </div></footer>
  );
}
