// node tools/ground.mjs : lays the wing out and runs, in different winds and on different slopes. CLOTH values can be tried: node tools/ground.mjs rise=.5
import { Cloth, feet, CLOTH, HOOK } from '../src/cloth.js'; import { G, MASS } from '../src/glider.js';
for (const a of process.argv.slice(2)) { const [k, v] = a.split('='); if (k in CLOTH) CLOTH[k] = +v; }
// pilot(t, c, b) -> { go, l, r, lean }
export function run({ wind = 2, side = 0, slope = .25, s = 12, pilot, every = .5, seed = 1, gust = .1, skew = 0 }) {
  const c = new Cloth(), land = (x, z) => z * slope, b = { x: 0, z: 0, vx: 0, vz: 0, yaw: 0 }, o = [], p = () => ({ x: b.x, y: land(b.x, b.z) + .95, z: b.z }); c.lay(p(), 0, land, skew); let t = 0, k = 0, off = null, upAt = null, top = 0, calm = 0;
  for (; t < s; t += 1 / 60) {
    const i = { go: 0, l: 0, r: 0, lean: 0, ...pilot(t, c, b) }, P = p(), W = (x, y, z) => { const h = Math.max(.3, y - land(x, z)), q = Math.min(1, .55 + .45 * h / 7) * (1 + gust * Math.sin(t * .9 + seed) + gust * .6 * Math.sin(t * 2.3 + x * .3 + seed * 3)); return [side * q, -wind * q * slope * .8 * Math.min(1, h / 5) * -1, wind * q]; }; const cs = Math.cos(b.yaw), sn = Math.sin(b.yaw), hook = [-1, 1].map(s => [P.x + s * HOOK[0] * cs, P.y + HOOK[1], P.z - s * HOOK[0] * sn]);
    c.step(1 / 60, { hook, l: i.l, r: i.r, front: i.go * (1 - Math.max(0, Math.min(1, (c.up - .5) / .35))), wind: W, land }); feet(b, 1 / 60, i.go, i.lean, slope, c); b.x += b.vx / 60; b.z += b.vz / 60; if (upAt === null && c.up > .95) upAt = t; const ahead = (b.z - c.c[2]) / c.far; if (c.up > .5) top = Math.max(top, ahead);
    if (!Number.isFinite(c.c[0])) { o.push('NaN at ' + t); break; } const lift = c.pull[1] / MASS / G; if (lift > .97 && c.up > .93 && c.full > .8) { if ((calm += 1 / 60) > .3) { off = t; break; } } else calm = 0;
    if (t >= k) { k += every; o.push(`${t.toFixed(1)}s run ${b.v.toFixed(1)} up ${c.up.toFixed(2)} ahead ${ahead.toFixed(2)} side ${((c.c[0] - b.x) / c.far).toFixed(2)} full ${c.full.toFixed(2)} lift ${lift.toFixed(2)} drag ${(c.pull[2] / MASS).toFixed(1)} a ${(c.al[8] * 57).toFixed(0)}`); }
  } return { off, upAt, way: -b.z, top, o, c, b };
}
if (process.argv[1].endsWith('ground.mjs')) { const f = (v, d = 1) => v === null ? '-' : v.toFixed(d), full = process.argv.includes('full'), W = { go: 1 }; const say = (n, r, all) => console.log(n.padEnd(36), `up at ${f(r.upAt)} s  off at ${f(r.off)} s after ${f(r.way, 0)} m  furthest ahead ${f(r.top, 2)}`, all || full ? '\n   ' + r.o.join('\n   ') : '');
  for (const wind of [0, 1.5, 3, 4.5, 6]) say(`wind ${wind}, just running`, run({ wind, pilot: () => W }), wind === 3);
  say('wind 3, stop after 3 s', run({ wind: 3, pilot: t => ({ go: t < 3 ? 1 : 0 }) }), 1); say('wind 3, from the side 1.5', run({ wind: 3, side: 1.5, pilot: () => W })); say('wind 3, nothing at all', run({ wind: 3, pilot: () => ({}) }));
}
