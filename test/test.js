(() => {
'use strict';
const EIN = {"adresse":"https://swisstalkapp.ch","stand":"767d4f31","vorschau":"3c86b9ff","oben":"<picture class=\"ganz\"><source type=\"image/avif\" media=\"(max-aspect-ratio:4/5),(max-width:559px)\" srcset=\"bilder/oben-hoch-1080.avif 1080w, bilder/oben-hoch-1360.avif 1360w\" sizes=\"max(100vw,54vh)\"><source type=\"image/webp\" media=\"(max-aspect-ratio:4/5),(max-width:559px)\" srcset=\"bilder/oben-hoch-1080.webp 1080w, bilder/oben-hoch-1360.webp 1360w\" sizes=\"max(100vw,54vh)\"><source type=\"image/avif\" srcset=\"bilder/oben-breit-1920.avif 1920w, bilder/oben-breit-2752.avif 2752w\" sizes=\"max(100vw,160vh)\"><source type=\"image/webp\" srcset=\"bilder/oben-breit-1920.webp 1920w, bilder/oben-breit-2752.webp 2752w\" sizes=\"max(100vw,160vh)\"><img src=\"bilder/oben-hoch-1080.webp\" alt=\"\" fetchpriority=\"high\"></picture>","pt":"130049324","qr":"<div class=\"qr\"><svg viewBox=\"0 0 41 41\" shape-rendering=\"crispEdges\" role=\"img\" aria-label=\"QR-Code zum App Store\"><path fill=\"#fff\" d=\"M0 0h41v41H0z\"/><path fill=\"#160c14\" d=\"M2 2h7v1h-7zM11 2h1v1h-1zM14 2h3v1h-3zM18 2h3v1h-3zM22 2h1v1h-1zM25 2h2v1h-2zM28 2h1v1h-1zM32 2h7v1h-7zM2 3h1v1h-1zM8 3h1v1h-1zM11 3h3v1h-3zM15 3h1v1h-1zM18 3h1v1h-1zM20 3h2v1h-2zM23 3h1v1h-1zM26 3h1v1h-1zM29 3h1v1h-1zM32 3h1v1h-1zM38 3h1v1h-1zM2 4h1v1h-1zM4 4h3v1h-3zM8 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM17 4h2v1h-2zM20 4h4v1h-4zM29 4h2v1h-2zM32 4h1v1h-1zM34 4h3v1h-3zM38 4h1v1h-1zM2 5h1v1h-1zM4 5h3v1h-3zM8 5h1v1h-1zM10 5h2v1h-2zM13 5h2v1h-2zM17 5h1v1h-1zM19 5h4v1h-4zM26 5h5v1h-5zM32 5h1v1h-1zM34 5h3v1h-3zM38 5h1v1h-1zM2 6h1v1h-1zM4 6h3v1h-3zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM17 6h1v1h-1zM21 6h1v1h-1zM25 6h1v1h-1zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h3v1h-3zM38 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h4v1h-4zM20 7h1v1h-1zM23 7h2v1h-2zM28 7h2v1h-2zM32 7h1v1h-1zM38 7h1v1h-1zM2 8h7v1h-7zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h7v1h-7zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h3v1h-3zM21 9h6v1h-6zM28 9h2v1h-2zM2 10h1v1h-1zM4 10h5v1h-5zM11 10h2v1h-2zM14 10h1v1h-1zM16 10h2v1h-2zM20 10h1v1h-1zM24 10h1v1h-1zM27 10h4v1h-4zM32 10h5v1h-5zM2 11h2v1h-2zM11 11h1v1h-1zM13 11h3v1h-3zM17 11h2v1h-2zM24 11h2v1h-2zM27 11h1v1h-1zM30 11h2v1h-2zM37 11h1v1h-1zM4 12h2v1h-2zM8 12h2v1h-2zM12 12h1v1h-1zM14 12h1v1h-1zM24 12h1v1h-1zM28 12h3v1h-3zM32 12h1v1h-1zM35 12h1v1h-1zM37 12h2v1h-2zM4 13h2v1h-2zM10 13h1v1h-1zM13 13h4v1h-4zM18 13h1v1h-1zM23 13h4v1h-4zM31 13h3v1h-3zM35 13h1v1h-1zM38 13h1v1h-1zM2 14h3v1h-3zM7 14h2v1h-2zM11 14h2v1h-2zM14 14h3v1h-3zM18 14h5v1h-5zM24 14h1v1h-1zM26 14h7v1h-7zM34 14h1v1h-1zM36 14h3v1h-3zM3 15h2v1h-2zM6 15h1v1h-1zM9 15h1v1h-1zM11 15h2v1h-2zM14 15h2v1h-2zM19 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM30 15h2v1h-2zM33 15h1v1h-1zM37 15h1v1h-1zM2 16h1v1h-1zM5 16h9v1h-9zM15 16h1v1h-1zM17 16h3v1h-3zM23 16h1v1h-1zM27 16h1v1h-1zM29 16h2v1h-2zM33 16h3v1h-3zM37 16h2v1h-2zM5 17h2v1h-2zM10 17h3v1h-3zM15 17h1v1h-1zM17 17h1v1h-1zM19 17h2v1h-2zM22 17h4v1h-4zM28 17h2v1h-2zM31 17h4v1h-4zM38 17h1v1h-1zM3 18h1v1h-1zM5 18h1v1h-1zM8 18h1v1h-1zM13 18h1v1h-1zM15 18h4v1h-4zM22 18h1v1h-1zM24 18h2v1h-2zM27 18h3v1h-3zM32 18h3v1h-3zM36 18h1v1h-1zM38 18h1v1h-1zM2 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM16 19h2v1h-2zM20 19h2v1h-2zM23 19h3v1h-3zM28 19h1v1h-1zM30 19h2v1h-2zM36 19h2v1h-2zM4 20h2v1h-2zM7 20h3v1h-3zM13 20h2v1h-2zM17 20h2v1h-2zM20 20h1v1h-1zM22 20h2v1h-2zM28 20h2v1h-2zM32 20h1v1h-1zM37 20h2v1h-2zM2 21h1v1h-1zM6 21h1v1h-1zM14 21h2v1h-2zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h3v1h-3zM28 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM35 21h1v1h-1zM38 21h1v1h-1zM3 22h1v1h-1zM5 22h2v1h-2zM8 22h2v1h-2zM14 22h1v1h-1zM17 22h5v1h-5zM24 22h1v1h-1zM26 22h2v1h-2zM29 22h1v1h-1zM31 22h2v1h-2zM34 22h1v1h-1zM36 22h1v1h-1zM3 23h3v1h-3zM7 23h1v1h-1zM9 23h4v1h-4zM14 23h3v1h-3zM21 23h6v1h-6zM30 23h2v1h-2zM35 23h1v1h-1zM37 23h1v1h-1zM3 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM14 24h1v1h-1zM16 24h3v1h-3zM20 24h1v1h-1zM22 24h1v1h-1zM28 24h2v1h-2zM32 24h4v1h-4zM37 24h2v1h-2zM2 25h1v1h-1zM7 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM18 25h1v1h-1zM23 25h1v1h-1zM28 25h1v1h-1zM30 25h2v1h-2zM33 25h2v1h-2zM37 25h1v1h-1zM4 26h2v1h-2zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM15 26h1v1h-1zM17 26h1v1h-1zM20 26h3v1h-3zM25 26h4v1h-4zM32 26h3v1h-3zM36 26h2v1h-2zM2 27h4v1h-4zM7 27h1v1h-1zM10 27h1v1h-1zM13 27h6v1h-6zM21 27h1v1h-1zM23 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM31 27h1v1h-1zM35 27h1v1h-1zM2 28h1v1h-1zM6 28h5v1h-5zM12 28h3v1h-3zM23 28h1v1h-1zM26 28h4v1h-4zM32 28h1v1h-1zM37 28h2v1h-2zM2 29h1v1h-1zM5 29h3v1h-3zM10 29h1v1h-1zM12 29h2v1h-2zM18 29h1v1h-1zM22 29h2v1h-2zM29 29h2v1h-2zM32 29h1v1h-1zM35 29h1v1h-1zM37 29h1v1h-1zM2 30h1v1h-1zM4 30h1v1h-1zM6 30h3v1h-3zM11 30h2v1h-2zM15 30h1v1h-1zM18 30h3v1h-3zM24 30h1v1h-1zM26 30h9v1h-9zM36 30h1v1h-1zM10 31h1v1h-1zM12 31h2v1h-2zM19 31h1v1h-1zM21 31h5v1h-5zM27 31h1v1h-1zM29 31h2v1h-2zM34 31h2v1h-2zM37 31h1v1h-1zM2 32h7v1h-7zM11 32h3v1h-3zM15 32h3v1h-3zM19 32h1v1h-1zM22 32h1v1h-1zM24 32h1v1h-1zM30 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM36 32h1v1h-1zM38 32h1v1h-1zM2 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h2v1h-2zM15 33h3v1h-3zM19 33h5v1h-5zM25 33h1v1h-1zM29 33h2v1h-2zM34 33h2v1h-2zM37 33h1v1h-1zM2 34h1v1h-1zM4 34h3v1h-3zM8 34h1v1h-1zM10 34h1v1h-1zM16 34h1v1h-1zM18 34h1v1h-1zM21 34h2v1h-2zM24 34h2v1h-2zM27 34h1v1h-1zM29 34h6v1h-6zM36 34h1v1h-1zM38 34h1v1h-1zM2 35h1v1h-1zM4 35h3v1h-3zM8 35h1v1h-1zM10 35h1v1h-1zM13 35h2v1h-2zM16 35h2v1h-2zM19 35h5v1h-5zM25 35h1v1h-1zM30 35h3v1h-3zM34 35h2v1h-2zM38 35h1v1h-1zM2 36h1v1h-1zM4 36h3v1h-3zM8 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM14 36h2v1h-2zM17 36h2v1h-2zM20 36h1v1h-1zM22 36h2v1h-2zM27 36h1v1h-1zM29 36h1v1h-1zM31 36h1v1h-1zM36 36h3v1h-3zM2 37h1v1h-1zM8 37h1v1h-1zM14 37h1v1h-1zM16 37h2v1h-2zM22 37h2v1h-2zM28 37h1v1h-1zM30 37h1v1h-1zM32 37h1v1h-1zM34 37h2v1h-2zM38 37h1v1h-1zM2 38h7v1h-7zM10 38h5v1h-5zM16 38h6v1h-6zM25 38h5v1h-5zM34 38h1v1h-1zM36 38h3v1h-3z\"/></svg><p>Mit dem iPhone scannen</p></div>"}, WORTE = {"saeckli":{"form":2.8561,"teile":[[-3.01,-6.57,71.88,118.69],[59.68,8.08,43.32,102.53]]},"kanton":{"form":2.1469,"teile":[[-3.02,-4.77,20.18,42.18],[15.2,-4.77,43.2,42.18],[56.36,-4.96,46.67,42.37],[0.62,39.5,56.18,69.66],[59.2,39.5,40.27,69.27]]},"chuchi":{"form":1.7712,"teile":[[9.56,-4.08,48.41,58.62],[48.85,-3.76,41.42,58.31],[-3.01,47.96,90.27,59.56],[79.47,54.86,23.54,51.88]]}}, TON = {"teile":[["gruezi",6896],["saeckli",5642],["kanton",19435],["leid",17763],["chuchi",14001],["nei",7105],["guet",7314],["isch",31137],["schrei",18808],["wort",5224],["griff",3134],["glocke",19435],["puff",5015],["wusch",3552],["hoch",17136],["gipfel",47438],["finale",24450]],"mund":{"gruezi":[5,5,5,1,2,3,2,2,0,0],"saeckli":[1,4,5,0,4,5,3,0,0],"kanton":[5,4,5,5,4,1,2,4,3,3,3,0,5,4,3,0,3,3,4,4,3,5,4,2,4,5,3,0,0],"leid":[4,5,4,4,2,2,2,1,0,0,0,1,5,3,5,4,5,4,4,5,4,2,0,1,1,0,0],"chuchi":[1,2,3,5,5,4,3,4,4,4,4,4,5,5,2,3,3,2,1,0,0],"nei":[3,4,5,5,5,4,3,2,0,0,0],"guet":[4,3,5,5,4,0,0,2,1,0,0],"isch":[0,3,4,3,2,1,0,0,0,0,2,2,3,5,4,5,5,2,5,5,5,5,5,3,0,0,0,2,3,5,4,3,3,3,3,3,3,3,5,5,2,2,2,1,0,0,0]},"stand":"92aab045"}, BERGE = [{"id":"uetliberg","berg":"Uetliberg","hoehe":871},{"id":"rigi","berg":"Rigi","hoehe":1797},{"id":"saentis","berg":"Säntis","hoehe":2502},{"id":"titlis","berg":"Titlis","hoehe":3238},{"id":"jungfrau","berg":"Jungfrau","hoehe":4158},{"id":"matterhorn","berg":"Matterhorn","hoehe":4478}];
const $ = (s, w = document) => w.querySelector(s), id = n => document.getElementById(n), spiel = id('spiel'), tafel = id('tafel'), hinten = id('hinten'), welt = $('.welt'), lw = $('.leinwand'), mann = id('mann');
const still = matchMedia('(prefers-reduced-motion:reduce)'), quer = matchMedia('(min-aspect-ratio:4/5) and (min-width:560px)'), punkt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '’'), ansage = t => { id('ansage').textContent = t; };
const merk = { lies(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, setze(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const FRAGEN = [
{ wort: 'saeckli', text: 'Säckli?', silben: [0, .24], wahl: ['Frische Socken?', 'Eine Tragtasche?', 'Ein Sakko?'], gut: 1, zaehlt: 2, sinn: 'Das Säckli ist die Tragtasche an der Kasse.' },
{ wort: 'kanton', text: 'Us welem Kanton sind Si?', silben: [0, .2, .72, 1.42, 1.74], wahl: ['Zürich', 'Aargau', 'Bern', 'Anderer Kanton'], gut: null, zaehlt: 1 },
{ wort: 'chuchi', text: 'Chuchichäschtli', silben: [0, .2, .46, .86], wahl: ['Kuchenkiste', 'Kirchenkasse', 'Küchenschrank'], gut: 2, zaehlt: 3, sinn: 'Das Chuchichäschtli ist der Küchenschrank.' },
];
const LETZTE = FRAGEN.length - 1, KANTON = FRAGEN.findIndex(q => q.gut === null); let antworten = [], alle = [];
const richtig = n => FRAGEN[n].gut === null || antworten[n] === FRAGEN[n].gut, stufe = (bis = antworten.length) => FRAGEN.slice(0, bis).reduce((s, q, n) => s + (n in antworten && richtig(n) ? q.zaehlt : 0), 0), hoehe = s => s ? BERGE[s - 1].hoehe : 400;
let lauf = 0; const HALT = Symbol(), schlaf = ms => new Promise(r => setTimeout(r, ms));
const neu = () => { const ich = ++lauf; return async x => { const r = await (typeof x === 'number' ? schlaf(x) : x); if (ich !== lauf) throw HALT; return r; }; };
const los = f => (...a) => f(...a).catch(e => { if (e !== HALT) throw e; });
const oderTippen = ms => new Promise(r => { const f = () => { clearTimeout(u); removeEventListener('pointerdown', f); r(); }, u = setTimeout(f, ms); setTimeout(() => addEventListener('pointerdown', f), 350); });
const ton = {
an: true, dran: false, puffer: {}, ctx: null, regler: null,
async holen() { const b = await (await fetch('ton.pack?' + TON.stand)).arrayBuffer(), D = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100); let o = 0; await Promise.all(TON.teile.map(([n, l]) => { const s = b.slice(o, o += l); return new Promise((ok, no) => D.decodeAudioData(s, ok, no)).then(p => { this.puffer[n] = p; }, () => {}); })); },
wecken() { this.dran = true; this.stelle(); }, schlafen() { this.dran = false; this.stelle(); },
stelle() {
const soll = this.dran && this.an && !document.hidden; try { if (navigator.audioSession) navigator.audioSession.type = soll ? 'playback' : 'auto'; } catch {}
if (!soll) { this.ruhe(); try { this.ctx?.suspend().catch(() => {}); } catch {} return; }
try { if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.regler = this.ctx.createGain(); this.regler.connect(this.ctx.destination); } if (this.ctx.state !== 'running') this.ctx.resume(); } catch {}
},
spiel(n, { laut = 1, tempo = 1, in: spaeter = 0, danach } = {}) { const p = this.puffer[n]; if (!p || !this.an || !this.ctx || document.hidden) return void danach?.(); const q = this.ctx.createBufferSource(), g = this.ctx.createGain(); q.buffer = p; q.playbackRate.value = tempo; g.gain.value = laut; q.connect(g).connect(this.regler); q.start(this.ctx.currentTime + spaeter); this.laufen.add(q); q.onended = () => { if (this.laufen.delete(q)) danach?.(); }; },
laufen: new Set(), ruhe() { for (const q of this.laufen) try { q.stop(); } catch {} this.laufen.clear(); },
};
const zittern = ms => { try { ton.an && navigator.vibrate?.(ms); } catch {} };
let art = 'avif';
class Stapel {
constructor(name, alle) { this.name = name; this.alle = alle; this.b = new Map(); }
holen() { return this.p ||= this.lade().catch(e => { this.p = null; throw e; }); }
async lade() {
const r = await fetch(`bilder/${this.name}.${art}.pack?${EIN.stand}`); if (!r.ok) throw Error(this.name); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), l = new Uint32Array(b, 4, n); let o = 4 + 4 * n; this.teile = [...l].map(x => { o += x; return new Blob([new Uint8Array(b, o - x, x)], { type: 'image/' + art }); });
this.n = n; try { this.b.set(0, await createImageBitmap(this.teile[0])); } catch (e) { if (art !== 'avif') throw e; art = 'webp'; return this.lade(); }
if (this.alle) for (let i = 1; i < n; i++) this.b.set(i, await createImageBitmap(this.teile[i]));
}
vor(i, k = 5) { for (let j = i; j < Math.min(this.n, i + k); j++) if (!this.b.has(j)) { this.b.set(j, null); createImageBitmap(this.teile[j]).then(x => this.b.set(j, x), () => {}); } for (const [j, x] of this.b) if (j < i - 1 && x) { x.close(); this.b.delete(j); } }
leeren() { for (const x of this.b.values()) x?.close(); this.b.clear(); }
}
const S = Object.fromEntries(['kopf', 'nei', 'guet', 'maul', 'finale', 'sturz'].map(n => [n, new Stapel(n, n === 'kopf')]));
const kopf = id('kopf').getContext('2d'), maske = document.createElement('canvas'); maske.width = 612; maske.height = 728;
{ const m = maske.getContext('2d'); m.fillStyle = '#000'; m.shadowColor = '#000'; m.shadowBlur = 20; m.shadowOffsetX = 2000; m.fillRect(-2000 + 24, 24, 612 - 48, 728 - 48); }
const MUND = [13, 10, 8, 6, 4, 3], KAUEN = [17, 18, 19, 20, 21, 22, 23, 24, 25], ZU = [13, 14, 16]; let rede = null, plan = [], zuletzt = -1;
const male = i => { const b = S.kopf.b.get(i); if (!b || i === zuletzt) return; zuletzt = i; kopf.globalCompositeOperation = 'copy'; kopf.drawImage(b, 0, 0); kopf.globalCompositeOperation = 'destination-in'; kopf.drawImage(maske, 0, 0); };
function kuhtakt(jetzt) {
if (rede) { const i = Math.floor((jetzt - rede.t0) / 1000 * 12); if (i < rede.mund.length) return i >= 0 && male(MUND[rede.mund[i]]); plan = [...rede.danach]; rede = null; }
if (still.matches) return male(plan.shift() ?? 13);
if (!plan.length) { const z = Math.random(), ruhe = Array.from({ length: 8 + Math.random() * 14 }, (_, i) => ZU[(i / 4 | 0) % 3]); plan = z < .5 ? [...KAUEN, ...KAUEN, ...(z < .25 ? KAUEN : [])] : [...ruhe, 15, 15, ...ruhe.slice(0, 5)]; }
male(plan.shift());
}
{ let letzt = -1; const takt = t => { requestAnimationFrame(takt); const n = Math.floor(t / 1000 * 12); if (n !== letzt) { letzt = n; if (S.kopf.b.size && !welt.hidden && !schnittAn) kuhtakt(performance.now()); } }; requestAnimationFrame(takt); }
function sprich(n, danach = []) { ton.spiel(n); rede = { mund: TON.mund[n], t0: performance.now() + 20, danach }; return TON.mund[n].length / 12 * 1000; }
let schnittAn = false; const schnittEl = id('schnitt'), scharf = $('.scharf').getContext('2d'), weich = $('.weich').getContext('2d'); weich.imageSmoothingQuality = 'high';
const schnittWeg = () => { schnittAn = false; schnittEl.classList.remove('an'); spiel.classList.remove('film'); }, boden = an => id('boden').classList.toggle('aus', !an);
async function schnitt(w, name, { stimme, von = 0, bis = 1e9, laut, dabei } = {}) {
const s = S[name]; if (still.matches || (quer.matches && name !== 'finale')) return false; try { await w(Promise.race([s.holen(), schlaf(1500).then(() => { throw 0; })])); } catch (e) { if (e === HALT) throw e; return false; }
bis = Math.min(bis, s.n); s.vor(von); for (let k = 0; k < 40 && !s.b.get(von); k++) await w(16);
let da = -1; schnittAn = true; if (stimme) ton.spiel(stimme, { laut }); const t0 = performance.now(); dabei?.();
for (;;) { const i = Math.min(bis, von + Math.floor((performance.now() - t0) / 1000 * 12)); if (i >= bis) break; if (i !== da) { const b = s.b.get(i); if (b) { scharf.drawImage(b, 0, 0); weich.drawImage(b, 0, 0, 18, 32); if (da < 0) { schnittEl.classList.add('an'); spiel.classList.add('film'); } da = i; } s.vor(i); } await w(new Promise(requestAnimationFrame)); }
s.leeren(); return true;
}
let blick = null, ort = { s: 1, l: 0, t: 0 }; const form = () => quer.matches ? [-623, 95, 1376, 860] : [-82, -87, 680, 1278], H = () => spiel.clientHeight, kasten = e => e.getBoundingClientRect();
function passe([x0, y0, x1, y1], [l, o, r, u], max) {
const [fx, fy, fw, fh] = form(), V = innerWidth, h = H(), s = Math.max(Math.min((r - l) / (x1 - x0), (u - o) / (y1 - y0), max), V / fw, h / fh);
return { s, l: Math.min(0, Math.max(V - fw * s, (l + r) / 2 - ((x0 + x1) / 2 - fx) * s)), t: Math.min(0, Math.max(h - fh * s, (o + u) / 2 - ((y0 + y1) / 2 - fy) * s)) };
}
const BLICK = {
start: () => quer.matches ? passe([80, 180, 450, 720], [innerWidth * .46, H() * .04, innerWidth, H()], 1.9) : passe([84, 188, 434, 596], [0, kasten($('#start h1')).bottom + 2, innerWidth, kasten($('#start .fuss')).top - 4], 1.35),
frage: () => quer.matches ? passe([80, 180, 450, 610], [innerWidth * .48, H() * .04, innerWidth, H()], 2.2) : passe([98, 214, 424, 530], [0, kasten($('.wort')).bottom - 4, innerWidth, kasten($('.antworten')).top - 2], 1.4),
nah: () => quer.matches ? passe([110, 250, 420, 590], [innerWidth * .3, 0, innerWidth, H()], 3.4) : passe([120, 230, 410, 570], [0, H() * .1, innerWidth, H()], 2),
fels: () => quer.matches ? passe([80, 180, 450, 955], [innerWidth * .46, 0, innerWidth, H()], 1.4) : passe([90, 168, 440, 1000], [0, $('.hoehe') ? $('.hoehe').offsetTop + $('.hoehe').offsetHeight + 6 : H() * .2, innerWidth, H()], 1),
};
function kamera(name, ms = 0, kurve = 'cubic-bezier(.35,0,.12,1)') { blick = name; ort = BLICK[name](); lw.style.transition = ms && !still.matches ? `transform ${ms}ms ${kurve}` : 'none'; lw.style.transform = `translate3d(${ort.l}px,${ort.t}px,0) scale(${ort.s})`; }
const aufSchirm = (x, y) => { const [fx, fy] = form(); return [ort.l + (x - fx) * ort.s, ort.t + (y - fy) * ort.s]; };
function ruck(k = 1) { if (still.matches) return; for (const e of [welt, schnittEl]) e.animate([{ transform: 'none' }, { transform: `translateY(${7 * k}px) scale(${1 + .010 * k})`, offset: .22 }, { transform: `translateY(${-3 * k}px) scale(1.004)`, offset: .55 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
let gr = 0; addEventListener('resize', () => { cancelAnimationFrame(gr); gr = requestAnimationFrame(() => { if (blick && !document.body.classList.contains('tippt') && !welt.hidden) try { kamera(blick); if (blick === 'fels') stelle(mannStufe); } catch {} }); });
let mannStufe = 0; const hoch = s => -85 + (6 - s) * (quer.matches ? 34 : 46), stelle = (s, extra = 0) => { mannStufe = s; mann.style.transform = `translateY(${hoch(s) + extra}px)`; }, zug = 'cubic-bezier(.2,.75,.35,1)';
const mannBilder = () => { if (!mann.firstChild) mann.innerHTML = ['haelt', 'faellt-a', 'faellt-b'].map(n => `<picture class="${n}"><source type="image/avif" srcset="bilder/sturz-${n}.avif"><img src="bilder/sturz-${n}.webp" alt=""></picture>`).join(''); };
async function klettern(w, s, zuege = 4) {
mann.dataset.bild = 'haelt'; const ziel = hoch(s), von = ziel + 90 + zuege * 78; mannStufe = s; if (still.matches) return stelle(s);
for (let k = 0; k < zuege; k++) { const a = von + (ziel - von) * k / zuege, b = von + (ziel - von) * (k + 1) / zuege, d = k % 2 ? 1 : -1; mann.animate([{ transform: `translate(${k ? -d * 5 : 0}px,${a}px) rotate(${k ? -d * 2.6 : 0}deg)` }, { transform: `translate(${k < zuege - 1 ? d * 5 : 0}px,${b}px) rotate(${k < zuege - 1 ? d * 2.6 : 0}deg)` }], { duration: 250, easing: zug, fill: 'forwards' }); ton.spiel('griff', { laut: .9, tempo: 1 + .07 * k, in: .10 }); await w(250); }
stelle(s); mann.getAnimations().forEach(a => a.cancel());
}
async function fallen(w) {
if (still.matches) { mann.dataset.bild = ''; return; }
const y = hoch(mannStufe), weg = 760; mann.dataset.bild = 'haelt';
mann.animate([{ transform: `translate(0,${y}px)` }, { transform: `translate(-4px,${y + 2}px) rotate(-3.4deg)`, offset: .3 }, { transform: `translate(4px,${y + 5}px) rotate(3.6deg)`, offset: .7 }, { transform: `translate(0,${y + 8}px) rotate(-1.6deg)` }], { duration: 230, fill: 'forwards' });
ton.spiel('schrei', { in: .08 }); ton.spiel('wusch', { in: .2, laut: .8 }); await w(230);
const sn = id('schnee'); sn.style.setProperty('--y', 664 + y); sn.classList.remove('an'); void sn.offsetWidth; sn.classList.add('an'); ruck(.8); zittern(40);
mann.animate([{ transform: `translate(0,${y + 8}px) rotate(-1.6deg)` }, { transform: `translate(-16px,${y + weg}px) rotate(-22deg)` }], { duration: 560, easing: 'cubic-bezier(.33,0,.67,.33)', fill: 'forwards' });
for (let k = 0; k < 7; k++) { mann.dataset.bild = k % 2 ? 'b' : 'a'; await w(80); }
mann.dataset.bild = ''; mann.getAnimations().forEach(a => a.cancel()); sn.classList.remove('an');
}
const wortBild = n => WORTE[n].teile.map(([l, t, b, c], i) => `<picture style="--l:${l}%;--t:${t}%;--b:${b}%;--c:${c}%"><source type="image/avif" srcset="bilder/${n}-${i}.avif"><img src="bilder/${n}-${i}.webp" alt=""></picture>`).join('');
function einschlag(e, maul, k) {
e.classList.add('da'); if (still.matches) return; const r = kasten(e), dx = maul[0] - r.x - r.width / 2, dy = maul[1] - r.y - r.height / 2;
e.animate([{ transform: `translate(${dx}px,${dy}px) scale(.06) rotate(${k % 2 ? 14 : -14}deg)`, easing: 'cubic-bezier(.3,.1,.5,1)' }, { transform: `translate(${dx * .02}px,${dy * .02}px) scale(1.34) rotate(${k % 2 ? -4 : 4}deg)`, offset: .52, easing: 'cubic-bezier(.5,0,.8,.6)' }, { transform: 'scale(.93)', offset: .76, easing: 'ease-out' }, { transform: 'scale(1.03)', offset: .9 }, { transform: 'none' }], { duration: 380 });
setTimeout(() => { if (!e.isConnected) return; ton.spiel('wort', { tempo: 1.12 - k * .05, laut: .8 }); ruck(1); zittern(12); }, 275);
}
function wortWeg(gut) { if (still.matches) return; document.querySelectorAll('.wort picture').forEach((e, k) => e.animate(gut ? [{ transform: 'none' }, { transform: 'translateY(10px) scale(1.04)', offset: .25 }, { transform: `translateY(-46svh) scale(.8) rotate(${k % 2 ? 8 : -8}deg)` }] : [{ transform: 'none' }, { transform: `translateY(6px) rotate(${k % 2 ? 7 : -7}deg)`, offset: .2, easing: 'cubic-bezier(.4,0,.8,.4)' }, { transform: `translate(${(k % 2 ? 1 : -1) * 40}px,110svh) rotate(${k % 2 ? 50 : -44}deg)` }], { duration: gut ? 420 : 620, delay: k * 40, easing: 'ease-in', fill: 'both' })); }
const zeige = html => { tafel.innerHTML = html; }, fokus = s => $(s)?.focus({ preventScroll: true }), stand = id('stand'), setzeStand = s => { stand.textContent = punkt(hoehe(s)) + ' m'; stand.setAttribute('aria-label', `Du bist auf ${punkt(hoehe(s))} Metern`); };
const weiter = (k, n) => { history.pushState({ k, n }, ''); };
function grund() { document.documentElement.classList.remove('lang'); scrollTo(0, 0); hinten.innerHTML = ''; id('start').hidden = true; welt.hidden = false; schnittWeg(); id('dunkler').classList.remove('an'); boden(true); id('schatten').hidden = false; spiel.style.cssText = ''; document.body.classList.remove('tippt'); ton.ruhe(); rede = null; }
function startseite() { neu(); grund(); ton.schlafen(); antworten = []; zeige(''); id('start').hidden = false; id('start').classList.remove('weg'); stand.hidden = true; mann.dataset.bild = ''; kamera('start', 0); }
const frage = los(async (n, erste) => {
const w = neu(), q = FRAGEN[n]; if (!erste) grund(); if (ton.ctx) ton.wecken(); vorrat(); antworten.length = n; mann.dataset.bild = ''; setzeStand(stufe()); stand.hidden = false;
zeige(`<section class="tafel frage" lang="de-CH"><h2 class="nurton" tabindex="-1">Frage ${n + 1} von ${FRAGEN.length}. Die Kuh sagt: <span lang="gsw">${q.text}</span></h2><button type="button" class="wort" style="--form:${WORTE[q.wort].form}" aria-label="Nochmals hören: ${q.text}">${wortBild(q.wort)}</button><div class="antworten warte${q.wahl.length > 3 ? ' vier' : ''}">${q.wahl.map(t => `<button type="button">${t}</button>`).join('')}</div></section>`);
const wort = $('.wort'), silben = [...wort.children], box = $('.antworten'), knoepfe = [...box.children]; fokus('.frage h2');
if (n === LETZTE && !navigator.connection?.saveData) for (const s of [stufe(), stufe() + q.zaehlt]) bergHolen(BERGE[s - 1]);
knoepfe.forEach((k, i) => k.onclick = () => antwort(n, i));
if (erste) { id('start').classList.add('weg'); kamera('frage', 900); await w(Promise.race([bereit || anfang(), schlaf(3000)])); ton.spiel('glocke', { laut: .7 }); await w(260); sprich('gruezi'); await w(800); id('start').hidden = true; } else { kamera('frage', schnittVorher ? 0 : 700); await w(n === LETZTE && !quer.matches ? 200 : 520); }
schnittVorher = false; let film = false; const fliege = maul => q.silben.map(async (t, k) => { await w(t * 1000); einschlag(silben[k], maul, k); }), alle = p => w(Promise.all(p));
if (n === LETZTE) film = await schnitt(w, 'maul', { stimme: 'isch', dabei: () => { const m = quer.matches ? [innerWidth * .93 - H() * .28, H() * .84] : [innerWidth / 2, H() * .8]; $('.frage').insertAdjacentHTML('beforeend', '<p class="spruch gross" lang="gsw">S Passwort isch</p>'); w(2060).then(() => { $('.spruch')?.remove(); return Promise.all(fliege(m)); }).catch(() => {}); } });
if (film) schnittWeg(); else {
if (n === LETZTE) { if (!still.matches) kamera('nah'); sprich('isch'); wort.insertAdjacentHTML('afterend', '<p class="spruch gross" lang="gsw">S Passwort isch</p>'); await w(2060); $('.spruch')?.remove(); } const d = n === LETZTE ? 1500 : sprich(q.wort);
await alle(fliege(aufSchirm(270, 498))); await w(Math.max(0, Math.min(420, d - q.silben.at(-1) * 1000))); if (n === LETZTE) { kamera('frage', 500); await w(240); }
}
box.classList.remove('warte'); wort.onclick = () => { sprich(q.wort); if (!still.matches) wort.animate([{ transform: 'none' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 260 }); };
});
let schnittVorher = false;
const antwort = los(async (n, i) => {
const w = neu(), q = FRAGEN[n], box = $('.antworten'), k = [...box.children]; antworten[n] = i; alle = [...antworten]; const gut = richtig(n); if (n === LETZTE) { bergHolen(BERGE[stufe() - 1]); vorschau.holen(BERGE[stufe() - 1]); } ton.wecken();
box.classList.add('fertig'); k[i].classList.add(gut ? 'gut' : 'falsch'); if (!gut) k[q.gut].classList.add('gut'); $('.wort').onclick = null; zittern(8);
if (gut) {
if (n === LETZTE) { await w(420); tafel.firstChild.hidden = true; stand.hidden = true; boden(false); if (quer.matches) await finaleQuer(w); else if (await schnitt(w, 'finale', { stimme: 'finale' })) await schnitt(w, 'guet', { stimme: 'guet' }); return ziel(true); }
if (n === KANTON && i === 1) { wortWeg(true); await w(260); const d = sprich('leid'); tafel.firstChild.insertAdjacentHTML('beforeend', '<p class="spruch gross" lang="gsw">Oh. S tuet mer läid.</p>'); ansage('Die Kuh sagt: Oh. S tuet mer läid.'); await w(d + 150); }
else { await w(120); sprich('guet', [1, 0, 0, 0, 1, 15]); await w(720); wortWeg(true); }
box.classList.add('weg'); await w(260);
} else { wortWeg(false); await w(520); tafel.firstChild.hidden = true; boden(false); if (await schnitt(w, 'nei', { stimme: 'nei' })) schnittVorher = true; else { if (!still.matches) kamera('nah'); await w(sprich('nei')); } }
await wende(w, n, gut);
});
async function finaleQuer(w) {
if (!await schnitt(w, 'finale', { stimme: 'finale', bis: 10 })) return; schnittWeg(); mann.dataset.bild = 'haelt'; stelle(6); kamera('fels');
zeige(`<section class="tafel"><div class="wort allein" style="--form:${WORTE.chuchi.form}" aria-hidden="true">${wortBild('chuchi')}</div></section>`);
await w(Promise.all([...$('.wort').children].map(async (e, k) => { await w([0, 170, 420, 670][k]); einschlag(e, aufSchirm(270, 640), k); }))); await w(1150);
wortWeg(true); await w(260); kamera('nah'); await w(sprich('guet') + 120);
}
let gefallen = 0;
async function wende(w, n, gut) {
const alt = stufe(n), neue = stufe(n + 1);
if (gut) {
const b = BERGE[neue - 1]; zeige(`<section class="tafel"><p class="hoehe"><b><i style="font-style:normal">${punkt(hoehe(alt))}</i><small>m</small></b><span>${b.berg}</span></p></section>`); ansage(`Richtig. Du bist auf ${punkt(b.hoehe)} Metern, ${b.berg}.`); stand.hidden = true; boden(false); kamera('fels', 640);
zaehle($('.hoehe i'), hoehe(alt), b.hoehe, 1050); await w(180); const k = klettern(w, neue); ton.spiel('hoch', { in: .75, laut: .9 }); await w(k); await w(oderTippen(900)); return naechste(n);
}
schnittWeg(); mann.dataset.bild = 'haelt'; stelle(alt); kamera('fels', 0); zeige(''); ansage(`Nein. ${FRAGEN[n].sinn} Du bleibst auf ${punkt(hoehe(alt))} Metern.`);
await w(300); await fallen(w); if (!gefallen++ || n === LETZTE) { if (await schnitt(w, 'sturz', { von: 2, dabei: () => { ton.spiel('puff', { in: .42 }); } })) await w(200); }
if (n < LETZTE) schnittWeg(); id('dunkler').classList.add('an'); zeige(`<section class="tafel"><div class="erklaerung"><p class="gross">${FRAGEN[n].sinn}</p><button type="button" class="knopf">${n < LETZTE ? 'Weiter' : 'Wie hoch bin ich?'}</button></div></section>`); $('.erklaerung button').onclick = () => naechste(n); fokus('.erklaerung button');
if (n < LETZTE) { await w(350); await klettern(w, alt); }
}
function naechste(n) { if (n < LETZTE) { weiter('frage', n + 1); frage(n + 1); } else ziel(true); }
function zaehle(e, von, bis, ms) { if (still.matches || von === bis) { e.textContent = punkt(bis); return; } const t0 = performance.now(), f = t => { const x = Math.min(1, Math.max(0, (t - t0) / ms)), y = 1 - (1 - x) ** 3; e.textContent = punkt(Math.round(von + (bis - von) * y)); if (x < 1 && e.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }
const vorschau = {
pfad: e => `vorschau/${vorschau.berg}.${e}?${EIN.vorschau}`,
holen(b) {
if (this.berg === b.id) return; this.berg = b.id; this.film = null; foto(this.pfad(art)); if (still.matches || navigator.connection?.saveData) return;
const v = this.film = document.createElement('video'); for (const k of ['muted', 'defaultMuted', 'loop', 'playsInline', 'disablePictureInPicture', 'disableRemotePlayback']) v[k] = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.preload = 'auto'; v.tabIndex = -1; v.onplaying = () => { v.classList.add('da'); v.parentNode?.querySelector('.film')?.remove(); }; v.src = this.pfad('mp4'); v.load();
},
html(b) { return `<div class="vorschau weg-beim-tippen" role="img" aria-label="Die App im Handy: Du steigst auf den Berg, drehst eine Karteikarte um, antwortest Nina, schlägst ein Wort nach, sprichst ins Mikrofon, baust einen Satz, bestellst einen Tee, hörst zu, bist 100 Tage in Folge dabei, gehst zur nächsten Etappe und stehst auf der Rigi."><div class="geraet"><div class="schirm"><picture><source type="image/avif" srcset="${this.pfad('avif')}"><img src="${this.pfad('webp')}" width="402" height="874" alt=""></picture></div></div></div>`; },
zeigen() {
const v = this.film; if (!v) return; this.sicht?.disconnect(); $('.schirm').append(v);
const alsBild = e => { if (e.name !== 'NotAllowedError' || !v.isConnected || v.parentNode.querySelector('.film')) return; const b = new Image(); b.alt = ''; b.className = 'film'; b.onload = () => b.classList.add('da'); b.onerror = () => b.remove(); b.src = v.src; v.before(b); };
this.sicht = new IntersectionObserver(l => l.at(-1).isIntersecting ? v.play().catch(alsBild) : v.pause()); this.sicht.observe(v);
},
};
const bergBild = (b, nach) => `<picture><source type="image/avif" media="(max-aspect-ratio:4/5),(max-width:559px)" srcset="../bilder/${b.id}-hoch-620${nach}.avif 620w,../bilder/${b.id}-hoch-930${nach}.avif 930w" sizes="max(103vw,64vh)"><source type="image/webp" media="(max-aspect-ratio:4/5),(max-width:559px)" srcset="../bilder/${b.id}-hoch-620${nach}.webp 620w,../bilder/${b.id}-hoch-930${nach}.webp 930w" sizes="max(103vw,64vh)"><source type="image/avif" srcset="../bilder/${b.id}-breit-1680${nach}.avif"><img src="../bilder/${b.id}-breit-1680${nach}.webp" alt="" fetchpriority="high"></picture>`;
const bergDa = {}, bergHolen = b => { if (bergDa[b.id]) return; const e = bergDa[b.id] = document.createElement('div'); e.innerHTML = bergBild(b, '') + bergBild(b, '-vorn'); };
async function nebel(w, f) { const e = id('nebel'); if (still.matches) return f(); await w(e.animate([{ opacity: 0, transform: 'scale(1.3)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).finished); f(); await w(60); e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 800, easing: 'cubic-bezier(.2,.5,.3,1)' }); e.getAnimations()[0]?.cancel(); }
const sofort = f => { f(); for (const e of [hinten, tafel]) for (const a of e.getAnimations({ subtree: true })) a.finish(); };
let getippt = ''; const sichern = () => { const f = id('mail'); if (f) getippt = f.value; merk.setze('resultat', JSON.stringify({ antworten, getippt, dabei: anmelden.dabei })); };
addEventListener('pagehide', () => { const f = id('mail'); if (f) { sichern(); f.blur(); } });
const mitMail = () => !!anmelden.laden && anmelden.geraet === 'iPhone' && anmelden.offen;
const passtNeben = () => mitMail() && innerHeight >= 610 && matchMedia('(max-aspect-ratio:4/5)').matches;
const herkunft = () => [kampagne.utm_content && /^(fb|ig|msg|an|th)$/.test(kampagne.utm_source) ? 'meta' : kampagne.utm_source, kampagne.utm_content || kampagne.utm_campaign].join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, 30).replace(/-$/, '') || 'kuh-test';
const storeLink = () => `${anmelden.laden}${EIN.pt ? `?pt=${EIN.pt}&amp;ct=${herkunft()}&amp;mt=8` : ''}`, imStore = () => `<a class="knopf" id="laden" href="${storeLink()}">Im App Store laden</a>`;
const zumStore = () => setTimeout(() => { const a = document.querySelector('.dabei #laden'); if (a) location.href = a.href; }, 1300);
const ziel = los(async (neuDa, wieder) => {
const w = neu(), s = stufe(FRAGEN.length) || 1, b = BERGE[s - 1]; bergHolen(b); vorschau.holen(b); if (neuDa) weiter('ziel'); sichern();
const bauen = () => {
const neben = passtNeben(), handy = vorschau.html(b);
grund(); welt.hidden = true; stand.hidden = true; id('schatten').hidden = true; ton.spiel('gipfel', { laut: .8, danach: () => ton.schlafen() }); hinten.innerHTML = `<div class="berg" aria-hidden="true"><div>${bergBild(b, '')}</div><p class="zahl">${punkt(b.hoehe)}<small>m</small></p><div class="vorn">${bergBild(b, '-vorn')}</div></div>`;
zeige(`<section class="tafel ziel${neben ? ' neben' : ''}"><p class="du" aria-hidden="true">Kein Sprachtest: Du stehst auf</p><p class="zahl breit" aria-hidden="true">${punkt(b.hoehe)}<small>m</small></p><p class="gipfel" aria-hidden="true">${b.berg}</p><div class="inhalt">${neben ? '<div class="blick"><div>' : ''}<h2 class="gross" tabindex="-1"><span class="nurton">Nur zum Spass, kein Sprachtest: Du stehst auf ${punkt(b.hoehe)} Metern, ${b.berg}. </span>${s === 6 ? 'Du bist oben.' : 'Willst du ganz nach oben?'}</h2><p class="satz">${mitMail() ? 'Die App ist da. Trag deine E-Mail ein, dann geht es in den App Store.' : anmelden.laden ? 'Die App ist da. Der Start ist gratis.' : anmelden.satz}</p>${neben ? `</div>${handy}</div>` : ''}
${mitMail() ? `<form novalidate><label class="nurton" for="mail">Deine E-Mail</label><input class="feld" id="mail" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="deine@mail.ch" enterkeyhint="send" aria-describedby="meldung klein"><div class="falle" aria-hidden="true"><label>Webseite<input type="text" name="webseite" tabindex="-1" autocomplete="off"></label></div><button class="knopf">Weiter zum App Store</button><p class="meldung" id="meldung" role="alert"></p></form>
<p class="klein" id="klein">Wir schreiben dir, wenn es Neues zur App gibt. Abmelden jederzeit. <a href="../datenschutz.html">Datenschutz</a></p>` : anmelden.laden ? `<div class="holen">${imStore()}${anmelden.geraet ? '' : EIN.qr}</div>` : `<form novalidate><label class="nurton" for="mail">Deine E-Mail</label><input class="feld" id="mail" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="deine@mail.ch" enterkeyhint="send" aria-describedby="meldung klein"><div class="falle" aria-hidden="true"><label>Webseite<input type="text" name="webseite" tabindex="-1" autocomplete="off"></label></div><button class="knopf">Sag mir Bescheid</button><p class="meldung" id="meldung" role="alert"></p></form>
<p class="klein" id="klein">Kein Spam, abmelden jederzeit. <a href="../datenschutz.html">Datenschutz</a></p>`}</div>${neben ? '' : handy}
<div class="danach weg-beim-tippen">${anmelden.laden && !mitMail() ? imStore().replace('laden', 'hin') : anmelden.offen && !neben ? `<button type="button" class="knopf" id="hin">${mitMail() ? 'Weiter zum App Store' : 'Sag mir Bescheid'}</button>` : ''}<button type="button" class="knopf zweiter" id="teilen">Freunde herausfordern</button><a class="leise" href="${mitMail() ? storeLink() + '">Ohne E-Mail weiter' : anmelden.laden ? '../#app">Zuerst hier ausprobieren' : '../">Ohne E-Mail weiter'}</a></div></section>`);
document.documentElement.classList.add('lang'); vorschau.zeigen(); if (anmelden.laden && !mitMail()) { for (const k of [id('laden'), id('hin')]) k.addEventListener('click', () => messung.lead('App Store')); id('teilen').onclick = teilen; fokus('.ziel h2'); return; }
anmelden.binde($('form'), werte, bot => { bot || messung.lead(); weiter('dabei'); dabei(); if (!bot && mitMail()) zumStore(); }); id('teilen').onclick = teilen; id('mail').addEventListener('focus', () => { document.createElement('div').innerHTML = EIN.oben; }, { once: true }); if (id('hin')) id('hin').onclick = () => { scrollTo(0, 0); id('mail').focus(); }; const f = id('mail'); f.value = getippt; f.oninput = sichern; tastatur(f); fokus('.ziel h2');
};
wieder ? sofort(bauen) : await nebel(w, bauen);
});
const teilen = async e => { const t = `Ich bin auf ${punkt(hoehe(stufe(FRAGEN.length) || 1))} m. Und du?`, url = EIN.adresse + '/test/', k = e.currentTarget; try { if (navigator.share) return await navigator.share({ text: t, url }); await navigator.clipboard.writeText(`${t} ${url}`); k.textContent = 'Link kopiert'; } catch (f) { if (f.name !== 'AbortError') { k.textContent = url.replace('https://', ''); k.style.userSelect = 'all'; } } };
function tastatur(feld) {
const v = window.visualViewport, setze = () => { if (!document.body.classList.contains('tippt') || !v) return; spiel.style.height = v.height + 'px'; spiel.style.top = v.offsetTop + 'px'; };
feld.onfocus = () => { if (!matchMedia('(pointer:coarse)').matches) return; document.body.classList.add('tippt'); document.documentElement.classList.remove('lang'); setze(); v?.addEventListener('resize', setze); v?.addEventListener('scroll', setze); };
feld.onblur = () => setTimeout(() => { if (document.activeElement === feld) return; document.body.classList.remove('tippt'); if ($('.ziel')) document.documentElement.classList.add('lang'); spiel.style.height = spiel.style.top = ''; v?.removeEventListener('resize', setze); v?.removeEventListener('scroll', setze); }, 120);
}
const anmelden = (S => {
let unterwegs = false, dabei = false, heikel = false;
const satz = {"iPhone":"Wir schreiben dir, sobald die App fürs iPhone da ist.","Android":"Die App gibt es schon fürs iPhone. Wir schreiben dir, sobald sie für Android da ist.","sonst":"Wir schreiben dir, sobald die App für iPhone oder Android da ist.","dann":"Wir schreiben dir von info@swisstalkapp.ch, sobald die App für Android da ist. Auf Instagram siehst du den Start zuerst.","mitte":[" Bei deinem Anbieter landen neue Absender oft im Spam."," Auf Instagram siehst du den Start zuerst."]}, wer = navigator.userAgent, geraet = /iPhone|iPad|iPod/.test(wer) || /Macintosh/.test(wer) && navigator.maxTouchPoints > 1 ? 'iPhone' : /Android/.test(wer) ? 'Android' : '';
const ANBIETER = 'gmail.com googlemail.com hotmail.com hotmail.ch hotmail.de outlook.com outlook.de icloud.com gmx.ch gmx.de gmx.at gmx.net gmx.com bluewin.ch sunrise.ch hispeed.ch yahoo.com yahoo.de web.de proton.me protonmail.com'.split(' '), ECHT = ['mail.com', 'email.com', 'ymail.com'];
const vertippt = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
const gemeint = a => { const i = a.lastIndexOf('@') + 1, d = a.slice(i).toLowerCase(), g = /^g(oogle)?mail\.(?!com$)/.test(d) ? 'gmail.com' : !ANBIETER.includes(d) && !ECHT.includes(d) && ANBIETER.find(x => vertippt(d, x)); return g ? a.slice(0, i) + g : ''; };
async function senden(adresse, mehr) {
const { ziel, felder, fest, json, blind } = S, werte = { mail: adresse, ...mehr, quelle: [mehr.quelle, geraet].filter(Boolean).join(', ') }, paare = [...Object.entries(fest || {}), ...Object.entries(werte).filter(([k, v]) => felder[k] && v).map(([k, v]) => [felder[k], v])], halt = new AbortController(), u = setTimeout(() => halt.abort(), 12000);
try { const r = await fetch(ziel, { method: 'POST', mode: blind ? 'no-cors' : 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: halt.signal, headers: { 'Content-Type': json ? 'application/json' : 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: json ? JSON.stringify(Object.fromEntries(paare)) : new URLSearchParams(paare).toString() }); if (!blind && (!r.ok || (await r.json().catch(() => null))?.success === false)) throw Error('Antwort ' + r.status); } finally { clearTimeout(u); }
}
return {
offen: !!S, geraet, laden: geraet === 'Android' ? '' : "https://apps.apple.com/ch/app/id6850598713",
satz: satz[geraet || 'sonst'], get dann() { return heikel ? satz.dann.replace(satz.mitte[1], satz.mitte.join('')) : satz.dann; }, folgen: "<a class=\"knopf zweiter\" href=\"https://www.instagram.com/swisstalk_switzerland/\" rel=\"noopener\">Auf Instagram folgen</a>",
testen: (weg, woher) => geraet === 'Android' && S ? `<p class="testen">Für Android suchen wir gerade Testleute.</p><a class="knopf" href="${weg}android/?utm_source=${woher}" target="_top">Auf Android mittesten</a>` : '',
get dabei() { return dabei; }, set dabei(j) { dabei = j; },
binde(f, werte, danach) {
const feld = f.querySelector('.feld'), m = f.querySelector('.meldung'), k = f.querySelector('.knopf'), oben = f.querySelector('label:not(.nurton)[for]'); let gefragt = '', seit = 0;
const sag = (t, falsch) => { m.textContent = t; falsch ? feld.setAttribute('aria-invalid', 'true') : feld.removeAttribute('aria-invalid'); };
if (oben) oben.textContent = this.satz;
f.onsubmit = async e => {
e.preventDefault(); if (!S || unterwegs) return;
const a = feld.value = feld.value.replace(/\s+/g, '').replace(/[.,;]+$/, '');
if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]{2,}$/.test(a)) { sag(a ? 'Da fehlt noch etwas in der Adresse.' : 'Trag hier deine E-Mail ein.', true); feld.focus(); return; }
sag(''); if (f.webseite.value) { dabei = true; return danach(true); }
const neu = gefragt !== a, frage = neu || Date.now() - seit < 900, merke = () => { if (neu) seit = Date.now(); gefragt = a; };
const besser = gemeint(a); if (besser && frage) { merke(); const b = document.createElement('button'); b.type = 'button'; b.textContent = besser; b.onclick = () => { feld.value = besser; k.click(); }; sag('Meinst du ', true); m.append(b, '? Sonst nochmals senden.'); return; }
if (this.vorher && !this.vorher(a)) return;
if (navigator.onLine === false) return sag('Du bist gerade offline. Versuch es gleich nochmals.');
const steht = k.textContent; let gut = false; unterwegs = true; k.disabled = true; k.textContent = 'Moment';
try { await senden(a, werte()); gut = true; } catch { sag(`Das hat nicht geklappt. Versuch es nochmals oder schreib an ${satz.dann.match(/\S+@[\w.]+\w/)[0]}.`); } finally { unterwegs = false; k.disabled = false; k.textContent = steht; if (!gut) k.focus({ preventScroll: true }); }
if (gut) { dabei = true; heikel = /@(hotmail|outlook|live|msn|yahoo|ymail|aol)\.[a-z.]+$/i.test(a); feld.blur(); danach(false); }
};
},
};
})({"ziel":"https://stats.sender.net/forms/er08Ok/subscribe","felder":{"mail":"email","meter":"{$meter}","kanton":"{$kanton}","quelle":"{$quelle}"},"json":true,"blind":false});
const kampagne = (() => { const p = new URLSearchParams(location.search), n = k => (p.get(k) || '').slice(0, 100); return { utm_source: n('utm_source'), utm_campaign: n('utm_campaign'), utm_content: n('utm_content') }; })(), werte = () => ({ meter: String(hoehe(stufe(FRAGEN.length) || 1)), kanton: FRAGEN[KANTON].wahl[antworten[KANTON]], quelle: Object.values(kampagne).filter(Boolean).join(' / '), ...kampagne });
const dabei = los(async wieder => {
const w = neu(), bauen = () => {
grund(); welt.hidden = true; stand.hidden = true; hinten.innerHTML = `<div class="welt" aria-hidden="true"><div class="atem">${EIN.oben}</div></div><div class="schatten"></div><div class="boden"></div>`;
const test = anmelden.testen('../', 'kuh-test'), spielen = k => `<a class="${k}" href="../#app">Jetzt gratis spielen</a>`;
zeige(`<section class="tafel start dabei"><h1 class="gross" lang="gsw" tabindex="-1">Du bisch debii.</h1><div class="fuss">${mitMail() ? `<p>Weiter geht es in der App.</p>${imStore()}<button type="button" class="knopf zweiter" id="teilen">Freunde herausfordern</button>` : test ? `${test}${anmelden.folgen}<p class="spaeter">${anmelden.dann}</p>` : `<p>${anmelden.dann}</p>${spielen('knopf')}${anmelden.folgen}<button type="button" class="${anmelden.folgen ? 'leise' : 'knopf zweiter'}" id="teilen">Freunde herausfordern</button>`}</div></section>`); if (id('teilen')) id('teilen').onclick = teilen; fokus('.dabei h1');
};
sichern(); wieder ? sofort(bauen) : await nebel(w, bauen);
});
const messSchalter = (() => {
const lies = (wo, k) => { try { return window[wo].getItem(k); } catch { return null; } };
const hier = (() => { try { if (!['Europe/Zurich', 'Europe/Vaduz', 'Europe/Busingen'].includes(Intl.DateTimeFormat().resolvedOptions().timeZone) || navigator.globalPrivacyControl) return false; localStorage.setItem('messen-geht', '1'); localStorage.removeItem('messen-geht'); return true; } catch { return false; } })();
return {
an: () => hier && lies('localStorage', 'messen') !== 'aus' && lies('sessionStorage', 'messen') !== 'nein',
aus() {
try { localStorage.setItem('messen', 'aus'); } catch {}
this.still();
},
still() {
window.fbq?.('consent', 'revoke'); window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' }); const ort = location.hostname;
try { localStorage.removeItem('_gcl_ls'); } catch {}
for (const name of ['_fbp', '_fbc', ...document.cookie.split(/;\s*/).map(k => k.split('=')[0]).filter(k => k.startsWith('_gcl_'))]) for (const d of ['', `;domain=${ort}`, `;domain=.${ort}`]) document.cookie = `${name}=;path=/;max-age=0${d}`;
},
};
})();
const messen = (seite, lead, danach) => {
const NR = '1950236349683582', zeile = document.querySelector('.messen'), an = () => !!NR && messSchalter.an(), WANN = ['pointerdown', 'keydown', 'scroll', 'focusin'];
const ADS = 'AW-18649883151/ZgyfCPim1tMdEI_E-rxF', vonGoogle = !!ADS && (/[?&](gclid|gbraid|wbraid)=[\w-]/.test(location.search) || /(^|;\s*)_gcl_(aw|gb|ag)=/.test(document.cookie)), WER = vonGoogle ? 'Meta und Google messen' : 'Meta misst';
let uhr;
const ladenGoogle = () => { if (!vonGoogle || window.gtag) return; window.dataLayer = []; const g = window.gtag = function () { window.dataLayer.push(arguments); }, nr = ADS.split('/')[0];
g('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' }); g('set', 'allow_ad_personalization_signals', false); g('js', new Date()); g('config', nr, { allow_enhanced_conversions: false });
const s = document.createElement('script'); s.async = true; s.fetchPriority = 'low'; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + nr; document.head.append(s); };
const laden = () => { ladenGoogle(); if (window.fbq) return; const f = window.fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); }; window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
f.disablePushState = true; const s = document.createElement('script'); s.async = true; s.fetchPriority = 'low'; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.append(s); f('set', 'autoConfig', false, NR); f('init', NR); };
const einmal = was => { let weg = []; try { weg = (sessionStorage.getItem('gemeldet') || '').split(' ').filter(Boolean); } catch {} const k = was === 'Lead' ? was : `${seite}:${was}`; if (weg.includes(k)) return false; try { sessionStorage.setItem('gemeldet', [...weg, k].join(' ')); } catch {} return true; };
const melde = (was, mehr = {}) => { if (!an() || !einmal(was)) return; laden(); window.fbq('track', was, mehr, { eventID: window.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2) }); if (was === 'Lead') window.gtag?.('event', 'conversion', { send_to: ADS }); };
const halt = () => { clearTimeout(uhr); for (const w of WANN) removeEventListener(w, erst, true); };
const rein = () => { halt(); melde('PageView'); };
const erst = e => { if (!e.target.closest?.('.messen')) rein(); };
const warten = () => { if (document.hidden) return document.addEventListener('visibilitychange', warten, { once: true }); uhr = setTimeout(rein, 2000); };
if (an()) { if (zeile) { if (vonGoogle) zeile.querySelector('span').textContent = WER + ', damit unsere Werbung die Richtigen erreicht.'; zeile.hidden = false; } for (const w of WANN) addEventListener(w, erst, { capture: true, passive: true }); warten(); }
if (zeile) zeile.querySelector('button').onclick = e => { halt(); messSchalter.aus(); zeile.querySelector('span').textContent = `Ausgeschaltet. ${WER} hier nicht mehr mit.`; const mehr = zeile.querySelector('a'); if (document.activeElement === e.currentTarget) mehr.focus({ preventScroll: true }); for (const x of zeile.querySelectorAll('button,i')) x.remove(); danach?.(); };
const nach = () => { if (NR && !messSchalter.an()) { halt(); messSchalter.still(); if (zeile?.querySelector('button')) { zeile.hidden = true; danach?.(); } } };
addEventListener('pageshow', e => { if (e.persisted) nach(); }); addEventListener('storage', nach);
return { start() { if (an()) rein(); melde('ViewContent'); }, lead(was = lead) { if (an()) rein(); melde('Lead', { content_name: was }); einmal('Lead'); } };
};
const messung = messen('test', 'iPhone-Warteliste', () => kamera('start', 400));
id('los').onclick = () => { ton.wecken(); messung.start(); weiter('frage', 0); frage(0, true); };
id('tonknopf').onclick = e => { ton.an = !ton.an; e.currentTarget.setAttribute('aria-pressed', ton.an); ton.stelle(); };
const reicht = n => { if (antworten.length < n) antworten = alle.slice(0, n); return antworten.length >= n; };
addEventListener('popstate', e => { const z = e.state || { k: 'start' }; if (z.k === 'frage' && reicht(z.n)) frage(z.n); else if (z.k === 'ziel' && reicht(FRAGEN.length)) ziel(false); else if (z.k === 'dabei' && anmelden.dabei) dabei(); else startseite(); });
addEventListener('keydown', e => { const k = document.querySelectorAll('.antworten:not(.warte):not(.fertig) button')[+e.key - 1]; if (k && !e.metaKey && !e.ctrlKey && !e.altKey) k.click(); });
document.addEventListener('visibilitychange', () => ton.stelle());
history.scrollRestoration = 'manual';
const foto = u => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = u; }); let geladen = false;
async function vorrat() { if (geladen) return; geladen = true; for (const n of quer.matches ? ['finale'] : ['nei', 'maul', 'sturz', 'finale', 'guet']) await S[n].holen().catch(() => {}); S.guet.leeren(); }
const wortFotos = q => Promise.all(WORTE[q.wort].teile.map((_, i) => foto(`bilder/${q.wort}-${i}.${art}`))); let bereit;
async function anfang() { const f = id('fels'); if (!f.complete) await new Promise(r => { f.onload = f.onerror = r; }); if (/\.webp/.test(f.currentSrc)) art = 'webp'; await (bereit = Promise.all([ton.holen().catch(() => {}), wortFotos(FRAGEN[0]), S.kopf.holen().catch(() => {})])); mannBilder(); for (const q of FRAGEN.slice(1)) await wortFotos(q); await schlaf(1200); if (!zurueck) vorrat(); }
const zurueck = (() => { const k = history.state?.k; if (k !== 'ziel' && k !== 'dabei') return ''; try { const v = JSON.parse(merk.lies('resultat')); if (v.antworten.length !== FRAGEN.length) return ''; ({ antworten, getippt, dabei: anmelden.dabei } = v); alle = [...antworten]; return k === 'dabei' && !v.dabei ? 'ziel' : k; } catch { return ''; } })();
if (zurueck) zurueck === 'dabei' ? dabei(true) : ziel(false, true); else { history.replaceState({ k: 'start' }, ''); kamera('start', 0); document.fonts?.ready.then(() => blick === 'start' && kamera('start', 0)); }
if (document.readyState === 'complete') anfang(); else addEventListener('load', anfang);
window.kuhtest = { S, ton, get stufe() { return stufe(FRAGEN.length); }, ziel(a) { antworten = a; alle = [...a]; ziel(true); } };
})();
