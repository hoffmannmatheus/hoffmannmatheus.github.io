// Forest: instanced meshes near the walker, baked view-dependent impostors for everything else.
import * as THREE from 'three';
import { COMMON } from './glsl/common.js';
import { leafAtlas, rng } from './leaves.js';
import { SPECIES, buildTree } from './treegen.js';
import { BENCHES, vnoise, slope } from './height.js';
const VIEWS = 8, PITCH = 2, S = SPECIES.length;
export const NEAR_R = 78, LOD0_R = 26; const FADE = 5, REGION = 2600;
// no tree stands quite straight. lean: thousandths of tilt before the point, compass direction after it
const LEAN = 'vec2 leanOff(float w,float y){ float A=floor(w)/1000.,q=fract(w)*6.2832,t=clamp(y/20.,0.,1.2); return vec2(cos(q),sin(q))*A*y*(.35+.65*t)+vec2(-sin(q),cos(q))*(fract(q*3.7)-.5)*A*18.*sin(3.1416*min(t,1.)); }';
export const leanOff = (w, y) => { const A = Math.floor(w) / 1000, q = w % 1 * 6.2832, t = Math.min(1.2, Math.max(0, y / 20)), a = A * y * (.35 + .65 * t), b = (q * 3.7 % 1 - .5) * A * 18 * Math.sin(3.1416 * Math.min(t, 1)); return [Math.cos(q) * a - Math.sin(q) * b, Math.sin(q) * a + Math.cos(q) * b]; };
const FOLIAGE = /* glsl */`
float canopyShade(vec3 base,float y){ float c=textureLod(tCover,base.xz/(2.*NEAR_H)+.5,1.6).r*31.9*wNear(base.xz); return mix(1.,mix(.60,1.,smoothstep(.10,1.05,y/max(c*1.05,1.))),smoothstep(1.5,6.,c)); }
vec3 barkCol(vec3 p,vec2 uv,float k,vec3 n){
  float a=texture(tNoise,vec2(uv.x*.5,p.y*.10)+p.xz*.03).r,b=texture(tNoise,vec2(uv.x*1.,p.y*.35)).g,c=texture(tNoise,vec2(uv.x*2.,p.y*.9)).r;
  float f=texture(tNoise,vec2(uv.x*2.,p.y*.55)).r,cr=smoothstep(.62,.40,texture(tNoise,vec2(uv.x*3.,p.y*.22)).g);
  if(k<.5){ vec3 q=mix(vec3(.055,.045,.036),vec3(.20,.165,.13),b*.5+f*.5); q=mix(q,vec3(.36,.38,.33),smoothstep(.55,.62,c*.5+a*.5)*smoothstep(.38,.55,f)*.8); q=mix(q,vec3(.055,.068,.018),smoothstep(.47,.60,b*.55+f*.45)*.8); return q*mix(1.,.55,cr); } // lichen, moss
  if(k<1.5) return mix(mix(vec3(.070,.058,.049),vec3(.215,.182,.158),b*.4+f*.6),vec3(.24,.25,.215),smoothstep(.56,.66,a*.5+c*.5)*.6)*mix(1.,.6,cr);
  if(k<2.5) return mix(vec3(.055,.034,.025),vec3(.185,.115,.082),f*.5+c*.5)*mix(1.,.5,cr);
  return mix(vec3(.025,.018,.012),vec3(.09,.06,.035),c);
}
vec3 leafLight(vec3 alb,vec3 n,vec3 v,float vis,float ao,float leaf){
  float nl=dot(n,uSunDir); float d=mix(max(nl,0.),sat(nl*.68+.32)*sat(nl*.68+.32)*1.12,leaf);
  vec3 am=ambient(n); am=mix(am,vec3(dot(am,vec3(.34,.5,.16)))*vec3(1.04,1.03,.86),.6*leaf*(1.-uNight)); vec3 c=alb*(uSunCol*d*vis+am*ao*mix(ao,1.,.45)*mix(1.12,1.42,leaf));
  float mu=dot(v,-uSunDir); vec3 tr=alb*vec3(1.35,1.30,.42); c+=leaf*tr*uSunCol*vis*(pow(sat(mu),6.)*.95+.13*sat(-nl))*ao; // light through leaves
  vec3 h=normalize(v+uSunDir); c+=leaf*uSunCol*vis*pow(sat(dot(n,h)),22.)*.022*ao; return c;
}`;
const treeVert = shadow => COMMON + LEAN + /* glsl */`
in vec4 aD; in vec4 iA; in vec4 iB; // iA: xyz scale, iB: cos sin tint seed
uniform vec4 uRange; ${shadow ? 'uniform mat4 uVP;' : ''}
out vec3 vW,vN,vL; out vec2 vU; out vec4 vD; out float vFade,vTint; flat out vec3 vB;
void main(){ vB=iA.xyz;
  vec3 p=position*iA.w; vL=p; p=vec3(p.x*iB.x+p.z*iB.y,p.y,-p.x*iB.y+p.z*iB.x); vec3 w=p+iA.xyz; w.xz+=leanOff(iB.w,max(p.y,0.));
  vec3 g=gust(iA.xz); float s=aD.z; float hh=sat(p.y/18.);
  w.xz+=g.xy*(hh*hh*.34)+ (aD.x>.5?1.:0.)*vec2(sin(uTime*2.1+dot(w,vec3(1.3,.7,.9))),cos(uTime*1.7+dot(w,vec3(.8,1.1,1.4))))*.035*s*(.4+g.z);
  float d=distance(iA.xyz,uCam); vFade=min(smoothstep(uRange.x-1.,uRange.x+uRange.z,d),1.-smoothstep(uRange.y-uRange.z,uRange.y,d));
  vN=vec3(normal.x*iB.x+normal.z*iB.y,normal.y,-normal.x*iB.y+normal.z*iB.x); vU=uv; vD=aD; vTint=iB.z; vW=w;
  gl_Position=${shadow ? 'uVP*vec4(w,1.)' : 'projectionMatrix*viewMatrix*vec4(w,1.)'}; if(vFade<=0.) gl_Position=vec4(2.,2.,2.,1.);
}`;
const treeFrag = COMMON + FOLIAGE + /* glsl */`
in vec3 vW,vN,vL; in vec2 vU; in vec4 vD; in float vFade,vTint; flat in vec3 vB; uniform sampler2D tLeaf; uniform vec4 uRange; layout(location=0) out vec4 o;
void main(){
  float a=1.; vec3 alb; bool leaf=vD.x>.5; float cut=mix(1.12,.42,smoothstep(.05,1.,vFade)); if(!leaf&&vFade<.5) discard; // between two levels of detail the leaves thin out; no random dots
  if(leaf){ vec4 t=texture(tLeaf,vU); vec2 sz=vec2(2048.,1536.); vec2 dx=dFdx(vU*sz),dy=dFdy(vU*sz); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); a=t.a*(1.+lod*.13); vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); a*=smoothstep(.04,.30,abs(dot(gn,normalize(uCam-vW)))); a=(a-cut)/max(fwidth(a),1e-3)+.5; if(a<.08) discard; alb=t.rgb; }
  else alb=barkCol(vL,vU,vD.w,vN);
  vec3 tint=mix(vec3(.80,.90,.86),vec3(1.14,1.05,.82),vTint); alb*=leaf?tint:vec3(1.);
  vec3 v=normalize(uCam-vW),n=normalize(vN); if(!leaf&&!gl_FrontFacing) n=-n;
  float vis=mix(leaf?.11:.04,1.,sunVis(vW,n)); float sh=canopyShade(vB,vW.y-vB.y); if(!leaf){ float e=.02; vec2 q=vec2(vU.x*2.,vL.y*.55); float h0=texture(tNoise,q).r; n=normalize(n+vec3(texture(tNoise,q+vec2(e,0.)).r-h0,(texture(tNoise,q+vec2(0.,e)).r-h0)*.6,h0-.5)*1.6); }
  vec3 c=leafLight(alb,n,v,vis,vD.y*sqrt(sh),leaf?1.:0.);
  o=vec4(aerial(c,vW),sat(a));
}`;
const bakeVert = /* glsl */`in vec4 aD; out vec3 vN,vL; out vec2 vU; out vec4 vD; void main(){ vN=normal; vL=position; vU=uv; vD=aD; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const bakeFrag = COMMON + FOLIAGE + /* glsl */`in vec3 vN,vL; in vec2 vU; in vec4 vD; uniform sampler2D tLeaf; layout(location=0) out vec4 o; layout(location=1) out vec4 o1;
void main(){ vec3 alb; if(vD.x>.5){ vec4 t=texture(tLeaf,vU); if(t.a<.42) discard; alb=t.rgb; } else alb=barkCol(vL,vU,vD.w,vN); vec3 n=normalize(vN); o=vec4(sqrt(alb),1.); o1=vec4(n*.5+.5,vD.y*(vD.x>.5?1.:.5)); }`;
const impVert = COMMON + LEAN + /* glsl */`
in vec4 iA,iB; in float iS; uniform vec4 uSpec[${S}]; uniform float uNearR; out vec3 vW; out vec2 vU,vU2; out float vMix,vTint,vFade; flat out vec2 vRot; flat out vec3 vB;
void main(){ vB=iA.xyz;
  vec4 sp=uSpec[int(iS+.5)]; float R=sp.x*iA.w,cy=sp.y*iA.w; vec3 c=iA.xyz+vec3(0.,cy,0.); vec3 v=uCam-c; float d=length(v); v/=d;
  vFade=smoothstep(uNearR-${FADE}.,uNearR,distance(iA.xyz,uCam));
  vec3 r=normalize(cross(vec3(0.,1.,0.),v)),u=cross(v,r); vec2 q=position.xy; vec3 w=c+(r*q.x+u*q.y)*R; w.xz+=leanOff(iB.w,max(0.,w.y-iA.y));
  vec3 g=gust(iA.xz); float hh=sat((q.y+1.)*.5); w.xz+=g.xy*hh*hh*.22;
  float az=atan(v.x*iB.x-v.z*iB.y,v.x*iB.y+v.z*iB.x); float f=az/6.2831853*${VIEWS}.+${VIEWS}.; float f0=floor(f); vMix=f-f0;
  float el=asin(clamp(v.y,-1.,1.)); float row=el>.38?1.:0.; vec2 cell=vec2(q.x*.5+.5,q.y*.5+.5);
  vec2 N=vec2(${VIEWS * PITCH}.,${S}.); vU=(vec2(mod(f0,${VIEWS}.)+row*${VIEWS}.,iS)+cell)/N; vU2=(vec2(mod(f0+1.,${VIEWS}.)+row*${VIEWS}.,iS)+cell)/N;
  vRot=iB.xy; vTint=iB.z; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w.x,w.y-curve(w.xz),w.z,1.); if(vFade<=0.) gl_Position=vec4(2.,2.,2.,1.);
}`;
const impFrag = COMMON + FOLIAGE + /* glsl */`
in vec3 vW; in vec2 vU,vU2; in float vMix,vTint,vFade; flat in vec2 vRot; flat in vec3 vB; uniform sampler2D tImpA,tImpN; uniform vec2 uTile; layout(location=0) out vec4 o;
void main(){
  float k=smoothstep(.25,.75,vMix),cut=mix(1.1,.45,smoothstep(.05,1.,vFade)); // between two baked views: a true blend of both
  vec2 gx=dFdx(vU),gy=dFdy(vU); vec4 t=mix(textureGrad(tImpA,vU,gx,gy),textureGrad(tImpA,vU2,gx,gy),k); vec2 dx=gx*uTile,dy=gy*uTile; float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
  float a=t.a*(1.+min(lod,5.)*.26); a=(a-cut)/max(fwidth(t.a),.06)+.5; if(a<.08) discard;
  vec4 m=mix(textureGrad(tImpN,vU,gx,gy),textureGrad(tImpN,vU2,gx,gy),k)/max(t.a,.02); t.rgb/=max(t.a,.02); /* undo blending with the empty background */ vec3 n=normalize(m.xyz*2.-1.+1e-4); n=vec3(n.x*vRot.x+n.z*vRot.y,n.y,-n.x*vRot.y+n.z*vRot.x);
  vec3 alb=t.rgb*t.rgb*mix(vec3(.80,.90,.86),vec3(1.14,1.05,.82),vTint); vec3 v=normalize(uCam-vW);
  float vis=terrainVis(vW+uSunDir*1.5,1.); vec3 c=leafLight(alb,n,v,vis,m.a*1.04*sqrt(canopyShade(vB,vW.y-vB.y)),smoothstep(.45,.6,m.a+.1));
  o=vec4(aerial(c,vW),sat(a));
}`;
const HOME = [9.8, 2]; // the open top where the walk begins
export class Forest {
  constructor(U, land, quality) { this.U = U; this.land = land; this.q = quality; this.group = new THREE.Group(); this.shadow = new THREE.Scene(); this.last = new THREE.Vector3(1e9, 0, 0); }
  place() { // near the walker every tree has its own place in the baked list; further out, and for the undergrowth, the canopy maps say where the woods are
    const L = this.land, r = rng(42), T = this.trees = [], dens = this.q.trees, cells = this.cells = new Map(), NEAR_ = 700;
    const tint = (x, z) => Math.min(1, Math.max(0, .5 + .38 * vnoise(x / 70, z / 70) + (r() - .5) * .6));
    const add = (x, z, sp, h, big = 1) => { const hs = (a, b) => { const v = Math.sin(x * a + z * b) * 43758.5453; return v - Math.floor(v); }; if (sp < 3 && hs(12.99, 78.23) < .5) sp = 12 + Math.floor(hs(39.3, 11.1) * 3); const s = h / SPECIES[sp].h, tilt = (sp === 4 ? 18 : sp === 3 ? 55 : sp < 3 || sp > 11 ? 105 : 90) * hs(7.17, 31.7) ** 1.5; T.push({ lean: Math.floor(tilt) + hs(3.1, 17.7) * .999, x, z, y: L.heightAt(x, z) - .08, s: s * big, sp, a: r() * 6.283, tint: tint(x, z) }); };
    for (const t of L.woods) if (t.own || r() < dens) T.push({ ...t, y: L.heightAt(t.x, t.z) - .08, tint: tint(t.x, t.z) }); L.woods = null;
    const pick = (x, z, c) => { // species mixture
      const pin = vnoise(x / 260 + 3.3, z / 260 + 1.7), ara = vnoise(x / 150 + 20, z / 150), u = r();
      if (pin > .46) return [4, c * 1.1 + 5 + r() * 4];
      if (u < .11 + .16 * Math.max(0, ara)) { const v = r(); return v < .3 ? [0, 16 + r() * 6] : v < .55 ? [1, 14 + r() * 5] : v < .75 ? [2, 18 + r() * 6] : [3, 6 + r() * 6]; }
      if (u < .60) return [5, c * .9 + 2.5 + r() * 3.5]; if (u < .80) return [6, c * .8 + 2.2 + r() * 3]; if (u < .91) return [7, c + 3 + r() * 3.5]; if (u < .935) return [8, c * .8 + 3 + r() * 2]; return [9, c * .9 + 3 + r() * 3];
    };
    const scan = (r0, r1, step, big) => { const n = Math.ceil(r1 / step); for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) { const x = (i + r()) * step, z = (j + r()) * step, e = Math.max(Math.abs(x), Math.abs(z)), near = Math.hypot(x, z) < NEAR_; if (e < r0 || e >= r1 || near !== !r0) continue; const [c, so] = L.coverAt(x, z); if (L.onPath(x, z) || L.taken(x, z)) continue;
      if (near) { if (c > 2) { const under = (sp, h) => { const X = x + r() * 4 - 2, Z = z + r() * 4 - 2; if (L.coverAt(X, Z)[0] > 1 && !L.onPath(X, Z)) add(X, Z, sp, h); }; if (r() < .10) under(10, 1.7 + r() * 2.2); if (r() < .55) under(11, 1 + r() * 1.7); } else if (so < .25 && r() < .0345 && Math.hypot(x - HOME[0], z - HOME[1]) > 46 && vnoise(x / 60, z / 60 + 40) > .1 && !slope(x, z).in && BENCHES.every(b => Math.hypot(b[0] - x, b[1] - z) > 14)) add(x, z, 11, .7 + r() * 1.3); }
      else if (c > 2) { if (r() < Math.min(1, .35 + c * .11)) { const [sp, h] = pick(x, z, c); add(x, z, sp, h, big); } } else if (so < .25) { const u = r(), k = step * step / 30; if (u < .0045 * k) add(x, z, [0, 1, 2][r() * 3 | 0], 15 + r() * 7); else if (u < .0105 * k) add(x, z, r() < .6 ? 9 : 6, 6 + r() * 5); } } };
    scan(0, 701, 5.4 / Math.sqrt(dens), 1); scan(1, 1530, 8.6 / Math.sqrt(dens), 1.22); scan(1530, REGION, 14 / Math.sqrt(dens), 1.6);
    for (const t of T) { const k = Math.floor(t.x / 8) + ',' + Math.floor(t.z / 8); (cells.get(k) || cells.set(k, []).get(k)).push(t); }
  }
  bake(renderer) {
    const t = this.leaf = leafAtlas(), tile = this.q.tile, W = tile * VIEWS * PITCH, H = tile * S;
    const rt = new THREE.WebGLRenderTarget(W, H, { count: 2, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4 });
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...this.U, tLeaf: { value: t } }, vertexShader: bakeVert, fragmentShader: bakeFrag, side: THREE.DoubleSide });
    this.geo = SPECIES.map((_, i) => [buildTree(i, 1), buildTree(i, .5)]); this.spec = []; const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200), sc = new THREE.Scene(), old = renderer.autoClear;
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.autoClear = false; rt.scissorTest = true;
    for (let s = 0; s < S; s++) {
      const g = this.geo[s][0]; g.computeBoundingBox(); const b = g.boundingBox; let rr = 0; const p = g.attributes.position; for (let i = 0; i < p.count; i++) rr = Math.max(rr, Math.hypot(p.getX(i), p.getZ(i))); const cy = b.max.y / 2, R = Math.max(rr, cy) * 1.03; this.spec.push(new THREE.Vector4(R, cy, 0, 0));
      const mesh = new THREE.Mesh(g, m); sc.clear(); sc.add(mesh); cam.left = cam.bottom = -R; cam.right = cam.top = R; cam.updateProjectionMatrix();
      for (let q = 0; q < PITCH; q++) for (let k = 0; k < VIEWS; k++) { const a = k / VIEWS * 6.2831853, e = q * .72, D = 80; cam.position.set(Math.sin(a) * Math.cos(e) * D, cy + Math.sin(e) * D, Math.cos(a) * Math.cos(e) * D); cam.lookAt(0, cy, 0); rt.viewport.set((q * VIEWS + k) * tile, s * tile, tile, tile); rt.scissor.copy(rt.viewport); renderer.setRenderTarget(rt); renderer.render(sc, cam); }
    }
    rt.scissorTest = false; renderer.setRenderTarget(null); renderer.autoClear = old; this.rt = rt;
  }
  build() {
    const U = this.U, tl = { value: this.leaf };
    // impostors, sorted into 200 m chunks for frustum culling
    const im = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, tLeaf: tl, tImpA: { value: this.rt.textures[0] }, tImpN: { value: this.rt.textures[1] }, uSpec: { value: this.spec }, uNearR: { value: NEAR_R }, uTile: { value: new THREE.Vector2(this.rt.width, this.rt.height) } }, vertexShader: impVert, fragmentShader: impFrag, side: THREE.DoubleSide }); im.alphaToCoverage = this.q.samples > 0; im.forceSinglePass = true;
    const ch = new Map(); for (const t of this.trees) { if (t.sp === 11 && Math.hypot(t.x, t.z) > 760) continue; const k = Math.floor(t.x / 200) + ',' + Math.floor(t.z / 200); (ch.get(k) || ch.set(k, []).get(k)).push(t); }
    const quad = new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]);
    for (const l of ch.values()) {
      const n = l.length, A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n), bb = new THREE.Box3(); l.forEach((t, i) => { A.set([t.x, t.y, t.z, t.s], i * 4); B.set([Math.cos(t.a), Math.sin(t.a), t.tint, t.lean], i * 4); C[i] = t.sp; bb.expandByPoint(new THREE.Vector3(t.x, t.y, t.z)); bb.expandByPoint(new THREE.Vector3(t.x, t.y + 28, t.z)); });
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(quad, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('iS', new THREE.InstancedBufferAttribute(C, 1)); g.instanceCount = n; g.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += 12;
      const m = new THREE.Mesh(g, im); m.renderOrder = 3; m.userData.c = g.boundingSphere.center; this.group.add(m);
    }
    this.impostors = this.group.children.slice();
    // near meshes
    this.sets = []; const CAP = this.cap = 1100; const uVP = this.uVP = { value: new THREE.Matrix4() };
    for (let s = 0; s < S; s++) for (let l = 0; l < 2; l++) {
      const g = new THREE.InstancedBufferGeometry(), src = this.geo[s][l]; for (const k of ['position', 'normal', 'uv', 'aD']) g.setAttribute(k, src.attributes[k]); g.setIndex(src.index);
      const a = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4); a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', a); g.setAttribute('iB', b); g.instanceCount = 0;
      const rg = l ? [LOD0_R - 5, NEAR_R, 5, 1] : [-10, LOD0_R, 5, -1], mk = (vs, fs, o) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, tLeaf: tl, uRange: { value: new THREE.Vector4(...rg) }, uVP }, vertexShader: vs, fragmentShader: fs, side: THREE.DoubleSide, ...o });
      const mt = mk(treeVert(false), treeFrag); mt.alphaToCoverage = this.q.samples > 0; mt.forceSinglePass = true; const m = new THREE.Mesh(g, mt); m.frustumCulled = false; m.renderOrder = l ? 1 : 0; this.group.add(m); const set = { s, l, g, a, b, m, sh: null };
      if (l) { const sg = new THREE.InstancedBufferGeometry(); for (const k in g.attributes) sg.setAttribute(k, g.attributes[k]); sg.setIndex(src.index); const a2 = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4), b2 = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4); sg.setAttribute('iA', a2); sg.setAttribute('iB', b2); const sm = mk(treeVert(true), SHADOW_FRAG); sm.uniforms.uRange.value.set(-10, 200, 1, 1); sm.forceSinglePass = true; const q = new THREE.Mesh(sg, sm); q.frustumCulled = false; this.shadow.add(q); set.sh = { g: sg, a: a2, b: b2, m: q }; }
      this.sets.push(set);
    }
  }
  near(x, z, R, f) { const c = Math.ceil(R / 8), i = Math.floor(x / 8), j = Math.floor(z / 8); for (let v = -c; v <= c; v++) for (let u = -c; u <= c; u++) { const l = this.cells.get((i + u) + ',' + (j + v)); if (l) for (const t of l) f(t, Math.hypot(t.x - x, t.z - z)); } }
  update(cam) {
    if (cam.distanceToSquared(this.last) < 6) return false; this.last.copy(cam);
    for (const s of this.sets) { s.n = 0; s.k = 0; }
    this.near(cam.x, cam.z, NEAR_R + 4, (t, d0) => { const d = Math.hypot(d0, t.y - cam.y); if (d > NEAR_R + 4) return; const put = (o, i) => { o.a.array.set([t.x, t.y, t.z, t.s], i * 4); o.b.array.set([Math.cos(t.a), Math.sin(t.a), t.tint, t.lean], i * 4); }; const A = this.sets[t.sp * 2], B = this.sets[t.sp * 2 + 1]; if (d < LOD0_R + 4 && A.n < this.cap) put(A, A.n++); if (d > LOD0_R - 9 && B.n < this.cap) put(B, B.n++); if (B.k < this.cap) put(B.sh, B.k++); });
    for (const s of this.sets) { s.g.instanceCount = s.n; s.m.visible = s.n > 0; s.a.needsUpdate = s.b.needsUpdate = true; if (s.sh) { s.sh.g.instanceCount = s.k; s.sh.m.visible = s.k > 0; s.sh.a.needsUpdate = s.sh.b.needsUpdate = true; } }
    this.impostors.forEach(m => { const d = Math.hypot(m.userData.c.x - cam.x, m.userData.c.z - cam.z); m.renderOrder = 2 + d / 1000; });
    return true;
  }
}
const SHADOW_FRAG = /* glsl */`precision highp float; in vec2 vU; in vec4 vD; in float vFade; uniform sampler2D tLeaf; layout(location=0) out vec4 o; void main(){ if(vD.x>.5&&texture(tLeaf,vU).a<.45) discard; o=vec4(1.); }`;
