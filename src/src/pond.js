// The açudes: small farm ponds dug into the hillside and dammed on the low side. The shapes are in plan.js, the digging in height.js.
import * as THREE from 'three';
import { COMMON } from './glsl/common.js';
import { SKY_FN } from './glsl/sky.js';
import { pondR } from './height.js';
import { rng } from './leaves.js';
// what any still or running water looks like: s = surface slope, depth in metres, bed colours shallow and deep, k = how murky
export const WATER_FN = /* glsl */`
vec4 water(vec3 w,vec2 s,float depth,vec3 shallow,vec3 deep,float k){
  vec3 vd=w-uCam; float dist=length(vd); vd/=dist; float calm=1./(1.+dist*.03);
  vec3 n=normalize(vec3(s.x,1.,s.y)); float F=.055+.945*pow(1.-sat(dot(-vd,n)),5.); vec3 R=reflect(vd,normalize(vec3(s.x*calm,1.,s.y*calm))); R.y=abs(R.y)+.004;
  float t=.7,hit=0.,can=0.; vec3 q=w; for(int i=0;i<30;i++){ q=w+R*t; can=cover(q.xz).r; can=can>1.2?can*(.75+.75*texture(tNoise,q.xz*.043).g):0.; if(q.y<groundH(q.xz)+can){ hit=1.; break; } t*=1.24; }
  vec3 refl=skyAt(normalize(R)); if(hit>.5){ vec3 al=can>1.?mix(vec3(.022,.034,.012),vec3(.050,.066,.020),texture(tNoise,q.xz*.11).r):vec3(.085,.115,.032); refl=aerial(al*(ambient(vec3(0.,1.,0.))*.75+uSunCol*.42*terrainVis(q+vec3(0.,2.,0.),.6)),q); }
  float roof=smoothstep(1.,3.,cover(w.xz).r); if(roof>0.){ vec2 g=w.xz+R.xz/max(R.y,.12)*9.; float leaf=texture(tNoise,g*.055).g*.6+texture(tNoise,g*.19).r*.4; vec3 shade=mix(vec3(.010,.016,.006),vec3(.030,.044,.014),leaf)*(ambient(vec3(0.,1.,0.))+uSunCol*.10); refl=mix(refl,mix(skyAt(normalize(R)),shade,smoothstep(.40,.52,leaf)),roof); } // under trees: dark leaves with sky between them
  float vis=sunVis(w,n); vec3 body=mix(shallow,deep,smoothstep(.03,.6,depth))*(uSunCol*max(uSunDir.y,0.)*vis+ambient(vec3(0.,1.,0.)))*.8;
  float al=mix(smoothstep(0.,.05,depth)*.45,1.,smoothstep(.03,.40,depth))*k; al=max(al,F*smoothstep(0.,.05,depth)); return vec4(aerial(mix(body,min(refl,vec3(24.)),F/max(al,.05)*mix(al,1.,step(.99,k))),w),al);
}`;
export function makePond(U, su, land, POND, wild) { // wild: no reeds planted, broad-leaved docks and short rushes instead
  const rx = Math.max(POND.a, POND.b);
  const g = new THREE.CircleGeometry(1, 72), gp = g.attributes.position; for (let i = 0; i < gp.count; i++) { // follow the shore closely: past the dam the hill drops below the water level
    const x = gp.getX(i), z = -gp.getY(i), u = Math.hypot(x, z) ? 1.14 / pondR(POND.x + x * rx, POND.z + z * rx) : 0; gp.setXYZ(i, POND.x + x * u * rx, POND.y, POND.z + z * u * rx); }
  const uRing = { value: [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0)] }; // muzzles in the water: x, z, strength
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: true, uniforms: { ...U, ...su, uRing }, vertexShader: 'out vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: COMMON + SKY_FN + WATER_FN + /* glsl */`
in vec3 vW; layout(location=0) out vec4 o; uniform vec3 uRing[3];
void main(){
  vec2 p=vW.xz; float depth=vW.y-groundH(p); if(depth<0.) discard; 
  float gu=gust(p).z; vec2 a=texture(tNoise,p*.21-uDrift*.05).rg-.5,b=texture(tNoise,mat2(.8,.6,-.6,.8)*p*.57+uTime*vec2(.013,-.021)).rg-.5; vec2 s=(a*.9+b*.5)*(.012+.050*gu*gu);
  for(int i=0;i<3;i++){ vec2 q=p-uRing[i].xy; float r=length(q); s+=q/max(r,.01)*cos(r*13.-uTime*7.)*exp(-r*1.1)*.10*uRing[i].z; }
  o=water(vW,s,depth,vec3(.105,.074,.042),vec3(.026,.032,.018),1.);
}` })); m.renderOrder = 60;
  // taboas and rushes on the far bank
  const r = rng(wild ? 57 : 31), P = [], N = [], C = [], T = [], ix = []; for (let i = 0; i < (wild ? 170 : 420); i++) {
    const a = 1.24 + r() * 2.5 + (r() < .25 ? 2.6 : 0), k = .90 + r() * .24, c = Math.cos(a), s = Math.sin(a); if (Math.sin(a * 5 - 0.1) < -.35) continue; let lo = .3, hi = 2; for (let q = 0; q < 14; q++) { const mm = (lo + hi) / 2; pondR(POND.x + c * mm * rx, POND.z + s * mm * rx) < k ? lo = mm : hi = mm; } const x = POND.x + c * lo * rx + (r() - .5) * .5, z = POND.z + s * lo * rx + (r() - .5) * .5, y = land.heightAt(x, z) - .05, h = (.8 + r() * 1.1) * (wild ? .42 : 1), w = .010 + r() * .009, lx = (r() - .5) * .5 * h, lz = (r() - .5) * .5 * h, gr = .7 + r() * .6, dry = r() < .3, col = dry ? [.26 * gr, .20 * gr, .09 * gr] : [.075 * gr, .125 * gr, .035 * gr], cat = !wild && r() < .16;
    const strip = (y0, y1, w0, w1, co, an) => { const e = P.length / 3, dx = Math.cos(an), dz = Math.sin(an), S = 3; for (let j = 0; j <= S; j++) { const t = j / S, H = y0 + (y1 - y0) * t, f = (H / h) ** 2, ww = w0 + (w1 - w0) * t; for (const q of [-1, 1]) { P.push(x + lx * f + dx * q * ww, y + H, z + lz * f + dz * q * ww); N.push(-dz * .5, .75, dx * .5); C.push(...co.map(v => v * (.55 + .6 * t))); T.push(f); } if (j) ix.push(e + j * 2 - 2, e + j * 2 - 1, e + j * 2, e + j * 2, e + j * 2 - 1, e + j * 2 + 1); } };
    const an = r() * 6.28; strip(0, h, w, .002, col, an); strip(0, h * .9, w, .002, col, an + 1.6); if (cat) for (const q of [0, 1.57]) strip(h * .80, h * .97, .016, .016, [.10, .05, .025], an + q);
  }
  if (wild) for (let i = 0; i < 46; i++) { // docks: rosettes of broad, arching leaves on the wet side
    const a = -1.09 + r() * 3.6, c = Math.cos(a), s = Math.sin(a); let lo = .3, hi = 2; const k = 1.0 + r() ** 2 * .42; for (let q = 0; q < 14; q++) { const m = (lo + hi) / 2; pondR(POND.x + c * m * rx, POND.z + s * m * rx) < k ? lo = m : hi = m; } const x = POND.x + c * lo * rx, z = POND.z + s * lo * rx, y = land.heightAt(x, z) - .02, S = .30 + r() * .38, n = 7 + r() * 5 | 0;
    for (let j = 0; j < n; j++) { const b = j * 2.4 + r(), dx = Math.cos(b), dz = Math.sin(b), L = S * (.75 + r() * .5), up = .45 + .75 * r(), g = .8 + r() * .5, e = P.length / 3, old = r() < .12, col = old ? [.20 * g, .11 * g, .04 * g] : [.115 * g, .185 * g, .040 * g]; for (let q = 0; q <= 5; q++) { const t = q / 5, W = L * .19 * Math.sin(Math.PI * Math.min(1, t * .86 + .10)) ** .8, X = L * t * (1 - .15 * t), Y = L * up * (t - .62 * t * t); for (const o of [-1, 0, 1]) { P.push(x + dx * X - dz * W * o, y + Y - (o ? 0 : W * .28), z + dz * X + dx * W * o); N.push(-dx * .35 - dz * o * .35, .85, -dz * .35 + dx * o * .35); C.push(...col.map((v, i) => v * (o ? .75 + .5 * t : 1.15) + (o ? 0 : [.03, .03, .012][i]))); T.push(t * t * .25); } if (q) for (const o of [0, 1]) { const u = e + (q - 1) * 3 + o; ix.push(u, u + 1, u + 3, u + 3, u + 1, u + 4); } } } }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); rg.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); rg.setAttribute('aC', new THREE.Float32BufferAttribute(C, 3)); rg.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); rg.setIndex(ix);
  const reeds = new THREE.Mesh(rg, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: U, vertexShader: COMMON + 'in vec3 aC; in float aT; out vec3 vW,vN,vC; void main(){ vW=position; vec3 g=gust(position.xz); vW.xz+=(g.xy*.30+.03*vec2(sin(uTime*2.3+position.x*3.),cos(uTime*1.9+position.z*3.)))*aT; vN=normal; vC=aC; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }', fragmentShader: COMMON + 'in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float vis=sunVis(vW,n); vec3 c=vC*(uSunCol*vis*(.25+.75*sat(dot(n,uSunDir)))+ambient(n)); c+=vC*vec3(1.2,1.2,.6)*uSunCol*vis*pow(sat(dot(-v,uSunDir)),3.)*.8; o=vec4(aerial(c,vW),1.); }' })); reeds.renderOrder = 2;
  const group = new THREE.Group(); group.add(m, reeds); group.rings = uRing.value; return group;
}
