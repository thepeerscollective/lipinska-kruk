import type { Metadata } from 'next';
import { Lines, Note, SecHead } from '@/components/ui';
import Calculator from '@/components/Calculator';

export const metadata: Metadata = { title: 'Ile kosztuje Twoja sprawa' };

export default function Calc() {
  return (
    <>
      <section className="sec" style={{ borderTop: 0 }}>
        <div className="doc">
          <div className="main"><span className="par">§ 3.</span><Lines as="h1" className="in h2" lines={['Ile kosztuje', <em key="e">Twoja sprawa.</em>]} /></div>
          <aside className="side" style={{ justifyContent: 'flex-end' }}><Note>Kalkulator daje widełki. Dokładną cenę podajemy po rozmowie, na piśmie, zanim cokolwiek podpiszesz.</Note></aside>
        </div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}>
        <div className="wrap"><Calculator /></div>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginTop: 'clamp(16px,3vh,28px)' }}>
          <Note>Pytamy o zgodę drugiej strony, bo to najbardziej wpływa na cenę. Sprawa bez sporu to zwykle jedna rozprawa.</Note>
          <Note>Dzieci oznaczają, że sąd musi ustalić kontakty i alimenty. To więcej pracy, ale nie zawsze więcej rozpraw.</Note>
          <Note>Podział majątku w osobnej sprawie zwykle przyspiesza sam rozwód.</Note>
          <Note label="Zastrzeżenie" kind="warn">Widełki, nie obietnica. Ostateczna cena jest w umowie i się nie zmienia.</Note>
        </div>
      </section>
      <section className="sec paper">
        <div className="doc"><div className="main">
          <SecHead par="§ 3.1" lines={['Trzy sposoby rozliczenia.']} />
          <div className="three">
            <div><h3>Ryczałt</h3><p className="grey" style={{ marginTop: 6 }}>Jedna kwota za całą sprawę. Najczęściej wybierany.</p></div>
            <div><h3>Stawka godzinowa</h3><p className="grey" style={{ marginTop: 6 }}>350 zł / h, z raportem co miesiąc. Dla spraw nieprzewidywalnych.</p></div>
            <div><h3>Premia za wynik</h3><p className="grey" style={{ marginTop: 6 }}>Niższy ryczałt + procent od wygranej. Tylko w sprawach o pieniądze.</p></div>
          </div>
        </div></div>
      </section>
    </>
  );
}
