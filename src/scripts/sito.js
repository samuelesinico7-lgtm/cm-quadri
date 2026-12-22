const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const base = document.body.dataset.base, calmo = matchMedia('(prefers-reduced-motion: reduce)');
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };

/* menu telefono */
const hamb = $('.hamb'), menu = $('.menu');
const apri = (v) => { hamb.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('menu-aperto', v); };
hamb.addEventListener('click', () => apri(hamb.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && hamb.getAttribute('aria-expanded') === 'true') { apri(false); hamb.focus(); } });
matchMedia('(min-width: 60rem)').addEventListener('change', () => apri(false));

/* lista per il preventivo, salvata sul dispositivo */
const CH = 'cm-lista'; let lista = [];
const leggi = () => { try { const x = JSON.parse(localStorage.getItem(CH) ?? '[]'); lista = Array.isArray(x) ? x.filter((v) => v && typeof v.art === 'string' && v.q > 0) : []; } catch { lista = []; } };
const salva = () => { try { localStorage.setItem(CH, JSON.stringify(lista)); } catch {} mostra(); };
const dial = $('.lista'), voci = $('[data-voci]');
const testo = () => lista.map((v) => `${v.q} x ${v.art} (${v.serie}${v.mis ? `, ${v.mis}` : ''})`).join('\n');
const mostra = () => {
  $('[data-conta]').textContent = lista.reduce((s, v) => s + v.q, 0);
  $('[data-vuota]').hidden = lista.length > 0; $('[data-fine]').hidden = !lista.length;
  voci.replaceChildren(...lista.map((v, i) => {
    const q = el('input', { type: 'number', min: 1, max: 9999, value: v.q, inputMode: 'numeric', ariaLabel: `Quantità di ${v.art}` });
    q.addEventListener('change', () => { v.q = Math.min(9999, Math.max(1, Math.round(+q.value) || 1)); salva(); });
    const t = el('button', { type: 'button', textContent: 'Togli', ariaLabel: `Togli ${v.art}` });
    t.addEventListener('click', () => { lista.splice(i, 1); salva(); (voci.querySelector('button') ?? $('.chiudi')).focus(); });
    return el('li', {}, el('div', {}, el('b', { textContent: v.art }), el('span', { textContent: [v.serie, v.mis].filter(Boolean).join(', ') })), q, t);
  }));
  $('[data-invia]').href = `mailto:${document.body.dataset.email}?subject=${encodeURIComponent('Richiesta di preventivo')}&body=${encodeURIComponent(`Buongiorno,\nvorrei un preventivo per questi articoli:\n\n${testo()}\n\nAzienda:\nTelefono:\n`)}`;
};
let fine; const dillo = (t) => { const a = $('.annuncio'); a.textContent = t; a.classList.add('su'); clearTimeout(fine); fine = setTimeout(() => a.classList.remove('su'), 2600); };
const aggiungi = (d) => { leggi(); const c = lista.find((v) => v.art === d.art); if (c) c.q++; else lista.push({ art: d.art, serie: d.serie, mis: d.mis, q: 1 }); salva(); dillo(`${d.art} aggiunto alla lista`); };
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-agg]'); if (b) aggiungi(b.dataset); if (e.target.closest?.('[data-apri-lista]')) { leggi(); mostra(); dial.showModal(); } if (e.target === dial) dial.close(); });
$('[data-copia]').addEventListener('click', async () => { try { await navigator.clipboard.writeText(testo()); dillo('Lista copiata'); } catch { dillo('Copia non riuscita: usate l’e-mail'); } });
addEventListener('storage', (e) => { if (e.key === CH) { leggi(); mostra(); } }); leggi(); mostra();

