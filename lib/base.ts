export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;

export const ADDRESS = 'ul. Wielopole 8 / 4, 31-072 Kraków';
export const HOURS = 'pon–pt 9–18, inne godziny po umówieniu';
export const PHONE = '+48 12 222 22 22';
export const MAIL = 'biuro@lipinskakruk.pl';
export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;
/** Inline in <head>: hides the page for a moment on EN visits so Polish never flashes. */
export const LANG_BOOT = `try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||(q!=='pl'&&localStorage.getItem('lk-lang')==='en')){document.documentElement.classList.add('tr');document.documentElement.lang='en';setTimeout(function(){document.documentElement.classList.remove('tr')},1500)}}catch(e){}`;
