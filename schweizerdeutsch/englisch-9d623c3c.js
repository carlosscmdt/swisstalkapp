(() => {
const d = document, q = s => d.querySelector(s), feld = q('#satz'); if (!feld) return;
const karte = q('.karte'), tausch = q('.tausch'), orte = [...d.querySelectorAll('.mundart button')], leeren = q('.leeren'), proben = q('.proben'), ergebnis = q('.ergebnis'), deutsch = q('.deutsch'), notiz = q('.notiz'), ganzer = q('.ganzer'), wortinfo = q('.wortinfo'), tasten = q('.tasten'), kopieren = q('.kopieren'), teilen = q('.teilen'), wortweise = q('.wortweise'), zerlegt = q('.zerlegt'), leise = q('#gesagt'), hoer = q('.ausgabe>.hoer');
const NAME = { zh: 'Zurich German', be: 'Bernese German' }, ANDERS = { zh: 'be', be: 'zh' }, handy = matchMedia('(pointer:coarse)').matches;
const merke = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
let ort = merke('swisstalk-dialekt') === 'be' ? 'be' : 'zh', von = '', jetzt = 'e', nr = 0, auf = false, offen = -1, stand = null, fertig = '', uhr, langsam;
const neu = (art, klasse, text, sprache) => { const e = d.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; if (sprache) e.lang = sprache; return e; }, knopf = (klasse, text, tun) => { const k = neu('button', klasse, text); k.type = 'button'; k.onclick = tun; return k; };
const stimme = (k, ton, text) => { k.hidden = !ton; if (ton) { k.dataset.ton = ton.join(' '); k.setAttribute('aria-label', `Listen to “${text}”`); } return k; }, laut = (ton, text) => ton ? [' ', stimme(knopf('hoer', ''), ton, text)] : [];
const hoch = () => { feld.style.height = 'auto'; feld.style.height = feld.scrollHeight + 'px'; };
const faden = (adresse, selbst) => {
let n = 0, W = null, tun = null; const offene = new Map(), gib = (k, r) => { const x = offene.get(k); offene.delete(k); if (x) x[0](r); }, rechne = was => { try { return tun(was); } catch { return 0; } };
const ersatz = () => { W = null; const s = d.createElement('script'), los = f => { tun = f; [...offene].forEach(([k, x]) => gib(k, rechne(x[1]))); }; s.src = adresse; s.onload = () => { let f = () => null; try { f = selbst(); } catch { /* lädt nicht */ } los(f); }; s.onerror = () => los(() => null); d.head.append(s); };
try { W = new Worker(adresse); W.onmessage = e => gib(e.data[0], e.data[1]); W.onerror = e => { e.preventDefault(); W.terminate(); ersatz(); }; } catch { ersatz(); }
return was => new Promise(ok => { const k = ++n; offene.set(k, [ok, was]); if (W) W.postMessage([k, was]); else if (tun) gib(k, rechne(was)); });
};
let mundart = null, englisch = null;
const hol = () => { if (mundart) return; mundart = faden(feld.dataset.saetze, () => { const K = window.UEBERSETZER(); return was => K.uebersetze(...was); }); englisch = faden(feld.dataset.englisch, () => window.ENGLISCH()); };
const HILFE = {}, LAGE = {}, paar = (a, b) => ({ sourceLanguage: a, targetLanguage: b }), frist = (p, ms) => Promise.race([p, new Promise((_, nein) => setTimeout(nein, ms))]);
const lage = async (a, b) => { if (!('Translator' in self) || LAGE[a + b] === 'unavailable') return 'unavailable'; try { return LAGE[a + b] = await frist(self.Translator.availability(paar(a, b)), 4000); } catch { return LAGE[a + b] = 'unavailable'; } };
const hilfe = (a, b, melde) => HILFE[a + b] ||= self.Translator.create({ ...paar(a, b), monitor: m => m.addEventListener('downloadprogress', e => melde && melde(e.loaded)) }).catch(e => { delete HILFE[a + b]; throw e; });
const mitBrowser = async (a, b, text) => { if (!HILFE[a + b] && await lage(a, b) !== 'available') return ''; try { return (await frist(hilfe(a, b).then(h => h.translate(text)), 9000)).replace(/ß/g, 'ss').trim(); } catch { LAGE[a + b] = 'unavailable'; delete HILFE[a + b]; return ''; } };
const stuecke = r => r.folge.map((f, i) => [(f.y || '') + (f.t || r.st[f.i].d) + (f.z || ''), r.st[f.i], i && !r.folge[i - 1].k ? ' ' : '']);
const satzVon = (r, ende) => { const g = r.ganz[0], t = g ? (r.von === 'm' ? g.de : g.ma) : stuecke(r).map(x => x[2] + x[0]).join(''); return g && !/[.!?…]$/.test(t) ? t + ende : t; };
const glossen = (r, ...saetze) => englisch(['glossen', r.st.map(s => (r.von === 'm' ? s.t : s.d) || ''), [...saetze, ...r.aehnlich.map(x => x.de), ...r.st.map(s => s.satz && s.satz[1]).filter(Boolean)]]).then(g => g || { worte: [], saetze: {} });
const rechne = async text => {
const ende = (/[.!?…]+$/.exec(text) || [''])[0], ma = (t, v = 'd') => mundart([t, ort, v, v]), E = await englisch(['satz', text, von]); if (!E) return E;
if (E.art === 'e' && E.du) {
const [r, f, ...andere] = await Promise.all([ma(E.du.kern), E.sie ? ma(E.sie.kern) : null, ...E.auch.map(x => ma(x))]); if (!r) return r;
return { e: true, r, gross: satzVon(r, ''), sprache: 'gsw', deutsch: E.du.de, formell: f && satzVon(f, '') !== satzVon(r, '') ? [satzVon(f, ''), f.ton] : null, andere: andere.map((x, i) => x && [satzVon(x, ''), E.auch[i], x.ton]).filter(Boolean), g: await glossen(r) };
}
if (E.art === 'e') {
const k = await ma(text, ''); if (k === null) return k; if (!(k && k.ganz[0])) {
const [nah, worte] = await Promise.all([Promise.all(E.nah.map(async x => [await ma(x.de), x.de, x.en])), Promise.all(E.worte.map(async x => [await ma(x.de), x.de, x.en]))]), l = x => x.filter(y => y[0]).map(([r, de, en]) => [satzVon(r, ''), de, en, r.ton]);
const x = { nichts: true, nah: l(nah), worte: l(worte) };
x.mehr = async () => { const de = await mitBrowser('en', 'de', text), r = de && await ma(de); return r ? { e: true, r, gross: satzVon(r, ''), sprache: 'gsw', deutsch: de, browser: true, andere: [], g: await glossen(r) } : /^download/.test(await lage('en', 'de')) ? { ...x, lade: ['en', 'de'] } : null; }; return x;
}
}
const r = await ma(E.text || text, E.art === 'm' ? 'm' : ''); if (!r) return r; const m = r.von === 'm'; if (!r.ganz[0] && r.st.every(s => /^(laut|fremd)$/.test(s.art))) return { nichts: true, fremd: true, nah: [], worte: [] };
const aus = satzVon(r, ende), de = m ? aus : text, g = await glossen(r, de), wort = r.n === 1 && g.worte[0], mit = (en, lade) => m ? { m, r, gross: en || aus, sprache: en ? 'en' : 'de', deutsch: en ? aus : '', andere: [], g, lade } : { r, gross: aus, sprache: 'gsw', englisch: en, andere: [], g }, x = mit(g.saetze[de] || wort || '');
if (r.n > 1 && !g.saetze[de]) x.mehr = async () => { const en = await mitBrowser('de', 'en', de); return en ? mit(en) : m && /^download/.test(await lage('de', 'en')) ? mit('', ['de', 'en']) : null; }; return x;
};
const ART = { laut: 'A guess from sound rules. We have not looked it up.', eigen: 'Our own translation, without a source yet.', geraten: 'A guess, because the spelling is close.', grund: 'This is the base form. The ending can be different here.' };
const DERB = /(^|[^\p{L}])(huere|schnure|goof|gööf|cheibe?|siech|tubel|löli|füdli|schiiss|schiisse|schysse|arsch|gopf\p{L}*|verdammt|verreckt|(?:schoof|schaf|schof)?seckel|(?:schaf)?secku|gumsle|tschugger)(?!\p{L})/iu;
const einzel = (s, m, en, saetze) => {
const l = neu('div', 'einzeln'), ma = m ? s.d : s.t || '?', de = m ? s.t : s.d, kopf = neu('p', 'paar'); l.append(kopf);
if (s.art === 'fremd') { kopf.append(neu('b', '', s.d), /^\p{Lu}/u.test(s.d) ? ' is not in our dictionary. If it is a name, it stays as it is.' : ' is not in our dictionary yet.'); return l; }
kopf.append(neu('b', '', ma, 'gsw'), ...laut(s.ton, ma)); if (/^Ein Name /.test(s.hinweis)) { l.append(neu('p', '', 'A name, it stays as it is.')); return l; }
const p = neu('p'); p.append(...(en ? [`English: ${en}. `] : []), 'German: ', neu('span', '', de, 'de'), '.'); l.append(p);
if (s.art === 'dort') l.append(neu('p', '', `This is ${NAME[ANDERS[ort]]}. We have no word for ${NAME[ort]} yet.`)); else if (ART[s.art]) l.append(neu('p', '', ART[s.art]));
if (DERB.test(ma) || /derb/i.test(s.hinweis || '')) l.append(neu('p', '', 'A coarse word. Fine among friends, better not at work.'));
if (s.satz) { const p = neu('p', 'bsp'); p.append(neu('span', '', s.satz[0], 'gsw'), ...laut(s.satzton, s.satz[0]), d.createElement('br'), saetze[s.satz[1]] ? neu('i', '', saetze[s.satz[1]]) : neu('i', '', s.satz[1], 'de')); l.append(p); }
if (s.quellen.length) { const p = neu('p', 'quelle', 'Sources: '); s.quellen.forEach(([n, u], i) => { const a = u ? neu('a', '', n) : n; if (u) { a.href = u; a.rel = 'noopener'; } p.append(i ? ', ' : '', a); }); l.append(p); }
return l;
};
const liste = (titel, zeilen) => { const b = neu('div', 'nah'), l = neu('ul'); b.append(neu('h2', '', titel), l); for (const [ma, de, en, ton] of zeilen) { const li = neu('li'), p = neu('p', 'ma', ma, 'gsw'); p.append(...laut(ton, ma)); li.append(p, en ? neu('p', 'de', en) : neu('p', 'de', de, 'de')); l.append(li); } return b; };
const zerlege = ({ r, m, g }) => {
const teile = [], info = neu('div', 'info'), reihe = neu('p', 'worte'), gesehen = new Set();
const waehle = i => { offen = offen === i ? -1 : i; reihe.querySelectorAll('button').forEach(k => { const an = +k.dataset.i === offen; k.classList.toggle('an', an); k.setAttribute('aria-expanded', an); }); info.replaceChildren(...(offen < 0 ? [] : [einzel(r.st[offen], m, g.worte[offen], g.saetze)])); };
const l = m ? r.st.map((s, i) => [i, s.d]) : r.folge.map(f => [f.i, (f.y || '') + (f.t || r.st[f.i].d) + (f.z || '')]);
for (const [i, text] of l) { const s = r.st[i], k = knopf(s.art === 'fremd' ? 'fremd' : /^(gut|eigen)$/.test(s.art) ? '' : 'unsicher', '', () => waehle(i)), en = (g.worte[i] || '').split(', ')[0]; k.dataset.i = i; k.setAttribute('aria-expanded', 'false'); k.append(neu('b', '', text, s.art === 'fremd' ? '' : 'gsw'), gesehen.has(i) ? neu('small', '', '…') : s.art === 'fremd' ? neu('small', '', 'not known') : en ? neu('small', '', en) : neu('small', '', m ? s.t : s.d, 'de')); gesehen.add(i); reihe.append(k); }
if (r.n > 1) teile.push(reihe, info); if (offen >= 0 && offen < r.st.length) { const x = offen; offen = -1; waehle(x); }
if (r.aehnlich.length) teile.push(liste(r.n > 1 ? 'Similar sentences from the course' : 'Sentences from the course', r.aehnlich.map(x => [x.ma, x.de, g.saetze[x.de], x.ton])));
return teile;
};
const richte = v => { jetzt = v; karte.classList.toggle('her', v === 'm'); tausch.setAttribute('aria-label', `Switch direction. Now ${v === 'm' ? NAME[ort] + ' to English' : 'English to ' + NAME[ort]}`); };
const zu = () => { hoer.hidden = ergebnis.hidden = deutsch.hidden = notiz.hidden = ganzer.hidden = wortinfo.hidden = tasten.hidden = zerlegt.hidden = true; ergebnis.textContent = leise.textContent = fertig = ''; deutsch.replaceChildren(); notiz.replaceChildren(); wortinfo.replaceChildren(); zerlegt.replaceChildren(); };
const leer = () => { stand = null; zu(); proben.hidden = !!feld.value.trim(); richte(von === 'm' ? 'm' : 'e'); };
const sag = text => { stand = null; zu(); proben.hidden = true; notiz.textContent = text; notiz.hidden = false; };
const biete = (x, text) => { ganzer.hidden = !x.lade; if (!x.lade) return; ganzer.disabled = false; ganzer.textContent = text; ganzer.onclick = async () => { ganzer.disabled = true; ganzer.textContent = 'Loading …'; try { await hilfe(...x.lade, n => { ganzer.textContent = `Loading ${Math.round(n * 100)} %`; }); } catch { ganzer.textContent = 'Your browser could not load it.'; return; } zeig(); }; };
const male = x => {
zu(); proben.hidden = true; stand = x; richte(x.m ? 'm' : 'e');
if (x.nichts) {
notiz.append(x.fremd ? 'We don’t know this yet. Check the spelling or try another word.' : x.lade ? 'We can’t do this sentence ourselves. Your browser has a translator that can help, on your device.' : 'We can’t do this whole sentence yet. Try a shorter one. Or type it in German, that works for almost any sentence.'); notiz.hidden = false; biete(x, 'Load it and translate');
zerlegt.replaceChildren(...(x.worte.length ? [liste('Words from your sentence', x.worte)] : []), ...(x.nah.length ? [liste('Close sentences we know', x.nah)] : [])); zerlegt.hidden = !zerlegt.childNodes.length; leise.textContent = notiz.textContent; return;
}
const { r } = x, g = r.ganz[0], eins = r.n === 1, l = stuecke(r), fremd = [...new Set(r.st.filter(s => s.art === 'fremd').map(s => s.d))], geraten = [...new Set(r.st.filter(s => s.art === 'laut').map(s => s.t))];
fertig = x.gross; ergebnis.hidden = tasten.hidden = false; ergebnis.lang = x.sprache; ergebnis.className = 'ergebnis' + (fertig.length > 140 ? ' sehrlang' : fertig.length > 60 ? ' lang' : '');
ergebnis.replaceChildren(...(g || x.sprache === 'en' ? [fertig] : l.flatMap(([t, s, luft]) => [luft, /^(fremd|laut)$/.test(s.art) ? neu('span', s.art, t) : t]))); stimme(hoer, x.m ? null : r.ton, fertig);
if (x.deutsch) deutsch.append(neu('b', '', 'Standard German: '), neu('span', '', x.deutsch, 'de')); else if (x.englisch) deutsch.append(neu('b', '', 'English: '), x.englisch); else if (x.m) { const w = r.st.map((s, i) => (x.g.worte[i] || s.t || s.d).split(', ')[0]).filter(Boolean); if (w.length) deutsch.append(neu('b', '', 'Word by word: '), w.join(' · ')); } deutsch.hidden = !deutsch.childNodes.length;
if (x.formell) notiz.append(neu('b', '', 'Formal: '), neu('span', '', x.formell[0], 'gsw'), ...laut(x.formell[1], x.formell[0])); else if (fremd.length && !g) notiz.append(fremd.length > 2 ? `We don’t know ${fremd.length} of these words yet.` : `We don’t know ${fremd.map(y => `“${y}”`).join(' and ')} yet.`); else if (geraten.length && !g && !eins && !x.m) notiz.append(geraten.length > 2 ? `${geraten.length} words are guesses, they have dots below.` : `${geraten.map(y => `“${y}”`).join(' and ')} ${geraten.length > 1 ? 'are guesses' : 'is a guess'}.`); else if (x.sprache === 'de' && !eins) notiz.append('The big line is Standard German.'); else if (x.browser) notiz.append('The step into German comes from your browser.'); notiz.hidden = !notiz.childNodes.length; biete(x, 'Show it as an English sentence');
if (x.andere.length) { const p = neu('p', '', 'It can also be: '); x.andere.forEach(([ma, de, ton], i) => p.append(i ? ', ' : '', neu('b', '', ma, 'gsw'), ' (', neu('span', '', de, 'de'), ')')); wortinfo.append(p); } else if (eins && r.st[0] && !x.andere.length) { const p = einzel(r.st[0], x.m, x.g.worte[0], x.g.saetze); [...p.children].slice(0, 2).forEach(y => { if (r.st[0].art !== 'fremd') y.remove(); }); wortinfo.append(...p.childNodes); } wortinfo.hidden = !wortinfo.childNodes.length;
wortweise.textContent = eins ? 'Examples' : 'Word by word'; wortweise.hidden = eins && !r.aehnlich.length; const an = auf && !wortweise.hidden; wortweise.setAttribute('aria-expanded', an); zerlegt.replaceChildren(...(an ? zerlege(x) : [])); zerlegt.hidden = !an;
leise.textContent = fertig;
};
const zeig = async () => {
const text = feld.value.trim(), ich = ++nr; hoch(); clearTimeout(langsam); leeren.hidden = !feld.value; if (!text) return leer(); hol(); offen = -1;
langsam = setTimeout(() => sag('One moment, the dictionary is loading.'), stand ? 2500 : 500); let x; try { x = await rechne(text); } catch { x = 0; } if (ich !== nr) return; clearTimeout(langsam);
if (x && x.mehr) { const m = x.mehr().catch(() => null), y = await Promise.race([m, new Promise(ok => setTimeout(ok, 300, 1))]); if (ich !== nr) return; if (y === 1) { male(x); const z = await m; if (ich !== nr || !z) return; x = z; } else x = y || x; }
if (x) male(x); else sag(x === null ? 'The dictionary does not load. Check your connection and reload the page.' : 'We can’t translate this right now. Try a shorter sentence.');
};
const beschrifte = () => orte.forEach(k => k.setAttribute('aria-pressed', k.dataset.ort === ort));
orte.forEach(k => { k.onclick = () => { ort = k.dataset.ort; merke('swisstalk-dialekt', ort); beschrifte(); zeig(); }; });
tausch.onclick = () => { const de = stand && stand.sprache === 'de'; von = jetzt === 'm' ? (de ? '' : 'e') : 'm'; if (!feld.value.trim()) { richte(von || 'e'); return feld.focus(); } if (fertig) feld.value = fertig; zeig(); };
leeren.onclick = () => { feld.value = ''; von = ''; zeig(); feld.focus(); };
wortweise.onclick = () => { auf = !auf; offen = -1; if (stand) male(stand); };
let zurueck; const kopiere = () => navigator.clipboard.writeText(fertig).then(() => { karte.classList.add('kopiert'); kopieren.textContent = 'Copied'; clearTimeout(zurueck); zurueck = setTimeout(() => { karte.classList.remove('kopiert'); kopieren.textContent = 'Copy'; }, 1600); }, () => {});
if (navigator.clipboard) { kopieren.onclick = kopiere; ergebnis.onclick = () => { if (!String(getSelection())) kopiere(); }; } else kopieren.hidden = true;
if (navigator.share && handy) { teilen.hidden = false; teilen.onclick = () => navigator.share({ text: fertig }).catch(() => {}); }
feld.addEventListener('input', () => { hol(); if (!feld.value) von = ''; hoch(); leeren.hidden = !feld.value; clearTimeout(uhr); uhr = setTimeout(zeig, 160); });
feld.addEventListener('focus', () => { hol(); if (handy) setTimeout(() => karte.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }), 320); });
feld.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); clearTimeout(uhr); zeig(); if (handy) feld.blur(); } });
proben.querySelectorAll('button').forEach(k => { k.onclick = () => { feld.value = k.textContent; von = ''; zeig(); }; });
addEventListener('resize', hoch); (window.requestIdleCallback || setTimeout)(hol); beschrifte(); if (feld.value.trim()) zeig(); else hoch();
})();
