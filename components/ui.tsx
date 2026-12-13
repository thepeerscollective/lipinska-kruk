import { img } from '@/lib/base';

export function Img({ n, alt, className = '', eager }: { n: string; alt: string; className?: string; eager?: boolean }) {
  return <figure className={`ph ${className}`}><img src={img(n)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" /></figure>;
}
