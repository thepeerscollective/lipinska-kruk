import { img } from '@/lib/base';

/** A heading typeset line by line: each line slides up from under its own baseline. */
export function Lines({ lines, as: Tag = 'h2', className = '' }: { lines: React.ReactNode[]; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  return <Tag className={`rv ${className}`}>{lines.map((l, i) => <span className="ln" key={i}><span>{l}</span></span>)}</Tag>;
}

export function Note({ label = 'Po ludzku', children, kind = '' }: { label?: string; children: React.ReactNode; kind?: '' | 'fn' | 'warn' }) {
  return <div className={`note wr rv ${kind}`}><span className="m">{label}</span>{children}</div>;
}

export function SecHead({ par, lines, children }: { par: string; lines: React.ReactNode[]; children?: React.ReactNode }) {
  return <div className="sec-head"><span className="par">{par}</span><Lines lines={lines} />{children}</div>;
}

export function Img({ n, alt, className = '', style }: { n: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return <div className={`ph ${className}`} style={style}><img src={img(n)} alt={alt} loading="lazy" /></div>;
}
