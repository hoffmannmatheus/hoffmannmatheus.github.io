// The instrument: one little screen, drawn a few times a second. Seen from behind it lies in the corner of the page, in the harness it hangs on the left riser.
import * as THREE from 'three';
import { COMMON } from './glsl/common.js'; import { t as tr, lang } from './lang.js';
const W = 480, H = 640, R = 104, SPAN = 130, DAY = { bg: '#cdd3c6', ink: '#12171a', soft: '#4b5552', line: '#9da69b', up: '#b85300', down: '#1c52b8' }, NIGHT = { bg: '#0d1214', ink: '#dfe6de', soft: '#93a09a', line: '#39443f', up: '#ffab45', down: '#78abff' }; // SPAN: metres from the middle of the circle to its rim
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sign = (v, d) => (+v.toFixed(d) > 0 ? '+' : +v.toFixed(d) < 0 ? '−' : '') + Math.abs(v).toFixed(d).replace('.', lang() === 'pt' ? ',' : '.');
export class Vario {
  constructor() { const c = this.canvas = document.createElement('canvas'); c.width = W; c.height = H; this.c = c.getContext('2d'); this.font = getComputedStyle(document.documentElement).getPropertyValue('--font') || 'monospace'; this.clear(); }
  clear() { this.track = []; this.last = -9; }
  // v: { t, climb, agl, top, gs, air, yaw, x, z, wind: [x, y, z], beeps, night }
  draw(v) {
    if (v.t < this.last) this.clear(); if (v.t - this.last > .6) { this.last = v.t; this.track.push([v.x, v.z, v.climb]); if (this.track.length > 100) this.track.shift(); }
    const c = this.c, K = v.night ? NIGHT : DAY, say = (s, x, y, size, col = K.ink, al = 'left', wide = 999) => { c.font = `400 ${size}px ${this.font}`; c.fillStyle = col; c.textAlign = al; const w = c.measureText(s).width; if (w > wide) c.font = `400 ${size * wide / w}px ${this.font}`; c.fillText(s, x, y); }, line = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
    c.fillStyle = K.bg; c.fillRect(0, 0, W, H); c.textBaseline = 'alphabetic'; c.lineCap = 'butt'; c.strokeStyle = K.line; c.lineWidth = 2; line(76, 176, W, 176); line(76, 272, W, 272); line(76, 368, W, 368); line(278, 272, 278, 368); line(76, 0, 76, H);
    // the bar: a metre per second for each tick, five each way
    const mid = H / 2, m = 58, h = clamp(v.climb, -5, 5) * m; c.fillStyle = v.climb > 0 ? K.up : K.down; c.fillRect(8, Math.min(mid, mid - h), 44, Math.abs(h)); c.strokeStyle = K.ink; for (let i = -5; i <= 5; i++) { c.lineWidth = i ? 3 : 6; line(i ? 54 : 8, mid - i * m, 76, mid - i * m); }
    // climb
    say(tr('climb'), 94, 36, 25, K.soft); say('m/s', W - 16, 36, 25, K.soft, 'right'); say(sign(clamp(v.climb, -99, 99), 1), W - 18, 156, 132, v.climb > .15 ? K.up : v.climb < -2.6 ? K.down : K.ink, 'right', 372);
    say(tr('above ground'), 94, 204, 23, K.soft, 'left', 170); say(String(Math.max(0, Math.round(v.agl))), W - 50, 256, 72, K.ink, 'right', 176); say('m', W - 18, 256, 26, K.soft, 'right');
    say(tr('ground speed'), 94, 300, 22, K.soft, 'left', 174); say(tr('airspeed'), 294, 300, 22, K.soft, 'left', 174); say(String(Math.round(v.gs * 3.6)), 94, 355, 56); say(String(Math.round(v.air * 3.6)), 294, 355, 56); say('km/h', 264, 355, 22, K.soft, 'right'); say('km/h', W - 18, 355, 22, K.soft, 'right');
    // the last minute from above, straight ahead is up, and where the wind blows
    const X = 200, Y = 506, s = Math.sin(v.yaw), n = Math.cos(v.yaw), at = (x, z) => [X + (x * n - z * s) * R / SPAN, Y + (x * s + z * n) * R / SPAN]; c.strokeStyle = K.line; c.lineWidth = 2; c.beginPath(); c.arc(X, Y, R, 0, 7); c.stroke();
    for (const [x, z, w] of this.track) { const [a, b] = at(x - v.x, z - v.z); if (Math.hypot(a - X, b - Y) > R - 5) continue; c.fillStyle = w > .15 ? K.up : K.down; c.globalAlpha = w > .15 ? 1 : .55; c.beginPath(); c.arc(a, b, w > .15 ? clamp(4 + w * 2.2, 4, 11) : 3.5, 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = K.ink; c.beginPath(); c.moveTo(X, Y - 15); c.lineTo(X + 11, Y + 12); c.lineTo(X, Y + 6); c.lineTo(X - 11, Y + 12); c.fill();
    const ws = Math.hypot(v.wind[0], v.wind[2]), a = Math.atan2(v.wind[0], -v.wind[2]) + v.yaw; if (ws > .3) { c.save(); c.translate(X, Y); c.rotate(a); c.translate(0, R + 2); c.beginPath(); c.moveTo(0, -34); c.lineTo(17, 2); c.lineTo(6, 2); c.lineTo(6, 16); c.lineTo(-6, 16); c.lineTo(-6, 2); c.lineTo(-17, 2); c.closePath(); c.fillStyle = K.ink; c.fill(); c.restore(); }
    say(tr('wind'), W - 16, 404, 22, K.soft, 'right'); say(String(Math.round(ws * 3.6)), W - 16, 452, 48, K.ink, 'right'); say('km/h', W - 16, 478, 20, K.soft, 'right');
    say(tr('from start'), W - 16, 540, 22, K.soft, 'right', 128); say(sign(v.top, 0), W - 16, 586, 44, K.ink, 'right', 124); say('m', W - 16, 612, 20, K.soft, 'right');
    say(`${Math.floor(v.time / 60)}:${String(Math.floor(v.time % 60)).padStart(2, '0')}`, 90, 394, 24, K.soft); if (!v.beeps) { c.strokeStyle = K.soft; c.lineWidth = 3; c.fillStyle = K.soft; c.fillRect(90, 612, 7, 10); c.beginPath(); c.moveTo(97, 612); c.lineTo(106, 604); c.lineTo(106, 630); c.lineTo(97, 622); c.fill(); line(112, 610, 124, 624); line(124, 610, 112, 624); }
    if (this.map) this.map.needsUpdate = true;
  }
  // the same thing as an object: 9 cm wide, face towards +z, hung by its middle
  object(U) {
    const w = .046, h = .063, r = .009, s = new THREE.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const map = this.map = new THREE.CanvasTexture(this.canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; const box = new THREE.ExtrudeGeometry(s, { depth: .013, bevelThickness: .003, bevelSize: .003, bevelSegments: 3, curveSegments: 6 }); box.translate(0, 0, -.016); this.glow = { value: 1 };
    const mk = (g, body, u = {}) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, ...u }, vertexShader: COMMON + 'out vec3 vW,vN; out vec2 vT; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; vT=uv; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: COMMON + 'in vec3 vW,vN; in vec2 vT; layout(location=0) out vec4 o; vec3 lit(vec3 k){ vec3 n=normalize(vN); return k*(uSunCol*max(dot(n,uSunDir),0.)*terrainVis(vW,uLowSun)+ambient(n)); }' + body })); m.frustumCulled = false; return m; };
    const edge = new THREE.BoxGeometry(.0975, .0035, .0125); edge.translate(0, -.0575, -.0095); const o = new THREE.Group(); o.add(mk(box, 'void main(){ o=vec4(lit(vec3(.012,.013,.015)),1.); }'), mk(edge, 'void main(){ o=vec4(lit(vec3(.62,.13,.035)),1.); }'));
    const face = new THREE.PlaneGeometry(.084, .112); face.translate(0, .0035, .0004); o.add(mk(face, 'uniform sampler2D tS; uniform float uGlow; void main(){ vec3 k=texture(tS,vT).rgb; o=vec4(k*uGlow+lit(vec3(.0025)),1.); }', { tS: { value: map }, uGlow: this.glow })); o.matrixAutoUpdate = false; return o;
  }
}
