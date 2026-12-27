(() => {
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
const messung = messen('laden', 'App Store'), p = new URLSearchParams(location.search), n = k => (p.get(k) || '').slice(0, 100), inhalt = n('utm_content'), quelle = n('utm_source');
const ct = [inhalt && /^(fb|ig|msg|an|th)$/.test(quelle) ? 'meta' : quelle, inhalt || n('utm_campaign')].join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, 30).replace(/-$/, '') || 'laden';
for (const a of document.querySelectorAll('a.laden')) { if ('130049324') a.href = `${a.href.split('?')[0]}?pt=130049324&ct=${ct}&mt=8`; a.addEventListener('click', () => messung.lead()); }
if (/Android/i.test(navigator.userAgent) || (/Linux arm/.test(navigator.platform) && navigator.maxTouchPoints > 0)) { document.documentElement.classList.add('istandroid'); document.querySelector('.android').hidden = false; }
})();
