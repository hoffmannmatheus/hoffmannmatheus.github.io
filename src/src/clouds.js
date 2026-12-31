// Cumulus as real volumes: billowy 3D noise shaped by height (flat base, piled-up top), with sunlight traced through it,
// after Schneider's cloudscapes for Horizon Zero Dawn. Far too slow to do for every pixel of every frame, so it is painted
// into a map of the whole sky dome, a strip at a time, and the view dissolves from one finished map into the next.
import * as THREE from 'three';
import { COMMON } from './glsl/common.js';
import { Pass } from './post.js';
const NOISE = /* glsl */`precision highp float; in vec2 vUv; layout(location=0) out vec4 o; uniform float uZ;
uvec3 h3(ivec3 v){ uvec3 x=uvec3(v+4096)*uvec3(1664525u,1013904223u,2654435761u); x+=x.yzx*uvec3(2246822519u); x^=x>>16; x*=2654435769u; x+=x.zxy*3266489917u; x^=x>>15; x*=668265263u; x^=x>>16; return x; }
vec3 r3(ivec3 c,int P){ return vec3(h3(ivec3((c.x%P+P)%P,(c.y%P+P)%P,(c.z%P+P)%P)+P*57)&0xffffu)/65535.; }
float worley(vec3 p,int P){ p*=float(P); ivec3 i=ivec3(floor(p)); vec3 f=fract(p); float m=9.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec3 g=ivec3(x,y,z); vec3 q=vec3(g)+r3(i+g,P)-f; m=min(m,dot(q,q)); } return 1.-min(1.,sqrt(m)); }
float perlin(vec3 p,int P){ p*=float(P); ivec3 i=ivec3(floor(p)); vec3 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); float c[8]; for(int k=0;k<8;k++){ ivec3 g=ivec3(k&1,(k>>1)&1,(k>>2)&1); vec3 r=normalize(r3(i+g,P)*2.-1.+1e-4); c[k]=dot(r,f-vec3(g)); } return mix(mix(mix(c[0],c[1],u.x),mix(c[2],c[3],u.x),u.y),mix(mix(c[4],c[5],u.x),mix(c[6],c[7],u.x),u.y),u.z); }
void main(){ vec3 p=vec3(vUv,uZ); float a=0.,A=1.,w=0.; int P=4; for(int k=0;k<5;k++){ a+=perlin(p,P)*A; w+=A; A*=.55; P*=2; } a=clamp(a/w*1.9+.5,0.,1.);
  float w1=worley(p,4)*.62+worley(p,8)*.26+worley(p,16)*.12,w2=worley(p,8)*.6+worley(p,16)*.28+worley(p,32)*.12,w3=worley(p,6)*.55+worley(p,13)*.30+worley(p,27)*.15;
  o=vec4(clamp((a-(1.-w1))/w1*.55+w1*.62,0.,1.),w1,w2,w3); }`;
