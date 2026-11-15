import { href } from '@/lib/base';
export default function NotFound() {
  return (
    <section className="hero"><div className="doc"><div className="main">
      <span className="par">§ 404.</span>
      <h1 style={{ margin: '14px 0 24px' }}>Tej strony<br /><em>nie ma w aktach.</em></h1>
      <div className="row"><a className="btn b-green" href={href('/')}>Wróć na stronę główną</a></div>
    </div><aside className="side" style={{ justifyContent: 'center' }}><div className="note"><span className="m">Po ludzku</span>Link jest stary albo ma literówkę. Spis treści jest na stronie głównej.</div></aside></div></section>
  );
}
