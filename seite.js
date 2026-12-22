(() => {
const RAND = [[0,[47,44,70],[30,22,28]],[0.1,[79,64,95],[96,85,127]],[0.2,[147,84,104],[112,102,138]],[0.3,[212,145,135],[115,106,144]],[0.4,[158,113,97],[104,98,138]],[0.5,[128,102,100],[47,57,86]],[0.6,[185,139,130],[46,56,86]],[0.7,[138,107,102],[40,51,79]],[0.8,[119,90,88],[36,47,74]],[0.9,[45,32,35],[32,44,68]],[1,[96,85,127],[30,38,62]],[1.1,[120,109,146],[28,34,56]],[1.2,[154,147,173],[64,61,75]],[1.3,[121,113,150],[52,64,97]],[1.4,[65,76,101],[108,72,124]],[1.5,[33,50,78],[115,80,132]],[1.6,[167,171,178],[134,92,137]],[1.7,[167,171,178],[148,118,156]],[1.8,[104,119,134],[145,116,159]],[1.9,[38,56,63],[172,116,144]],[2,[28,37,45],[255,141,120]],[2.1,[18,24,37],[202,114,108]],[2.2,[214,155,126],[58,44,86]],[2.3,[67,72,119],[21,16,42]],[2.4,[124,84,134],[81,110,136]],[2.5,[169,143,172],[96,124,147]],[2.6,[188,168,190],[118,147,166]],[2.7,[146,129,171],[158,182,195]],[2.8,[155,115,154],[74,120,138]],[2.9,[242,120,117],[29,72,88]],[3,[179,119,122],[18,34,36]],[3.1,[62,47,92],[38,48,42]],[3.2,[67,61,89],[16,17,18]],[3.3,[78,105,132],[64,86,112]],[3.4,[96,122,143],[90,113,140]],[3.5,[105,134,155],[106,127,150]],[3.6,[161,183,196],[117,134,152]],[3.7,[82,120,138],[136,151,164]],[3.8,[33,85,107],[72,88,100]],[3.9,[32,54,51],[34,44,50]],[4,[66,73,72],[22,26,28]],[4.1,[107,108,109],[14,14,17]],[4.2,[14,12,15],[16,14,16]],[4.3,[85,110,137],[60,106,170]],[4.5,[118,137,157],[82,129,190]],[4.6,[165,178,189],[93,144,208]],[4.7,[83,101,118],[80,84,92]],[4.8,[34,51,64],[72,77,87]],[4.9,[25,32,36],[51,54,64]],[5,[42,42,44],[26,28,36]],[5.1,[19,17,16],[48,46,51]],[5.2,[57,100,162],[15,12,16]],[5.3,[69,115,180],[46,99,150]],[5.4,[77,111,158],[48,102,152]],[5.5,[188,208,234],[94,142,180]],[5.6,[165,184,209],[120,166,196]],[5.7,[75,86,102],[84,120,140]],[5.8,[42,49,63],[58,83,99]],[5.9,[29,33,44],[31,46,59]],[6,[21,21,27],[54,59,66]],[6.1,[22,20,23],[28,27,31]],[6.2,[46,102,152],[16,80,154]],[6.3,[43,98,148],[14,79,158]],[6.4,[59,116,162],[18,87,164]],[6.5,[141,178,204],[59,122,185]],[6.6,[102,141,163],[36,110,178]],[6.7,[58,85,100],[112,128,146]],[6.8,[39,58,71],[111,112,118]],[6.9,[23,31,40],[44,48,61]],[7,[97,97,102],[24,23,30]],[7.1,[16,13,18],[19,16,20]],[7.2,[15,79,156],[68,52,95]],[7.3,[16,83,161],[96,56,92]],[7.4,[22,94,168],[123,58,78]],[7.5,[123,167,208],[192,109,112]],[7.6,[113,131,153],[214,101,90]],[7.7,[117,119,125],[160,90,80]],[7.8,[61,64,74],[82,54,54]],[7.9,[109,108,113],[76,66,71]],[8,[18,16,21],[41,36,42]],[8.1,[74,74,128],[38,32,48]],[8.2,[75,52,92],[98,86,129]],[8.3,[112,56,82],[114,105,144]],[8.4,[157,73,83],[95,88,132]],[8.5,[208,155,155],[94,92,138]],[8.6,[144,82,80],[88,94,142]],[8.7,[68,43,51],[88,102,150]],[8.8,[83,74,82],[81,96,146]],[8.9,[117,112,117],[72,88,140]],[9,[18,14,19],[76,97,148]],[9.1,[96,85,127],[96,85,127]],[9.2,[161,155,179],[124,114,149]],[9.3,[137,130,163],[94,84,128]],[9.4,[69,65,97],[94,89,134]],[9.5,[107,104,134],[92,93,139]],[9.6,[146,110,126],[86,95,144]],[9.7,[91,89,115],[87,102,152]],[9.8,[50,54,85],[79,89,141]],[9.9,[50,57,88],[70,90,145]],[10,[67,74,121],[77,95,143]],[10.1,[97,86,128],[78,96,138]],[10.2,[161,156,181],[80,87,106]],[10.3,[95,88,132],[36,34,40]],[10.4,[71,73,100],[34,36,45]],[10.5,[84,89,116],[15,14,21]],[10.6,[123,131,154],[156,138,136]],[10.7,[52,63,91],[66,51,43]],[10.8,[45,55,84],[88,80,77]],[10.9,[42,57,85],[65,58,58]],[11,[98,118,168],[92,62,106]],[11.1,[79,93,130],[114,79,132]],[11.2,[85,91,109],[140,102,142]],[11.3,[79,82,93],[178,142,173]],[11.4,[102,103,109],[150,130,170]],[11.5,[174,155,153],[138,97,128]],[11.6,[76,67,68],[162,83,74]],[11.7,[53,37,31],[124,97,92]],[11.8,[42,31,29],[27,20,33]],[11.9,[19,15,18],[13,8,15]],[12,[118,81,134],[12,8,12]],[12.1,[126,95,140],[25,21,25]]];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, x) => a + (b - a) * x;
const ruhe = matchMedia('(prefers-reduced-motion:reduce)'), teile = $$('.teil');
let H = 1, B = 0;
const nochmal = i => { const n = i.versuch = (i.versuch || 0) + 1; if (n < 3) setTimeout(() => { i.src = i.src; }, 900 * n); };
addEventListener('error', e => { if (e.target.tagName === 'IMG') nochmal(e.target); }, true);
for (const i of document.images) if (i.complete && i.currentSrc && !i.naturalWidth) nochmal(i);
const zahlen = $$('.zahl');
const kommt = new IntersectionObserver(l => { for (const { isIntersecting, target } of l) if (isIntersecting) { kommt.unobserve(target); target.classList.add('da'); } }, { rootMargin: '0px 0px 6% 0px' });
$$('.auf').forEach(e => ruhe.matches ? e.classList.add('da') : kommt.observe(e));
new IntersectionObserver(l => document.body.classList.toggle('amende', l[0].isIntersecting)).observe($('.unten .knopf'));
const leerlauf = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 900 }) : f => setTimeout(f, 60), reihe = []; let holt = false;
function naechstes() { const i = reihe.shift(); holt = !!i; if (i) { i.loading = 'eager'; i.decode().catch(() => {}).then(() => leerlauf(naechstes)); } }
const voraus = new IntersectionObserver(l => { for (const { isIntersecting, target } of l) if (isIntersecting) { voraus.unobserve(target); reihe.push(...target.querySelectorAll('img')); } if (!holt) naechstes(); }, { rootMargin: '0px 0px 300% 0px' });
addEventListener('load', () => leerlauf(() => teile.forEach(e => voraus.observe(e))));
function messen() {
H = teile[0].offsetHeight; if (B !== innerWidth) {
B = innerWidth; const kopf = $('.kopf'); kopf.classList.remove('eng'); if ($('.marke').getBoundingClientRect().right > $('.knopf.klein').getBoundingClientRect().left - 8) kopf.classList.add('eng');
for (const z of zahlen) { z.style.fontSize = ''; const w = z.lastElementChild.getBoundingClientRect().right - z.firstElementChild.getBoundingClientRect().left; if (w > B * .93) z.style.fontSize = (parseFloat(getComputedStyle(z).fontSize) * B * .93 / w).toFixed(1) + 'px'; }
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
let falsch = 0, offen = true, uhr;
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
$('#silben').hidden = true; hinauf.hidden = false; hinauf.focus({ preventScroll: true });
}
const hinauf = $('#hinauf'); hinauf.addEventListener('click', e => { e.preventDefault(); teile[1].scrollIntoView({ behavior: ruhe.matches ? 'auto' : 'smooth' }); });
new IntersectionObserver(l => { if (l[0].isIntersecting || hinauf.hidden) return; frage.textContent = 'Passwort?'; tor.classList.remove('ja'); hinauf.hidden = true; $('#silben').hidden = false; leeren(); tipp.textContent = WEITER; falsch = 0; offen = true; film('wartet'); }, { rootMargin: '-60px 0px 0px 0px' }).observe(teile[0]);
silben.forEach(b => b.addEventListener('click', () => { if (!offen) return; wort.value += b.dataset.silbe; b.disabled = true; const t = klar(wort.value); if (t === RICHTIG[0]) guet(); else if (!RICHTIG[0].startsWith(t)) nei(); }));
wort.addEventListener('input', () => { if (offen && RICHTIG.slice(0, 2).includes(klar(wort.value))) guet(); });
tor.addEventListener('submit', e => { e.preventDefault(); if (!offen || !wort.value.trim()) return; RICHTIG.includes(klar(wort.value)) ? guet() : nei(); });
addEventListener('keydown', e => { if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey && scrollY < H * .2 && document.activeElement === document.body) wort.focus({ preventScroll: true }); });
if (filme.wartet) { if (ruhe.matches) filme.wartet.removeAttribute('autoplay'); else { const los = () => film('wartet'); filme.wartet.readyState > 2 ? los() : filme.wartet.addEventListener('canplay', los, { once: true }); filme.wartet.load(); } }
const geraet = $('.probe'), rahmen = $('.probe iframe'), los = $('.los'), schmal = matchMedia('(max-aspect-ratio:4/5)'), quer = matchMedia('(min-aspect-ratio:4/5) and (max-height:520px)');
let nahe = false, will = false, gleich = 0;
const sagDemo = was => { if (!rahmen.dataset.src) rahmen.contentWindow.postMessage(was, location.origin); };
const hole = () => { if (rahmen.dataset.src && !quer.matches) { rahmen.src = rahmen.dataset.src; delete rahmen.dataset.src; } };
const wenn = () => { clearTimeout(gleich); if (nahe && rahmen.dataset.src) gleich = setTimeout(hole, 140); };
const nah = new IntersectionObserver(l => { nahe = l[l.length - 1].isIntersecting; wenn(); }, { rootMargin: '60% 0px 60% 0px' });
for (const n of ['scroll', 'pointerdown', 'keydown']) addEventListener(n, () => nah.observe(geraet), { once: true, passive: true });
addEventListener('scroll', wenn, { passive: true }); new IntersectionObserver(l => { if (!l[l.length - 1].isIntersecting) sagDemo('halt'); }).observe(geraet);
function spielbar(ja, fokus) { geraet.classList.toggle('laeuft', ja); rahmen.inert = !ja; if (ja && fokus) { rahmen.focus({ preventScroll: true }); sagDemo('los'); } }
addEventListener('message', e => {
if (e.origin !== location.origin || e.source !== rahmen.contentWindow) return; const was = e.data && e.data.probe;
if (was === 'bereit') { geraet.classList.add('da'); spielbar(will || !schmal.matches, will); }
else if (was === 'zu' || was === 'raus') { sagDemo('neu'); will = false; if (schmal.matches) { spielbar(false); los.focus({ preventScroll: true }); } else if (was === 'raus') $('#danach').focus({ preventScroll: true }); }
});
schmal.addEventListener('change', () => { if (geraet.classList.contains('da')) spielbar(!schmal.matches); });
los.addEventListener('click', () => { will = true; hole(); if (geraet.classList.contains('da')) spielbar(true, true); });
$$('.satz button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
const teilen = $('#teilen');
if (navigator.share || navigator.clipboard) {
teilen.hidden = false; const steht = teilen.textContent, adresse = document.querySelector('link[rel=canonical]').href;
teilen.addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ title: 'Passwort?', text: 'Kennst du das Passwort?', url: adresse }); else { await navigator.clipboard.writeText(adresse); teilen.textContent = 'Link kopiert'; setTimeout(() => teilen.textContent = steht, 2200); } } catch {} });
}
})();
