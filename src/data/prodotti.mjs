// Tutti i valori vengono dal catalogo C.M. (aggiornamento 09/2022) e dalle schede di cmquadri.it.
const righe = (s) => s.trim().split('\n').map((r) => r.trim().split(/\s+/));
const cab = (n, h, suf = '') => [['11', 600, 450], ['21', 800, 450], ['31', 800, 650], ['51', 1160, 450, 1], ['61', 1560, 450, 1], ['71', 1160, 650, 1], ['81', 1560, 650, 1]]
  .map(([k, b, p, d]) => ({ art: `${n}${k}${suf}`, b, h, p, doppia: !!d }));
const s200 = righe(`230 200 300 150
232 300 300 150
233 300 300 200
234 300 400 150
235 300 400 200
236 300 500 200
238 400 400 200
240 400 500 200
242 400 600 200
243 400 600 250
244 500 700 250
245 600 400 250
246 600 600 250
247 600 800 250
248 600 800 300
249 600 1000 250
250 600 1000 300
251 600 1200 300
252 800 800 300
253 800 1000 300
254 800 1200 300
255 800 600 250
256 1000 600 300`);
const s300 = righe(`334 600 1000 300
336 600 1200 300
338 700 1300 350
340 700 1500 350
342 700 1700 350
344 800 1200 300
346 800 1400 350
348 800 1400 450`);
const bres = righe(`325 300 250 140 1,93 2,00
43 400 300 200 3,60 3,57
44 400 400 200 4,35 4,30
54 500 400 200 5,25 5,21
64 600 400 230 7,13 7,05
65 600 500 230 7,93 7,56
83 800 300 230 6,40 6,00
86 800 600 300 12,65 12,15`);
const ca = righe(`32s 270 180 170 1,21
33s 270 270 170 1,53
42s 360 180 170 1,32
43s 360 270 170 1,77
43as 360 270 205 1,91
44s 360 360 170 2,31
44as 360 360 205 2,42
63s 540 270 170 2,78
63as 540 270 205 2,95
64s 540 360 170 4,06
64as 540 360 205 4,33
66s 540 540 170 5,57
66as 540 540 205 5,79
84as 720 360 205 5,49
86as 720 540 205 7,57`);
const rack = righe(`6624 24 600 600 1200 54
6824 24 600 800 1200 62
8624 24 800 600 1200 62
8824 24 800 800 1200 71
61024 24 600 1000 1200 71 r
6630 30 600 600 1470 63
6830 30 600 800 1470 72
8630 30 800 600 1470 72
8830 30 800 800 1470 82
6636 36 600 600 1735 71
6836 36 600 800 1735 81
8636 36 800 600 1735 81
8836 36 800 800 1735 91
61036 36 600 1000 1735 91 r
81036 36 800 1000 1735 103 r
6642 42 600 600 2000 79
6842 42 600 800 2000 92
8642 42 800 600 2000 92
8842 42 800 800 2000 104
61042 42 600 1000 2000 104 r
81042 42 800 1000 2000 116 r`);
const muro = righe(`646 6 450 350
649 9 450 483
669 9 600 483
6412 12 450 616
6612 12 600 616
6415 15 450 750
6615 15 600 750
6418 18 450 900
6618 18 600 900
6622 22 600 1185`);
const chiusura = 'Serratura di serie a doppia aletta (art. 02). A richiesta altri tipi di chiusura.';
const pannelli = 'Pannellini ciechi o con traccia modulare, avvitati o incernierati, da ordinare con la loro sigla.';

