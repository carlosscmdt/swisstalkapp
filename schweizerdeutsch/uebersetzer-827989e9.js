(() => {
const d = document, q = s => d.querySelector(s), feld = q('#satz'); if (!feld) return;
const karte = q('.karte'), tausch = q('.tausch'), orte = [...d.querySelectorAll('.mundart button')], leeren = q('.leeren'), proben = q('.proben'), ergebnis = q('.ergebnis'), notiz = q('.notiz'), wortinfo = q('.wortinfo'), tasten = q('.tasten'), kopieren = q('.kopieren'), teilen = q('.teilen'), wortweise = q('.wortweise'), zerlegt = q('.zerlegt'), leise = q('#gesagt'), hoer = q('.ausgabe>.hoer');
const NAME = { zh: 'Züridütsch', be: 'Bärndütsch' }, ANDERS = { zh: 'be', be: 'zh' }, tief = d.documentElement.dataset.tief, handy = matchMedia('(pointer:coarse)').matches;
const merke = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
let ort = feld.dataset.ort || (merke('swisstalk-dialekt') === 'be' ? 'be' : 'zh'), von = '', fest = '', jetzt = 'd', rechne = null, nr = 0, auf = false, offen = -1, letzter = '', stand = null, fertig = '', uhr, langsam;
const neu = (art, klasse, text, gsw) => { const e = d.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; if (gsw) e.lang = 'gsw'; return e; }, knopf = (klasse, text, tun) => { const k = neu('button', klasse, text); k.type = 'button'; k.onclick = tun; return k; };
const stimme = (k, ton, text) => { k.hidden = !ton; if (ton) { k.dataset.ton = ton.join(' '); k.setAttribute('aria-label', `«${text}» anhören`); } return k; }, laut = (ton, text) => ton ? [' ', stimme(knopf('hoer', ''), ton, text)] : [];
const hoch = () => { feld.style.height = 'auto'; feld.style.height = feld.scrollHeight + 'px'; };
const ART = { laut: 'Geraten, nach den Lautregeln gebildet. Nachgeschlagen haben wir es nirgends.', eigen: 'Von uns übersetzt, noch ohne Quelle.', geraten: 'Geraten, weil es ähnlich geschrieben ist.', grund: 'Das ist die Grundform. Die Endung kann hier anders sein.' };
const DERB = /(^|[^\p{L}])(huere|schnure|goof|gööf|cheibe?|siech|tubel|löli|füdli|schiiss|schiisse|schysse|arsch|gopf\p{L}*|verdammt|verreckt|(?:schoof|schaf|schof)?seckel|(?:schaf)?secku|gumsle|tschugger)(?!\p{L})/iu;
const einzel = (s, m, ohneKopf) => {
const l = neu('div', 'einzeln'), ma = s.t || s.d, kopf = neu('p', 'paar'); kopf.append(neu('b', '', m ? s.d : s.t || '?', true), ' heisst ', neu('b', '', m ? s.t || '?' : s.d), ...laut(s.ton, m ? s.d : ma)); if (!ohneKopf) l.append(kopf); else if (m && s.ton) { const p = neu('p', 'paar'); p.append(neu('b', '', s.d, true), ...laut(s.ton, s.d)); l.append(p); }
if (s.art === 'fremd') { if (!ohneKopf) kopf.replaceChildren(neu('b', '', s.d), /^\p{Lu}/u.test(s.d) ? ' kennen wir nicht. Ist es ein Name, bleibt er so.' : ' fehlt uns noch. Es steht unverändert da.'); return l; }
if (/^Ein Name /.test(s.hinweis)) { kopf.replaceChildren(neu('b', '', s.d)); l.append(neu('p', '', s.hinweis)); return l; }
if (s.grund) l.append(neu('p', '', s.art === 'geraten' ? `Wir haben «${s.grund}» gelesen.` : s.art === 'grund' ? `Nachgeschlagen unter «${s.grund}».` : `Im Kurs geschrieben als «${s.grund}».`));
if (s.art === 'dort') l.append(neu('p', '', `Das ist ${NAME[ANDERS[ort]]}. Für ${NAME[ort]} fehlt uns das Wort noch.`)); else if (s.aus) { const p = neu('p'); p.append('Zusammengesetzt aus ', neu('b', '', s.aus[1], true), ` (${s.aus[0]}) und `, neu('b', '', s.aus[3], true), ` (${s.aus[2]}). Wahrscheinlich sagt man es so, belegt haben wir es nicht.`); l.append(p); } else if (ART[s.art]) l.append(neu('p', '', ART[s.art]));
if (s.hinweis && !/derb/i.test(s.hinweis)) l.append(neu('p', '', /^auch /.test(s.hinweis) ? `Kann auch ${s.hinweis.slice(5).replace(/\.$/, '')} heissen.` : /[.!?]$/.test(s.hinweis) ? s.hinweis : s.hinweis + '.'));
if (DERB.test(ma) || DERB.test(s.d) || /derb/i.test(s.hinweis || '')) l.append(neu('p', '', 'Das Wort ist derb. Unter Freunden hört man es oft, im Büro lieber nicht.'));
if (s.regel && !s.satz) l.append(neu('p', '', 'Nach einer Regel gebildet, nicht aus einem fertigen Satz.'));
if (s.auch.length) { const p = neu('p', '', 'Je nach Satz auch: '); s.auch.forEach((x, i) => p.append(i ? ', ' : '', neu('span', '', x, !m))); l.append(p); }
if (s.satz) { const p = neu('p', 'bsp'); p.append(neu('span', '', s.satz[0], true), ...laut(s.satzton, s.satz[0]), d.createElement('br'), neu('i', '', s.satz[1])); l.append(p); }
if (s.seite) { const p = neu('p'), a = neu('a', '', 'Mehr zu diesem Wort'); a.href = tief + s.seite; p.append(a); l.append(p); }
if (s.quellen.length) { const p = neu('p', 'quelle', 'Quellen: '); s.quellen.forEach(([n, u], i) => { const a = u ? neu('a', '', n) : n; if (u) { a.href = u; a.rel = 'noopener'; } p.append(i ? ', ' : '', a); }); l.append(p); }
return l;
};
const richte = v => { jetzt = v; karte.classList.toggle('her', v === 'm'); tausch.setAttribute('aria-label', `Richtung wechseln. Jetzt ${v === 'm' ? NAME[ort] + ' nach Deutsch' : 'Deutsch nach ' + NAME[ort]}`); };
const leer = () => { stand = null; fertig = letzter = ''; proben.hidden = !!feld.value.trim(); hoer.hidden = ergebnis.hidden = notiz.hidden = wortinfo.hidden = tasten.hidden = zerlegt.hidden = true; ergebnis.textContent = leise.textContent = ''; zerlegt.replaceChildren(); richte(von || 'd'); };
const sag = text => { leer(); proben.hidden = true; notiz.textContent = text; notiz.hidden = false; };
const zeig = () => {
const text = feld.value.trim(); hoch(); nr++; clearTimeout(langsam); leeren.hidden = !feld.value; if (!text) return leer();
langsam = setTimeout(() => sag('Einen Moment, das Wörterbuch lädt.'), stand ? 2500 : 400); if (rechne) rechne([text, ort, text === fest ? von : '', von]);
};
const zerlege = (r, m) => {
const teile = [], info = neu('div', 'info'), reihe = neu('p', 'worte'), gesehen = new Set();
const waehle = i => { offen = offen === i ? -1 : i; reihe.querySelectorAll('button').forEach(k => { const an = +k.dataset.i === offen; k.classList.toggle('an', an); k.setAttribute('aria-expanded', an); }); info.replaceChildren(...(offen < 0 ? [] : [einzel(r.st[offen], m)])); };
for (const f of r.folge) { const s = r.st[f.i], k = knopf(s.art === 'fremd' ? 'fremd' : /^(gut|eigen)$/.test(s.art) ? '' : 'unsicher', '', () => waehle(f.i)); k.dataset.i = f.i; k.setAttribute('aria-expanded', 'false'); k.append(neu('b', '', (f.y || '') + (f.t || s.d) + (f.z || ''), !m && s.art !== 'fremd'), neu('small', '', gesehen.has(f.i) ? '…' : s.art === 'fremd' ? 'fehlt uns noch' : s.d, m)); gesehen.add(f.i); reihe.append(k); }
if (r.n > 1) teile.push(reihe, info); if (offen >= 0 && offen < r.st.length) { const x = offen; offen = -1; waehle(x); }
if (r.aehnlich.length) { const b = neu('div', 'nah'), l = neu('ul'); b.append(neu('h2', '', r.n > 1 ? 'Ähnliche Sätze aus dem Kurs' : 'Sätze aus dem Kurs'), l); for (const x of r.aehnlich) { const li = neu('li'); const ma = neu('p', 'ma', x.ma, true); ma.append(...laut(x.ton, x.ma)); li.append(ma, neu('p', 'de', x.de)); l.append(li); } teile.push(b); }
return teile;
};
const male = r => {
clearTimeout(langsam); const frage = feld.value.trim() + ort + von; if (frage !== letzter) offen = -1; if (!r) return r === 0 ? sag('Das können wir gerade nicht übersetzen. Versuch es mit einem kürzeren Satz.') : leer(); letzter = frage; stand = r; richte(r.von);
const m = r.von === 'm', g = r.ganz[0], eins = r.n === 1, stuecke = r.folge.map((f, i) => [(f.y || '') + (f.t || r.st[f.i].d) + (f.z || ''), r.st[f.i], i && !r.folge[i - 1].k ? ' ' : '']), fremd = [...new Set(r.st.filter(s => s.art === 'fremd').map(s => s.d))], laut = [...new Set(r.st.filter(s => s.art === 'laut').map(s => s.t))];
fertig = g ? (m ? g.de : g.ma) : stuecke.map(x => x[2] + x[0]).join(''); if (g && !/[.!?…]$/.test(fertig)) fertig += (/[.!?…]+$/.exec(feld.value.trim()) || [''])[0]; proben.hidden = true; ergebnis.hidden = tasten.hidden = false; ergebnis.lang = m ? 'de' : 'gsw'; ergebnis.className = 'ergebnis' + (fertig.length > 140 ? ' sehrlang' : fertig.length > 60 ? ' lang' : '');
ergebnis.replaceChildren(...(g ? [fertig] : stuecke.flatMap(([t, s, luft]) => [luft, /^(fremd|laut)$/.test(s.art) ? neu('span', s.art, t) : t])));
stimme(hoer, r.ton, fertig);
const auch = g && r.ganz[1] && (m ? r.ganz[1].de : r.ganz[1].ma); notiz.replaceChildren(); if (auch) notiz.append('Oder: ', neu('span', '', auch, !m)); else if (!g && fremd.length) notiz.append(fremd.length > 2 ? `${fremd.length} Wörter kennen wir noch nicht, sie stehen blass da.` : `${fremd.map(x => `«${x}»`).join(' und ')} kennen wir noch nicht.`); else if (!g && !eins && laut.length) notiz.append(laut.length > 2 ? `${laut.length} Wörter haben wir geraten, sie sind gepunktet.` : `${laut.map(x => `«${x}»`).join(' und ')} haben wir geraten.`); notiz.hidden = !notiz.childNodes.length;
const dazu = eins && r.st.length ? einzel(r.st[0], m, true) : null; wortinfo.replaceChildren(...(dazu?.childNodes.length ? [dazu] : [])); wortinfo.hidden = !wortinfo.childNodes.length;
wortweise.textContent = eins ? 'Beispiele' : 'Wort für Wort'; wortweise.hidden = eins && !r.aehnlich.length; const zu = !auf || wortweise.hidden; wortweise.setAttribute('aria-expanded', !zu); zerlegt.replaceChildren(...(zu ? [] : zerlege(r, m))); zerlegt.hidden = zu;
leise.textContent = fertig;
};
const beschrifte = () => orte.forEach(k => k.setAttribute('aria-pressed', k.dataset.ort === ort));
orte.forEach(k => { k.onclick = () => { ort = k.dataset.ort; merke('swisstalk-dialekt', ort); beschrifte(); hol(); zeig(); }; });
tausch.onclick = () => {
von = jetzt === 'm' ? 'd' : 'm'; if (!feld.value.trim()) { richte(von); return feld.focus(); }
if (stand && fertig && stand.st.filter(s => /^(fremd|laut)$/.test(s.art)).length * 2 <= stand.st.length) feld.value = fertig; fest = feld.value.trim(); hol(); zeig();
};
leeren.onclick = () => { feld.value = ''; von = ''; zeig(); feld.focus(); };
wortweise.onclick = () => { auf = !auf; offen = -1; if (stand) male(stand); };
let zurueck; const kopiere = () => navigator.clipboard.writeText(fertig).then(() => { karte.classList.add('kopiert'); kopieren.textContent = 'Kopiert'; clearTimeout(zurueck); zurueck = setTimeout(() => { karte.classList.remove('kopiert'); kopieren.textContent = 'Kopieren'; }, 1600); }, () => {});
if (navigator.clipboard) { kopieren.onclick = kopiere; ergebnis.onclick = () => { if (!String(getSelection())) kopiere(); }; } else kopieren.hidden = true;
if (navigator.share && handy) { teilen.hidden = false; teilen.onclick = () => navigator.share({ text: fertig }).catch(() => {}); }
const hol = () => {
if (hol.lief) return; hol.lief = true;
const selbst = () => { rechne = null; const s = d.createElement('script'), aus = () => { rechne = () => { clearTimeout(langsam); sag('Das Wörterbuch lädt nicht. Prüf deine Verbindung und lade die Seite neu.'); }; if (feld.value.trim()) zeig(); }; s.src = feld.dataset.saetze; s.onerror = aus; s.onload = () => { let K; try { K = window.UEBERSETZER(); } catch { return aus(); } rechne = was => { let r; try { r = K.uebersetze(...was); } catch { r = 0; } male(r); }; zeig(); }; d.head.append(s); };
try { const W = new Worker(feld.dataset.saetze); W.onmessage = e => { if (e.data[0] === nr) male(e.data[1]); }; W.onerror = e => { e.preventDefault(); W.terminate(); selbst(); }; rechne = was => W.postMessage([nr, was]); if (feld.value.trim()) zeig(); } catch { selbst(); }
};
feld.addEventListener('input', () => { hol(); if (!feld.value) von = ''; hoch(); leeren.hidden = !feld.value; clearTimeout(uhr); uhr = setTimeout(zeig, 120); });
feld.addEventListener('focus', () => { hol(); if (handy) setTimeout(() => karte.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }), 320); });
feld.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); clearTimeout(uhr); zeig(); if (handy) feld.blur(); } });
proben.querySelectorAll('button').forEach(k => { k.onclick = () => { feld.value = k.textContent; von = ''; hol(); zeig(); }; });
addEventListener('resize', hoch); (window.requestIdleCallback || setTimeout)(hol); beschrifte(); zeig();
})();
