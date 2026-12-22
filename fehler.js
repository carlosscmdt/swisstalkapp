(() => {
function bergsteiger(leinwand) {
const still = matchMedia('(prefers-reduced-motion:reduce)'); let da = null, teil = null, nr = 0;
const bild = n => `<picture class="${n}"><source type="image/avif" srcset="bilder/sturz-${n}.avif"><img src="bilder/sturz-${n}.webp" alt=""></picture>`;
function holen() {
if (still.matches) return Promise.resolve(false);
if (!teil) {
teil = document.createElement('div'); teil.className = 'sturz'; teil.setAttribute('aria-hidden', 'true');
teil.innerHTML = bild('fels') + `<div class="mann">${['haelt', 'faellt-a', 'faellt-b'].map(bild).join('')}</div><div class="schnee">${'<i></i>'.repeat(5)}${'<b></b>'.repeat(6)}</div>`;
teil.addEventListener('animationend', e => { if (e.animationName === 'flicken') teil.classList.remove('an'); }); leinwand.append(teil);
}
return da = da || Promise.all([...teil.querySelectorAll('img')].map(i => i.decode())).then(() => true, () => { da = null; return false; });
}
function fallen() {
const n = ++nr, t = performance.now(); holen().then(ja => { if (!ja || n !== nr || performance.now() - t > 900) return; teil.classList.remove('an'); void teil.offsetWidth; teil.classList.add('an'); });
}
return { holen, fallen };
}
const er = bergsteiger(document.querySelector('.leinwand')); addEventListener('load', () => { er.holen(); setTimeout(er.fallen, 700); });
})();
