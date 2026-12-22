(() => {
const Z = {"stehen":0.6,"steigen":0.46,"paar":0.48,"tausch":0.22,"fahrt":1.15,"halt":1.307,"frage":1.6,"erster":2.05,"gipfel":8.05,"app":9,"wechsel":9.55,"app2":9.85,"hinunter":10.45,"stadt":11.15,"hinauf":13.03,"oben":13.83,"ende":14.13}, HOEHEN = [871,1797,2502,3238,4158,4478], LAGE = {"links":-92.815,"oben":169.637,"breite":721.5,"x":0.41,"y":0.323,"ratio":1.5,"etappen":"56 von 56"}, SCHNITT = {"hoch":[995,0,1290,2081],"breit":[132,-80,3216,2010],"foto":[3840,2560]}, PAARE = 3, RAND = [[0,[47,44,70],[30,22,28]],[0.1,[44,42,70],[164,160,162]],[0.2,[47,45,72],[149,136,141]],[0.3,[68,60,79],[170,155,166]],[0.4,[73,62,80],[111,102,122]],[0.5,[73,62,80],[146,132,152]],[0.7,[65,52,73],[166,156,176]],[0.9,[60,40,68],[151,142,161]],[1,[60,38,67],[108,101,118]],[1.1,[60,37,66],[122,114,131]],[1.2,[60,37,66],[96,90,106]],[1.3,[59,37,66],[102,95,112]],[1.4,[58,37,66],[128,120,139]],[1.5,[57,37,66],[120,112,130]],[1.7,[55,42,67],[114,107,124]],[1.9,[53,48,68],[72,67,79]],[2,[46,46,66],[36,32,38]],[2.1,[42,44,65],[20,19,22]],[2.6,[39,42,63],[20,20,22]],[2.7,[43,44,65],[14,13,16]],[2.8,[71,61,79],[30,28,33]],[2.9,[66,58,77],[108,102,114]],[3,[43,44,65],[48,42,50]],[3.1,[42,43,65],[14,12,14]],[3.5,[41,43,64],[22,20,22]],[3.7,[41,42,64],[22,20,22]],[3.8,[57,53,73],[21,18,20]],[3.9,[69,59,78],[53,48,56]],[4,[49,50,78],[104,98,110]],[4.1,[37,45,79],[24,21,24]],[4.8,[37,44,78],[20,18,20]],[4.9,[67,59,79],[28,24,30]],[5,[69,60,79],[90,84,96]],[5.1,[34,45,73],[68,62,72]],[5.2,[32,44,73],[32,30,34]],[5.3,[32,44,73],[22,18,23]],[5.8,[32,44,73],[24,22,26]],[5.9,[45,50,75],[20,16,22]],[6,[68,60,80],[41,36,44]],[6.1,[51,51,77],[112,104,119]],[6.2,[21,37,74],[38,34,40]],[6.3,[20,36,74],[27,24,29]],[6.9,[21,37,75],[26,23,28]],[7,[59,55,79],[28,25,30]],[7.1,[63,55,76],[71,65,76]],[7.2,[46,38,67],[93,86,98]],[7.3,[42,34,64],[16,12,18]],[8.1,[45,39,72],[16,13,20]],[8.2,[69,63,83],[44,40,55]],[8.3,[181,176,185],[44,40,56]],[8.4,[92,85,104],[38,34,51]],[8.5,[64,59,80],[43,40,54]],[8.6,[36,34,48],[31,27,41]],[8.7,[56,37,67],[63,58,70]],[8.9,[57,37,68],[146,106,143]],[9.8,[59,38,68],[158,114,145]],[10.4,[60,38,67],[162,109,140]],[10.5,[62,38,67],[188,112,132]],[10.6,[72,52,79],[208,146,148]],[10.7,[75,74,87],[172,160,179]],[10.8,[69,59,77],[156,146,166]],[10.9,[74,63,81],[119,108,126]],[11,[65,58,80],[64,54,58]],[11.1,[52,52,84],[31,22,22]],[11.2,[52,52,84],[40,32,32]],[11.6,[52,52,84],[40,32,32]],[11.7,[52,52,84],[25,16,16]],[11.8,[52,52,84],[25,16,16]],[11.9,[52,52,84],[39,30,30]],[12.3,[52,52,84],[39,30,30]],[12.4,[52,52,84],[25,16,16]],[12.5,[52,52,84],[25,16,16]],[12.6,[52,52,84],[37,28,28]],[12.7,[52,52,84],[30,22,22]],[13,[52,52,84],[37,28,28]],[13.2,[59,56,82],[29,20,20]],[13.3,[74,63,81],[92,82,94]],[13.4,[74,63,81],[140,130,151]],[13.5,[67,54,74],[168,158,178]],[13.6,[61,45,70],[156,147,166]],[13.7,[60,39,67],[70,64,74]],[13.8,[60,38,66],[18,13,20]],[14.13,[60,38,66],[16,12,18]]];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, teil = (x, a, b) => klemm((x - a) / (b - a)), mix = (a, b, x) => a + (b - a) * x;
const st = (x, a, b) => { x = teil(x, a, b); return x * x * (3 - 2 * x); }, huegel = (x, a, b, c, d) => st(x, a, b) * (1 - st(x, c, d));
const ruhe = matchMedia('(prefers-reduced-motion:reduce)');
const nochmal = i => { const n = i.versuch = (i.versuch || 0) + 1; if (n < 3) setTimeout(() => { i.src = i.src; }, 900 * n); };
addEventListener('error', e => { if (e.target.tagName === 'IMG') nochmal(e.target); }, true);
for (const i of document.images) if (i.complete && i.currentSrc && !i.naturalWidth) nochmal(i);
const buehne = $('.buehne'), reise = $('.reise'), abend = $('#abend'), kuhwelt = $('.kuhwelt'), berge = $('#berge'), zahl = $('#zahl'), ziffern = $('#zahl span'), meter = $('#zahl small'), grund = $('#grund'), torgrund = $('#torgrund'), dunst = $('.dunst'), nebel = $$('.buehne>.nebel'), innen = $('#berge>.nebel'), tor = $('#tor'), wiehoch = $('#wiehoch'), hinten = $$('.berg.hinten'), vorn = $$('.berg.vorn'), saetze = $$('.satz'), geraet = $('#geraet'), eins = $('.schirm>picture'), zwei = $('#zwei'), kopfknopf = $('.kopf .knopf'), marke = $('.kopf .marke'), appsatz = $$('.appsatz'), staedte = $('#staedte'), stadt = $$('.stadt'), worte = $('#worte'), paare = $$('.wechsel').map(e => [...e.children]), schluss = $('#schluss');
const RUECK = [[.022, .012, .040, .058, .036, .004], [0, 0, 0, 0, 0, 0]];
const N = HOEHEN.length, L = Z.stehen + Z.steigen, anfang = i => Z.erster + i * L;
let H = 1, B = 1, oben = 0, breit = false, ist = -1, soll = 0, laeuft = false, zuletzt = 0, G = null, tippt = null;
const alt = new WeakMap();
function setz(e, deck, form) {
const v = alt.get(e) || {}, d = deck < .004 ? 0 : deck > .996 ? 1 : +deck.toFixed(3);
if (v.d !== d) { e.style.opacity = d; if (!d !== !v.d || v.d === undefined) e.style.visibility = d ? 'visible' : 'hidden'; }
if (d && form !== undefined && v.f !== form) e.style.transform = form;
alt.set(e, { d, f: d && form !== undefined ? form : v.f });
}
const HIMMEL = 'translate3d(0,46%,0) scale(1.9)';
const mitPunkt = n => { n = Math.round(n); return n > 999 ? (n / 1000 | 0) + '’' + String(n % 1000).padStart(3, '0') : '' + n; };
const px = v => v.toFixed(1) + 'px', hoch = (y, s = 1) => `translate3d(0,${px(y * H)},0)` + (s === 1 ? '' : ` scale(${s.toFixed(4)})`);
function messen() {
H = buehne.offsetHeight; B = buehne.offsetWidth; oben = reise.getBoundingClientRect().top + scrollY; breit = B / H >= .8;
const kopf = $('.kopf'); kopf.classList.remove('eng'); if (kopf.scrollWidth > kopf.clientWidth || kopfknopf.getBoundingClientRect().right > B - 8) kopf.classList.add('eng');
zahl.style.fontSize = ''; const war = ziffern.textContent; ziffern.textContent = '4’444';
const sk = zahl.getBoundingClientRect().width / zahl.offsetWidth || 1, w = (meter.getBoundingClientRect().right - ziffern.getBoundingClientRect().left) / sk; ziffern.textContent = war;
if (w > B * .93) zahl.style.fontSize = (parseFloat(getComputedStyle(zahl).fontSize) * B * .93 / w).toFixed(1) + 'px';
const s = geraet.firstElementChild, f = s.offsetWidth / 402, q = hinten[N - 1], [cx, cy, cw, ch] = SCHNITT[breit ? 'breit' : 'hoch'], [fw, fh] = SCHNITT.foto;
const war2 = q.style.display; q.style.display = 'block'; const b = { x: q.offsetLeft, y: q.offsetTop, w: q.offsetWidth, h: q.offsetHeight }; q.style.display = war2;
const g = { x: geraet.offsetLeft, y: geraet.offsetTop }, ix = s.offsetLeft + (LAGE.links + LAGE.x * LAGE.breite) * f, iy = s.offsetTop + (LAGE.oben + LAGE.y * LAGE.breite / LAGE.ratio) * f;
G = { g, ix, iy, gx: b.x + (LAGE.x * fw - cx) / cw * b.w, gy: b.y + (LAGE.y * fh - cy) / ch * b.h, mx: b.x + b.w / 2, my: b.y + b.h / 2, mass: (b.w / cw) / (LAGE.breite * f / fw) };
leiste(); farben = ''; ist = -1; ziel();
}
const themen = $('meta[name=theme-color]'), iphone = CSS.supports('-webkit-touch-callout', 'none'); let streifen = null, gefaerbt = 0, farben = ''; const saum = $$('.saum');
function raender(s, jetzt) {
const t = performance.now(); if (!RAND.length || !iphone && !matchMedia('(pointer:coarse)').matches || !jetzt && t - gefaerbt < 90) return;
let i = 0; while (i < RAND.length - 2 && RAND[i + 1][0] <= s) i++;
const [a, b] = RAND.slice(i, i + 2), x = klemm((s - a[0]) / (b[0] - a[0])), rgb = k => [0, 1, 2].map(c => Math.round(mix(a[k][c], b[k][c], x))).join(' '), o = rgb(1), u = s > Z.ende + .02 ? '12 8 12' : rgb(2);
if (o + u === farben) return; farben = o + u; gefaerbt = t; document.body.style.backgroundColor = themen.content = `rgb(${o})`;
if (streifen) { streifen.style.backgroundColor = `rgb(${u})`; saum[0].style.backgroundImage = `linear-gradient(rgb(${o}),rgb(${o} / 0))`; saum[1].style.backgroundImage = `linear-gradient(rgb(${u} / 0),rgb(${u}) 84px)`; }
}
function leiste() {
if (streifen || !iphone) return; const p = document.createElement('div'); p.style.cssText = 'position:absolute;height:100svh'; document.body.append(p); const klein = p.offsetHeight; p.remove(); if (H - klein < 8) return;
const e = document.createElement('div'); e.className = 'leiste'; streifen = document.createElement('i'); e.append(streifen); document.body.append(e); buehne.classList.add('leisten');
}
function ziel() { soll = klemm(((tippt ? tippt.y : scrollY) - oben) / H, -.2, Z.ende + 1.2); if (!laeuft) { laeuft = true; zuletzt = performance.now(); requestAnimationFrame(schritt); } }
function schritt(t) {
const dt = Math.min(64, t - zuletzt); zuletzt = t;
if (ist < 0 || ruhe.matches || Math.abs(soll - ist) > 3) ist = soll; else ist += (soll - ist) * (1 - Math.exp(-dt / 85));
if (Math.abs(soll - ist) < .0004) ist = soll;
malen(ist); raender(ist, ist === soll); if (ist !== soll) requestAnimationFrame(schritt); else laeuft = false;
}
function wolke(e, deck, x, y, sx = 1, sy = 1) { const k = breit ? 2.6 : 4.7; setz(e, deck, `translate3d(${(x * k).toFixed(1)}%,${px(y * H)},0) scale(${(k * sx).toFixed(3)},${(k * sy).toFixed(3)})`); }
function malen(s) {
const still = ruhe.matches, p = klemm(s / Z.fahrt), d = teil(s, Z.gipfel, Z.app), x = teil(s, Z.hinunter, Z.stadt), y = teil(s, Z.hinauf, Z.oben);
/* 1. Die Kuh. Danach sinkt sie weg und wir gehen durch die Wolken */
const weg = still ? 0 : mix(p, p * p, .55) * 1.15;
setz(kuhwelt, still ? 1 - st(p, .3, .7) : 1 - st(p, .50, .60), hoch(weg));
setz(torgrund, 1 - st(p, .02, .24)); setz(tor, 1 - st(p, .05, .30), hoch(weg)); tor.inert = p > .22;
/* 2. «Wie hoch kommst du?» und ganz am Schluss derselbe Abend noch einmal */
const fb = st(s, Z.frage - .06, Z.erster - .06), abends = still ? st(p, .3, .7) : st(p, .46, .56), w = st(p, .68, .95), wr = st(s, Z.frage - .12, Z.frage + .1), nachts = still ? st(y, .3, .7) : st(y, .46, .56);
if (d > 0 && y <= .3) setz(abend, still ? st(d, .3, .7) * (1 - st(x, .3, .7)) : x < .52 ? 1 : 0, still ? HIMMEL : hoch(mix(.52, .42, teil(s, Z.gipfel, Z.hinunter)) - x * .8, 1.9));
else if (y > .3) setz(abend, nachts, still ? 'none' : hoch(mix(-.10, 0, st(y, .4, 1)), mix(1.22, 1.08, st(y, .4, 1))));
else setz(abend, abends * (fb < 1 ? 1 : 0), still ? 'none' : hoch(mix(-.085, .07, teil(s, Z.fahrt * .45, Z.erster)), mix(1.14, 1, st(p, .4, 1))));
setz(wiehoch, w * (1 - wr), still ? 'none' : hoch((1 - w) * -.07 + wr * .10));
/* 3. Sechs Berge */
setz(berge, fb * (still ? 1 - st(d, .3, .7) : 1 - st(d, .14, .30)));
let trueb = still ? 0 : huegel(p, .22, .48, .56, .86) * .93, zug = 0, i = 0;
if (s > Z.fahrt * .8 && s < Z.stadt) {
const k = klemm((s - Z.erster) / L, 0, N - .001), u = (k - (i = Math.min(N - 1, k | 0))) * L, t = i < N - 1 ? teil(u, Z.stehen, L) : 0, e = st(d, .20, 1);
for (let j = 0; j < N; j++) {
if ((j === 0 || j >= i - 1 && j <= i + 1) && !hinten[j].classList.contains('nah')) laden(j);
const an = j === i ? 1 : j === i + 1 ? st(t, .22, .72) : 0, vo = j === i ? 1 - st(t, .10, .48) : j === i + 1 ? st(t, .52, .94) : 0;
const q = klemm((s - (anfang(j) - Z.steigen)) / (Z.stehen + 2 * Z.steigen)); let form = still ? 'none' : hoch(mix(-.026, .026, q), mix(1.05, 1, q));
if (j === N - 1 && d > 0 && !still) form = schrumpf(e).foto;
setz(hinten[j], j === i && t >= .74 ? 0 : an, form); setz(vorn[j], vo, form);
const rein = j === i ? j === 0 ? st(s, Z.erster - .22, Z.erster - .02) : 1 : j === i + 1 ? st(t, .80, 1) : 0, raus = j === i ? j === N - 1 ? st(d, 0, .16) : st(t, .02, .24) : 0;
setz(saetze[j], rein * (1 - raus), still ? 'none' : `translate3d(0,${px((1 - rein) * 30 - raus * 30)},0)`);
}
const m = i < N - 1 ? mix(HOEHEN[i], HOEHEN[i + 1], st(t, .04, .97)) : HOEHEN[i], text = mitPunkt(m); if (ziffern.textContent !== text) ziffern.textContent = text;
const R = RUECK[+breit], rueck = mix(R[i], R[Math.min(N - 1, i + 1)], st(t, .1, .95)), drei = m < 1000 ? 1 - st(m, 885, 999) : 0, steigt = i < N - 1 ? (t ? 1 - st(t, .1, .95) : u / Z.stehen) : teil(s, anfang(i), Z.gipfel);
meter.style.transform = m < 890 ? `translateX(${(-.34 * (1 - st(m, 871, 889))).toFixed(3)}em)` : 'none';
setz(zahl, 1 - st(d, .02, .22), hoch((still ? 0 : mix(.030, -.014, steigt)) - rueck - (still ? 0 : st(d, 0, .22) * .05), mix(1, breit ? 1.12 : 1.42, drei)));
zug = t; if (!still) trueb = Math.max(trueb, huegel(t, .06, .42, .5, .90) * .16, huegel(s, Z.frage, Z.erster - .22, Z.erster - .2, Z.erster + .05) * .5);
if (d > 0) setz(geraet, still ? st(d, .4, .8) : st(d, .04, .20), still ? 'none' : schrumpf(e).geraet);
} else for (const e of [...saetze, ...hinten, ...vorn]) setz(e, 0);
setz(grund, Math.max(fb * (1 - st(d, .06, .30)), abends * w * .5 * (1 - fb), nachts));
const tausch = st(s, Z.wechsel, Z.app2), fort = st(x, 0, .34);
if (d >= 1) setz(geraet, still ? 1 - st(x, .1, .5) : 1 - st(x, .40, .52), still ? 'none' : `translate3d(0,${px(-x * x * 3.4 * H)},0)`); else if (d <= 0) setz(geraet, 0);
setz(zwei, still ? tausch : tausch ? 1 : 0, still ? 'none' : `translate3d(${((1 - tausch) * 100).toFixed(2)}%,0,0)`); setz(eins, 1, still ? 'none' : `translate3d(${(tausch * -28).toFixed(2)}%,0,0)`);
setz(appsatz[0], st(d, .74, .98) * (1 - st(s, Z.wechsel - .05, Z.wechsel + .12)), still ? 'none' : `translate3d(0,${px((1 - st(d, .74, .98)) * 34 - st(s, Z.wechsel - .05, Z.wechsel + .12) * 34)},0)`);
setz(appsatz[1], st(s, Z.wechsel + .10, Z.app2) * (1 - fort), still ? 'none' : `translate3d(0,${px((1 - st(s, Z.wechsel + .10, Z.app2)) * 34 - fort * .22 * H)},0)`);
/* 5. Hinunter in die Stadt: zweimal dasselbe Wort */
const inStadt = still ? st(x, .4, .8) * (1 - st(y, .3, .7)) : (x > .46 ? 1 : 0) * (1 - st(y, .48, .58));
setz(staedte, inStadt, still ? 'none' : `scale(${(1 + .16 * (1 - st(x, .4, 1)) + .22 * y).toFixed(4)})`); if (s > Z.gipfel - .4) staedte.classList.add('nah'); if (s > Z.gipfel - 2.4) geraet.classList.add('nah');
setz(worte, st(x, .72, .96) * (1 - st(y, .04, .26)), still ? 'none' : hoch(y * y * .42 + (1 - st(x, .72, .96)) * .05));
const n = klemm((s - Z.stadt) / (Z.paar + Z.tausch), 0, PAARE - .001), a = n | 0, r = a < PAARE - 1 ? teil((n - a) * (Z.paar + Z.tausch), Z.paar, Z.paar + Z.tausch) : 0;
for (const seite of paare) seite.forEach((e, j) => setz(e, j === a ? 1 - st(r, 0, .5) : j === a + 1 ? st(r, .45, 1) : 0, still ? 'none' : `translate3d(0,${j === a ? (-st(r, 0, .5) * 40).toFixed(1) : ((1 - st(r, .45, 1)) * 40).toFixed(1)}%,0)`));
/* 6. Und wieder hinauf */
const da = st(y, .70, .98); setz(schluss, da, still ? 'none' : hoch((1 - da) * -.05)); setz(kopfknopf, 1 - st(y, .72, .96)); setz(marke, 1 - st(s, Z.ende + .01, Z.ende + .07));
/* Wolken */
if (!still) trueb = Math.max(trueb, huegel(x, .18, .44, .56, .90) * .93, huegel(y, .20, .46, .56, .88) * .93); setz(dunst, trueb);
if (still) { [...nebel, innen].forEach(e => setz(e, 0)); return; }
wolke(innen, huegel(zug, .04, .40, .60, .96) * .92, 15, mix(-1.3, .9, zug), -1);
if (p < 1) { wolke(nebel[0], huegel(p, .06, .34, .66, .98), -4, mix(-1.55, 1.25, p)); wolke(nebel[1], huegel(p, .12, .42, .62, .96), 7, mix(-1.9, 1.7, p), -1); }
else if (y > 0) { wolke(nebel[0], huegel(y, .06, .34, .66, .98), 5, mix(-1.55, 1.25, y)); wolke(nebel[1], huegel(y, .12, .42, .62, .96), -8, mix(-1.9, 1.7, y), -1); }
else if (d > 0) { wolke(nebel[0], huegel(x, .06, .34, .66, .98), -6, mix(1.35, -1.55, x)); wolke(nebel[1], huegel(x, .12, .42, .62, .96), 9, mix(1.8, -1.9, x), -1); }
else { wolke(nebel[0], huegel(zug, .02, .38, .56, .92) * .62, -14, mix(-1.05, 1.05, zug)); setz(nebel[1], 0); }
if (y > 0) wolke(nebel[2], st(y, .55, .9) * .55, 6, mix(.62, .86, y), 1.05, .62); else wolke(nebel[2], st(p, .55, .9) * (1 - fb) * .92, -9, mix(.30, .74, st(s, Z.fahrt * .5, Z.erster)), .92, .62);
}
function schrumpf(e) {
const m = Math.pow(G.mass, 1 - e), u = G.mass === 1 ? e : (G.mass - m) / (G.mass - 1), x = mix(G.gx, G.g.x + G.ix, u), y = mix(G.gy + .026 * H, G.g.y + G.iy, u), k = m / G.mass;
return { geraet: `translate3d(${px(x - m * G.ix - G.g.x)},${px(y - m * G.iy - G.g.y)},0) scale(${m.toFixed(4)})`, foto: `translate3d(${px(x - G.mx - k * (G.gx - G.mx))},${px(y - G.my - k * (G.gy - G.my))},0) scale(${k.toFixed(4)})` };
}
function laden(j) { for (const e of [hinten[j], vorn[j]]) { e.classList.add('nah'); e.querySelector('img').decode?.().catch(() => {}); } }
addEventListener('scroll', ziel, { passive: true }); addEventListener('resize', messen); addEventListener('load', messen); messen();
const frage = $('#frage'), wort = $('#wort'), silben = $$('#silben button'), tipp = $('#tipp'), kuhbild = $('.kuhbild'), filme = Object.fromEntries($$('.kuhbild video').map(v => [v.dataset.film, v])), WEITER = tipp.textContent;
const klar = t => t.toLowerCase().normalize('NFC').replace(/ae/g, 'ä').replace(/[^a-zäöü]/g, ''), RICHTIG = ['chuchichäschtli', 'chuchichaschtli', 'chuchichästli', 'chuchichastli', 'chuchichäschtly', 'chuchichäschli'];
let falsch = 0, offen = true, uhr, fahrt = 0;
function film(name) {
const v = filme[name]; if (!v) return;
for (const o of Object.values(filme)) if (o !== v) { o.classList.remove('an'); if (o !== filme.wartet) o.pause(); }
v.currentTime = 0; v.play().then(() => v.classList.add('an')).catch(() => {}); if (name === 'nei') v.onended = () => film('wartet');
}
function regung(name) { kuhbild.classList.remove('nei', 'guet'); void kuhbild.offsetWidth; if (!filme[name] && !ruhe.matches) kuhbild.classList.add(name); film(name); }
function leeren() { wort.value = ''; silben.forEach(b => b.disabled = false); }
function nei() {
falsch++; frage.textContent = 'Nei.'; regung('nei'); offen = false; clearTimeout(uhr); if (falsch > 1) tipp.textContent = falsch > 3 ? 'Tipp: Es fängt mit CHU an.' : 'Tipp: Küchenkästchen.';
uhr = setTimeout(() => { frage.textContent = 'Passwort?'; leeren(); offen = true; }, 1150);
}
function guet() {
offen = false; clearTimeout(uhr); frage.textContent = 'Guet.'; wort.value = 'Chuchichäschtli'; wort.blur(); tor.classList.add('ja'); silben.forEach(b => b.disabled = true); tipp.textContent = ''; regung('guet');
setTimeout(() => fahren(oben + Z.halt * H, 3000), 1150); setTimeout(() => { frage.textContent = 'Passwort?'; tor.classList.remove('ja'); leeren(); tipp.textContent = WEITER; falsch = 0; offen = true; film('wartet'); }, 6500);
}
silben.forEach(b => b.addEventListener('click', () => { if (!offen) return; wort.value += b.dataset.silbe; b.disabled = true; const t = klar(wort.value); if (t === RICHTIG[0]) guet(); else if (!RICHTIG[0].startsWith(t)) nei(); }));
wort.addEventListener('focus', () => { tippt = { y: scrollY }; });
wort.addEventListener('blur', () => { const y = tippt?.y; tippt = null; if (y !== undefined && matchMedia('(pointer:coarse)').matches && Math.abs(scrollY - y) < H * .8) scrollTo(0, y); ziel(); });
for (const n of ['touchmove', 'wheel']) addEventListener(n, () => { if (tippt) { tippt.y = scrollY; wort.blur(); } }, { passive: true });
wort.addEventListener('input', () => { if (offen && RICHTIG.slice(0, 2).includes(klar(wort.value))) guet(); });
tor.addEventListener('submit', e => { e.preventDefault(); if (!offen || !wort.value.trim()) return; RICHTIG.includes(klar(wort.value)) ? guet() : nei(); });
addEventListener('keydown', e => { if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey && soll < .2 && document.activeElement === document.body) wort.focus({ preventScroll: true }); });
function fahren(y, ms) {
if (ruhe.matches) { scrollTo(0, y); return; } if (scrollY > y - 4) return;
const a = scrollY, t0 = performance.now(), nr = ++fahrt, ab = () => fahrt++; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, ab, { once: true, passive: true });
(function weiter(t) { if (nr !== fahrt) return; const x = klemm((t - t0) / ms), e = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; scrollTo(0, mix(a, y, e)); if (x < 1) requestAnimationFrame(weiter); })(t0);
}
if (filme.wartet) { if (ruhe.matches) filme.wartet.removeAttribute('autoplay'); else { const los = () => film('wartet'); filme.wartet.readyState > 2 ? los() : filme.wartet.addEventListener('canplay', los, { once: true }); filme.wartet.load(); } }
$$('.satz button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
const teilen = $('#teilen');
if (navigator.share || navigator.clipboard) {
teilen.hidden = false; const steht = teilen.textContent, adresse = document.querySelector('link[rel=canonical]').href;
teilen.addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ title: 'Passwort?', text: 'Kennst du das Passwort?', url: adresse }); else { await navigator.clipboard.writeText(adresse); teilen.textContent = 'Link kopiert'; setTimeout(() => teilen.textContent = steht, 2200); } } catch {} });
}
})();