/* cerca-misura */
const box = $('[data-misura]');
if (box) {
  const art = JSON.parse($('[data-articoli]', box).textContent), f = $('.campi', box), g = (s) => $(`[data-${s}]`, box), esito = g('esito');
  let ora = null, raf = 0;
  const attr = (n, o) => { for (const k in o) n.setAttribute(k, o[k]); };
  const disegna = (s, a) => {
    const { b, h, p, y } = s, x = 330, d = p * .42, t = -y - h, c = a.colore ?? (a.rack ? '#262b2d' : '#e9ece9');
    attr(g('fronte'), { x, y: t, width: b, height: h, fill: c, rx: a.poli ? 22 : 4 });
    g('tetto').setAttribute('d', `M${x} ${t}l${d} ${-d * .55}h${b}l${-d} ${d * .55}z`); g('fianco').setAttribute('d', `M${x + b} ${t}l${d} ${-d * .55}v${h}l${-d} ${d * .55}z`);
    g('tetto').setAttribute('fill', a.rack ? '#3a4144' : a.colore ? '#d6d3b9' : '#f6f7f6'); g('fianco').setAttribute('fill', a.rack ? '#15191a' : a.colore ? '#aba88d' : '#aeb5b1');
    const m = Math.min(70, b * .14); attr(g('vetro'), { x: x + m, y: t + m, width: Math.max(0, b - 2 * m), height: Math.max(0, h - 2 * m), rx: 8, class: a.vetro ? 'vetro si' : 'vetro' });
    attr(g('anta'), { x1: x + b / 2, x2: x + b / 2, y1: t, y2: t + h, opacity: a.doppia ? 1 : 0 });
    attr(g('serr'), { x: x + (a.doppia ? b / 2 + 14 : b - Math.min(52, m)), y: t + h / 2 - 42, width: 30, height: 84, rx: 4 });
    g('qb').setAttribute('d', `M${x} ${t + h + 40}v90M${x + b} ${t + h + 40}v90M${x} ${t + h + 95}h${b}`);
    g('qh').setAttribute('d', `M${x - 40} ${t}h-90M${x - 40} ${t + h}h-90M${x - 95} ${t}v${h}`);
    g('qp').setAttribute('d', `M${x + b + 28} ${t + h + 14}l${d} ${-d * .55}`);
    attr(g('tb'), { x: x + b / 2, y: t + h + 218 }); attr(g('th'), { x: x - 125, y: t + h / 2 + 38 }); attr(g('tp'), { x: x + b + d + 45, y: t + h - d * .4 + 38 });
    g('tb').textContent = Math.round(b); g('th').textContent = Math.round(h); g('tp').textContent = Math.round(p);
  };
  const verso = (a) => {
    const z = { b: a.b, h: a.h, p: a.p, y: a.terra ? 0 : Math.max(260, 1500 - a.h / 2) }; cancelAnimationFrame(raf);
    if (!ora || calmo.matches) { ora = z; return disegna(z, a); }
    const da = { ...ora }, t0 = performance.now();
    const passo = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 380)), e = 1 - (1 - k) ** 4; ora = {}; for (const n in z) ora[n] = da[n] + (z[n] - da[n]) * e; disegna(ora, a); if (k < 1) raf = requestAnimationFrame(passo); };
    raf = requestAnimationFrame(passo);
  };
  const mis = (a) => `${a.b}×${a.h}×${a.p} mm`;
  const riga = (a) => { const b = el('button', { type: 'button', className: 'agg', textContent: '+', ariaLabel: `Aggiungi ${a.art} alla lista` }); Object.assign(b.dataset, { agg: '', art: a.art, serie: a.serie, mis: mis(a) }); return el('li', {}, el('a', { href: `${base}/prodotti/${a.id}/` }, el('b', { textContent: a.art }), el('span', { textContent: `${a.serie}, ${mis(a)}` })), b); };
  const cerca = () => {
    const v = { b: +f.b.value, h: +f.h.value, p: +f.p.value }, fam = f.fam.value;
    for (const k in v) $(`[data-o=${k}]`, box).textContent = `${v[k]} mm`;
    const vol = (a) => a.b * a.h * a.p, r = art.filter((a) => a.fam === fam && a.b >= v.b && a.h >= v.h && a.p >= v.p).sort((a, b) => vol(a) - vol(b));
    if (!r.length) {
      verso({ ...v, terra: v.h > 1200, rack: fam === 'rack', poli: fam === 'poli' });
      esito.replaceChildren(el('p', { className: 'primo', textContent: 'Fuori serie' }), el('p', { textContent: `Nessun articolo a catalogo contiene ${v.b}×${v.h}×${v.p} mm. L’ufficio tecnico può valutarne la fattibilità.` }), el('a', { className: 'bot', href: `${base}/contatti/?misura=${v.b}x${v.h}x${v.p}#richiesta`, textContent: 'Chiedi all’ufficio tecnico' })); return;
    }
    const a = r[0]; verso(a);
    const b = el('button', { type: 'button', className: 'bot', textContent: 'Aggiungi alla lista' }); Object.assign(b.dataset, { agg: '', art: a.art, serie: a.serie, mis: mis(a) });
    esito.replaceChildren(el('p', { className: 'primo', textContent: a.art }), el('p', { textContent: [a.serie, a.tipo.toLowerCase(), a.nota, a.ip].filter(Boolean).join(', ') + '.' }), el('div', { className: 'due' }, b, el('a', { className: 'bot chiaro', href: `${base}/prodotti/${a.id}/`, textContent: 'Vedi la scheda' })),
      ...(r.length > 1 ? [el('details', {}, el('summary', { textContent: r.length === 2 ? 'Un’altra misura adatta' : `Altre ${r.length - 1} misure adatte` }), el('ul', {}, ...r.slice(1, 13).map(riga)))] : []));
  };
  f.addEventListener('input', cerca); cerca();
}

/* filtro del catalogo */
const fil = $('[data-filtro]');
if (fil) fil.addEventListener('change', () => { const v = fil.querySelector(':checked').value; const fa = () => $$('[data-gruppo]').forEach((c) => { c.hidden = v !== 'tutti' && c.dataset.gruppo !== v; }); document.startViewTransition && !calmo.matches ? document.startViewTransition(fa) : fa(); });

/* galleria della scheda */
$$('[data-foto]').forEach((b) => b.addEventListener('click', () => { $$('[data-foto]').forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('[data-grande]').forEach((x) => { x.hidden = x.dataset.grande !== b.dataset.foto; }); }));

/* richiesta: apre la posta con il testo pronto */
const ric = $('[data-richiesta]');
if (ric) {
  const m = new URLSearchParams(location.search).get('misura'); if (m && /^\d{2,4}x\d{2,4}x\d{2,4}$/.test(m)) ric.testo.value = `Mi serve un armadio di ${m.replaceAll('x', '×')} mm (larghezza, altezza, profondità).\n`;
  ric.addEventListener('submit', (e) => { e.preventDefault(); location.href = `mailto:${document.body.dataset.email}?subject=${encodeURIComponent(`Richiesta da ${ric.nome.value}`)}&body=${encodeURIComponent(`${ric.testo.value}\n\n${ric.nome.value}\n${ric.tel.value}`)}`; });
}
