// Camera-centred nested grids ("geometry clipmap"): metres of detail underfoot, 37 km to the horizon, one draw per ring.
import * as THREE from 'three';
import { COMMON, GROUND } from './glsl/common.js';
import { PONDS } from './height.js';
const G = 192, CELL = 1.25, LEVELS = 9;
export function makeTerrain(U) {
  const group = new THREE.Group(), pos = new Float32Array((G + 1) * (G + 1) * 3);
  for (let j = 0, k = 0; j <= G; j++) for (let i = 0; i <= G; i++) { pos[k++] = i; pos[k++] = 0; pos[k++] = j; }
  const pa = new THREE.BufferAttribute(pos, 3), sphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
  const grid = (hx, hz) => { const ix = [], q = G / 4; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { if (hx !== null && i >= q + hx && i < 3 * q + hx && j >= q + hz && j < 3 * q + hz) continue; const a = j * (G + 1) + i, b = a + 1, c = a + G + 1, d = c + 1; (i + j) & 1 ? ix.push(a, c, b, b, c, d) : ix.push(a, c, d, a, d, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1)); g.boundingSphere = sphere; return g; };
  const full = grid(null), holes = {}; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) holes[a + ',' + b] = grid(a, b);
  const levels = [];
  for (let l = 0; l < LEVELS; l++) {
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uGrid: { value: new THREE.Vector3(0, 0, CELL * 2 ** l) } }, vertexShader: VERT, fragmentShader: FRAG });
    const mesh = new THREE.Mesh(l ? holes['0,0'] : full, m); mesh.frustumCulled = false; mesh.renderOrder = 5 + l; group.add(mesh); levels.push(mesh);
  }
  group.update = cam => {
    let px = 0, pz = 0;
    levels.forEach((m, l) => { const c = CELL * 2 ** l, s = 2 * c, x = Math.round(cam.x / s) * s, z = Math.round(cam.z / s) * s; m.material.uniforms.uGrid.value.set(x, z, c); if (l) m.geometry = holes[Math.round((px - x) / c) + ',' + Math.round((pz - z) / c)] || holes['0,0']; px = x; pz = z; });
  };
  return group;
}
const VERT = COMMON + /* glsl */`
uniform vec3 uGrid; out vec3 vP; out float vShell;
void main(){
  vec2 ij=position.xz,d=(ij-${G / 2}.)/${G / 2}.; float a=sat((max(abs(d.x),abs(d.y))-.72)/.22);
  ij-=fract(ij*.5)*2.*a; vec2 p=(ij-${G / 2}.)*uGrid.z+uGrid.xy;
  float h=groundH(p); vShell=0.;
  float e=edge(p); if(e>2350.){ // past the drawn trees the forest itself becomes the surface
    float w=smoothstep(2350.,2620.,e), c=e<7600.?texture(tSatMid,p/(2.*MID_H)+.5).a*31.9:texture(tSatFar,p/(2.*FAR_H)+.5).a*11.;
    vShell=w; h+=w*c*(.75+.5*texture(tNoise,p*.0021).r); }
  vP=vec3(p.x,h-curve(p),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`;
