// node tools/acro.mjs : the lively things (wing overs, spiral, spin, stall), flown in still air by a simple pilot. TUNE values can be tried: node tools/acro.mjs pitch=60 roll=10
import { Glider, TUNE } from '../src/glider.js';
for (const a of process.argv.slice(2)) { const [k, v] = a.split('='); TUNE[k] = +v; }
const D = 180 / Math.PI, still = () => [0, 0, 0];
export const run = (pilot, s, every = .5) => { const g = new Glider(), o = [], m = { bank: 0, pitch: 0, up: 0, sink: 0, load: 0, fold: 0, fast: 0 }, st = {}; g.set(0, 1000, 0, 0); let k = 0, turned = 0, last = 0; for (let t = 0; t < s; t += 1 / 60) { Object.assign(g.in, { l: 0, r: 0, lean: 0 }, pilot(t, g, st)); g.step(1 / 60, still); let d = g.yaw - last; d -= Math.round(d / 6.28318531) * 6.28318531; turned += d; last = g.yaw; const up = g.up_ = 1 - 2 * (g.q.x ** 2 + g.q.z ** 2), lie = Math.acos(Math.max(-1, Math.min(1, up))) * D; m.bank = Math.max(m.bank, lie); m.pitch = Math.max(m.pitch, Math.abs(g.pitch) * D); m.sink = Math.max(m.sink, -g.v.y); m.load = Math.max(m.load, g.load); m.fold = Math.max(m.fold, ...g.fold); m.fast = Math.max(m.fast, g.air * 3.6); if (t >= k) { k += every; o.push(`${t.toFixed(1)}s p${(g.pitch * D).toFixed(0)} b${(g.bank * D).toFixed(0)} v${(g.air * 3.6).toFixed(0)} s${g.v.y.toFixed(1)} g${g.load.toFixed(1)} t${(turned * D).toFixed(0)}${g.stall > .3 ? ' ST' : ''}${Math.max(...g.fold) > .2 ? ' FOLD' : ''}`); } } return { o, m }; };
const say = (n, r, full) => console.log(n.padEnd(30), Object.entries(r.m).map(([k, v]) => k + ' ' + v.toFixed(1)).join('  '), full ? '\n   ' + r.o.join('\n   ') : '');
// wing overs: lean and brake one way until the swing has come to rest on that side, then the other
const over = b => (t, g, s) => { if (t < 1) return; s.d ||= 1; s.t ??= t; const roll = -g.w.z; if (t - s.t > .8 && (Math.sign(g.bank) === s.d && roll * s.d < 0 || t - s.t > 2.6)) { s.d = -s.d; s.t = t; } return { lean: s.d, l: s.d < 0 ? b : 0, r: s.d > 0 ? b : 0 }; };
for (const b of [.3, .45, .6]) say('wing over, brake ' + b, run(over(b), 30), b === .45);
say('spiral, brake .6', run(t => t > 1 && t < 14 ? { l: .6, lean: -1 } : {}, 24), 1);
say('spin: slow, then one side', run(t => t < 1 ? {} : t < 4 ? { l: .7, r: .7 } : t < 7 ? { l: 1, r: .25, lean: 0 } : {}, 14), 1);
say('full stall', run(t => t > 1 && t < 5 ? { l: 1, r: 1 } : {}, 12), 1);
