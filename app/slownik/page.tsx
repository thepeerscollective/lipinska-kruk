import type { Metadata } from 'next';
import Glossary from '@/components/Glossary';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Słownik z prawniczego na ludzki', description: 'Słowa z pism sądowych przetłumaczone na zwykły polski: doręczenie, sprzeciw, tytuł wykonawczy, zachowek i inne.' };

export default function Dict() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Słownik z prawniczego na ludzki</h1>
        <p className="lead">Słowa, o które klienci pytają najczęściej, kiedy kładą pismo na biurku. Skreślamy je i piszemy obok, co znaczą.</p>
      </div></section>
      <section className="sec gl-sec"><div className="wrap">
        <Glossary />
        <p className="gl-more">Nie ma tu Twojego słowa? <a className="link" href={href('/kontakt/')}>Wyślij nam zdjęcie pisma</a>, przetłumaczymy całe.</p>
      </div></section>
    </>
  );
}
