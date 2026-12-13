import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Img } from '@/components/ui';
import { ADDRESS, HOURS, MAIL, PHONE, tel } from '@/lib/base';

export const metadata: Metadata = { title: 'Kontakt', description: 'Wyślij zdjęcie pisma albo umów pierwszą rozmowę. Wielopole 8, Kraków. Pierwsza rozmowa trwa 30 minut i nic nie kosztuje.' };

export default function Contact() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Wyślij nam swoje pismo</h1>
        <p className="lead">Zdjęcie z telefonu wystarczy. W dzień roboczy odpisujemy w ciągu 24 godzin. Jeśli trzeba, umówimy pierwszą rozmowę: 30 minut, w kancelarii, przez telefon albo online, bez opłat.</p>
      </div></section>
      <section className="sec"><div className="wrap contact-in">
        <ContactForm />
        <aside className="contact-side">
          <dl className="facts">
            <dt>Adres</dt><dd>{ADDRESS}<br />II piętro, winda, domofon „Kancelaria”</dd>
            <dt>Godziny</dt><dd>{HOURS}</dd>
            <dt>Telefon</dt><dd><a href={tel(PHONE)}>{PHONE}</a></dd>
            <dt>E-mail</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd>
          </dl>
          <Img n="p08" alt="Brama kamienicy przy ulicy Wielopole 8" />
          <p className="quiet">Druga strona sprawy nie dowie się o naszej rozmowie.</p>
        </aside>
      </div></section>
    </>
  );
}
