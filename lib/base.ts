export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;

export const ADDRESS = 'ul. Wielopole 8 / 4, 31-072 Kraków';
export const HOURS = 'pon–pt 9–18, inne godziny po umówieniu';
export const PHONE = '+48 12 222 22 22';
export const MAIL = 'biuro@lipinskakruk.pl';
