import type { Metadata } from 'next';
import { href } from '@/lib/base';
import { Img, Lines, Note, SecHead } from '@/components/ui';
import Todo from '@/components/Todo';

export const metadata: Metadata = { title: 'Rozwód, krok po kroku' };

const TL = [
  ['Tydzień 1', 'Rozmowa i plan', 'Ustalamy, czy z orzekaniem o winie, co z dziećmi i majątkiem.', 'Wina ma znaczenie głównie dla alimentów między małżonkami. Rzadko warto o nią walczyć.'],
  ['Tydzień 2–3', 'Pozew', 'Piszemy pozew, ty go czytasz i zatwierdzasz. Składamy w sądzie okręgowym.', 'Pozew to pismo, w którym prosimy sąd o rozwód. Ma zwykle 6–10 stron.'],
  ['Miesiąc 1–3', 'Odpowiedź drugiej strony', 'Sąd wysyła pozew małżonkowi. Ma 14–30 dni na odpowiedź.', 'Jeśli druga strona się zgadza, sprawa idzie szybko. Jeśli nie, potrwa dłużej.'],
  ['Miesiąc 3–6', 'Rozprawa', 'Jedna rozprawa, około godziny. Idziemy razem, siedzimy obok siebie.', 'Na rozprawie sąd pyta o przyczyny rozpadu i o dzieci. Przygotujemy Cię do każdego pytania.'],
  ['Po 14 dniach', 'Wyrok prawomocny', 'Odpis wyroku zanosisz do USC. Wracasz do nazwiska, jeśli chcesz, w ciągu 3 miesięcy.', 'Prawomocny znaczy: nie da się już odwołać.'],
];
const PRICES = [['Bez orzekania o winie, bez sporu o dzieci', '3 500 zł'], ['Bez orzekania o winie, z ustaleniem kontaktów i alimentów', '5 500 zł'], ['Z orzekaniem o winie', 'od 9 000 zł'], ['Podział majątku (osobna sprawa)', 'od 6 000 zł'], ['Opłata sądowa (płacisz sądowi)', '600 zł']];
const QA = [
  ['Czy muszę iść na rozprawę?', 'Tak, na pierwszą. Sąd musi Cię wysłuchać osobiście. Idziemy razem.'],
  ['Czy mogę się rozwieść, jeśli mąż się nie zgadza?', 'Tak, jeśli rozpad jest zupełny i trwały. Brak zgody wydłuża sprawę, ale jej nie blokuje.'],
  ['Co z mieszkaniem na kredyt?', 'Kredyt nie znika z rozwodem. Ustalamy, kto spłaca, w osobnej sprawie albo ugodzie.'],
  ['Czy dzieci będą przesłuchiwane?', 'Bardzo rzadko i nigdy na sali rozpraw. Sąd unika tego, jak może.'],
];

export default function Divorce() {
  return (
    <>
      <section className="hero">
        <div className="doc">
          <div className="main">
            <p className="m"><a href={href('/specjalizacje/')}>Specjalizacje</a>  /  Rozwody i sprawy rodzinne</p>
            <span className="par" style={{ marginTop: 'clamp(12px,2.4vh,24px)' }}>§ 2.1</span>
            <Lines as="h1" className="in" lines={['Rozwód,', <em key="e">krok po kroku.</em>]} />
            <p className="lead">Rozwód to jedna z najtrudniejszych decyzji. Naszą pracą jest, żeby procedura nie dokładała Ci stresu. Mówimy, co się wydarzy, kiedy i ile to kosztuje.</p>
            <div className="row"><a className="btn b-green" href={href('/kontakt/?sprawa=rodzina')}>Umów rozmowę o rozwodzie</a></div>
          </div>
          <aside className="side">
            <Img n="p04" alt="Dwie filiżanki kawy na stole w kancelarii, dokumenty, poranne światło" style={{ flex: 1, minHeight: 140 }} />
            <p className="cap" style={{ marginTop: -6 }}>P04 · dwie filiżanki, poranne światło</p>
            <div className="note wr in"><span className="m">Po ludzku</span>Pierwsza rozmowa może odbyć się bez drugiej strony i bez jej wiedzy. Wszystko jest objęte tajemnicą.</div>
          </aside>
        </div>
      </section>

      <section className="sec">
        <div className="doc"><div className="main"><SecHead par="§ 2.1.1" lines={['Jak wygląda sprawa.']} /></div></div>
        <div style={{ padding: '0 var(--pad)', maxWidth: 1440, margin: '0 auto' }}>
          {TL.map(([w, t, d, n]) => (
            <div className="spec" key={t} style={{ borderTopColor: 'var(--line)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 16, padding: 'clamp(10px,2vh,20px) 0', alignItems: 'baseline' }}>
                <span className="m">{w}</span><div><h3>{t}</h3><p className="grey" style={{ marginTop: 4 }}>{d}</p></div>
              </div>
              <div className="side" style={{ justifyContent: 'center' }}><div className="note wr rv"><span className="m">Po ludzku</span>{n}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec paper">
        <div className="doc">
          <div className="main"><SecHead par="§ 2.1.2" lines={['Co przynieść.']} /><Todo /></div>
          <aside className="side" style={{ justifyContent: 'center' }}><Note>Nie masz wszystkiego? Przyjdź z tym, co masz. Brakujące dokumenty zamówimy w Twoim imieniu.</Note></aside>
        </div>
      </section>

      <section className="sec">
        <div className="doc">
          <div className="main">
            <SecHead par="§ 2.1.3" lines={['Ile kosztuje rozwód.']} />
            <div className="bill" style={{ background: 'transparent', padding: 0 }}><table><tbody>
              {PRICES.map(([k, v]) => <tr key={k}><td>{k}</td><td className="v">{v}</td></tr>)}
            </tbody></table></div>
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}>
            <Note>Ceny są ryczałtowe i obejmują całą sprawę w pierwszej instancji. Apelacja to osobna umowa.</Note>
            <a className="btn b-line" href={href('/kalkulator/')} style={{ alignSelf: 'flex-start' }}>Policz swój przypadek</a>
          </aside>
        </div>
      </section>

      <section className="sec paper">
        <div className="doc">
          <div className="main"><SecHead par="§ 2.1.4" lines={['Pytania, które słyszymy najczęściej.']} />
            {QA.map(([q, a], i) => <details className="qa" key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <aside className="side" style={{ justifyContent: 'center' }}><Note>Masz pytanie, którego tu nie ma? Napisz. Odpowiadamy w ciągu jednego dnia roboczego, bez zobowiązań.</Note></aside>
        </div>
      </section>
    </>
  );
}
