import type { Metadata } from 'next';
import { ADDRESS, PHONE, MAIL } from '@/lib/base';
import { Img, Lines, Note, SecHead } from '@/components/ui';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = { title: 'Kontakt i pierwsza rozmowa' };

export default function Contact() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0 }}>
        <div className="doc">
          <div className="main"><span className="par">§ 8.</span><Lines as="h1" className="in h2" lines={['Pierwsza rozmowa.', <em key="e">30 minut, bez opłat.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Możesz przyjść, zadzwonić albo połączyć się online. Druga strona sprawy nie dowie się o naszej rozmowie.</Note></aside>
        </div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}>
        <div className="doc">
          <div className="main"><ContactForm /></div>
          <aside className="side">
            <Note>Oddzwaniamy w ciągu 4 godzin roboczych i proponujemy dwa terminy do wyboru.</Note>
            <Note label="Ważne" kind="warn">Jeśli sprawa jest pilna (np. biegnie termin 14 dni), zaznacz to. Przyjmiemy Cię tego samego lub następnego dnia.</Note>
            <Note label="Przypis" kind="fn">Rozmowa jest objęta tajemnicą adwokacką, nawet jeśli nie zdecydujesz się na współpracę.</Note>
          </aside>
        </div>
      </section>
      <section className="sec paper">
        <div className="doc">
          <div className="main" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 'clamp(20px,3vw,44px)', alignItems: 'start' }}>
            <div>
              <SecHead par="§ 8.1" lines={['Gdzie jesteśmy.']} />
              <dl style={{ display: 'grid', gridTemplateColumns: '110px 1fr', rowGap: 'clamp(12px,2.4vh,22px)' }}>
                <dt className="m">Adres</dt><dd><b style={{ fontWeight: 500 }}>{ADDRESS}</b><br /><span className="grey">II piętro, winda, domofon „Kancelaria”</span></dd>
                <dt className="m">Telefon</dt><dd><a className="ul" href="tel:+48122222222">{PHONE}</a><br /><span className="grey">pon–pt 9–18</span></dd>
                <dt className="m">E-mail</dt><dd><a className="ul" href={`mailto:${MAIL}`}>{MAIL}</a><br /><span className="grey">odpowiadamy w 1 dzień roboczy</span></dd>
              </dl>
            </div>
            <figure><Img n="p08" alt="Kamienica przy Wielopolu, wejście do kancelarii" style={{ height: 'clamp(200px,52vh,480px)' }} /><figcaption className="cap">P08 · kamienica przy Wielopolu, mosiężna tablica</figcaption></figure>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }} id="rodo"><Note label="RODO" kind="fn">Administratorem danych jest Lipińska Kruk sp.p. Dane z formularza służą tylko do umówienia rozmowy i są usuwane po 30 dniach, jeśli nie podejmiemy współpracy.</Note></aside>
        </div>
      </section>
    </>
  );
}
