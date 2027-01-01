// The wind made visible: threads that drift with the air around you. Long = fast, amber = going up, blue = going down, pale = level. There are more of them where the air climbs or sinks.
import * as THREE from 'three';
const K = 14, TICK = .15, FAST = 2.2; // points per thread, seconds between them; they run a little faster than the air or you would hardly see it move
export class Flow {
  constructor(air, n) {
    this.air = air; this.n = this.all = n; this.level = 1; this.h = 0; this.t = 0; this.i = 0; this.d = new Float32Array(n * K * 4); this.P = Array.from({ length: n }, () => ({ x: 0, y: -1e4, z: 0, v: [0, 0, 0], age: 9, life: 0 }));
    const t = this.tex = new THREE.DataTexture(this.d, K, n, THREE.RGBAFormat, THREE.FloatType), m = new Float32Array(n * K * 2 * 3), ix = []; for (let i = 0, o = 0; i < n; i++) for (let k = 0; k < K; k++) for (const s of [-1, 1]) { m[o++] = k; m[o++] = s; m[o++] = i; if (k < K - 1 && s < 0) { const a = (i * K + k) * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const A = this.age = new Float32Array(n), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix), 1)); const L = this.fade = new THREE.DataTexture(A, 1, n, THREE.RedFormat, THREE.FloatType);
    this.u = { tH: { value: t }, tA: { value: L }, uH: { value: 0 }, uF: { value: 0 }, uGain: { value: 1 }, uE: { value: 1 }, uPx: { value: .001 } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: /* glsl */`precision highp float; precision highp sampler2D; uniform sampler2D tH,tA; uniform float uF,uGain,uPx; uniform int uH; out vec4 vC; out float vS;
  vec4 at(int k,int i){ return texelFetch(tH,ivec2((uH-k+${K * 4})%${K},i),0); }
  void main(){ int k=int(position.x+.5),i=int(position.z+.5); vec4 p=at(k,i),q=k<${K - 1}?at(k+1,i):at(k-1,i); vec3 d=k<${K - 1}?p.xyz-q.xyz:q.xyz-p.xyz; if(length(d)<1e-4) d=vec3(1.,0.,0.);
    vec3 e=p.xyz-cameraPosition; float D=length(e); vec3 s=normalize(cross(d,e)+1e-6); float a=max(0.,1.-(position.x+(k>0?uF:0.))/${(K - 1).toFixed(1)}),w=p.w,m=smoothstep(.3,1.7,abs(w));
    float r=max(.045,D*uPx*(1.05+1.25*m))*(.35+.65*a); vec3 P=p.xyz+s*position.y*r; vS=position.y; vec3 c=mix(vec3(.92,.95,1.),w>0.?vec3(1.,.56,.10):vec3(.16,.50,1.),smoothstep(.25,1.3,abs(w)));
    vC=vec4(c,a*texelFetch(tA,ivec2(0,i),0).r*mix(.40,.95,m)*uGain*smoothstep(5.,16.,D)*smoothstep(620.,380.,D)); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); if(vC.a<.004) gl_Position=vec4(2.,2.,2.,1.); }`, fragmentShader: 'precision highp float; uniform float uE; in vec4 vC; in float vS; layout(location=0) out vec4 o; void main(){ o=vec4(clamp(vC.rgb,0.,1.)*uE,clamp(vC.a,0.,1.)*max(0.,1.-vS*vS*.6)); /* clamped: on slivers the values run past their ends */ }' }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 97;
  }
  spawn(p, i, c, f) { // somewhere around, rather ahead; of four places the one with the most going on
    const A = this.air, L = A.land, q = this.v ||= [0, 0, 0]; let best = -1; for (let k = 0, m = 1 + (Math.random() * 5 | 0); k < m; k++) { const a = Math.random() * 6.283, r = 250 * Math.sqrt(Math.random()), x = c.x + f[0] * 135 + Math.cos(a) * r, z = c.z + f[1] * 135 + Math.sin(a) * r, g = L.heightAt(x, z), lo = Math.max(g + 3, c.y - 150), y = lo + Math.random() * Math.max(50, c.y + 75 - lo), s = Math.abs(A.at(x, y, z, q)[1]); if (s > best) { best = s; p.x = x; p.y = y; p.z = z; p.v[0] = q[0]; p.v[1] = q[1]; p.v[2] = q[2]; } }
    p.age = 0; p.life = 4 + Math.random() * 5; for (let k = 0, o = i * K * 4; k < K; k++, o += 4) { this.d[o] = p.x; this.d[o + 1] = p.y; this.d[o + 2] = p.z; this.d[o + 3] = p.v[1]; }
  }
  // c: where the glider is, f: [x, z] the way it goes
  update(dt, c, f, exposure, px) {
    const on = this.mesh.visible = this.level > 0; if (!on) return; this.u.uE.value = .62 / exposure; this.u.uPx.value = px; const few = this.level < 2, n = few ? Math.round(this.all * .33) : this.all; if (n !== this.n) { for (let i = this.n; i < n; i++) this.P[i].life = 0; this.n = n; } this.mesh.geometry.setDrawRange(0, n * (K - 1) * 6); this.u.uGain.value = .7; this.t += dt; const adv = this.t >= TICK; if (adv) { this.t %= TICK; this.h = (this.h + 1) % K; } this.u.uH.value = this.h; this.u.uF.value = this.t / TICK; const A = this.air, d = this.d, h = this.h * 4, L = A.land, turn = this.i = (this.i + 1) % 3;
    for (let i = 0; i < this.n; i++) { const p = this.P[i]; p.age += dt; if (p.age > p.life) this.spawn(p, i, c, f); if (i % 3 === turn) { A.at(p.x, p.y, p.z, p.v); const X = p.x - c.x, Z = p.z - c.z; if (X * X + Z * Z > 400000 || p.y < L.heightAt(p.x, p.z) + .6) p.life = Math.min(p.life, p.age + .7); }
      const s = dt * FAST, v = p.v; p.x += v[0] * s; p.y += v[1] * s; p.z += v[2] * s; const o = i * K * 4 + h; d[o] = p.x; d[o + 1] = p.y; d[o + 2] = p.z; d[o + 3] = adv ? v[1] : d[o + 3] + (v[1] - d[o + 3]) * .1; this.age[i] = Math.min(1, p.age / 1.2, Math.max(0, (p.life - p.age) / .7)); }
    this.tex.needsUpdate = this.fade.needsUpdate = true;
  }
  clear() { for (const p of this.P) { p.age = Math.random() * 4; p.life = 0; } }
}
