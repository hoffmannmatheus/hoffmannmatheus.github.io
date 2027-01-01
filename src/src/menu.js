// The menu behind Esc: about (text in public/index.html), controls, credits (public/CREDITS.txt, CREDITS.pt.txt).
import { put, lang, flags, apply } from './lang.js';
const KEYS = [
  ['Walking', ['W A S D', 'walk (arrow keys too)'], ['mouse', 'look around'], ['shift', 'hurry'], ['right button', 'hold to look closer'], ['E', 'interact: sit, play with Urso, take off'], ['M', 'sound on and off'], ['esc', 'free the mouse, this menu']],
  ['Time and weather', ['1 / 2', 'tap: earlier or later. Hold: the hours run until you let go'], ['3 / 4', 'tap: change the weather. Hold: slowly clear up or cloud over']],
  ['Auto walk', ['G', 'start and stop. Any step takes over'], ['space', 'continue to next view'], ['shift', 'hold to walk faster']],
  ['Free camera', ['F', 'start, and land right below'], ['W A S D', 'fly where you look'], ['space', 'up'], ['C or ctrl', 'down'], ['shift', 'faster'], ['wheel', 'set the speed']],
  ['Picture mode', ['P', 'start and stop. Time stands still'], ['drag', 'look'], ['W A S D', 'move'], ['space', 'up'], ['C or ctrl', 'down'], ['Q / E', 'tilt'], ['wheel', 'lens'], ['click', 'focus there'], ['R', 'format'], ['H', 'hide the controls'], ['enter', 'save the picture']],
  ['Behind the scenes', [';', 'map and sliders']] ];
const TOUCH = [
  ['Walking', ['left thumb', 'walk'], ['right thumb', 'look around'], ['the button that appears', 'sit down, pet Urso, throw a stick, take off']],
  ['Time and weather', ['‹ and ›', 'tap for the next, hold to let it run']],
  ['Modes', ['auto walk', 'move the left thumb to take over'], ['picture', 'time stands still. Drag to look, pinch for the lens, tap to focus']] ];
// one picture at a time, as large as the window allows: arrows or buttons go round, Esc or a click beside it goes back
function gallery(el, pics, i) {
  const btn = (t, l, f, c) => el('button', { type: 'button', 'aria-label': l, class: c, onclick: e => { e.stopPropagation(); f(); } }, t), img = el('img', { alt: '' }), n = el('output'), all = pics.length;
  const go = d => { i = (i + d + all) % all; img.src = pics[i].href; img.alt = pics[i].firstElementChild.alt; n.textContent = `${i + 1} / ${all}`; for (const k of [1, -1]) new Image().src = pics[(i + k + all) % all].href; };
  const close = () => { removeEventListener('keydown', key, true); box.remove(); pics[i].focus({ preventScroll: true }); };
  const key = e => { if (e.metaKey || e.altKey || e.ctrlKey) return; if (e.key === 'Tab') { e.preventDefault(); const b = [...box.querySelectorAll('button')]; b[(b.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); } else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Escape') { e.preventDefault(); close(); } e.stopImmediatePropagation(); };
  let x = null, swiped = false; const box = el('div', { id: 'serra-gallery', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'pictures', onclick: e => { if (swiped) swiped = false; else if (e.target === img) go(1); else close(); }, onpointerdown: e => { x = e.clientX; swiped = false; }, onpointerup: e => { const d = x === null ? 0 : e.clientX - x; x = null; if (Math.abs(d) > 45) { swiped = true; go(d < 0 ? 1 : -1); } } }, img, btn('‹', 'previous picture', () => go(-1), 'prev'), btn('›', 'next picture', () => go(1), 'next'), btn('×', 'close', close, 'close'), n);
  img.draggable = false; addEventListener('keydown', key, true); document.body.append(box); go(0); box.querySelector('.next').focus({ preventScroll: true });
}
export class Menu {
  constructor(el, base, touch, api) {
    Object.assign(this, { el, api, page: '', open: false }); const link = (t, h) => el('a', { href: h }, t), item = (t, f) => el('button', { type: 'button', onclick: e => { e.stopPropagation(); f(); } }, t);
    this.text = { about: () => { const c = document.getElementById('about')?.content.cloneNode(true); return c ? apply(c) : ''; }, controls: () => el('div', {}, ...(touch ? TOUCH : KEYS).map(([h, ...l]) => el('section', {}, el('h3', {}, h), el('dl', {}, ...l.flatMap(([k, t]) => [el('dt', {}, k), el('dd', {}, t)]))))), credits: () => { const p = el('pre', {}, 'one moment…'); const f = lang() === 'pt' ? 'CREDITS.pt.txt' : 'CREDITS.txt', C = this.cr ||= {}; (C[f] ||= fetch(base + f).then(r => r.ok ? r.text() : Promise.reject())).then(t => p.replaceChildren(...t.split(/(https?:\/\/\S+)/).map((s, i) => i % 2 ? el('a', { href: s, target: '_blank', rel: 'noopener' }, s) : s)), () => { C[f] = null; p.replaceChildren(el('a', { href: base + f }, 'credits')); }); return p; } };
    this.items = el('nav', {}, this.first = item(touch ? 'keep walking' : '[esc] keep walking', () => api.resume()), ...['about', 'controls', 'credits'].map(k => { const b = item(k, () => this.go(k)); b.dataset.k = k; return b; }), item('take a flight', () => api.fly()), link('sounds for sleeping', base + 'sleep/'), flags(el('span')));
    this.body = el('div', { class: 'body', tabindex: '-1' }); this.back = item('‹ back', () => this.go('')); this.box = el('div', { id: 'serra-menu', role: 'dialog', 'aria-label': 'menu', hidden: '' }, this.items, el('div', { class: 'page' }, this.back, this.title = el('h2'), this.body)); document.body.append(this.box);
  }
  go(k) { const was = this.page; this.page = k; this.box.classList.toggle('reading', !!k); this.api.page?.(k); if (k) { put(this.title, k); this.body.replaceChildren(this.text[k]()); const pics = [...this.body.querySelectorAll('.pics a')]; pics.forEach((p, i) => p.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); gallery(this.el, pics, i); })); this.body.scrollTop = 0; this.body.focus({ preventScroll: true }); } else ([...this.items.children].find(b => b.dataset.k && b.dataset.k === was) || this.first).focus({ preventScroll: true }); }
  show(v) { if (v === this.open) return; this.open = v; this.box.hidden = !v; if (v) { this.page = ''; this.go(''); } else this.box.contains(document.activeElement) && document.activeElement.blur(); }
  // true: there was a page open, and now there is the menu again
  up() { if (!this.page) return false; this.go(''); return true; }
}
