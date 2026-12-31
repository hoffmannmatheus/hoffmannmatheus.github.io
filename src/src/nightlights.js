// Vagalumes (fireflies) around the walker and a few warm windows far down the valley.
import * as THREE from 'three';
import { COMMON } from './glsl/common.js';
import { rng } from './leaves.js';
import { HOMES } from './height.js';
export function makeNightLights(U, land, lamps, homes) {
  const r = rng(12), P = [], K = []; for (let i = 0; i < 150; i++) { P.push(r() * 70, r(), r() * 70); K.push(0, r(), r()); }
  for (const [x, z] of HOMES) { homes.push([x, z]); P.push(x, land.heightAt(x, z) + 3 + r() * 3, z); K.push(1, r(), r()); }
  for (const p of lamps.lamps || []) { P.push(...p); K.push(2, r(), r()); } for (const p of lamps.poles || []) { P.push(...p); K.push(3, 1, 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: COMMON + `in vec3 aK; uniform float uPx; out vec3 vC;
    void main(){ vec3 w=position; float px; if(aK.x<.5){ vec2 b=position.xz+vec2(sin(uTime*.21+aK.y*40.),cos(uTime*.17+aK.z*40.))*2.5; b+=floor((uCam.xz-b)/70.+.5)*70.; float c=cover(b).r; w=vec3(b.x,groundH(b)+.35+position.y*2.2+.35*sin(uTime*.6+aK.y*20.),b.y); float t=fract(uTime*(.16+.10*aK.z)+aK.y*7.),f=smoothstep(0.,.06,t)*smoothstep(.34,.10,t); float d=distance(w,uCam); vC=vec3(.55,1.,.16)*f*3.2*(1.-smoothstep(24.,34.,d))*smoothstep(.8,2.,d)*(c<9.?1.:.4); px=clamp(58./d,2.6,11.); }
      else { w.y-=curve(w.xz); float d=distance(w,uCam); vC=mix(vec3(1.,.62,.26),vec3(1.,.82,.58),aK.y)*(.10+.22*aK.z)*exp(-d*.00009)*(.9+.1*sin(uTime*3.+aK.y*60.)); px=2.6+2.*aK.z; if(aK.x>1.5){ vC*=vec3(1.,.50,.20)*(1.3+1.6*smoothstep(3500.,700.,d))*(aK.x>2.5?1.6:smoothstep(25.,220.,d)); px=aK.x>2.5?clamp(3200./d,6.,60.):clamp(1400./d,3.6,9.); } }
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vC*=smoothstep(.1,.8,uNight); gl_PointSize=px*uPx*1.4; }`, fragmentShader: 'precision highp float; in vec3 vC; layout(location=0) out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); o=vec4(vC*(exp(-r*16.)+.12*exp(-r*3.))*max(0.,1.-r),1.); }' }));
  m.frustumCulled = false; m.renderOrder = 95; return m;
}