/** misure: colonne e righe della tabella in pagina. art: articoli per il cerca-misura (b, h, p in mm). */
export const prodotti = [
  { id: 'serie-100', nome: 'Serie 100', n: '100', tipo: 'Cassette', gruppo: 'Cassette', ip: 'IP54', foto: ['2013_11_quadri-distribuzione-serie-100-cieca-CM.jpg', '2013_11_quadri-distribuzione-serie-100-2porte-zoom-CM.jpg'], disegno: '2013_11_SERIE-100-quadri-distribuzione-CM-dt.jpg', pdf: '2013_11_cassette-quadri-elettrici-s100.pdf',
    frase: 'La cassetta con cui C.M. ha iniziato la produzione in serie.', uso: 'Impiantistica industriale e civile.',
    specifiche: ['Cassetta in lamiera da 10 a 12/10, con piastra interna in acciaio zincato 20/10.', 'Porta incassata da 12 a 15/10, con cerniere interne.', 'Guarnizione poliuretanica in colata continua sul perimetro anteriore.', 'Passacavi in materiale isolante con guarnizione in PVC autoestinguente.', 'Fissaggio a parete con alette art. 06, fornite a richiesta.', chiusura],
    versioni: [['N', 'porta cieca'], ['A', 'porta trasparente in PVC'], ['B', 'porta trasparente e porta interna'], ['BL', 'porta cieca e porta interna'], ['BP', 'come B, più profonda'], ['BPL', 'come BL, più profonda']],
    ...((r) => ({ colonne: ['Art.', 'B', 'H', 'P (N, A)', 'P (B, BL)', 'P (BP, BPL)', 'Potenza max'], tabella: r.map((x) => [...x.slice(0, 6), `${x[6]} W`]), art: r.map((x) => ({ art: x[0], b: +x[1], h: +x[2], p: +x[3] })) }))(righe(`110 220 270 130 / / 39
112 270 320 160 180 260 52
120 320 400 180 180 260 63
122 370 470 180 180 260 95
126 400 550 200 200 260 127
128 460 650 220 220 290 153
132 550 750 220 220 290 194
138 650 850 260 260 290 277`)) },
  { id: 'serie-200', nome: 'Serie 200', n: '200', tipo: 'Cassette', gruppo: 'Cassette', ip: 'IP55', foto: ['2016_09_cassette-quadri-distribuzione-serie-200.jpg'], disegno: '2016_09_cassette-quadri-distribuzione-serie-200-disegno.jpg', pdf: '2016_09_cassette-quadri-elettrici-200NEW.pdf',
    frase: '23 misure, porta reversibile, anche ad anta doppia.', uso: 'Quadri a parete, in verticale o in orizzontale.',
    specifiche: ['Corpo e porta in lamiera d’acciaio da 12 a 15/10, piastra interna zincata 20/10.', 'Guarnizione in poliuretano espanso, applicata in colata continua.', 'Due profili saldati irrobustiscono la porta e reggono gli accessori.', 'Cerniere avvitate all’interno: la porta si smonta e si inverte.', 'Aperture passacavi sul lato inferiore, con flange di chiusura.', 'Quattro fori posteriori per le staffe a muro, con tappi in dotazione.'],
    versioni: [['PC', 'porta cieca'], ['PT', 'porta vetro'], ['PI', 'porta interna con kit di montaggio']],
    colonne: ['B', 'H', 'P', 'Porta cieca', 'Porta vetro', 'Porta interna'],
    tabella: s200.map(([a, b, h, p]) => { const d = a === '255' || a === '256'; return [b, h, p, `C${a}PC${d ? ' *' : ''}`, a === '230' || d ? '/' : `C${a}PT`, ['230', '232', '234', '255', '256'].includes(a) ? '/' : `PI${a}`]; }), nota: '* Cassa con anta doppia.',
    art: s200.map(([a, b, h, p]) => ({ art: `C${a}PC`, b: +b, h: +h, p: +p, doppia: a === '255' || a === '256' })) },
  { id: 'serie-300', nome: 'Serie 300', n: '300', tipo: 'Armadi monoblocco', gruppo: 'Armadi', ip: 'IP55', foto: ['2016_09_armadio-monoblocco-serie300-CM.jpg', '2016_09_armadio-monoblocco-porta-interna-serie300-CM.jpg'], disegno: '2016_09_armadi-monoblocco-serie300-disegno.jpg', pdf: '2016_09_Armadi-300-350New.pdf',
    frase: 'Monoblocco a un’anta, chiusa su tre punti.', uso: 'Quadri a pavimento fino a 170 cm.',
    specifiche: ['Corpo e porta in lamiera d’acciaio 15/10, piastra interna zincata sendzimir 20/10.', 'Guarnizione in poliuretano espanso e telaio avvitato di rinforzo.', 'Cerniere avvitate all’interno: la porta si smonta e si inverte.', 'Chiusura su tre punti tramite aste.', 'Polveri epossipoliestere RAL 7035 bucciato, altri colori a richiesta.', 'Zoccolo H 100 opzionale.'],
    versioni: [['PC', 'porta cieca'], ['PT', 'porta vetro'], ['PTPI', 'porta vetro e porta interna']],
    colonne: ['B', 'H', 'P', 'Porta cieca', 'Porta vetro', 'Vetro e interna', 'Zoccolo'], tabella: s300.map(([a, b, h, p]) => [b, h, p, `AR${a}PC`, `AR${a}PT`, `AR${a}PTPI`, `ZC${a}`]), nota: 'Fornito con piastra interna zincata e copertura della feritoia passacavi.',
    art: s300.map(([a, b, h, p]) => ({ art: `AR${a}PC`, b: +b, h: +h, p: +p, terra: true })) },
  { id: 'serie-350', nome: 'Serie 350', n: '350', tipo: 'Armadi monoblocco', gruppo: 'Armadi', ip: 'IP55', foto: ['2016_09_armadio-monoblocco-serie350.jpg'], disegno: '2016_09_armadio-monoblocco-serie350-disegno.jpg', pdf: '2016_09_Armadi-300-350New.pdf',
    frase: 'Due ante, fino a 170 cm di larghezza.', uso: 'Quadri larghi, dove l’altezza è limitata.',
    specifiche: ['Corpo e porte in lamiera d’acciaio 15/10, piastra interna zincata sendzimir 20/10.', 'Guarnizione in poliuretano espanso, applicata in colata continua.', 'Chiusura su tre punti tramite aste.', 'Due feritoie passacavi sul lato inferiore.', 'Polveri epossipoliestere RAL 7035 bucciato, altri colori a richiesta.'],
    ...((r) => ({ colonne: ['Art.', 'B', 'H', 'P', 'Spazio utile'], tabella: r.map((x) => [`AR${x[0]}PC`, ...x.slice(1)]), art: r.map(([a, b, h, p]) => ({ art: `AR${a}PC`, b: +b, h: +h, p: +p, doppia: true })) }))(righe(`354 1000 600 300 275
356 1200 600 300 275
358 1300 700 350 325
360 1500 700 350 325
362 1700 700 350 325
364 1200 800 300 275
366 1400 800 350 325`)), nota: 'Fornito con piastra interna zincata e due coperture delle feritoie passacavi.' },
  { id: 'serie-500', nome: 'Serie 500', n: '500', tipo: 'Armadietti a leggio', gruppo: 'Leggii', ip: 'IP54', foto: ['2016_09_armadio-leggio-doppia-porta.jpg', '2016_09_armadio-leggio-cm-quadri.jpg'], disegno: '2016_09_armadio-leggio-tipoA-tipoB.jpg', pdf: '2016_09_Armadi-Leggio-Serie-500-CM.pdf',
    frase: 'Un basamento, tre leggii e un’alzata per gli strumenti.', uso: 'Comando e controllo a bordo macchina.',
    specifiche: ['Basamento in lamiera 15/10, pannello interno in acciaio zincato 20/10.', 'Porta singola o doppia, incassata, con cerniere interne.', 'Leggii A, B e C in lamiera 15/10, aperti sul fondo e completi di viti di fissaggio.', 'Alzata D da abbinare al leggio C, per avere più spazio per gli strumenti.', 'Guarnizione in poliuretano espanso su porte e pannellini.', chiusura],
    versioni: [['A', 'leggio H 250, P 360'], ['B', 'leggio H 250, P 450'], ['C', 'leggio H 250, P 500'], ['D', 'alzata H 300, P 170, solo con C']],
    ...((r) => ({ colonne: ['Basamento', 'B', 'H', 'P', 'Leggio A', 'Leggio B', 'Leggio C', 'Alzata D'], tabella: r.map(([a, b, d]) => [a + (d ? ' *' : ''), b, '800', '350', `${a}A`, `${a}B`, `${a}C`, `${a}D`]), art: r.map(([a, b, d]) => ({ art: a, b: +b, h: 800, p: 350, terra: true, doppia: !!d, nota: 'basamento' })) }))(righe(`501 450
502 600
503 800
504 950 d
505 1160 d`)), nota: '* Armadio con anta doppia.' },
  { id: 'serie-600-700', nome: 'Serie 600 e 700', n: '600', tipo: 'Cabine', gruppo: 'Cabine', ip: 'IP54', foto: ['2016_09_cabine-elettriche-serie-600B-700B.jpg', '2016_09_cabine-elettriche-particolareA.jpg'], disegno: '2016_09_cabine-elettriche-serie-600-700-disegno.jpg', pdf: '2016_09_Cabine-impianti-elettrici-Serie600-700-CM.pdf',
    frase: 'Struttura saldata, alta 180 o 200 cm.', uso: 'Quadri di potenza e automazione a pavimento.',
    specifiche: ['Struttura saldata in lamiera 20/10, pronta per porte, fianchi e posteriori.', 'Porte in lamiera 20/10, con profili interni di irrigidimento.', 'Fianchi e posteriori in lamiera 15/10, asportabili e fissati con viti.', 'Pannello interno zincato 25/10, regolabile in profondità e girevole.', 'Guarnizioni in gomma antinvecchiante su tutti i perimetri.', chiusura],
    versioni: [['Base', 'porta frontale in lamiera'], ['B', 'porta trasparente e porta interna'], ['BL', 'porta in lamiera e porta interna']],
    colonne: ['Struttura', 'B', 'H', 'P', 'Ante'], tabella: [...cab(6, 1800), ...cab(7, 2000)].map((x) => [x.art, x.b, x.h, x.p, x.doppia ? 'Doppia' : 'Singola']), nota: 'Fianchi, pannello posteriore e piastra zincata si ordinano a parte.',
    art: [...cab(6, 1800), ...cab(7, 2000)].map((x) => ({ ...x, terra: true })) },
  { id: 'm-200', nome: 'M200', n: 'M200', tipo: 'Cassette modulari', gruppo: 'Modulari', ip: 'IP55', ipNota: 'IP20 a porta aperta', foto: ['2016_09_cassette-modulari-quadri-elettrici.jpg'], disegno: '2016_09_cassetta-modulare-M200-disegno.jpg', pdf: '2016_09_CM-cassette-modulari-apparecchiature-elettriche-m200.pdf',
    frase: 'Cassetta con barre DIN già montate, da 12 a 30 moduli per fila.', uso: 'Interruttori modulari, a parete.',
    specifiche: ['Cassetta in lamiera da 12 a 15/10, porta 15/10 con lastra trasparente in PVC da 3 mm.', 'Telaietto e barre DIN forniti per tutti i pannellini.', pannelli, 'I pannelli interni incernierati perdono 1 modulo.', 'Guarnizione poliuretanica in colata continua.', chiusura],
    ...((r) => ({ colonne: ['Art.', 'B', 'H', 'P', 'Pannelli', 'Moduli per pannello'], tabella: r, art: r.map(([a, b, h, p]) => ({ art: a, b: +b, h: +h, p: +p, vetro: true })) }))(righe(`M232 300 300 200 2 12
M234 300 400 220 2 12
M236 300 500 220 2 12
M238 400 400 220 2 18
M240 400 500 220 2 18
M242 400 600 220 3 18
M244 500 750 250 3 24
M246 550 850 250 4 27
M248 600 1000 250 5 30`)) },
  { id: 'm-300', nome: 'M300 e MB300', n: 'M300', tipo: 'Armadi modulari', gruppo: 'Modulari', ip: 'IP54', ipNota: 'IP40 senza porta', foto: ['2016_09_armadio-modulare-mb300-1.jpg', '2016_09_armadio-modulare-m300.jpg'], disegno: '2016_09_armadio-modulare-m300-disegno.jpg', pdf: '2016_09_CM-armadi-modulari-apparecchiature-elettriche-m300.pdf',
    frase: 'Fino a 7 pannelli da 30 moduli, con o senza porta.', uso: 'Distribuzione modulare a pavimento.',
    specifiche: ['Armadio in lamiera 15/10, completo di telaio interno, barre DIN e viteria.', 'M300: senza porta, con i pannelli modulari all’esterno.', 'MB300: porta trasparente in PVC da 3 mm e guarnizione in gomma.', pannelli, 'I pannelli interni incernierati perdono 2 moduli, quelli esterni 1.'],
    versioni: [['M', 'senza porta, IP40'], ['MB', 'con porta trasparente, IP54']],
    ...((r) => ({ colonne: ['Senza porta', 'Con porta', 'B', 'H', 'P', 'Pannelli', 'Moduli per pannello'], tabella: r.map(([a, ...x]) => [`M${a}`, `MB${a}`, ...x]), art: r.map(([a, b, h, p]) => ({ art: `MB${a}`, b: +b, h: +h, p: +p, terra: true, vetro: true })) }))(righe(`334 600 1000 300 4 23
336 600 1250 300 5 23
338 700 1350 350 5 30
340 700 1500 350 6 30
342 700 1700 350 7 30`)) },
  { id: 'm-600-700', nome: 'M600-700 e MB600-700', n: 'M600', tipo: 'Cabine modulari', gruppo: 'Modulari', ip: 'IP54', ipNota: 'IP40 senza porta', foto: ['2016_09_cabina-modulare-mb600-700.jpg', '2016_09_cabina-modulare-m600-700.jpg'], disegno: '2016_09_cabina-modulare-m600-700-disegno.jpg', pdf: '2016_09_CM-cabine-modulare-quadri-elettrici.pdf',
    frase: 'La cabina saldata, pronta per i pannelli modulari.', uso: 'Quadri generali e di distribuzione.',
    specifiche: ['Struttura saldata in lamiera 20/10, alta 180 o 200 cm.', 'M: senza porta frontale, con i pannelli all’esterno.', 'MB: porta trasparente in PVC con guarnizione in gomma.', 'Completa di telaio interno, barre DIN, supporti e viteria.', 'Pannelli da 24 o 35 moduli, anche a doppia o tripla altezza.', 'I pannelli interni incernierati perdono 2 moduli, quelli esterni 1.'],
    versioni: [['M', 'senza porta, IP40'], ['MB', 'con porta trasparente, IP54']],
    colonne: ['Senza porta', 'Con porta', 'B', 'H', 'P', 'Ante'], tabella: [...cab(6, 1800), ...cab(7, 2000)].map((x) => [`${x.art}M`, `${x.art}MB`, x.b, x.h, x.p, x.doppia ? 'Doppia' : 'Singola']), nota: 'Fianchi, pannello posteriore e piastra zincata si ordinano a parte.',
    art: [...cab(6, 1800, 'MB'), ...cab(7, 2000, 'MB')].map((x) => ({ ...x, terra: true, vetro: true })) },
  { id: 'bres', nome: 'BRES', n: 'BRES', tipo: 'Quadri in poliestere', gruppo: 'Poliestere', ip: 'IP66', ipNota: 'IK10', foto: ['2016_09_quadro-poliestere-porta-cieca-serie-bres.jpg', '2016_09_quadro-poliestere-kit-porta-interna-bres.jpg', '2013_11_cassetta-poliestere-Serie-Bres-3.jpg'], pdf: '2016_09_CM-Serie-Bres.pdf',
    frase: 'Non arrugginisce, non conduce, resta all’aperto.', uso: 'Esterni, ambienti umidi o con sostanze chimiche.',
    specifiche: ['Poliestere rinforzato in fibra di vetro, colore RAL 7035.', 'Doppio isolamento, ignifugo e impermeabile.', 'Porta reversibile, cieca o trasparente, con kit porta interna.', 'Piastre in poliestere da 4 mm o in acciaio zincato da 2 mm.', 'Flange per unire più quadri mantenendo il grado IP66.', 'Staffe a parete orientabili che sopportano fino a 200 kg.'],
    versioni: [['Cieca', 'porta cieca'], ['P', 'porta trasparente']],
    colonne: ['Porta cieca', 'Porta trasparente', 'Dimensione', 'Peso cieca', 'Peso trasparente'], tabella: bres.map(([a, h, b, p, k, t]) => [`BRES-${a}`, `BRES-${a}P`, `${h}×${b}×${p}`, `${k} kg`, `${t} kg`]),
    art: bres.map(([a, h, b, p]) => ({ art: `BRES-${a}`, b: +b, h: +h, p: +p, poli: true })) },
  { id: 'ca', nome: 'Serie CA', n: 'CA', tipo: 'Contenitori in poliestere', gruppo: 'Poliestere', ip: 'IP66', ipNota: 'IK10', foto: ['2016_09_quadro-poliestere-esterno-interno.jpg', '2016_09_Scatola-coperchio-trasparente.jpg'], pdf: '2016_09_CM-Serie-cassette-poliestere-CA.pdf',
    frase: 'Scatole che si uniscono tra loro, forate anche in un solo pezzo.', uso: 'Interni ed esterni, sistemi modulari componibili.',
    specifiche: ['Poliestere rinforzato in fibra di vetro, colore RAL 7035.', 'Doppio isolamento, autoestinguente e stabilizzato ai raggi UV.', 'I contenitori si collegano con flange e formano un sistema modulare.', 'Coperchio opaco o trasparente, basso o alto.', 'Forature e finestre su tutti i lati, a specifica.', 'Nessun quantitativo minimo: si può ordinare anche un solo pezzo.'],
    versioni: [['s', 'coperchio opaco'], ['as', 'coperchio alto opaco']],
    colonne: ['Codice', 'Dimensione', 'Coperchio', 'Peso'], tabella: ca.map(([a, x, y, z, k]) => [`CA-${a}`, `${x}×${y}×${z}`, a.endsWith('as') ? 'Alto opaco' : 'Opaco', `${k} kg`]), nota: 'Le versioni con coperchio trasparente sono nella scheda PDF.', art: [] },
  { id: 'lift', nome: 'Serie LIFT', n: 'LIFT', tipo: 'Cassette per ascensori', gruppo: 'Cassette', foto: ['2016_09_cassette-carpenteria-per-ascensori.jpg'], disegno: '2016_09_cassette-carpenteria-per-ascensori-disegno.jpg', pdf: '2016_09_cassette-quadri-manovra-ascensori-serie-lift.pdf',
    frase: 'Fianchi microforati, per far respirare il quadro di manovra.', uso: 'Quadri di manovra per ascensori.',
    specifiche: ['Lamiera 12/10 con microforature sui fianchi per l’aerazione.', 'Cerniere smontabili: la porta si inverte.', 'Feritoia passacavi sul lato inferiore.', 'Piastra in lamiera zincata 15/10, completa di minuteria.', 'Verniciatura standard RAL 7032 bucciato, altri colori a richiesta.'],
    ...((r) => ({ colonne: ['Art.', 'B', 'H', 'P'], tabella: r, art: r.map(([a, b, h, p]) => ({ art: a, b: +b, h: +h, p: +p, colore: '#c9c6ab' })) }))(righe(`406025E 400 600 250
507025E 500 700 250
608025E 600 800 250
608030E 600 800 300
609030E 600 900 300
6010030E 600 1000 300
6012030E 600 1200 300`)), nota: 'Fornito completo di staffa di fissaggio.' },
  { id: 'rack-19', nome: 'Rack 19″', n: '19″', tipo: 'Armadi rack a pavimento', gruppo: 'Rack 19″', foto: ['2019_07_armadi-rack-reti-networking-zoom.jpg', '2019_07_armadi-rack-da-terra-particolare.jpg'], disegno: '2019_07_armadi-rack-da-terra-disegno-tecnico.jpg', pdf: '2022_09_Armadi-Rack-SERIE19-CM-Quadri-aggiornato.pdf',
    frase: 'Da 24 a 42 unità, smontabile e facile da assemblare.', uso: 'Reti aziendali, data center, server, audio e video.',
    specifiche: ['Base e tetto in lamiera 15/10, quattro montanti esterni 20/10.', 'Montanti rack zincati 20/10, regolabili in profondità.', 'Pannelli laterali e posteriore a sgancio rapido, con serratura.', 'Porta reversibile in vetro temperato da 4 mm, apertura a 130°.', 'Predisposto per ventole, ruote e zoccolo. Piedini regolabili di serie.', 'Nero RAL 9005, grigio chiaro RAL 7035 opzionale.', 'Compatibile con ANSI/EIA RS-310-D, IEC 297-1 e 297-7, DIN 41491-1 e 41491-7.'],
    versioni: [['UV', 'porta vetro'], ['UG', 'porta con griglia']],
    colonne: ['Porta vetro', 'Porta griglia', 'Unità', 'B', 'P', 'H', 'Peso'], tabella: rack.map(([a, u, b, p, h, k, r]) => [`RK${a}UV${r ? ' *' : ''}`, `RK${a}UG`, `${u}U`, b, p, h, `${k} kg`]), nota: '* Produzione solo a richiesta.',
    art: rack.map(([a, u, b, p, h]) => ({ art: `RK${a}UV`, b: +b, h: +h, p: +p, terra: true, rack: true, vetro: true, nota: `${u} unità` })) },
  { id: 'rack-a-muro', nome: 'Rack 19″ a muro', n: '19″', tipo: 'Armadi rack a muro', gruppo: 'Rack 19″', foto: ['2019_10_armadi-rack-muro-reti-networking.jpg'], disegno: '2019_10_armadi-rack-muro-disegno-tecnico.jpg', pdf: '2022_09_Armadi-Rack-SERIE19-CM-Quadri-aggiornato.pdf',
    frase: 'La rete in poco spazio, da 6 a 22 unità.', uso: 'Uffici e locali di dimensioni ridotte.',
    specifiche: ['Pannelli laterali a sgancio rapido, predisposti per la serratura.', 'Porta in vetro reversibile, apertura a 180°, con chiave.', 'Tetto aerato, predisposto per ventole, con feritoia passacavi.', 'Staffa per il fissaggio a muro.', 'Verniciatura nera RAL 9005.'],
    colonne: ['Art.', 'Unità', 'B', 'P', 'H'], tabella: muro.map(([a, u, p, h]) => [`RKM${a}UV`, `${u}U`, '600', p, h]),
    art: muro.map(([a, u, p, h]) => ({ art: `RKM${a}UV`, b: 600, h: +h, p: +p, rack: true, vetro: true, nota: `${u} unità` })) },
];
export const gruppi = ['Cassette', 'Armadi', 'Leggii', 'Cabine', 'Modulari', 'Poliestere', 'Rack 19″'];
export const articoli = prodotti.flatMap((s) => s.art.map((a) => ({ ...a, id: s.id, serie: s.nome, tipo: s.tipo, ip: s.ip ?? '', fam: a.rack ? 'rack' : a.poli ? 'poli' : 'acciaio' })));
export const officina = [
  ['05', 'Il coil', 'La lamiera arriva in bobine e alimenta la linea automatica di punzonatura e piegatura.'],
  ['01', 'La punzonatura', 'La linea Salvagnini fora e piega i fogli. Il software MetalNest dispone i pezzi sulla lamiera.'],
  ['03', 'Il laser', 'Taglia ferro fino a 10 mm e acciaio inox fino a 6 mm, senza vincoli di forma.'],
  ['08', 'La piega', 'Pressopiegatrici a controllo numerico e bracci robotizzati danno corpo alla cassa.'],
  ['09', 'La saldatura', 'La carpenteria dei quadri è saldata da robot.'],
  ['11', 'Il magazzino', 'Imballi in cartone o film termoretraibile, poi la consegna con mezzi C.M.'],
];
export const certificati = [
  { n: 'ISO 9001', anno: '2015', cosa: 'Qualità', dal: '23 febbraio 2000', al: '1 luglio 2027', ente: 'IMQ', num: '9190.CM15', pdf: '2025_07_Certificato_9190.CM15_EN.pdf' },
  { n: 'ISO 14001', anno: '2015', cosa: 'Ambiente', dal: '10 luglio 2019', al: '9 luglio 2028', ente: 'QS Schaffhausen', num: 'V-25-1061', pdf: '2025_07_V-25-1061-Certificato-CM-14001.pdf' },
  { n: 'ISO 45001', anno: '2018', cosa: 'Salute e sicurezza', dal: '10 luglio 2019', al: '9 luglio 2028', ente: 'QS Schaffhausen', num: 'V-25-1062', pdf: '2025_07_V-25-1062-Certificato-CM-45001.pdf' },
];
export const altriPdf = [
  ['Catalogo generale prodotti', '2022_09_CM-catalogo-prodotti-2019-aggiornamento.pdf'], ['Accessori per quadri', '2016_09_accessori-cassette-quadri-distribuzione-elettriche.pdf'], ['Accessori per poliestere', '2016_09_accessori-poliestere.pdf'], ['Personalizzazioni', '2016_09_quadri-elettrici-personalizzazioni.pdf'], ['Politica aziendale', '2016_09_Politica_aziendale_2018_05.pdf'], ['Informativa privacy', '2016_09_Informativa_privacy_sito_internet.pdf'],
];
