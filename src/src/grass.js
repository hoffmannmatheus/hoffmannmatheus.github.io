// Pasture: tufts live on a grid that wraps around the walker, so the field is endless but always the same place.
import * as THREE from 'three';
import { COMMON, GROUND } from './glsl/common.js';
import { rng } from './leaves.js';
export function makeGrass(U, q) {
  const group = new THREE.Group();
  const ring = (count, L, blades, segs, wid, hgt, inner) => {
    const r = rng(9 + L), p = [], ix = [];
    for (let b = 0; b < blades; b++) { const a = r() * 6.283, d = Math.sqrt(r()) * .5, lean = .25 + r() * .75, h = .55 + r() * .45, k = p.length / 4; for (let s = 0; s <= segs; s++) for (const e of s === segs ? [0] : [-1, 1]) p.push(b + (e + 1) * .25, s / segs, a, Math.round(lean * 10) + h * .99); for (let s = 0; s < segs; s++) { const i = k + s * 2; s === segs - 1 ? ix.push(i, i + 1, i + 2) : ix.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); } }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p.length / 4 * 3), 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(p, 4)); g.setIndex(ix);
    const o = new Float32Array(count * 4), n = Math.ceil(Math.sqrt(count)); for (let i = 0; i < count; i++) { o[i * 4] = ((i % n) + r()) / n * L; o[i * 4 + 1] = ((i / n | 0) + r()) / n * L; o[i * 4 + 2] = r(); o[i * 4 + 3] = r(); } g.setAttribute('iO', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = count;
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uL: { value: new THREE.Vector4(L, wid, hgt, inner) } }, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide }); m.forceSinglePass = true;
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 4; group.add(mesh); return mesh;
  };
  const k = q.grass; if (k > 0) { ring(Math.round(30000 * k), 26, 7, 3, .0065, .15, 0); ring(Math.round(42000 * k), 84, 5, 2, .017, .19, 10); }
  return group;
}
const VERT = COMMON + GROUND + /* glsl */`
in vec4 aB; in vec4 iO; uniform vec4 uL; out vec3 vW,vN,vC; out float vT;
void main(){
  float L=uL.x; vec2 c=floor((uCam.xz-iO.xy)/L+.5)*L+iO.xy; float d=distance(c,uCam.xz); vec2 cid=c;
  float fade=(1.-smoothstep(L*.36,L*.495,d))*(uL.w>0.?smoothstep(uL.w-3.,uL.w+2.,d):1.);
  vec3 cv=cover(c); float so=smoothstep(.15,.5,cv.g+(texture(tNoise,c*.19).r-.5)*.34), fo=smoothstep(1.,5.,cv.r+(texture(tNoise,c*.045).r-.5)*2.4);
  float dry; vec3 g=meadow(c,dry); float tall=texture(tNoise,c*.027+.6).b, cl=texture(tNoise,c*.35).r; float rnd=iO.z,r2=iO.w;
  float keep=step(r2*.98,(1.-so)*(1.-fo*.88)); float h=uL.z*(.40+.9*cl)*(.6+.8*rnd)*(1.+2.0*smoothstep(.62,.80,tall)*step(.35,rnd));
  bool fl=fract(rnd*57.3)<.012&&fo<.3; int bl=int(floor(aB.x+.01)); float e=fract(aB.x+.01)*4.-1.04; e=e<-.5?-1.:(e>.5?1.:0.); 
  float t=aB.y,ty=aB.y; if(fl&&bl==0) ty=t<.1?0.:(t<.5?.86:(t<.9?.94:1.)); float a=aB.z+rnd*6.283,lean=floor(aB.w)/10.,hh=(aB.w-floor(aB.w)); vec2 dir=vec2(cos(a),sin(a)); 
  float rr=fract(rnd*13.7+float(bl)*.381); vec2 root=c+vec2(cos(a*2.3),sin(a*2.3))*rr*uL.x*.0042; h*=hh; if(fl&&bl==0){h=.10+.16*r2;lean*=.2;}
  h*=keep*fade; vec3 w=vec3(root.x,groundH(root)-curve(root),root.y); vec3 gu=gust(root); vec3 n=groundN(root);
  float bend=ty*ty; vec2 off=dir*lean*h*.85*bend+gu.xy*h*(.55+.25*sin(uTime*5.+rnd*30.+root.x))*bend; w.xz+=off; w.y+=h*ty*(1.-.22*lean*ty)-.01; 
  vec3 vd=normalize(uCam-w); vec2 side=normalize(vec2(-vd.z,vd.x)); float wd=uL.y*(1.-t*.7)*(.7+.6*rr); if(fl&&bl==0) wd=t>.6?.0095:.0025;
  if(t>.99) w.xz+=0.*side; else w.xz+=side*e*wd*(h>0.?1.:0.);
  float satL=dot(satMid(c),vec3(.33)); vec3 st=satMid(c)/max(satL,.02); g*=mix(vec3(1.),clamp(st/vec3(1.05,1.25,.70),.6,1.5),.45)*(.82+.5*sat(satL*1.6));
  vC=g*mix(.42,1.32,t)*mix(vec3(1.),mix(vec3(.85,1.05,.8),vec3(1.45,1.22,.85),rr),.65); vC=mix(vC,vec3(.40,.31,.14)*(.5+.6*t),step(.80,rr)*.6*t);
  if(fl&&bl==0&&t>.6) vC=r2<.5?vec3(.75,.62,.09):(r2<.8?vec3(.72,.70,.68):vec3(.42,.24,.60));
  vC*=mix(1.,.6,smoothstep(1.5,6.,textureLod(tCover,c/(2.*NEAR_H)+.5,1.6).r*31.9)); vN=normalize(n+vec3(dir.x,0.,dir.y)*.35*lean+vec3(side.x,0.,side.y)*e*.3); vW=w; vT=t; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(h<=.004) gl_Position=vec4(2.,2.,2.,1.);
}`;
const FRAG = COMMON + /* glsl */`
in vec3 vW,vN,vC; in float vT; layout(location=0) out vec4 o;
void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float vis=sunVis(vW,n),nl=dot(n,uSunDir); vec3 c=vC*(uSunCol*vis*sat(nl*.8+.2)+ambient(n)*mix(.55,1.,vT));
  c+=vC*vec3(1.2,1.25,.6)*uSunCol*vis*pow(sat(dot(-v,uSunDir)),3.)*.85*vT; o=vec4(aerial(c,vW),1.); }`;
