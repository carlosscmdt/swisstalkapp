(() => {
const RAND = [[0,[47,44,70],[30,22,28]],[0.1,[79,64,95],[118,83,134]],[0.2,[147,84,104],[155,118,152]],[0.3,[212,145,135],[194,164,186]],[0.4,[158,113,97],[143,129,170]],[0.5,[128,102,100],[156,116,150]],[0.6,[185,139,130],[225,114,118]],[0.7,[138,107,102],[182,102,110]],[0.8,[119,90,88],[149,95,98]],[0.9,[217,215,216],[48,36,77]],[1,[120,82,134],[75,101,126]],[1.1,[117,81,132],[93,121,143]],[1.2,[130,82,122],[104,136,156]],[1.3,[135,107,148],[158,182,194]],[1.4,[145,141,183],[110,138,155]],[1.5,[161,113,146],[40,91,108]],[1.6,[238,120,115],[35,50,52]],[1.7,[175,117,120],[36,46,42]],[1.8,[73,52,87],[23,28,26]],[1.9,[22,16,53],[13,12,14]],[2,[84,112,136],[86,110,136]],[2.1,[95,125,147],[102,123,146]],[2.2,[184,198,208],[116,134,153]],[2.3,[157,180,192],[163,176,188]],[2.4,[49,99,118],[117,126,136]],[2.5,[32,78,96],[32,52,70]],[2.6,[23,43,41],[31,38,39]],[2.7,[49,57,53],[20,22,24]],[2.8,[16,17,19],[34,32,32]],[2.9,[74,99,127],[14,12,13]],[3,[92,116,142],[68,116,182]],[3.1,[109,130,152],[38,66,118]],[3.2,[121,139,157],[89,140,205]],[3.3,[167,178,189],[96,126,164]],[3.4,[56,78,97],[62,78,98]],[3.5,[32,45,54],[32,34,41]],[3.6,[24,29,32],[28,34,48]],[3.7,[17,16,19],[62,64,72]],[3.8,[20,17,17],[38,36,40]],[3.9,[63,108,173],[46,99,149]],[4,[70,118,184],[43,96,148]],[4.1,[95,137,192],[62,118,163]],[4.2,[153,184,225],[85,140,179]],[4.3,[83,111,147],[108,142,162]],[4.4,[54,65,83],[64,94,110]],[4.5,[40,46,59],[46,68,84]],[4.6,[25,28,37],[40,49,56]],[4.7,[102,101,105],[49,50,56]],[4.8,[15,12,16],[16,14,18]],[4.9,[45,101,150],[14,79,158]],[5,[46,102,151],[17,84,162]],[5.1,[170,196,215],[22,94,170]],[5.2,[180,205,220],[72,133,190]],[5.3,[87,125,146],[112,149,185]],[5.4,[53,78,93],[128,130,136]],[5.5,[32,46,58],[64,68,78]],[5.6,[65,69,75],[38,38,47]],[5.7,[25,24,30],[22,20,26]],[5.8,[16,80,156],[56,48,84]],[5.9,[15,79,157],[86,54,90]],[6,[18,86,163],[112,56,80]],[6.1,[120,163,206],[160,73,82]],[6.2,[66,121,174],[219,127,120]],[6.3,[121,133,150],[192,105,92]],[6.4,[107,107,113],[134,76,68]],[6.5,[64,65,73],[86,72,77]],[6.6,[53,51,57],[85,77,82]],[6.7,[17,14,19],[16,11,18]],[6.8,[70,62,110],[96,85,127]],[6.9,[89,51,87],[112,102,138]],[7,[123,58,79],[109,100,140]],[7.1,[208,151,155],[94,89,134]],[7.2,[177,88,85],[92,93,139]],[7.3,[123,74,74],[86,95,144]],[7.4,[57,36,44],[86,103,152]],[7.5,[124,118,124],[78,88,140]],[7.6,[40,35,41],[70,90,144]],[7.7,[52,45,67],[77,94,142]],[7.8,[98,86,129],[96,85,127]],[7.9,[139,132,163],[105,94,134]],[8,[94,87,130],[94,87,131]],[8.1,[81,74,105],[92,91,136]],[8.2,[94,92,124],[90,94,142]],[8.3,[134,121,136],[87,100,148]],[8.4,[60,66,96],[83,100,150]],[8.5,[59,62,92],[74,86,138]],[8.6,[68,76,105],[73,95,148]],[8.7,[96,85,127],[96,116,166]],[8.8,[147,139,167],[75,88,121]],[8.9,[95,85,129],[94,98,114]],[9,[60,58,85],[52,55,66]],[9.1,[78,81,107],[73,74,82]],[9.2,[85,92,118],[178,158,157]],[9.3,[74,85,111],[114,102,104]],[9.4,[49,58,87],[51,38,31]],[9.5,[42,54,83],[62,54,50]],[9.6,[69,77,111],[41,36,38]],[9.7,[89,106,150],[118,82,133]],[9.8,[77,88,119],[126,84,131]],[9.9,[27,27,36],[147,112,152]],[10,[35,37,49],[148,130,170]],[10.1,[16,15,22],[155,136,172]],[10.2,[154,139,140],[152,86,102]],[10.3,[114,103,98],[144,87,74]],[10.4,[99,91,88],[112,86,88]],[10.5,[107,102,102],[162,114,93]],[10.6,[111,78,129],[13,10,14]],[10.7,[125,85,134],[12,8,12]],[10.76,[129,94,138],[25,21,25]]];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, x) => a + (b - a) * x;
const ruhe = matchMedia('(prefers-reduced-motion:reduce)'), teile = $$('.teil');
let H = 1, B = 0, tippt = null;
const nochmal = i => { const n = i.versuch = (i.versuch || 0) + 1; if (n < 3) setTimeout(() => { i.src = i.src; }, 900 * n); };
addEventListener('error', e => { if (e.target.tagName === 'IMG') nochmal(e.target); }, true);
for (const i of document.images) if (i.complete && i.currentSrc && !i.naturalWidth) nochmal(i);
const mitPunkt = n => { n = Math.round(n); return n > 999 ? (n / 1000 | 0) + '’' + String(n % 1000).padStart(3, '0') : '' + n; };
const zahlen = $$('.zahl'), bereit = new WeakMap();
function zaehle(z) {
const e = z.firstElementChild, { von, bis } = bereit.get(z), t0 = performance.now(), ms = 1100; z.classList.add('zaehlt');
(function weiter(t) { const x = klemm((t - t0) / ms); e.textContent = mitPunkt(mix(von, bis, 1 - Math.pow(1 - x, 3))); if (x < 1) requestAnimationFrame(weiter); else z.classList.remove('zaehlt'); })(t0);
}
if (!ruhe.matches) for (const z of zahlen) { const e = z.firstElementChild, bis = +z.dataset.hoehe, von = +z.dataset.von; if (z.getBoundingClientRect().top > innerHeight) { bereit.set(z, { von, bis }); e.textContent = mitPunkt(von); } }
const kommt = new IntersectionObserver(l => { for (const { isIntersecting, target } of l) if (isIntersecting) { kommt.unobserve(target); if (bereit.has(target)) zaehle(target); else target.classList.add('da'); } }, { rootMargin: '0px 0px 3% 0px' });
$$('.auf').forEach(e => ruhe.matches ? e.classList.add('da') : kommt.observe(e)); zahlen.forEach(z => bereit.has(z) && kommt.observe(z));
new IntersectionObserver(l => document.body.classList.toggle('amende', l[0].isIntersecting)).observe($('.unten .knopf'));
const voraus = new IntersectionObserver(l => { for (const { isIntersecting, target } of l) if (isIntersecting) { voraus.unobserve(target); for (const i of target.querySelectorAll('img')) { i.loading = 'eager'; i.decode().catch(() => {}); } } }, { rootMargin: '0px 0px 300% 0px' });
for (const n of ['scroll', 'pointerdown', 'keydown']) addEventListener(n, () => teile.forEach(e => voraus.observe(e)), { once: true, passive: true });
function messen() {
H = teile[0].offsetHeight; if (B !== innerWidth) {
B = innerWidth; const kopf = $('.kopf'); kopf.classList.remove('eng'); if ($('.marke').getBoundingClientRect().right > $('.knopf.klein').getBoundingClientRect().left - 8) kopf.classList.add('eng');
for (const z of zahlen) {
const e = z.firstElementChild, war = e.textContent; z.style.fontSize = ''; e.textContent = mitPunkt(+z.dataset.hoehe);
const w = z.lastElementChild.getBoundingClientRect().right - e.getBoundingClientRect().left; e.textContent = war; if (w > B * .93) z.style.fontSize = (parseFloat(getComputedStyle(z).fontSize) * B * .93 / w).toFixed(1) + 'px';
}
} leiste(); farben = ''; raender(true);
}
const themen = $('meta[name=theme-color]'), iphone = CSS.supports('-webkit-touch-callout', 'none'), saum = $$('.saum'); let streifen = null, gefaerbt = 0, farben = '', spaeter = 0;
function raender(jetzt) {
const t = performance.now(); if (!RAND.length || !iphone && !matchMedia('(pointer:coarse)').matches) return;
if (!jetzt && t - gefaerbt < 60) { clearTimeout(spaeter); spaeter = setTimeout(raender, 70, true); return; }
const s = klemm(scrollY / H, 0, RAND[RAND.length - 1][0]); let i = 0; while (i < RAND.length - 2 && RAND[i + 1][0] <= s) i++;
const [a, b] = RAND.slice(i, i + 2), x = klemm((s - a[0]) / (b[0] - a[0])), rgb = k => [0, 1, 2].map(c => Math.round(mix(a[k][c], b[k][c], x))).join(' '), o = rgb(1), u = rgb(2);
gefaerbt = t; if (o + u === farben) return; farben = o + u; document.body.style.backgroundColor = themen.content = `rgb(${o})`;
if (streifen) { streifen.style.backgroundColor = `rgb(${u})`; saum[0].style.backgroundImage = `linear-gradient(rgb(${o}),rgb(${o} / 0))`; saum[1].style.backgroundImage = `linear-gradient(rgb(${u} / 0),rgb(${u}))`; }
}
function leiste() {
if (streifen || !iphone) return; const p = document.createElement('div'); p.style.cssText = 'position:absolute;height:100svh'; document.body.append(p); const klein = p.offsetHeight; p.remove(); if (H - klein < 8) return;
const e = document.createElement('div'); e.className = 'leiste'; streifen = document.createElement('i'); e.append(streifen); document.body.append(e); document.body.classList.add('leisten');
}
if (iphone || matchMedia('(pointer:coarse)').matches) addEventListener('scroll', () => raender(), { passive: true });
addEventListener('resize', messen); addEventListener('load', messen); messen();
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
setTimeout(() => fahren(teile[1].offsetTop, 1500), 1050); setTimeout(() => { frage.textContent = 'Passwort?'; tor.classList.remove('ja'); leeren(); tipp.textContent = WEITER; falsch = 0; offen = true; film('wartet'); }, 6500);
}
silben.forEach(b => b.addEventListener('click', () => { if (!offen) return; wort.value += b.dataset.silbe; b.disabled = true; const t = klar(wort.value); if (t === RICHTIG[0]) guet(); else if (!RICHTIG[0].startsWith(t)) nei(); }));
wort.addEventListener('focus', () => { tippt = { y: scrollY }; });
wort.addEventListener('blur', () => { const y = tippt?.y; tippt = null; if (y !== undefined && matchMedia('(pointer:coarse)').matches && Math.abs(scrollY - y) < H * .8) scrollTo(0, y); });
for (const n of ['touchmove', 'wheel']) addEventListener(n, () => { if (tippt) { tippt.y = scrollY; wort.blur(); } }, { passive: true });
wort.addEventListener('input', () => { if (offen && RICHTIG.slice(0, 2).includes(klar(wort.value))) guet(); });
tor.addEventListener('submit', e => { e.preventDefault(); if (!offen || !wort.value.trim()) return; RICHTIG.includes(klar(wort.value)) ? guet() : nei(); });
addEventListener('keydown', e => { if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey && scrollY < H * .2 && document.activeElement === document.body) wort.focus({ preventScroll: true }); });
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
