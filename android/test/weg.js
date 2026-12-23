(() => {
'use strict';
const gruppe = (zurueck => {
const wer = navigator.userAgent, fenster = /Instagram|FBAN|FBAV|FB_IAB|Snapchat|TikTok|musical_ly|LinkedInApp|; wv\)/.test(wer), android = /Android/.test(wer);
const chrome = u => `intent://${u.slice(8)}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u)};end`;
let weg = false;
for (const a of document.querySelectorAll('.beitreten')) { const hilfe = a.parentElement.querySelector('.hilfe');
if (fenster && android) { a.href = chrome(a.href); a.removeAttribute('target'); }
a.addEventListener('click', () => { weg = true; setTimeout(() => { if (weg && !document.hidden) hilfe.hidden = false; }, 2000); }); }
document.addEventListener('visibilitychange', () => { if (weg && !document.hidden) { weg = false; zurueck(); } });
for (const k of document.querySelectorAll('.kopie')) { const steht = k.textContent; let uhr; k.onclick = async () => { let gut = true;
try { await navigator.clipboard.writeText(k.dataset.was); } catch { const f = document.createElement('textarea'); f.value = k.dataset.was; f.readOnly = true; f.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.append(f); f.select(); try { gut = document.execCommand('copy'); } catch { gut = false; } f.remove(); }
clearTimeout(uhr); k.textContent = gut ? 'Kopiert' : 'Halt die Adresse gedrückt'; uhr = setTimeout(() => { k.textContent = steht; }, 2600); }; }
});
gruppe(() => {});
if (!/Android/.test(navigator.userAgent)) document.getElementById('fremd').hidden = false;
})();
