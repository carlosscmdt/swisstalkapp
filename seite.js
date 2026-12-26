(() => {
const RAND = [[0,[48,48,73],[20,15,20]],[0.1,[97,56,80],[96,85,127]],[0.2,[205,140,133],[112,102,138]],[0.3,[154,117,103],[115,106,144]],[0.4,[147,116,116],[86,84,118]],[0.5,[118,97,100],[86,99,118]],[0.6,[204,180,180],[97,110,129]],[0.7,[73,46,48],[120,132,151]],[0.8,[39,32,39],[132,150,172]],[0.9,[24,19,24],[50,84,106]],[1,[96,85,127],[40,62,68]],[1.1,[120,109,146],[26,46,62]],[1.2,[162,156,180],[85,84,90]],[1.3,[136,130,162],[78,77,127]],[1.4,[81,94,107],[114,80,132]],[1.5,[96,117,128],[146,114,152]],[1.6,[125,141,150],[169,154,184]],[1.7,[157,165,176],[158,134,172]],[1.8,[74,117,135],[156,115,148]],[1.9,[70,95,90],[238,120,113]],[2,[21,44,44],[196,116,108]],[2.1,[216,158,127],[94,78,120]],[2.2,[60,66,109],[159,112,97]],[2.3,[115,81,134],[78,105,130]],[2.4,[115,79,130],[94,120,142]],[2.5,[147,107,142],[104,134,154]],[2.6,[138,113,156],[132,161,177]],[2.7,[140,128,171],[98,124,143]],[2.8,[191,113,135],[38,86,103]],[2.9,[217,137,133],[30,43,45]],[3,[110,73,97],[54,62,60]],[3.1,[235,166,133],[72,73,74]],[3.2,[26,21,48],[14,12,14]],[3.3,[87,115,139],[82,106,134]],[3.4,[101,131,151],[96,118,142]],[3.5,[185,200,210],[115,134,153]],[3.6,[155,175,188],[128,144,162]],[3.7,[46,86,108],[120,128,138]],[3.8,[32,73,87],[31,48,67]],[3.9,[35,59,39],[26,32,35]],[4,[90,96,89],[35,36,37]],[4.1,[38,38,40],[17,14,16]],[4.2,[77,102,131],[58,93,146]],[4.3,[96,119,146],[70,116,180]],[4.4,[114,134,154],[37,62,96]],[4.5,[197,204,212],[122,162,215]],[4.6,[138,148,157],[116,150,192]],[4.7,[41,63,81],[59,74,93]],[4.8,[29,39,46],[33,35,43]],[4.9,[45,48,49],[24,30,44]],[5,[50,48,51],[20,21,29]],[5.1,[15,12,14],[23,21,24]],[5.2,[65,111,175],[46,100,150]],[5.3,[74,119,180],[42,96,147]],[5.4,[85,134,200],[60,114,160]],[5.5,[137,173,217],[83,138,178]],[5.6,[103,110,123],[108,144,165]],[5.7,[50,61,78],[62,91,107]],[5.8,[45,49,60],[41,62,76]],[5.9,[45,46,52],[22,29,36]],[6,[17,16,20],[51,51,56]],[6.1,[45,98,145],[16,12,16]],[6.2,[44,100,150],[14,79,156]],[6.3,[50,107,155],[16,82,160]],[6.4,[160,190,212],[22,94,168]],[6.5,[122,159,179],[86,142,195]],[6.6,[70,105,123],[108,144,178]],[6.7,[51,76,92],[120,122,127]],[6.8,[27,38,49],[45,50,61]],[6.9,[24,28,37],[70,69,76]],[7,[32,30,34],[20,18,23]],[7.1,[16,80,157],[70,68,118]],[7.2,[15,80,158],[78,52,90]],[7.3,[19,89,165],[110,56,83]],[7.4,[109,156,203],[154,72,82]],[7.5,[92,121,152],[222,136,131]],[7.6,[127,130,138],[184,100,88]],[7.7,[82,84,93],[122,69,63]],[7.8,[45,46,55],[36,22,32]],[7.9,[89,88,92],[70,62,68]],[8,[16,13,18],[16,12,18]],[8.1,[70,57,101],[96,85,127]],[8.2,[99,54,87],[126,116,150]],[8.3,[134,62,79],[96,86,131]],[8.4,[215,149,150],[95,90,136]],[8.5,[159,82,78],[92,94,142]],[8.6,[96,60,65],[87,97,146]],[8.7,[53,37,47],[84,102,152]],[8.8,[43,35,45],[76,87,138]],[8.9,[23,18,25],[72,93,147]],[9,[94,84,125],[76,88,138]],[9.1,[95,83,125],[98,86,129]],[9.2,[168,162,186],[122,114,150]],[9.3,[94,87,131],[95,88,132]],[9.4,[71,69,101],[94,92,138]],[9.5,[91,82,118],[88,94,142]],[9.6,[113,101,122],[87,101,150]],[9.7,[56,61,92],[82,96,146]],[9.8,[107,113,141],[72,87,139]],[9.9,[72,80,110],[76,97,148]],[10,[96,85,127],[97,117,166]],[10.1,[135,127,158],[68,82,114]],[10.2,[96,86,131],[80,84,101]],[10.3,[67,69,97],[58,60,72]],[10.4,[95,99,124],[70,70,78]],[10.5,[86,93,119],[180,157,152]],[10.6,[69,81,108],[70,60,59]],[10.7,[48,57,86],[48,32,24]],[10.8,[42,56,85],[39,30,29]],[10.9,[67,74,121],[20,14,14]],[11,[84,100,142],[108,76,128]],[11.1,[64,75,105],[148,122,158]],[11.2,[28,30,41],[174,158,190]],[11.3,[26,28,40],[115,101,138]],[11.4,[14,12,19],[94,82,104]],[11.5,[148,133,134],[88,54,62]],[11.6,[112,99,93],[166,142,134]],[11.7,[97,87,85],[18,12,17]],[11.8,[28,22,23],[18,14,19]],[11.9,[108,72,124],[19,14,20]],[12,[112,78,130],[19,14,20]],[12.2,[150,109,144],[19,14,20]],[12.3,[100,76,107],[19,14,20]],[12.4,[80,53,70],[19,14,20]],[12.5,[130,106,102],[19,14,20]],[12.6,[34,22,23],[20,14,20]],[12.7,[12,8,12],[12,8,13]],[12.9,[14,9,15],[12,8,12]],[12.99,[14,9,15],[32,28,32]]];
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
new IntersectionObserver(l => document.body.classList.toggle('amende', l[0].isIntersecting)).observe($('.melden') || $('.unten .knopf'));
const leerlauf = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 900 }) : f => setTimeout(f, 60), reihe = []; let holt = false;
function naechstes() { const i = reihe.shift(); holt = !!i; if (i) { i.loading = 'eager'; i.decode().catch(() => {}).then(() => leerlauf(naechstes)); } }
const voraus = new IntersectionObserver(l => { for (const { isIntersecting, target } of l) if (isIntersecting) { voraus.unobserve(target); reihe.push(...target.querySelectorAll('img')); } if (!holt) naechstes(); }, { rootMargin: '0px 0px 300% 0px' });
addEventListener('load', () => leerlauf(() => { er.holen(); teile.forEach(e => voraus.observe(e)); }));
function messen() {
H = teile[0].offsetHeight; if (B !== innerWidth) {
B = innerWidth; const kopf = $('.kopf'); kopf.classList.remove('eng'); if ($('.marke').getBoundingClientRect().right > $('.knopf.klein').getBoundingClientRect().left - 8) kopf.classList.add('eng');
for (const z of zahlen) { z.style.fontSize = ''; const w = z.lastElementChild.getBoundingClientRect().right - z.firstElementChild.getBoundingClientRect().left; if (w > B * .93) z.style.fontSize = (parseFloat(getComputedStyle(z).fontSize) * B * .93 / w).toFixed(1) + 'px'; }
} platzMachen(); leiste(); farben = ''; raender(true);
}
const klein = $('.knopf.klein'); let platz;
function platzMachen() {
if (platz) platz.disconnect(); const r = klein.getBoundingClientRect(), W = document.documentElement, rand = (oben, rechts, unten, links) => [oben, rechts, unten, links].map(n => `${-Math.round(n)}px`).join(' '), liegt = new Set();
platz = new IntersectionObserver(l => { for (const e of l) liegt[e.isIntersecting ? 'add' : 'delete'](e.target); document.body.classList.toggle('amgeraet', liegt.size > 0); }, { rootMargin: rand(r.top - 8, W.clientWidth - r.right - 8, innerHeight - r.bottom - 22, r.left - 8) });
$$('.geraet').forEach(g => platz.observe(g));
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
const frage = $('#frage'), wort = $('#wort'), silben = $$('#silben button'), tipp = $('#tipp'), kuhbild = $('.kuhbild'), filme = Object.fromEntries($$('.kuhbild video').map(v => [v.dataset.film, v])), WEITER = tipp.innerHTML;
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
falsch++; frage.textContent = 'Näi.'; filme.nei ? film('nei') : er.fallen(); offen = false; clearTimeout(uhr); if (falsch > 1) tipp.textContent = falsch > 3 ? 'Tipp: Es fängt mit CHU an.' : 'Tipp: Küchenkästchen.';
uhr = setTimeout(() => { frage.textContent = 'Passwort?'; leeren(); offen = true; }, 1150);
}
function guet() {
offen = false; clearTimeout(uhr); frage.textContent = 'Guet.'; wort.value = 'Chuchichäschtli'; wort.blur(); tor.classList.add('ja'); silben.forEach(b => b.disabled = true); tipp.textContent = ''; regung('guet');
$('#silben').hidden = true; hinauf.hidden = false; hinauf.focus({ preventScroll: true });
}
const hinauf = $('#hinauf'); hinauf.addEventListener('click', e => { e.preventDefault(); teile[1].scrollIntoView({ behavior: ruhe.matches ? 'auto' : 'smooth' }); });
new IntersectionObserver(l => { if (l[0].isIntersecting || hinauf.hidden) return; frage.textContent = 'Passwort?'; tor.classList.remove('ja'); hinauf.hidden = true; $('#silben').hidden = false; leeren(); tipp.innerHTML = WEITER; falsch = 0; offen = true; film('wartet'); }, { rootMargin: '-60px 0px 0px 0px' }).observe(teile[0]);
silben.forEach(b => b.addEventListener('click', () => { if (!offen) return; wort.value += b.dataset.silbe; b.disabled = true; const t = klar(wort.value); if (t === RICHTIG[0]) guet(); else if (!RICHTIG[0].startsWith(t)) nei(); }));
wort.addEventListener('input', () => { if (offen && RICHTIG.slice(0, 2).includes(klar(wort.value))) guet(); });
tor.addEventListener('submit', e => { e.preventDefault(); if (!offen || !wort.value.trim()) return; RICHTIG.includes(klar(wort.value)) ? guet() : nei(); });
addEventListener('keydown', e => { if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey && scrollY < H * .2 && document.activeElement === document.body) wort.focus({ preventScroll: true }); });
if (filme.wartet) { if (ruhe.matches) filme.wartet.removeAttribute('autoplay'); else { const los = () => film('wartet'); filme.wartet.readyState > 2 ? los() : filme.wartet.addEventListener('canplay', los, { once: true }); filme.wartet.load(); } }
const geraet = $('.probe'), rahmen = $('.probe iframe'), los = $('.los'), handy = matchMedia('(pointer:coarse) and (max-width:600px),(pointer:coarse) and (max-height:520px)');
let nahe = false, gleich = 0;
const sagApp = was => { if (!rahmen.dataset.src) rahmen.contentWindow.postMessage(was, location.origin); };
function hole() {
if (!handy.matches) { if (rahmen.dataset.src) { rahmen.src = rahmen.dataset.src; delete rahmen.dataset.src; } }
else if (los.dataset.holen) { for (const d of los.dataset.holen.split(' ')) fetch(d, { priority: 'low' }).catch(() => {}); delete los.dataset.holen; }
}
const wenn = () => { clearTimeout(gleich); if (nahe) gleich = setTimeout(hole, 140); };
const nah = new IntersectionObserver(l => { nahe = l[l.length - 1].isIntersecting; wenn(); }, { rootMargin: '60% 0px 60% 0px' });
for (const n of ['scroll', 'pointerdown', 'keydown']) addEventListener(n, () => nah.observe(geraet), { once: true, passive: true });
addEventListener('scroll', wenn, { passive: true }); handy.addEventListener('change', wenn);
new IntersectionObserver(l => { if (!l[l.length - 1].isIntersecting) sagApp('halt'); }).observe(geraet);
addEventListener('message', e => {
if (e.origin !== location.origin || e.source !== rahmen.contentWindow) return; const was = e.data && e.data.probe;
if (was === 'bereit') { geraet.classList.add('da'); rahmen.inert = false; } else if (was === 'raus') $('#danach').focus({ preventScroll: true });
});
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
const test = anmelden.testen('/', 'website'), vorlage = $('#android');
if (test) { vorlage?.previousElementSibling.replaceWith(vorlage.content.cloneNode(true)); $$('.knopf.klein').forEach(k => { k.textContent = 'Bald für Android'; k.href = '/android/?utm_source=website'; }); }
const melden = $('.melden');
if (melden && test) melden.innerHTML = test;
else if (melden) {
anmelden.binde(melden.querySelector('form'), () => ({ quelle: 'website' }), () => {
melden.innerHTML = '<p class="dabei" lang="gsw" tabindex="-1">Du bisch debii.</p><p role="status">' + anmelden.dann + '</p><a class="knopf" href="#app">Jetzt spielen</a>' + anmelden.folgen; melden.firstChild.focus({ preventScroll: true });
});
}
const appfilm = $('.schluss video');
if (appfilm && !ruhe.matches && !navigator.connection?.saveData) {
let nahe = false, lief = false, bild;
const alsBild = e => { if (e.name !== 'NotAllowedError' || bild) return; bild = new Image(); bild.alt = ''; bild.className = 'film'; bild.onload = () => bild.classList.add('da'); bild.onerror = () => bild.remove(); bild.src = appfilm.src; appfilm.before(bild); };
const los = () => { if (appfilm.dataset.src) { appfilm.src = appfilm.dataset.src; delete appfilm.dataset.src; } appfilm.play().catch(alsBild); };
appfilm.addEventListener('playing', () => { lief = true; appfilm.classList.add('da'); bild?.remove(); });
new IntersectionObserver(l => { nahe = l[l.length - 1].isIntersecting; if (nahe) los(); else appfilm.pause(); }, { rootMargin: '0px 0px 30% 0px' }).observe(appfilm);
addEventListener('click', e => { if (lief) return; if (nahe || e.target.closest?.('a[href="#laden"]')) los(); else appfilm.load(); });
}
$$('.satz button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
const teilen = $('#teilen');
if (navigator.share || navigator.clipboard) {
teilen.hidden = false; const steht = teilen.textContent, adresse = document.querySelector('link[rel=canonical]').href;
teilen.addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ title: 'Passwort?', text: 'Kennst du das Passwort?', url: adresse }); else { await navigator.clipboard.writeText(adresse); teilen.textContent = 'Link kopiert'; setTimeout(() => teilen.textContent = steht, 2200); } } catch {} });
}
})();
