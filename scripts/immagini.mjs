// Foto e PDF ufficiali → src/assets e public. Uso: node scripts/immagini.mjs <cartella dei file originali> <copertina.png>
import sharp from 'sharp'; import fs from 'node:fs'; import { prodotti, officina, certificati, altriPdf } from '../src/data/prodotti.mjs';
const [, , R, COP] = process.argv; const out = 'public/img'; fs.mkdirSync(out, { recursive: true }); fs.mkdirSync('public/documenti', { recursive: true });
const misure = {};
const salva = async (img, nome, w) => { const b = await img.toBuffer({ resolveWithObject: true }); const L = [...new Set([Math.min(480, b.info.width), Math.min(w, b.info.width)])]; for (const l of L) await sharp(b.data).resize({ width: l }).webp({ quality: 82 }).toFile(`${out}/${nome}-${l}.webp`); misure[nome] = { w: b.info.width, h: b.info.height, L }; };
// Alcune foto hanno il bollino IP stampato accanto al prodotto: si tiene solo il prodotto.
const TAGLIO = { '2016_09_cabina-modulare-mb600-700.jpg': .56, '2016_09_cabina-modulare-m600-700.jpg': .56, '2016_09_armadio-modulare-m300.jpg': 1 };
const senzaBollino = async (f) => { const s = sharp(`${R}/${f}`).flatten({ background: '#fff' }), m = await s.metadata(), q = TAGLIO[f] ?? 1; return sharp(await s.extract({ left: 0, top: 0, width: Math.round(m.width * q), height: m.height }).png().toBuffer()); };
for (const p of prodotti) {
  for (const [i, f] of p.foto.entries()) await salva((await senzaBollino(f)).trim({ background: '#fff', threshold: 14 }), `${p.id}-${i}`, 1100);
  if (p.disegno) await salva(sharp(`${R}/${p.disegno}`).flatten({ background: '#fff' }).trim({ background: '#fff', threshold: 14 }), `${p.id}-disegno`, 1400);
}
for (const [n] of officina) await salva(sharp(`${R}/2016_09_quadri-distribuzione-apparecchiature-elettriche-cm-torino-${n}.jpg`), `officina-${n}`, 900);
for (const n of ['02', '04', '07', '10', '12']) await salva(sharp(`${R}/2016_09_quadri-distribuzione-apparecchiature-elettriche-cm-torino-${n}.jpg`), `officina-${n}`, 900);
await salva(sharp(`${R}/2016_09_personalizzazione-quadri-elettrici-CM.jpg`).trim({ background: '#fff', threshold: 14 }), 'su-misura', 780);
for (const c of certificati) await salva(sharp(`${R}/${c.pdf.replace('.pdf', '-1.png')}`), c.n.toLowerCase().replace(' ', '-'), 700);
const cop = sharp(COP); await salva(cop.clone().extract({ left: 0, top: 150, width: 2480, height: 2190 }), 'gamma', 2000);
await sharp(COP).extract({ left: 0, top: 500, width: 2480, height: 1302 }).resize(1200, 630).jpeg({ quality: 84 }).toFile(`${out}/condivisione.jpg`);
const pdf = new Set([...prodotti.map((p) => p.pdf), ...certificati.map((c) => c.pdf), ...altriPdf.map((a) => a[1])]); const peso = {};
for (const f of pdf) { fs.copyFileSync(`${R}/${f}`, `public/documenti/${f}`); peso[f] = fs.statSync(`${R}/${f}`).size; }
fs.writeFileSync('src/data/misure.json', JSON.stringify({ img: misure, pdf: peso }));
