(() => {
const RAND = [[0,[48,48,73],[20,15,20]],[0.1,[97,56,80],[96,85,127]],[0.2,[205,140,133],[112,102,138]],[0.3,[154,117,103],[115,106,144]],[0.4,[147,116,116],[94,86,130]],[0.5,[118,97,100],[51,61,90]],[0.6,[204,180,180],[42,52,81]],[0.7,[73,46,48],[38,50,78]],[0.8,[39,32,39],[35,46,72]],[0.9,[24,19,23],[32,42,66]],[1,[96,85,127],[30,37,60]],[1.1,[120,109,146],[28,34,56]],[1.2,[154,147,173],[98,85,92]],[1.3,[128,120,155],[66,80,126]],[1.4,[35,53,80],[108,76,128]],[1.5,[32,49,76],[132,102,145]],[1.6,[170,170,176],[168,148,180]],[1.7,[99,106,119],[140,124,168]],[1.8,[72,92,108],[158,138,176]],[1.9,[45,60,63],[202,112,126]],[2,[24,32,39],[212,122,121]],[2.1,[16,21,35],[136,84,104]],[2.2,[18,25,39],[62,49,93]],[2.3,[112,79,133],[61,82,108]],[2.4,[124,83,133],[85,114,138]],[2.5,[125,79,121],[103,132,150]],[2.6,[142,104,143],[154,176,190]],[2.7,[145,139,181],[162,187,200]],[2.8,[166,113,144],[69,98,114]],[2.9,[236,130,114],[30,58,63]],[3,[176,113,124],[30,46,37]],[3.1,[61,45,93],[20,26,23]],[3.2,[25,20,51],[14,14,16]],[3.3,[83,111,136],[74,100,128]],[3.4,[95,124,146],[95,118,143]],[3.5,[122,150,169],[110,130,151]],[3.6,[163,185,196],[162,174,186]],[3.7,[47,100,119],[136,149,160]],[3.8,[36,83,101],[37,58,76]],[3.9,[19,38,40],[26,34,41]],[4,[28,40,32],[20,22,25]],[4.1,[16,17,18],[61,60,60]],[4.2,[69,93,121],[14,12,14]],[4.3,[91,115,141],[63,110,174]],[4.4,[109,130,152],[80,110,157]],[4.5,[121,139,157],[82,132,198]],[4.6,[167,178,189],[102,152,213]],[4.7,[51,75,95],[56,72,92]],[4.8,[33,45,54],[44,54,70]],[4.9,[25,29,31],[32,38,50]],[5,[113,113,115],[60,62,70]],[5.1,[38,36,37],[18,16,20]],[5.2,[62,107,172],[45,96,144]],[5.3,[69,117,183],[44,97,148]],[5.4,[94,134,189],[54,109,156]],[5.5,[144,179,222],[75,131,172]],[5.6,[87,113,145],[104,154,184]],[5.7,[52,63,81],[64,95,110]],[5.8,[45,51,64],[44,65,79]],[5.9,[24,26,34],[26,36,46]],[6,[103,102,106],[23,26,34]],[6.1,[15,12,16],[18,15,19]],[6.2,[45,101,151],[16,80,156]],[6.3,[45,101,150],[16,80,158]],[6.4,[69,126,168],[20,90,166]],[6.5,[167,195,212],[62,125,186]],[6.6,[89,129,151],[80,124,165]],[6.7,[60,87,105],[123,126,133]],[6.8,[31,46,58],[86,88,96]],[6.9,[66,71,79],[31,33,44]],[7,[18,17,23],[82,81,85]],[7.1,[16,79,154],[18,15,20]],[7.2,[15,79,157],[70,49,90]],[7.3,[17,86,163],[105,60,92]],[7.4,[143,178,214],[138,66,81]],[7.5,[117,152,189],[211,117,116]],[7.6,[134,142,156],[198,100,86]],[7.7,[110,111,117],[142,78,71]],[7.8,[53,54,64],[86,68,71]],[7.9,[26,25,31],[54,44,50]],[8,[25,22,28],[16,12,18]],[8.1,[71,64,114],[95,84,126]],[8.2,[87,51,87],[123,114,148]],[8.3,[122,58,79],[94,84,128]],[8.4,[221,181,184],[94,89,134]],[8.5,[183,103,100],[92,93,139]],[8.6,[119,73,74],[86,94,144]],[8.7,[81,62,69],[87,102,152]],[8.8,[147,141,146],[79,90,142]],[8.9,[17,12,19],[70,90,144]],[9,[16,12,17],[77,96,144]],[9.1,[96,85,127],[96,85,127]],[9.2,[108,98,136],[94,83,124]],[9.3,[95,87,131],[96,86,131]],[9.4,[71,67,99],[94,90,136]],[9.5,[84,83,115],[91,94,142]],[9.6,[148,123,136],[87,98,146]],[9.7,[63,69,100],[84,100,151]],[9.8,[51,55,85],[75,86,138]],[9.9,[61,70,100],[72,94,148]],[10,[96,85,127],[92,110,159]],[10.1,[103,92,132],[75,90,126]],[10.3,[93,88,132],[22,23,33]],[10.4,[74,78,104],[34,35,45]],[10.5,[87,93,119],[175,158,160]],[10.6,[76,87,114],[140,124,126]],[10.7,[51,61,90],[40,28,22]],[10.8,[43,54,84],[52,40,36]],[10.9,[46,57,86],[28,21,21]],[11,[92,110,156],[108,72,125]],[11.1,[74,86,120],[114,80,132]],[11.2,[23,26,41],[138,97,142]],[11.3,[33,35,48],[148,119,158]],[11.4,[39,38,46],[145,118,160]],[11.5,[160,143,143],[141,94,118]],[11.6,[68,53,46],[151,84,74]],[11.7,[69,58,55],[78,45,46]],[11.8,[114,109,109],[161,114,92]],[11.9,[90,65,109],[13,9,14]],[12,[125,84,134],[30,26,30]],[12.07,[127,96,141],[25,21,25]]];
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
addEventListener('load', () => leerlauf(() => { er.holen(); teile.forEach(e => voraus.observe(e)); }));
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
function bergsteiger(leinwand) {
const still = matchMedia('(prefers-reduced-motion:reduce)'); let da = null, teil = null, nr = 0;
const bild = n => `<picture class="${n}"><source type="image/avif" srcset="bilder/sturz-${n}.avif"><img src="bilder/sturz-${n}.webp" alt=""></picture>`;
function holen() {
if (still.matches) return Promise.resolve(false);
if (!teil) {
teil = document.createElement('div'); teil.className = 'sturz'; teil.setAttribute('aria-hidden', 'true');
teil.innerHTML = bild('fels') + `<div class="mann">${['haelt', 'faellt-a', 'faellt-b'].map(bild).join('')}</div><div class="schnee">${'<i></i>'.repeat(5)}${'<b></b>'.repeat(6)}</div>`;
teil.addEventListener('animationend', e => { if (e.animationName === 'flicken') teil.classList.remove('an'); }); leinwand.append(teil);
}
return da = da || Promise.all([...teil.querySelectorAll('img')].map(i => i.decode())).then(() => true, () => { da = null; return false; });
}
function fallen() {
const n = ++nr, t = performance.now(); holen().then(ja => { if (!ja || n !== nr || performance.now() - t > 900) return; teil.classList.remove('an'); void teil.offsetWidth; teil.classList.add('an'); });
}
return { holen, fallen };
}
const er = bergsteiger($('.leinwand')); for (const n of ['pointerdown', 'focusin']) tor.addEventListener(n, er.holen, { once: true });
function film(name) {
const v = filme[name]; if (!v) return;
for (const o of Object.values(filme)) if (o !== v) { o.classList.remove('an'); if (o !== filme.wartet) o.pause(); }
v.currentTime = 0; v.play().then(() => v.classList.add('an')).catch(() => {}); if (name === 'nei') v.onended = () => film('wartet');
}
function regung(name) { kuhbild.classList.remove(name); void kuhbild.offsetWidth; if (!filme[name] && !ruhe.matches) kuhbild.classList.add(name); film(name); }
function leeren() { wort.value = ''; silben.forEach(b => b.disabled = false); }
function nei() {
falsch++; frage.textContent = 'Nei.'; filme.nei ? film('nei') : er.fallen(); offen = false; clearTimeout(uhr); if (falsch > 1) tipp.textContent = falsch > 3 ? 'Tipp: Es fängt mit CHU an.' : 'Tipp: Küchenkästchen.';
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
