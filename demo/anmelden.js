const anmelden = (S => {
let unterwegs = false, bot = false, mail = '';
const POST = [['Gmail', 'https://mail.google.com/', /@(gmail|googlemail)\./i], ['Outlook', 'https://outlook.live.com/mail/', /@(outlook|hotmail|live|msn)\./i], ['iCloud', 'https://www.icloud.com/mail', /@(icloud|me|mac)\.com$/i], ['GMX', 'https://www.gmx.ch/', /@gmx\./i], ['Bluewin', 'https://webmail.bluewin.ch/', /@bluewin\.ch$/i]];
async function senden(adresse, mehr) {
if (bot) return;
const { ziel, felder, fest, json, blind } = S, werte = { mail: adresse, ...mehr }, paare = [...Object.entries(fest || {}), ...Object.entries(werte).filter(([k, v]) => felder[k] && v).map(([k, v]) => [felder[k], v])], halt = new AbortController(), u = setTimeout(() => halt.abort(), 12000);
try { const r = await fetch(ziel, { method: 'POST', mode: blind ? 'no-cors' : 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: halt.signal, headers: { 'Content-Type': json ? 'application/json' : 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: json ? JSON.stringify(Object.fromEntries(paare)) : new URLSearchParams(paare).toString() }); if (!blind && (!r.ok || (await r.json().catch(() => null))?.success === false)) throw Error('Antwort ' + r.status); } finally { clearTimeout(u); }
}
return {
offen: !!S, get mail() { return mail; },
binde(f, werte, danach) {
const feld = f.querySelector('.feld'), m = f.querySelector('.meldung'), k = f.querySelector('.knopf'), steht = k.textContent, sag = (t, falsch) => { m.textContent = t; falsch ? feld.setAttribute('aria-invalid', 'true') : feld.removeAttribute('aria-invalid'); };
f.onsubmit = async e => {
e.preventDefault(); if (!S || unterwegs) return;
const a = feld.value.trim(); if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]{2,}$/.test(a)) { sag(a ? 'Da fehlt noch etwas in der Adresse.' : 'Trag hier deine E-Mail ein.', true); feld.focus(); return; }
sag(''); if (f.webseite.value) { mail = a; bot = true; return danach(true); }
if (navigator.onLine === false) return sag('Du bist gerade offline. Versuch es gleich nochmals.');
let gut = false; unterwegs = true; k.disabled = true; k.textContent = 'Moment';
try { await senden(a, werte()); gut = true; } catch { sag('Das hat nicht geklappt. Prüf dein Netz und versuch es nochmals.'); } finally { unterwegs = false; k.disabled = false; k.textContent = steht; }
if (gut) { mail = a; feld.blur(); danach(false); }
};
},
postfaecher: () => POST.map(([name, url, art]) => ({ name, url, passt: art.test(mail) })).sort((a, b) => b.passt - a.passt),
nochmal(knopf, werte) { knopf.onclick = async () => { const p = knopf.closest('p'); if (unterwegs) return; unterwegs = true; try { await senden(mail, werte()); p.textContent = 'Nochmals geschickt. Schau auch bei Spam und Werbung nach.'; } catch { p.firstChild.textContent = 'Das hat nicht geklappt. Prüf dein Netz und '; } finally { unterwegs = false; } }; },
};
})({"ziel":"https://stats.sender.net/forms/er08Ok/subscribe","felder":{"mail":"email","meter":"{$meter}","kanton":"{$kanton}","quelle":"{$quelle}"},"json":true,"blind":false});
