import type { Metadata } from 'next';
import { ADDRESS, MAIL } from '@/lib/base';

export const metadata: Metadata = { title: 'Polityka prywatności', description: 'Jakie dane zbieramy, gdy wysyłasz pismo albo prosisz o rozmowę, i co z nimi robimy.' };

export default function Privacy() {
  return (
    <section className="page-head"><div className="wrap narrow legal">
      <h1>Polityka prywatności</h1>
      <p>Administratorem danych jest Lipińska Kruk Kancelaria Adwokacka, {ADDRESS}. W sprawie danych pisz na <a className="link" href={`mailto:${MAIL}`}>{MAIL}</a>.</p>
      <h2>Co zbieramy</h2>
      <p>Imię, telefon, e-mail, zdjęcie pisma i to, co napiszesz o sprawie. Tylko to, co wpiszesz albo wyślesz.</p>
      <h2>Po co</h2>
      <p>Żeby odpowiedzieć na Twoje pismo i umówić rozmowę. Wszystko jest objęte tajemnicą adwokacką, także jeśli nie zdecydujesz się na współpracę.</p>
      <h2>Jak długo</h2>
      <p>Jeśli nie podejmiemy współpracy, usuwamy dane i zdjęcia pism po 30 dniach. Akta spraw przechowujemy tak długo, jak wymagają przepisy o adwokaturze.</p>
      <h2>Ciasteczka</h2>
      <p>Strona zapamiętuje tylko wybrany język. Nie używamy analityki ani reklam.</p>
      <p className="quiet">To strona koncepcyjna, przygotowana przez Peers Collective.</p>
    </div></section>
  );
}
