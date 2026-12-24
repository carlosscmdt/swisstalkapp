(() => {
'use strict';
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
gruppe('https://swisstalkapp.ch/android/test/', () => document.documentElement.classList.add('war'));
if (location.hash === '#klemmt') document.getElementById('klemmt').open = true;
if (!/Android/.test(navigator.userAgent) && !(/Linux/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) document.getElementById('fremd').hidden = false;
})();
