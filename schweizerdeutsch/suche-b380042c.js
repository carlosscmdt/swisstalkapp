function klang(DA) {
const falt = t => t.normalize('NFC').replace(/’/g, "'").trim().replace(/[.!]+$/, '').toLowerCase(), da = {}, ARTIKEL = { zh: ['de', 'd', 's', 'en', 'e', 'es'], be: ['dr', 'der', 'd', 'ds', 's', 'e', 'es', 'en'] };
const zahl = t => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(falt(t))) h = Math.imul(h ^ b, 0x01000193) >>> 0; return h; }, name = (t, o) => `${o}/${zahl(t).toString(36).padStart(7, '0')}`;
for (const o in DA) { let n = 0; da[o] = new Set((DA[o] || '').split(' ').filter(Boolean).map(x => n += parseInt(x, 36))); }
const hat = (t, o) => !!da[o] && da[o].has(zahl(t));
const finde = (text, o) => {
const t = (text || '').trim(); if (!t || !da[o]) return null; for (const x of /[.!?…]$/.test(t) ? [t] : [t, t + '?']) if (hat(x, o)) return [name(x, o)];
if (!/\s/.test(t)) { const w = t.replace(/[.!?…]+$/, ''), a = ARTIKEL[o].find(a => hat(a + ' ' + w, o)); return a ? [name(a + ' ' + w, o)] : null; }
const liste = t.split(/,\s+/); if (liste.length > 1 && liste.every(w => w && !/\s/.test(w))) { const l = liste.map(w => finde(w, o)); if (l.every(Boolean)) return l.flat(); }
const saetze = (t.match(/[^.!?…]+[.!?…]*/g) || []).map(s => s.trim().replace(/^[–-]\s+/, '')).filter(Boolean); return saetze.length > 1 && saetze.every(s => hat(s, o)) ? saetze.map(s => name(s, o)) : null;
};
const wie = (t, o) => !t ? 0 : hat(t, o) ? 1 : /\s/.test(t) ? 0 : (i => i < 0 ? 0 : i + 2)(ARTIKEL[o].findIndex(a => hat(a + ' ' + t, o))), so = (t, o, n) => n > 1 ? `${ARTIKEL[o][n - 2]} ${t}` : t;
return { finde, hat, name, wie, so };
}
function vertont(K, L) {
return { ...K, uebersetze: (text, ort, ...wunsch) => {
const r = K.uebersetze(text, ort, ...wunsch); if (!r) return r;
const m = r.von === 'm', g = r.ganz[0], hier = t => L.finde(t, ort), dort = t => L.finde(t, ort === 'zh' ? 'be' : 'zh');
const ganz = m ? '' : g ? g.ma : r.folge.map((f, i) => (i && !r.folge[i - 1].k ? ' ' : '') + (f.y || '') + (f.t || r.st[f.i].d) + (f.z || '')).join('');
return { ...r, ton: hier(ganz) || (r.n === 1 && r.st[0]?.art === 'dort' ? dort(ganz) : null), st: r.st.map(s => { const such = s.art === 'dort' ? dort : hier; return { ...s, ton: m ? such(s.d) || such(s.grund) : such(s.t), satzton: s.satz ? such(s.satz[0]) : null }; }), aehnlich: r.aehnlich.map(x => ({ ...x, ton: hier(x.ma) })) };
} };
}
(() => {
const d = document, q = s => d.querySelector(s), feld = q('.feld'), stand = q('.stand span'); if (!feld) return;
const platt = t => t.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const kahl = t => platt(t).replace(/([aou])e+/g, '$1');
const lose = t => kahl(t.toLowerCase().replace(/ä/g, 'e')).replace(/y/g, 'i').replace(/([aeiou])h+/g, '$1').replace(/chs|gs|x/g, 'ks').replace(/ck/g, 'k').replace(/[td]?z/g, 'z').replace(/dt|th/g, 't').replace(/v/g, 'f').replace(/sch(?=[pt])/g, 's').replace(/(.)\1+/g, '$1');
const ohneArtikel = t => t.replace(/^(der|die|das|einen|eine|ein|de|dr|d|s|ds|en|es|e|ne|sich|sech) /, '');
const merke = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const L = klang(), laut = (t, o) => { const k = d.createElement('button'); k.type = 'button'; k.className = 'hoer'; k.dataset.ton = L.name(t, o); k.setAttribute('aria-label', `«${t}» anhören`); return k; };
const liste = q('[data-liste]');
if (liste) {
const zeilen = [...liste.querySelectorAll('dl>div')].map(e => { const t = [...e.querySelectorAll('dt,.m')].map(x => x.textContent).join(' '); return { e, t, p: ' ' + platt(t), k: ' ' + kahl(t) }; }), teile = [...liste.querySelectorAll('.abc')];
const filter = () => {
const p = platt(feld.value), k = kahl(feld.value), s = ' ' + lose(feld.value), zeige = passt => { let n = 0; for (const z of zeilen) { const da = passt(z); z.e.hidden = !da; if (da) n++; } return n; }; d.documentElement.classList.toggle('filtert', !!p);
const klingt = (z, w) => (z.s ||= ` ${lose(z.t)} `).includes(w); let n = zeige(z => !p || z.p.includes(p) || z.k.includes(k) || s.length > 3 && klingt(z, s + ' ')), nah = ''; if (!n && s.length > 4) { nah = 'Ähnlich geschrieben: '; n = zeige(z => klingt(z, s)); }
for (const t of teile) t.hidden = !t.querySelector('dl>div:not([hidden])'); q('.leiste').hidden = !!p;
stand.textContent = !p ? stand.dataset.alle : n ? nah + n + ' Treffer' : 'Kein Treffer. Such im ganzen Wörterbuch nach einem anderen Wort.';
};
feld.addEventListener('input', filter); if (feld.value) filter(); 
const io = new IntersectionObserver(l => l.forEach(x => { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.querySelectorAll('.t').forEach(e => e.append(' ', laut(e.textContent, liste.dataset.ort))); }), { rootMargin: '700px 0px' }); teile.forEach(t => io.observe(t)); return;
}
const aus = q('.treffer'), wechsel = q('.stand button'), NAME = { zh: 'Züridütsch', be: 'Bärndütsch' }, tief = d.documentElement.dataset.tief; let ort = merke('swisstalk-dialekt') === 'be' ? 'be' : 'zh', gewaehlt = !!merke('swisstalk-dialekt'), daten;
const zeigeOrt = () => { d.querySelectorAll('.stadt').forEach(e => gewaehlt && e.dataset.ort === ort ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); wechsel.hidden = false; wechsel.textContent = `Lieber ${NAME[ort === 'zh' ? 'be' : 'zh']}`; };
const stellen = (o, weiter) => { ort = o; gewaehlt = true; merke('swisstalk-dialekt', o); zeigeOrt(); suche(); if (weiter) { q('#suche').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); feld.focus({ preventScroll: true }); } };
d.querySelectorAll('.stadt').forEach(e => e.addEventListener('click', x => { x.preventDefault(); stellen(e.dataset.ort, true); })); wechsel.onclick = () => stellen(ort === 'zh' ? 'be' : 'zh');
const punkte = (w, p, k) => { let best = 0; for (const [f, e] of w.f) { const g = e ? k : p; if (!g) continue; const x = f === g ? 100 : f.startsWith(g + ' ') || f.endsWith(' ' + g) ? 80 : f.startsWith(g) || f.includes(' ' + g) ? 60 : g.length > 2 && f.includes(g) ? 30 : 0; if (x - e > best) best = x - e; } return best && best + (w.d[6] ? 5 : 0) - w.d[0].length / 50; };
const aehnlich = (w, s) => { w.s ||= w.r.flatMap(t => [lose(t), ohneArtikel(lose(t))]); let best = 0; for (const f of w.s) best = Math.max(best, f === s ? 100 : f.startsWith(s + ' ') || f.endsWith(' ' + s) ? 80 : s.length > 3 && f.startsWith(s) ? 60 : 0); return best && best + (w.d[6] ? 5 : 0) - w.d[0].length / 50; };
const neu = (art, klasse, text, gsw) => { const e = d.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; if (gsw) e.lang = 'gsw'; return e; };
function suche() {
const p = platt(feld.value), k = kahl(feld.value); if (!daten || !p) { aus.replaceChildren(); stand.textContent = `Hochdeutsch oder Mundart. Antwort auf ${NAME[ort]}.`; return; }
const finde = wie => daten.map(w => [wie(w), w]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]), s = lose(feld.value); let alle = finde(w => punkte(w, p, k)), nah = '';
if (s.length > 2 && !(alle[0]?.[0] > 75)) { const n = finde(w => aehnlich(w, s)); if (alle.length) { const g = n.filter(x => x[0] > 75), da = new Set(g.map(x => x[1])); alle = [...g, ...alle.filter(x => !da.has(x[1]))]; } else { alle = n; nah = 'Ähnlich geschrieben: '; } }
const l = alle.slice(0, 24), a = ort === 'zh' ? 1 : 2, b = 3 - a;
aus.replaceChildren(...l.map(([, { d: w, l: hat }]) => {
const li = neu('li'), da = w[a] || w[b], satz = w[a + 2] || (w[a] ? '' : w[b + 2]), name = neu(w[6] ? 'a' : 'span', 'gross', da, true); if (w[6]) name.href = tief + w[6]; const i = w[a] ? a : b, o = i === 1 ? 'zh' : 'be', gibt = +hat[i - 1]; if (gibt) li.className = 'mitton'; li.append(name, ...(gibt ? [laut(L.so(w[i], o, gibt), o)] : []), neu('p', 'de', w[0]));
if (satz) { const s = neu('p', 'bsp'); s.append(neu('span', '', satz, true)); const i = w[a + 2] ? a : b; if (hat[2] & i) s.append(' ', laut(satz, i === 1 ? 'zh' : 'be')); if (w[5]) s.append(d.createElement('br'), neu('i', '', w[5])); li.append(s); }
if (!w[a]) li.append(neu('p', 'auch', `Das ist ${NAME[ort === 'zh' ? 'be' : 'zh']}. Auf ${NAME[ort]} fehlt uns das Wort noch.`)); else if (w[b] && w[b] !== w[a]) { const s = neu('p', 'auch', `${ort === 'zh' ? 'Bärndütsch' : 'Züridütsch'}: `); s.append(neu('span', '', w[b], true)); li.append(s); }
return li;
}));
stand.textContent = alle.length ? `${nah}${alle.length > 24 ? 'Die besten 24 von ' + alle.length + ' Treffern' : alle.length + ' Treffer'} auf ${NAME[ort]}.` : `Kein Treffer. Versuch es mit der Grundform, zum Beispiel «Karotte» statt «Karotten»${q('.stand.ganz') ? ', oder mit dem Übersetzer' : ''}.`;
}
const hol = () => { if (hol.lief) return; hol.lief = true; const s = d.createElement('script'); s.src = feld.dataset.worte; s.onload = () => { daten = window.WORTE.map((w, i) => { const r = [w[0], w[1], w[2], ...`${w[7] || ''}|${w[8] || ''}`.split('|')].filter(Boolean); return { d: w, l: window.LAUT.substr(i * 3, 3), r, f: r.flatMap(t => [[platt(t), 0], [kahl(t), 1]]).flatMap(([t, e]) => [[t, e], [ohneArtikel(t), e]]) }; }); suche(); }; d.head.append(s); };
feld.addEventListener('focus', hol); feld.addEventListener('input', () => { hol(); suche(); }); (window.requestIdleCallback || setTimeout)(hol); zeigeOrt(); suche();
})();
