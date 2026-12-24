(() => {
const d = document, q = s => d.querySelector(s), feld = q('.feld'), stand = q('.stand span'); if (!feld) return;
const platt = t => t.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const kahl = t => platt(t).replace(/([aou])e+/g, '$1');
const merke = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const liste = q('[data-liste]');
if (liste) {
const zeilen = [...liste.querySelectorAll('dl>div')].map(e => { const t = [...e.querySelectorAll('dt,.m')].map(x => x.textContent).join(' '); return { e, p: ' ' + platt(t), k: ' ' + kahl(t) }; }), teile = [...liste.querySelectorAll('.abc')];
const filter = () => {
const p = platt(feld.value), k = kahl(feld.value); let n = 0; d.documentElement.classList.toggle('filtert', !!p);
for (const z of zeilen) { const da = !p || z.p.includes(p) || z.k.includes(k); z.e.hidden = !da; if (da) n++; }
for (const t of teile) t.hidden = !t.querySelector('dl>div:not([hidden])'); q('.leiste').hidden = !!p;
stand.textContent = !p ? stand.dataset.alle : n ? n + (n === 1 ? ' Treffer' : ' Treffer') : 'Kein Treffer. Such im ganzen Wörterbuch nach einem anderen Wort.';
};
feld.addEventListener('input', filter); if (feld.value) filter(); return;
}
const aus = q('.treffer'), wechsel = q('.stand button'), NAME = { zh: 'Züridütsch', be: 'Bärndütsch' }, tief = d.documentElement.dataset.tief; let ort = merke('swisstalk-dialekt') === 'be' ? 'be' : 'zh', gewaehlt = !!merke('swisstalk-dialekt'), daten;
const zeigeOrt = () => { d.querySelectorAll('.stadt').forEach(e => gewaehlt && e.dataset.ort === ort ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); wechsel.hidden = false; wechsel.textContent = `Lieber ${NAME[ort === 'zh' ? 'be' : 'zh']}`; };
const stellen = (o, weiter) => { ort = o; gewaehlt = true; merke('swisstalk-dialekt', o); zeigeOrt(); suche(); if (weiter) { q('#suche').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); feld.focus({ preventScroll: true }); } };
d.querySelectorAll('.stadt').forEach(e => e.addEventListener('click', x => { x.preventDefault(); stellen(e.dataset.ort, true); })); wechsel.onclick = () => stellen(ort === 'zh' ? 'be' : 'zh');
const punkte = (w, p, k) => { let best = 0; for (const [f, e] of w.f) { const g = e ? k : p; if (!g) continue; const x = f === g ? 100 : f.startsWith(g + ' ') || f.endsWith(' ' + g) ? 80 : f.startsWith(g) || f.includes(' ' + g) ? 60 : g.length > 2 && f.includes(g) ? 30 : 0; if (x - e > best) best = x - e; } return best && best + (w.d[6] ? 5 : 0) - w.d[0].length / 50; };
const neu = (art, klasse, text, gsw) => { const e = d.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; if (gsw) e.lang = 'gsw'; return e; };
function suche() {
const p = platt(feld.value), k = kahl(feld.value); if (!daten || !p) { aus.replaceChildren(); stand.textContent = `Hochdeutsch oder Mundart. Antwort auf ${NAME[ort]}.`; return; }
const alle = daten.map(w => [punkte(w, p, k), w]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]), l = alle.slice(0, 24), a = ort === 'zh' ? 1 : 2, b = 3 - a;
aus.replaceChildren(...l.map(([, { d: w }]) => {
const li = neu('li'), da = w[a] || w[b], satz = w[a + 2] || (w[a] ? '' : w[b + 2]), name = neu(w[6] ? 'a' : 'span', 'gross', da, true); if (w[6]) name.href = tief + w[6]; li.append(name, neu('p', 'de', w[0]));
if (satz) { const s = neu('p', 'bsp'); s.append(neu('span', '', satz, true)); if (w[5]) s.append(d.createElement('br'), neu('i', '', w[5])); li.append(s); }
if (!w[a]) li.append(neu('p', 'auch', `Das ist ${NAME[ort === 'zh' ? 'be' : 'zh']}. Auf ${NAME[ort]} fehlt uns das Wort noch.`)); else if (w[b] && w[b] !== w[a]) { const s = neu('p', 'auch', `${ort === 'zh' ? 'Bärndütsch' : 'Züridütsch'}: `); s.append(neu('span', '', w[b], true)); li.append(s); }
return li;
}));
stand.textContent = alle.length ? `${alle.length > 24 ? 'Die besten 24 von ' + alle.length + ' Treffern' : alle.length + ' Treffer'} auf ${NAME[ort]}.` : `Kein Treffer. Versuch es mit der Grundform, zum Beispiel «Karotte» statt «Karotten»${q('.stand.ganz') ? ', oder mit dem Übersetzer' : ''}.`;
}
const hol = () => { if (hol.lief) return; hol.lief = true; const s = d.createElement('script'); s.src = feld.dataset.worte; s.onload = () => { daten = window.WORTE.map(w => ({ d: w, f: [w[0], w[1], w[2], ...(w[7] || '').split('|')].filter(Boolean).flatMap(t => [[platt(t), 0], [kahl(t), 1]]).flatMap(([t, e]) => [[t, e], [t.replace(/^(der|die|das|einen|eine|ein|de|dr|d|s|ds|en|es|e|ne|sich|sech) /, ''), e]]) })); suche(); }; d.head.append(s); };
feld.addEventListener('focus', hol); feld.addEventListener('input', () => { hol(); suche(); }); (window.requestIdleCallback || setTimeout)(hol); zeigeOrt(); suche();
})();
