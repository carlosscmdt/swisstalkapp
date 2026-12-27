(() => {
const d = document, feld = d.querySelector('.lektionen'); if (!feld) return;
const alle = (q, w = feld) => [...w.querySelectorAll(q)], neu = (art, text, klasse) => { const e = d.createElement(art); if (text) e.textContent = text; if (klasse) e.className = klasse; if (art === 'button') e.type = 'button'; return e; };
const merke = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const lektionen = alle('.lekt>li'), staedte = alle('.mundart button'), runden = new Map(), still = () => d.querySelector('.spielt')?.click(); let ort;
const android = /Android/i.test(navigator.userAgent) || (/Linux arm/.test(navigator.platform) && navigator.maxTouchPoints > 0);
const hinweis = () => { const p = neu('p', android ? 'SwissTalk für Android ist im Test. ' : 'Weiter geht es in der App, auch ohne Internet. ', 'stand'), a = neu('a', android ? 'Beim Test mitmachen' : 'Im App Store laden'); a.href = android ? d.documentElement.dataset.tief + 'android/?utm_source=lektion-fertig' : feld.dataset.app; p.append(a); return p; };
const mische = (liste, saat) => { let s = (saat * 2654435761) >>> 0; const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = (s >>> 8) % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const stelle = o => { ort = o; feld.dataset.ort = o; staedte.forEach(k => k.setAttribute('aria-pressed', k.dataset.ort === o)); };
const ruhe = (li) => { const u = li.querySelector('.uebung'), k = neu('button', 'Jetzt üben', 'knopf'); k.onclick = () => uebe(li); u.classList.remove('offen'); u.replaceChildren(k); u.hidden = false; };
feld.querySelector('.mundart').hidden = false; stelle((merke('swisstalk-dialekt') || (/\/berndeutsch/.test(document.referrer) ? 'be' : 'zh')) === 'be' ? 'be' : 'zh'); lektionen.forEach(ruhe);
staedte.forEach(k => { k.onclick = () => { if (k.dataset.ort === ort) return; still(); stelle(k.dataset.ort); merke('swisstalk-dialekt', ort); lektionen.forEach(ruhe); }; });
const stoff = (li, was, deutsch) => { const da = new Set(); return alle('.woerter>li', li).map(z => { const p = z.querySelector(`.${was}.${ort}`), t = p?.querySelector('[data-ton]'), de = z.querySelector(deutsch)?.textContent; return t && de && !da.has(de) && da.add(de) ? { ton: t.dataset.ton, text: p.querySelector('[lang]').textContent.trim(), de, was, gruppe: z.dataset.gruppe } : null; }).filter(Boolean); };
function uebe(li) {
const nr = lektionen.indexOf(li), runde = (runden.get(li) || 0) + 1, saat = (nr + 1) * 100 + runde, u = li.querySelector('.uebung'); runden.set(li, runde);
const w = stoff(li, 'm', '.de'), s = stoff(li, 'bsp', '.heisst'), saetze = s.length > 2 ? mische(s, saat).slice(0, 3) : [], dran = [...mische(w, saat).slice(0, 8 - saetze.length), ...saetze], zahl = dran.length; let i = 0, gut = 0;
u.classList.add('offen');
const zeige = () => {
const f = dran[i], gleiche = f.was === 'm' ? w : s, falsch = mische(gleiche.filter(x => x.de !== f.de && x.text !== f.text && !(f.gruppe && x.gruppe === f.gruppe)), saat * 10 + i).slice(0, 2);
const kopf = neu('p', f.noch ? 'Noch einmal' : `Frage ${i + 1} von ${zahl}`, 'zahl'), ton = neu('button', '', 'gross-ton'), frage = neu('p', 'Was heisst das?', 'frage'), wahl = neu('div', '', 'wahl'), danach = neu('div', '', 'danach');
ton.dataset.ton = f.ton; ton.setAttribute('aria-label', 'Noch einmal hören'); frage.tabIndex = -1; danach.setAttribute('role', 'status');
for (const a of mische([f, ...falsch], saat * 10 + i + 5)) {
const k = neu('button', a.de);
k.onclick = () => {
const ja = a === f; if (ja && !f.noch) gut++; if (!ja) { k.classList.add('falsch'); dran.push({ ...f, noch: true }); }
alle('button', wahl).forEach(b => { b.disabled = true; if (b.textContent === f.de) b.classList.add('richtig'); });
const sagt = neu('span', ja ? 'Richtig. ' : 'Richtig ist: ' + f.de.replace(/[.?]$/, '') + '. '), mundart = neu('b', `«${f.text}»`); mundart.lang = 'gsw'; sagt.append(mundart);
const weiter = neu('button', i === dran.length - 1 ? 'Fertig' : 'Nächste Frage'); weiter.onclick = () => { i++; if (i < dran.length) zeige(); else ende(); }; danach.append(sagt, weiter); weiter.focus({ preventScroll: true });
};
wahl.append(k);
}
u.replaceChildren(kopf, ton, frage, wahl, danach); ton.click(); frage.focus({ preventScroll: true }); if (i === 0) u.scrollIntoView({ block: 'nearest' });
};
const ende = () => {
still(); const naechste = lektionen[nr + 1], frage = neu('p', `${gut} von ${zahl} gleich verstanden.`, 'frage'), danach = neu('div', '', 'danach'), noch = neu('button', 'Noch einmal üben'); frage.tabIndex = -1; noch.onclick = () => uebe(li);
if (naechste) { const k = neu('button', `Weiter mit Lektion ${nr + 2}`); k.onclick = () => { ruhe(li); li.querySelector('details').open = false; const z = naechste.querySelector('details'); z.open = true; naechste.scrollIntoView(); z.querySelector('summary').focus({ preventScroll: true }); }; danach.append(k); }
else { frage.textContent += ' Das war die letzte Lektion.'; const a = neu('a', 'Mach den Kuh-Test'); a.href = d.documentElement.dataset.tief + 'test/?utm_source=lernen'; danach.append(a); }
danach.append(noch); u.replaceChildren(neu('p', 'Geschafft', 'zahl'), frage, danach, ...(feld.dataset.app ? [hinweis()] : [])); frage.focus({ preventScroll: true });
};
still(); zeige();
}
const oeffne = () => { const li = lektionen.find(l => '#' + l.id === location.hash); if (!li) return; if (li !== lektionen[0]) lektionen[0].querySelector('details').open = false; li.querySelector('details').open = true; li.scrollIntoView(); };
addEventListener('hashchange', oeffne); oeffne();
})();
