(() => {
const d = document, alle = (q, w = d) => [...w.querySelectorAll(q)], T = d.documentElement.lang === 'en' ? { kopiert: 'Copied', kopieren: 'Copy', gut: 'Correct.', ist: 'The answer is: ', von: 'out of', neu: 'Play again', mehr: 'Next question' } : { kopiert: 'Kopiert', kopieren: 'Kopieren', gut: 'Richtig.', ist: 'Richtig ist: ', von: 'von', neu: 'Noch einmal', mehr: 'Nächste Frage' };
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); alle('.auf').forEach(e => io.observe(e)); } else alle('.auf').forEach(e => e.classList.add('da'));
if (/Android/i.test(navigator.userAgent)) alle('[data-android]').forEach(e => { e.textContent = e.dataset.android; if (e.dataset.hin) e.href = e.dataset.hin; });
let ton, knopf, rest = []; const still = () => { ton?.pause(); knopf?.classList.remove('spielt'); knopf = null; }, weiter = () => { if (!rest.length) return still(); const mein = knopf; ton.src = `${d.documentElement.dataset.tief}schweizerdeutsch/ton/${rest.shift()}.mp3`; ton.play().catch(() => { if (knopf === mein) still(); }); };
d.addEventListener('click', e => { const k = e.target.closest?.('[data-ton]'), noch = k === knopf; if (!k) return; still(); if (noch) return; ton ||= Object.assign(new Audio(), { onended: weiter, onerror: still }); knopf = k; rest = k.dataset.ton.split(' '); k.classList.add('spielt'); weiter(); });
alle('[data-ton]').forEach(k => { k.hidden = false; });
if (navigator.clipboard) { alle('[data-text]').forEach(k => { k.hidden = false; }); d.addEventListener('click', e => { const k = e.target.closest?.('[data-text]'); if (k) navigator.clipboard.writeText(k.dataset.text).then(() => { k.firstChild.textContent = T.kopiert; k.classList.add('ja'); clearTimeout(k.uhr); k.uhr = setTimeout(() => { k.firstChild.textContent = T.kopieren; k.classList.remove('ja'); }, 1800); }, () => {}); }); }
const kann = f => { try { return !!navigator.share && !!navigator.canShare?.({ files: [f] }); } catch { return false; } }, akte = (inhalt, name) => new File([inhalt], name, { type: 'image/jpeg' });
if (kann(akte('x', 'bild.jpg'))) alle('[data-bild]').forEach(k => {
const i = k.closest('li').querySelector('img'), fertig = async () => { try { await i.decode(); const c = Object.assign(d.createElement('canvas'), { width: i.naturalWidth, height: i.naturalHeight }); c.getContext('2d').drawImage(i, 0, 0); c.toBlob(b => { const f = b && akte(b, k.dataset.bild); if (!f || !kann(f)) return; k.onclick = () => navigator.share({ files: [f] }).catch(() => {}); k.hidden = false; }, 'image/jpeg', .9); } catch {} };
if (i.complete && i.naturalWidth) fertig(); else i.addEventListener('load', fertig, { once: true });
});
const spiel = d.querySelector('.raten'); if (!spiel) return;
const fragen = JSON.parse(spiel.querySelector('script').textContent), ohne = spiel.querySelector('.ohne'), feld = d.createElement('div'); let nr = 0, punkte = 0;
feld.className = 'runde'; ohne.replaceWith(feld);
const neu = (art, text, klasse) => { const e = d.createElement(art); if (text) e.textContent = text; if (klasse) e.className = klasse; return e; };
const mische = (liste, saat) => { let s = [...saat].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = (s >>> 8) % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const zeige = (fokus) => {
const f = fragen[nr], titel = neu('p', f.frage, 'frage'), wahl = neu('div', '', 'wahl'), danach = neu('div', '', 'danach'); titel.tabIndex = -1; danach.setAttribute('role', 'status');
for (const a of mische([f.richtig, ...f.falsch], f.frage)) {
const k = neu('button', a); k.type = 'button';
k.onclick = () => {
const gut = a === f.richtig; if (gut) punkte++;
alle('button', wahl).forEach(b => { b.disabled = true; if (b.textContent === f.richtig) b.classList.add('richtig'); }); if (!gut) k.classList.add('falsch');
const letzte = nr === fragen.length - 1; danach.append(neu('span', (gut ? T.gut : T.ist + f.richtig + '.') + (letzte && fragen.length > 1 ? ` ${punkte} ${T.von} ${fragen.length}.` : '')));
const w = neu('button', letzte ? T.neu : T.mehr); w.type = 'button'; w.onclick = () => { if (letzte) { nr = 0; punkte = 0; } else nr++; zeige(true); }; danach.append(w); w.focus({ preventScroll: true });
};
wahl.append(k);
}
feld.replaceChildren(titel, wahl, danach); if (fokus) titel.focus({ preventScroll: true });
};
zeige();
})();