const FRAG = COMMON + GROUND + /* glsl */`
in vec3 vP; in float vShell; layout(location=0) out vec4 o;
void main(){
  vec2 p=vP.xz; float d=distance(vP,uCam),e=edge(p); vec3 n=groundN(p); vec3 P=vP; P.y+=curve(p);
  float wm=wMid(p); vec3 sf=satFar(p); vec3 s=mix(sf,satMid(p),wm);
  vec3 cv=cover(p); float wn=wNear(p);
  float can=mix(texture(tSatFar,p/(2.*FAR_H)+.5).a*9.,texture(tSatMid,p/(2.*MID_H)+.5).a*31.9,wm); float forest=smoothstep(1.5,5.,can);
  // satellite reflectance, nudged toward a clear-day eye
  vec3 alb=s*.355*1.12; float lum=dot(alb,vec3(.3,.6,.1)); alb=mix(vec3(lum),alb,.92); alb.g*=1.06;
  float ao=1.;
  if(forest>0.&&vShell>0.){ // crowns: cellular bumps and tonal variety
    float lod=1.-smoothstep(3500.,15000.,d); vec2 q=p*.0085; float a=texture(tNoise,q).b,b=texture(tNoise,q*2.7+.3).b,k=1.8;
    vec2 dn=vec2(texture(tNoise,q+vec2(.004,0)).b-a,texture(tNoise,q+vec2(0,.004)).b-a)*5.+vec2(texture(tNoise,q*2.7+.3+vec2(.004,0)).b-b,texture(tNoise,q*2.7+.3+vec2(0,.004)).b-b)*3.;
    n=normalize(n-vec3(dn.x,0.,dn.y)*forest*vShell*k*(.25+.75*lod)); float t=a*.6+b*.4; ao=mix(1.,.45+.9*t,forest*vShell*(.35+.65*lod));
    alb=mix(alb,alb*mix(vec3(.8,.95,.85),vec3(1.45,1.25,.85),texture(tNoise,p*.0016+.2).g),forest*vShell);
  }
  alb*=mix(1.,.38,forest*(1.-vShell)*(1.-wn));
  if(wn>0.){
    float dry; vec3 g=meadow(p,dry); float satL=dot(s,vec3(.33)); vec3 st=s/max(satL,.02);
    g*=mix(vec3(1.),clamp(st/vec3(1.05,1.25,.70),.6,1.5),.45)*(.82+.5*sat(satL*1.6));
    float fl=smoothstep(1.,5.,cv.r+(texture(tNoise,p*.045).r-.5)*2.4); vec3 litter=mix(vec3(.050,.040,.022),vec3(.115,.078,.042),texture(tNoise,p*.31).g); float l1=texture(tNoise,mat2(.8,.6,-.6,.8)*p*.53).r,l2=texture(tNoise,mat2(.5,-.87,.87,.5)*p*.77+.2).g; litter=mix(litter,mix(litter*(.35+1.3*l1),mix(vec3(.21,.125,.055),vec3(.15,.13,.07),l1),smoothstep(.40,.85,l2)*.6),1.-smoothstep(10.,45.,d)); litter=mix(litter,vec3(.045,.070,.022),smoothstep(.5,.7,texture(tNoise,p*.06).g)*.7);
    float so=smoothstep(.22,.62,cv.g+(texture(tNoise,p*.19).r-.5)*.34+(texture(tNoise,p*.41).g-.5)*.25); vec3 soil=soilCol(p);
    float fade=1.-smoothstep(25.,90.,d); float f1=texture(tNoise,p*.27).r,f2=texture(tNoise,mat2(.8,.6,-.6,.8)*p*.71).g;
    vec3 near_=mix(mix(g*mix(1.,.62+.75*f2,fade),litter,fl),soil*mix(1.,.7+.6*f1,fade),so);
    float cut=smoothstep(.80,.70,n.y)*(1.-fl); near_=mix(near_,soilCol(p*1.7)*.8,cut*.8); ${PONDS.map(P => `near_*=mix(1.,.42,(1.-smoothstep(.05,.42,P.y-${P.y.toFixed(2)}))*(1.-smoothstep(13.,16.,distance(p,vec2(${P.x.toFixed(2)},${P.z.toFixed(2)})))));`).join(' ')} if(e<511.) near_*=1.-.74*texture(tPath,p/1024.+.5).g; // wet mud

    alb=mix(alb,near_,wn); ao*=mix(1.,.34,smoothstep(1.5,6.,textureLod(tCover,p/(2.*NEAR_H)+.5,1.6).r*31.9)*wn);
    vec2 bn=vec2(texture(tNoise,p*.27+vec2(.003,0.)).r-f1,texture(tNoise,p*.27+vec2(0.,.003)).r-f1)*mix(2.,4.5,so);
    n=normalize(n-vec3(bn.x,0.,bn.y)*fade*wn);
  }
  float vis=sunVis(P+vec3(0.,vShell*3.,0.),n); float nl=max(dot(n,uSunDir),0.);
  vec3 v=normalize(uCam-vP); float rough=forest*vShell; nl=mix(nl,sat(dot(n,uSunDir)*.75+.25)*.9,rough);
  vec3 col=alb*(uSunCol*nl*vis+ambient(n)*ao);
  float back=pow(sat(dot(-v,uSunDir)),4.); col+=alb*uSunCol*vis*back*.35*(1.-rough)*wn*sat(nl*4.); // grass glows against the light
  o=vec4(aerial(col,vP),1.);
}`;
