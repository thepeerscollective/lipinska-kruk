import { href } from '@/lib/base';

export default function NotFound() {
  return (
    <section className="page-head"><div className="wrap narrow">
      <h1>Tego pisma nie ma w aktach.</h1>
      <p className="lead">Link jest stary albo ma literówkę.</p>
      <div className="row"><a className="btn b-ink" href={href('/')}>Strona główna</a></div>
    </div></section>
  );
}
