import { Night, CLIPS, HOURS, begin } from './sleep.js'; import { Radar } from './radar.js'; import { t as tr, put, onLang } from './lang.js';
const $ = id => document.getElementById(id), base = new URL('../snd/', import.meta.url).href, NAMES = { day: 'afternoon', sunset: 'evening', night: 'night', sunrise: 'dawn' }, TIMES = [[0, 'never'], [30, '30 min'], [60, '1 h'], [120, '2 h'], [480, '8 h']];
const BIRDS = [[1, 'less'], [2, 'medium'], [14, 'more']]; // times as often
let birds = 1, ctx, night, master, tag, on = false, start = 'sunset', mins = 60, ends = 0, raw = null;
const radar = new Radar($('radar'), () => on ? night?.heard() : null);
const load = () => raw ||= Promise.all(CLIPS.map(async n => { try { return [n, await (await fetch(base + n + '.mp3')).arrayBuffer()]; } catch { return [n, null]; } })), say = s => { if ($('now').textContent !== s) $('now').textContent = s; };
const level = () => .0001 + ($('vol').value ** 2) * 2.2;
// the fade is written on the audio clock too, so it happens even if the page is asleep by then
function setTimer() { if (!ctx) return; const g = master.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(level(), t, .4); ends = mins ? t + mins * 60 : 0; if (ends) g.setTargetAtTime(.00001, Math.max(t + 5, ends - 120), 30); }
async function play() {
  if (on) return stop(); on = true; put($('play'), 'pause');
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { }
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' }); master = ctx.createGain(); master.gain.value = .0001; const cp = ctx.createDynamicsCompressor(); cp.threshold.value = -20; cp.ratio.value = 4; cp.attack.value = .02; master.connect(cp); // through an <audio> element: phones keep those playing with the screen off
    const phone = matchMedia('(pointer: coarse)').matches; if (phone && ctx.createMediaStreamDestination) { const d = ctx.createMediaStreamDestination(); cp.connect(d); tag = new Audio(); tag.srcObject = d.stream; tag.play().catch(() => { cp.connect(ctx.destination); }); } else cp.connect(ctx.destination);
    ctx.resume(); say(tr('one moment…')); const buf = {}; for (const [n, a] of await load()) if (a) try { buf[n] = await ctx.decodeAudioData(a); } catch { } night = new Night(ctx, master, buf); night.birds = birds;
    if (navigator.mediaSession && window.MediaMetadata) { plate(); navigator.mediaSession.setActionHandler('play', () => { if (!on) play(); }); navigator.mediaSession.setActionHandler('pause', () => { if (on) stop(); }); }
  } else { ctx.resume(); tag?.play().catch(() => { }); }
  if (!on) return; night.play(begin(HOURS.indexOf(start))); setTimer(); tick(); radar.start();
}
function stop(sec = 2) { on = false; put($('play'), 'play'); night?.stop(sec); say(''); setTimeout(() => { if (!on) { ctx?.suspend(); tag?.pause(); } }, sec * 1000 + 600); }
const plate = () => { if (night && navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Serra Catarinense', artist: tr('night sounds') }); };
function tick() { if (!on || !night?.run) return; if (ends && ctx.currentTime > ends + 20) return stop(.5); night.plan(); const w = night.hour(), i = w.indexOf(Math.max(...w)), left = ends ? Math.max(0, Math.ceil((ends - ctx.currentTime) / 60)) : 0; say(tr(NAMES[HOURS[i]]) + (ends ? `, ${left}${tr(' min left')}` : '')); }
setInterval(tick, 15000); document.addEventListener('visibilitychange', tick);
const choice = (id, list, get, set) => { const b = list.map(([v, n]) => { const e = document.createElement('button'); e.type = 'button'; put(e, n); e.onclick = () => { set(v); mark(); }; e.v = v; return e; }), mark = () => b.forEach(e => e.setAttribute('aria-pressed', e.v === get())); $(id).append(...b); mark(); };
choice('from', ['sunset', 'night', 'sunrise', 'day'].map(k => [k, NAMES[k]]), () => start, v => { start = v; if (on && night) { night.play(begin(HOURS.indexOf(v))); tick(); } });
choice('birds', BIRDS, () => birds, v => { if (v === birds) return; birds = v; night?.often(v); });
choice('timer', TIMES, () => mins, v => { mins = v; if (on && night) { setTimer(); tick(); } });
put($('play'), 'play'); onLang(() => { if (on && !night) say(tr('one moment…')); tick(); plate(); }); $('play').onclick = play; $('vol').oninput = () => { if (on && night) { const g = master.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(level(), t, .15); if (ends) g.setTargetAtTime(.00001, Math.max(t + 5, ends - 120), 30); } }; load();
if (/sleep-debug/.test(location.hash)) window.__sleep = { get night() { return night; }, get ctx() { return ctx; }, master: () => master };
