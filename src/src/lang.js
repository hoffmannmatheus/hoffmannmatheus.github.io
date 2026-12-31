// Two languages, changed in place. A file of its own (serra/lang.js), loaded first and shared by the walk and the sleep page.
import { PT } from './pt.js';
const KEY = 'serra-lang', has = s => typeof s === 'string' && Object.hasOwn(PT, s), calls = new Set(), was = new WeakMap(); let refs = [], now = 'en'; const save = k => { try { localStorage.setItem(KEY, k); } catch { } };
// ?lang=pt or ?lang=en in the address wins over the remembered choice; the address follows the flags, so it can be copied and shared
const asked = new URLSearchParams(location.search).get('lang')?.slice(0, 2).toLowerCase(), link = () => { const u = new URL(location.href); if (u.searchParams.get('lang') === now) return; u.searchParams.set('lang', now); try { history.replaceState(history.state, '', u); } catch { } };
if (asked === 'pt' || asked === 'en') save(now = asked); else { try { if (localStorage.getItem(KEY) === 'pt') now = 'pt'; } catch { } if (now === 'pt') link(); }
export const lang = () => now, t = s => now === 'pt' && has(s) ? PT[s] : s;
const keep = r => { if (refs.length > 600) refs = refs.filter(r => r.node.deref()); refs.push(r); };
// a text that follows the language by itself; anything without a translation comes back as it is
export const word = s => { if (!has(s)) return s; const n = document.createTextNode(t(s)); keep({ node: new WeakRef(n), s }); return n; };
export const put = (e, s) => e.replaceChildren(word(s)), label = (e, s, a = 'aria-label') => { e.setAttribute(a, t(s)); if (has(s)) keep({ node: new WeakRef(e), s, a }); };
export const onLang = f => calls.add(f);
// texts written in the pages: data-pt is the content, data-pt-href, data-pt-alt and so on are attributes
export function apply(root = document) {
  for (const e of root.querySelectorAll('*')) for (const { name, value } of [...e.attributes]) {
    if (!name.startsWith('data-pt')) continue; const a = name.slice(8), o = was.get(e) || was.set(e, {}).get(e); o[a] ??= a ? e.getAttribute(a) : e.innerHTML; const v = now === 'pt' ? value : o[a]; if (!a) e.innerHTML = v; else e.setAttribute(a, v); }
  return root;
}
const FLAG = { // drawn here: Windows has no flag emoji
  en: '<svg viewBox="0 0 24 16" aria-hidden="true"><path fill="#f4f4f4" d="M0 0h24v16H0z"/><path stroke="#b5303c" stroke-width="1.23" d="M0 .6h24M0 3.1h24M0 5.5h24M0 8h24M0 10.5h24M0 12.9h24M0 15.4h24"/><path fill="#2f3f73" d="M0 0h10.5v8.6H0z"/><path stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-dasharray="0 2.1" d="M1.1 1.4h9M2.1 3.3h7.5M1.1 5.2h9M2.1 7.1h7.5"/></svg>',
  pt: '<svg viewBox="0 0 24 16" aria-hidden="true"><path fill="#1f8a4c" d="M0 0h24v16H0z"/><path fill="#f5cf3a" d="M12 1.7 21.8 8 12 14.3 2.2 8z"/><circle cx="12" cy="8" r="3.7" fill="#28407f"/><path fill="none" stroke="#fff" stroke-width=".75" d="M8.6 7.2c2.6-.4 5 .3 6.8 2.1"/></svg>' };
// the two flags; the one in use is lit and underlined
export function flags(box) {
  box.classList.add('langs'); box.setAttribute('role', 'group'); label(box, 'language'); const b = [['pt', 'Português', 'pt-BR'], ['en', 'English', 'en-US']].map(([k, n, l]) => { const e = document.createElement('button'); e.type = 'button'; e.lang = l; e.title = n; e.setAttribute('aria-label', n); e.innerHTML = FLAG[k]; e.addEventListener('click', ev => { ev.stopPropagation(); if (ev.detail) e.blur(); set(k); }); e.k = k; return e; }), mark = () => b.forEach(e => e.setAttribute('aria-pressed', e.k === now)); box.append(...b); mark(); onLang(mark); return box;
}
export function set(k) { const same = k === now; now = k; save(k); link(); if (!same) turn(); }
function turn() { document.documentElement.lang = now === 'pt' ? 'pt-BR' : 'en-US'; refs = refs.filter(r => { const n = r.node.deref(); if (!n) return false; if (r.a) n.setAttribute(r.a, t(r.s)); else n.data = t(r.s); return true; }); apply(); for (const f of calls) f(); }
const css = document.createElement('style'); css.textContent = ':is(#_#_,.langs){display:inline-flex;gap:4px}:is(#_#_,.langs) button{margin:0;padding:6px 5px;background:none;border:0;cursor:pointer;opacity:.45;line-height:0;transition:opacity .2s}:is(#_#_,.langs) button svg{display:block;width:24px;height:16px;border-radius:2px}:is(#_#_,.langs) button::after{content:"";display:block;height:1px;margin-top:5px;background:transparent}:is(#_#_,.langs) button:hover{opacity:.85}:is(#_#_,.langs) button[aria-pressed=true]{opacity:1}:is(#_#_,.langs) button[aria-pressed=true]::after{background:var(--ink)}:is(#_#_,.langs) button:focus-visible{opacity:1;outline:2px solid var(--go);outline-offset:1px}'; document.head.append(css);
if (now === 'pt') turn(); for (const e of document.querySelectorAll('[data-langs]')) flags(e);