const MARCH = COMMON + /* glsl */`in vec2 vUv; layout(location=0) out vec4 o; uniform highp sampler3D tVol; uniform sampler2D tOld; uniform float uTurn,uKeep; uniform vec3 uShift;
const float RE=6360e3, THICK=1400.;
float shell(float s,float h){ return (2.*RE*h+h*h)/(RE*s+sqrt(RE*RE*s*s+2.*RE*h+h*h)); }
vec2 mapUV(vec3 d){ float el=asin(clamp(d.y,0.,1.))/1.5707963; return vec2(atan(d.x,d.z)/6.2831853+.5,pow(el,.6667)); }
float dens(vec3 p,float h,bool fine){ // p: metres, drifting with the wind; h: 0 at the base, 1 at the highest top
  if(h<=0.||h>=1.) return 0.; vec3 q=p; q.xz-=normalize(uWind+1e-4)*h*300.; vec4 n=texture(tVol,q.xzy/2900.),m=texture(tVol,q.xzy/6100.+.37); vec2 off=(vec2(n.a,m.b)-.5)*1500.+(vec2(n.b,m.g)-.5)*700.; // the outline wanders with height, so nothing hangs like a curtain
  float F=cumF(p.xz+off*(.25+.75*smoothstep(0.,.25,h)))-uCum.x; if(F<-.05) return 0.; float w=sat((F+.05)/.24),big=textureLod(tNoise,p.xz*5.3e-5+.61,3.).g,cap=sqrt(w*(2.-w))*mix(.30,.95,smoothstep(.36,.70,big))*mix(.36,1.,smoothstep(.05,.75,w)); if(h>cap+.25) return 0.;
  float b=n.r*.45+n.g*.55,y=sat(h/max(cap,.05)),x=min((cap-h)*4.2,w*3.0)+(b-.60)*2.6; if(x<=-.25) return 0.;
  if(fine){ vec3 e=texture(tVol,q.xzy/820.+.31).gba; float s=texture(tVol,q.xzy/290.+.6).b,k=e.x*.42+e.y*.33+s*.25; k=mix(1.05-k,k,smoothstep(.0,.22,y)); x+=(k-.60)*2.7; } // shreds underneath, cauliflower on top
  x=sat(x*1.5)*smoothstep(0.,.045,h+(b-.5)*.03);
  return x*mix(.55,1.25,y);
}
float hg(float c,float g){ return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5); }
void main(){
  float az=(vUv.x-.5)*6.2831853,el=pow(vUv.y,1.5)*1.5707963; vec3 d=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el)); o=vec4(0.,0.,0.,0.); if(uCum.x>1.17||d.y<.012) return;
  float cy=min(uCam.y,uCum.z-250.),t0=shell(d.y,uCum.z-cy),t1=shell(d.y,uCum.z+THICK-cy),L=min(t1-t0,9000.+t0*.35); int N=int(mix(96.,56.,smoothstep(.05,.7,d.y)));
  float st=L/float(N),jit=fract(hash12(gl_FragCoord.xy)+uTurn*.6180339),t=t0+st*jit,T=1.,E=0.,G=0.,tm=0.,mu=dot(d,uSunDir); vec2 drift=uCam.xz+uCloudDrift*5.; vec3 s=normalize(vec3(uSunDir.x,max(uSunDir.y,.05),uSunDir.z));
  float ph[3]; for(int k=0;k<3;k++){ float g=pow(.55,float(k)); ph[k]=mix(hg(mu,.80*g),hg(mu,-.22*g),.45); }
  for(int i=0;i<N&&T>.015;i++,t+=st){ vec3 p=d*t; float alt=cy+p.y+t*t*(1.-d.y*d.y)/(2.*RE),h=(alt-uCum.z)/THICK; vec3 q=vec3(p.x+drift.x,alt,p.z+drift.y); float x=dens(q,h,true); if(x<=0.) continue;
    float od=0.,sl=60.; vec3 a=q; for(int k=0;k<5;k++){ a+=s*sl; float hh=(a.y-uCum.z)/THICK; if(hh>1.) break; od+=dens(a,hh,k<2)*sl; sl*=1.9; }
    float e=0.,A=1.,B=1.; for(int k=0;k<3;k++){ e+=A*ph[k]*exp(-od*.021*B); A*=.44; B*=.26; } e*=mix(1.,1.-exp(-x*4.-.25),.55*sat(.6-mu*.5));
    float al=1.-exp(-x*st*.0135),am=mix(.30,1.,smoothstep(0.,.50,h))*mix(1.,.55,x); E+=T*al*e; G+=T*al*am; tm+=T*al*t; T*=1.-al; }
  float a=1.-T; if(a>.001){ tm/=a; o=vec4(E,G,a*(1.-exp(-tm/52000.)),a); }
  if(uKeep>0.){ if(a<=.001) tm=t0*1.2; vec3 od=normalize(d*tm+uShift); vec4 p=texture(tOld,mapUV(od)); o=mix(o,p,uKeep*step(.012,od.y)); }
}`;
export class Clouds {
  constructor(r, U, su, low) {
    const n = 128, V = this.vol = new THREE.WebGL3DRenderTarget(n, n, n, { depthBuffer: false }); Object.assign(V.texture, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping, generateMipmaps: false });
    const p = new Pass(NOISE, { uZ: { value: 0 } }); for (let i = 0; i < n; i++) { p.u.uZ.value = (i + .5) / n; r.setRenderTarget(V, i); r.render(p.s, p.c); } r.setRenderTarget(null);
    this.r = r; this.U = U; this.su = su; this.W = low ? 2048 : 4096; this.H = low ? 384 : 1024; this.n = 64; this.i = 0; this.turn = 0; this.maps = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(this.W, this.H, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping }));
    this.pass = new Pass(MARCH, { ...U, tVol: { value: V.texture }, tOld: { value: null }, uTurn: { value: 0 }, uKeep: { value: 0 }, uShift: { value: new THREE.Vector3() } }); this.at = [0, 1, 2].map(() => new THREE.Vector3()); this.here = new THREE.Vector3(); this.show();
  }
  show() { const [a, b] = this.maps, s = this.su; s.tDomeA.value = a.texture; s.tDome.value = b.texture; s.uDomeK.value = this.i / this.n; const U = this.U, c = U.uCam.value, d = U.uCloudDrift.value, f = (o, q) => o.set(c.x + d.x * 5 - q.x, c.z + d.y * 5 - q.z); f(s.uDomeB.value, this.at[1]); f(s.uDomeA.value, this.at[0]); }
  strips(k) { // paint the next k strips of the map nobody is looking at yet
    const C = this.maps[2], r = this.r, P = this.pass, U = this.U; if (this.i === 0) { this.turn = (this.turn + 1) % 1024; P.u.uTurn.value = this.turn; this.cam = U.uCam.value.clone(); this.dr = U.uCloudDrift.value.clone(); this.here.set(this.cam.x + this.dr.x * 5, this.cam.y, this.cam.z + this.dr.y * 5); }
    // the whole map is of one moment, however long it takes to paint
    const cam = U.uCam.value.clone(), dr = U.uCloudDrift.value.clone(); U.uCam.value.copy(this.cam); U.uCloudDrift.value.copy(this.dr); P.u.tOld.value = this.maps[1].texture; P.u.uKeep.value = this.fresh ? 0 : .5; P.u.uShift.value.copy(this.here).sub(this.at[1]); const w = this.W / this.n; C.scissorTest = true; C.scissor.set(this.i * w, 0, w * k, this.H); const ac = r.autoClear; r.autoClear = false; P.render(r, C); r.autoClear = ac; C.scissorTest = false; U.uCam.value.copy(cam); U.uCloudDrift.value.copy(dr);
    this.i += k; if (this.i >= this.n) { this.i = 0; this.fresh = false; this.at[2].copy(this.here); this.maps.push(this.maps.shift()); this.at.push(this.at.shift()); }
  }
  // everything at once, when the hour or the weather jumps
  all() { this.i = 0; this.fresh = true; this.strips(this.n); for (let k = 0; k < 3; k++) this.strips(this.n); this.show(); }
  update(hurry) { if (this.U.uCum.value.x > 1.17 && !this.any) return; this.any = this.U.uCum.value.x <= 1.17 || this.i > 0; this.strips(Math.min(hurry ? 8 : 1, this.n - this.i)); this.show(); }
}
