import misure from './data/misure.json';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => base + p;
export const ANTEPRIMA = process.env.ANTEPRIMA === '1';
export const img = (n: string) => { const m = (misure.img as any)[n]; return { ...m, src: u(`/img/${n}-${m.L.at(-1)}.webp`), srcset: m.L.map((l: number) => `${u(`/img/${n}-${l}.webp`)} ${l}w`).join(', ') }; };
export const mb = (f: string) => { const b = (misure.pdf as any)[f]; return b > 1e6 ? `${(b / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.round(b / 1e3)} KB`; };
export const doc = (f: string) => u(`/documenti/${f}`);
