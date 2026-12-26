(() => {
'use strict';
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
})({"ziel":"https://stats.sender.net/forms/e0g8Qv/subscribe","felder":{"mail":"email","meter":"{$meter}","kanton":"{$kanton}","quelle":"{$quelle}"},"json":true,"blind":false});
const gruppe = ((weiter, zurueck) => {
const wer = navigator.userAgent, app = /Instagram|FB_IAB|FBA[NV]|MetaIAB|Barcelona|Snapchat|TikTok|musical_ly|Bytedance|LinkedInApp|; wv\)/i.test(wer), fenster = app && /Android/.test(wer);
document.documentElement.classList.toggle('fenster', fenster);
const fremd = /Android/.test(wer) && /SamsungBrowser|Firefox|EdgA|OPR|DuckDuckGo/.test(wer);
let weg = false;
for (const a of document.querySelectorAll('.beitreten')) { const hilfe = a.parentElement.querySelector('.hilfe');
if (fenster) { a.href = `intent://${weiter.slice(8)}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(weiter)};end`; a.removeAttribute('target'); a.textContent = 'Weiter in Chrome'; }
if (fenster || fremd) hilfe.hidden = false;
a.addEventListener('click', () => { weg = true; setTimeout(() => { if (weg && !document.hidden) { hilfe.hidden = false; hilfe.classList.add('jetzt'); } }, 2200); }); }
document.addEventListener('visibilitychange', () => { if (weg && !document.hidden) { weg = false; zurueck(); } });
for (const k of document.querySelectorAll('.kopie')) { const steht = k.textContent; let uhr; k.onclick = async () => { let gut = true;
try { await navigator.clipboard.writeText(k.dataset.was); } catch { const f = document.createElement('textarea'); f.value = k.dataset.was; f.readOnly = true; f.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.append(f); f.select(); try { gut = document.execCommand('copy'); } catch { gut = false; } f.remove(); k.focus({ preventScroll: true }); }
clearTimeout(uhr); k.textContent = gut ? 'Kopiert' : 'Halt die Adresse gedrückt'; uhr = setTimeout(() => { k.textContent = steht; }, 2600); }; }
return app;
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
const $ = id => document.getElementById(id), form = document.querySelector('form'), titel = $('titel'), p = new URLSearchParams(location.search), n = k => (p.get(k) || '').slice(0, 60), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const quelle = ['Android-Test', n('utm_source'), n('utm_campaign'), n('utm_content')].filter(Boolean).join(' / ');
const messung = messen('android', 'Android-Test'); $('mail')?.addEventListener('focus', () => messung.start(), { once: true });
const kopf = (a, b) => { titel.innerHTML = `<span>${a}</span> <span>${b}</span>`; };
const schritt = $('gruppe') && (anmelden.geraet === 'iPhone' ? 'fern' : 'gruppe');
let weit = 0; try { weit = +sessionStorage.getItem('android-test') || 0; } catch {}
if (!weit && schritt && p.has('weiter')) weit = 1;
let neu = '', gesendet = '';
if (p.has('nochmals')) { weit = 0; neu = ' / korrigiert'; try { sessionStorage.removeItem('android-test'); history.replaceState(null, '', location.pathname); } catch {} }
const zeig = (id, a, b, frisch) => { kopf(a, b); titel.classList.add('lang'); document.documentElement.classList.add('fertig'); for (const x of document.querySelectorAll('.erst .fuss')) x.hidden = x.id !== id; if (frisch) { scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' }); titel.focus({ preventScroll: true }); } };
const dabei = (n, frisch) => { weit = schritt ? n : 2; try { sessionStorage.setItem('android-test', weit); } catch {} if (schritt && (app || p.has('weiter'))) try { history.replaceState(null, '', app ? '?weiter' : location.pathname); } catch {} weit < 2 ? zeig(schritt, 'Merci!', 'Eins noch.', frisch) : zeig('dabei', 'Merci!', 'Du bist dabei.', frisch); };
const app = gruppe('https://swisstalkapp.ch/android/?weiter', () => { if (weit === 1) { $('gruppe').classList.add('war'); zeig('gruppe', 'Und?', 'Bist du drin?', true); } });
if (app || anmelden.geraet === 'iPhone') for (const a of document.querySelectorAll('#dabei [href="test/#annehmen"]')) a.href = 'test/';
const stueck = s => { const e = document.createElement('span'); e.append(...s.split(/(?=[.\-_])/).flatMap((x, i) => i ? [document.createElement('wbr'), x] : [x])); return e; };
const notiert = $('notiert'), setz = (kasten, a) => { const b = kasten.querySelector('b'); b.replaceChildren(...a.split(/(?=@)/).map(stueck)); b.parentElement.classList.toggle('lang', a.length > 24); kasten.hidden = !a; };
const zeigAdresse = a => { if (!notiert) return; setz(notiert, a); document.documentElement.classList.toggle('mit', !!a); };
if (notiert) notiert.querySelector('button').onclick = () => { neu = ' / korrigiert' + gesendet; zeigAdresse(''); kopf('Android?', 'Du zuerst.'); titel.classList.remove('lang'); document.documentElement.classList.remove('fertig'); for (const x of document.querySelectorAll('.erst .fuss')) x.hidden = x.id !== 'eintragen'; scrollTo(0, 0); $('mail').focus({ preventScroll: true }); $('mail').select(); };
for (const k of document.querySelectorAll('.drin')) k.onclick = () => dabei(2, true);
if (weit) dabei(weit, false);
else if (anmelden.geraet === 'iPhone') { const wechsel = eigen => { kopf(...eigen ? ['iPhone?', 'Hier lang.'] : ['Android?', 'Du zuerst.']); document.documentElement.classList.toggle('fertig', eigen); $('eintragen').hidden = eigen; $('iphone').hidden = !eigen; };
wechsel(true); $('auch').onclick = () => { wechsel(false); $('mail').focus({ preventScroll: true }); }; }
let gefragt = '', seit = 0; const genau = $('genau'), knopf = form?.querySelector('.knopf'), knopfText = knopf?.textContent;
const frage = a => { gefragt = a; seit = Date.now(); setz(genau, a); document.documentElement.classList.toggle('fragt', !!a); knopf.textContent = a ? 'Ja, eintragen' : knopfText;
genau.querySelector('.klein').textContent = (/@(gmail|googlemail)\.com$/i.test(a) ? 'Jeder Buchstabe zählt, sonst lässt dich Google nicht in den Test. Im Play\u00a0Store siehst du deine Adresse' : 'Das ist keine Gmail-Adresse. Steht genau diese im Play\u00a0Store? Dort siehst du sie') + ', wenn du oben rechts auf dein Bild\u00a0tippst.'; };
if (form) { genau.querySelector('button').onclick = () => { const a = gefragt, f = $('mail'); frage(''); kopf('Android?', 'Du zuerst.'); $('meldung').textContent = ''; scrollTo(0, 0); f.value = ''; f.value = a; f.focus({ preventScroll: true }); };
anmelden.vorher = a => { if (a === gefragt) return Date.now() - seit > 900; frage(a); kopf('Stimmt', 'das genau?'); $('mail').blur(); scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' }); titel.focus({ preventScroll: true }); return false; };
anmelden.satz = form.querySelector('label').textContent; anmelden.binde(form, () => ({ quelle: quelle + neu }), bot => { bot || messung.lead(); gesendet = ' statt ' + new Date().toTimeString().slice(0, 5); frage(''); zeigAdresse($('mail').value); dabei(1, true); });
const m = $('meldung'); new MutationObserver(() => { if (m.textContent) m.scrollIntoView({ block: 'nearest', behavior: ruhig ? 'auto' : 'smooth' }); }).observe(m, { childList: true });
if (!$('mail').value) try { $('mail').value = JSON.parse(sessionStorage.getItem('resultat')).getippt || ''; } catch {} }
for (const k of document.querySelectorAll('.teilen')) { const url = k.dataset.was || 'https://swisstalkapp.ch/android/?utm_source=geteilt', steht = k.textContent; let uhr; k.onclick = async () => {
if (navigator.share) try { return await navigator.share({ title: 'SwissTalk auf Android testen', url }); } catch (e) { if (e.name === 'AbortError') return; }
clearTimeout(uhr); try { await navigator.clipboard.writeText(url); k.textContent = 'Link kopiert'; uhr = setTimeout(() => { k.textContent = steht; }, 2600); } catch { k.textContent = url.replace(/^https:\/\/|\/(\?.*)?$/g, ''); }
}; }
for (const a of document.querySelectorAll('.hinauf')) a.onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' }); const f = $('eintragen').hidden || gefragt ? titel : $('mail'); f.focus({ preventScroll: true }); };
if ('IntersectionObserver' in window) { document.documentElement.classList.add('js'); const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('da'); o.unobserve(x.target); } }), { threshold: .12 }); document.querySelectorAll('.auf').forEach(x => o.observe(x)); }
})();
