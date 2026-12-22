(() => {
const haupt = document.querySelector('main'), such = 'https://stats.sender.net/double_opt_in/'; let ganz = location.hash.slice(1); try { ganz = decodeURIComponent(ganz); } catch { }
const link = ganz.startsWith(such) && (ganz.slice(such.length).match(/^[\w-]+/) || [])[0]; if (!link) return;
haupt.dataset.stand = 'wartet'; history.replaceState(null, '', location.pathname);
const fertig = s => { if (haupt.dataset.stand !== 'wartet') return; haupt.dataset.stand = s; const h = haupt.querySelector(s === 'offen' ? '.nochmal h1' : '.fertig h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); };
haupt.querySelector('.nochmal .knopf').href = such + link; setTimeout(fertig, 7000, 'offen');
fetch(such + link, { mode: 'no-cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(() => fertig('gut'), () => fertig('offen'));
})();
