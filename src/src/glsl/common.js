// GLSL shared by every material: terrain sampling, shadows, lighting, aerial perspective.
export const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
uniform sampler2D tNear,tMid,tFar,tNorN,tNorM,tNorF,tCover,tSatMid,tSatFar,tNoise,tPath,tSky,tShN,tShM;
uniform sampler2DShadow tSun;
uniform mat4 uSunVP;
uniform vec3 uCam,uSunDir,uSunCol,uAmbSky,uAmbGnd,uAmbGlow,uFogTint;
uniform vec4 uMist;            // density, base height, falloff height, glow
uniform float uTime,uHaze,uSunR,uNight,uLowSun;
uniform vec4 uCum; // cumulus: threshold, how dark their shadows are, height of their base, how closed the grey deck is
uniform vec2 uWind,uDrift,uCloudDrift; // wind now, and how far it has carried the gusts and the clouds
const float NEAR_H=1536., MID_H=8192., FAR_H=46080.;
float sat(float x){return clamp(x,0.,1.);}
vec3 sat(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float edge(vec2 p){return max(abs(p.x),abs(p.y));}
vec2 hash22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float hNear(vec2 p){
  vec2 g=clamp((p+NEAR_H)/3.,vec2(1.),vec2(1022.999)),c=floor(g),f=g-c-.5;
  vec2 a=.5*(.5-f)*(.5-f),b=.75-f*f,d=.5*(.5+f)*(.5+f); ivec2 i=ivec2(c);
  #define TF(x,y) texelFetch(tNear,i+ivec2(x,y),0).r
  return a.y*(a.x*TF(-1,-1)+b.x*TF(0,-1)+d.x*TF(1,-1))+b.y*(a.x*TF(-1,0)+b.x*TF(0,0)+d.x*TF(1,0))+d.y*(a.x*TF(-1,1)+b.x*TF(0,1)+d.x*TF(1,1));
}
float hBil(sampler2D t,vec2 p,float half_){
  vec2 g=clamp((p+half_)/(2.*half_)*1024.-.5,vec2(0.),vec2(1022.999)); ivec2 i=ivec2(g); vec2 f=fract(g);
  return mix(mix(texelFetch(t,i,0).r,texelFetch(t,i+ivec2(1,0),0).r,f.x),mix(texelFetch(t,i+ivec2(0,1),0).r,texelFetch(t,i+ivec2(1,1),0).r,f.x),f.y);
}
float wNear(vec2 p){return 1.-smoothstep(1300.,1500.,edge(p));}
float wMid(vec2 p){return 1.-smoothstep(7200.,8100.,edge(p));}
float groundH(vec2 p){
  float e=edge(p);
  if(e<1300.) return hNear(p);
  if(e<1500.) return mix(hBil(tMid,p,MID_H),hNear(p),wNear(p));
  if(e<7200.) return hBil(tMid,p,MID_H);
  if(e<8100.) return mix(hBil(tFar,p,FAR_H),hBil(tMid,p,MID_H),wMid(p));
  return hBil(tFar,p,FAR_H);
}
vec3 groundN(vec2 p){
  float e=edge(p); vec3 f=texture(tNorF,p/(2.*FAR_H)+.5).xyz,m=texture(tNorM,p/(2.*MID_H)+.5).xyz,n=texture(tNorN,p/(2.*NEAR_H)+.5).xyz;
  return normalize(mix(mix(f,m,wMid(p)),n,wNear(p)));
}
vec3 cover(vec2 p){ vec3 c=texture(tCover,p/(2.*NEAR_H)+.5).rgb*vec3(31.9,1.,1.); if(edge(p)<511.) c.g=max(c.g,texture(tPath,p/1024.+.5).r); return c; } // canopy m, soil, road
float curve(vec2 p){ vec2 d=p-uCam.xz; return dot(d,d)*6.83e-8; }                 // earth curvature + refraction
vec2 skyUV(vec3 d){
  float el=asin(clamp(d.y,-1.,1.)); float v=.5+.5*sign(el)*sqrt(abs(el)/1.5707963);
  float a=acos(clamp(dot(normalize(d.xz+1e-6),normalize(uSunDir.xz)),-1.,1.))/3.14159265;
  return vec2(a*(127./128.)+.5/128.,v);
}
vec3 skyCol(vec3 d){ return texture(tSky,skyUV(d)).rgb; }
// height below which a point is in shadow -> soft visibility. .r terrain only, .g terrain + canopy
float softVis(float y,float sh,float soft){ return smoothstep(-soft,soft,y-sh); }
float cumF(vec2 p){ vec2 q=p+(vec2(textureLod(tNoise,p*6.1e-5+.3,3.).r,textureLod(tNoise,p*6.1e-5+.8,3.).r)-.5)*1900.; return textureLod(tNoise,q*7.0e-5,3.).g*.85+textureLod(tNoise,q*1.45e-4+.3,3.).r*.40+textureLod(tNoise,q*1.0e-4+.2,3.).b*.10; } // where the low clouds are, metres
float cloudShade(vec2 p){ if(uCum.y<=0.) return 1.; return 1.-uCum.y*smoothstep(-.03,.15,cumF(p+uSunDir.xz*(uCum.z/max(uSunDir.y,.16))+uCloudDrift*5.)-uCum.x); }
float terrainVis(vec3 p,float canopyW){
  float e=edge(p.xz); vec2 m=texture(tShM,p.xz/(2.*MID_H)+.5).rg; float soft=mix(1.2,5.,1.-uLowSun);
  float v=softVis(p.y,mix(m.r,m.g,canopyW),8.);
  if(e<1500.){ vec2 n=texture(tShN,p.xz/(2.*NEAR_H)+.5).rg; v=mix(v,softVis(p.y,n.r,2.)*mix(1.,softVis(p.y,n.g,soft*.6),canopyW),wNear(p.xz)); }
  return mix(1.,v,wMid(p.xz))*cloudShade(p.xz);
}
float sunMap(vec3 p,vec3 n,float px){
  vec4 q=uSunVP*vec4(p+n*.06,1.); vec3 c=q.xyz*.5+.5;
  if(any(greaterThan(abs(c-.5),vec3(.495)))) return 1.;
  float s=0.,r=hash12(p.xz*317.3+p.y*91.7)*6.283; mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r));
  const vec2 K[6]=vec2[6](vec2(-.33,.94),vec2(.87,.4),vec2(.45,-.85),vec2(-.86,-.45),vec2(.1,.25),vec2(-.2,-.35));
  for(int i=0;i<6;i++) s+=texture(tSun,vec3(c.xy+R*K[i]*uSunR,c.z-.0006));
  float ed=smoothstep(.40,.49,max(abs(c.x-.5),abs(c.y-.5))); return mix(s/6.,1.,ed);
}
float nearW(vec3 p){ return 1.-smoothstep(38.,52.,distance(p,uCam)); }
float sunVis(vec3 p,vec3 n){
  float w=nearW(p); float v=terrainVis(p,mix(1.,uLowSun,w));
  if(w>0.) v*=mix(1.,sunMap(p,n,1.),w);
  return v;
}
vec3 ambient(vec3 n){
  vec3 s=normalize(vec3(uSunDir.x,.15,uSunDir.z));
  return mix(uAmbGnd,uAmbSky,n.y*.5+.5)+uAmbGlow*(dot(n,s)*.5+.5)*(dot(n,s)*.5+.5);
}
float phaseHG(float c,float g){ return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0796; }
// aerial perspective: distance turns things into horizon sky, blue first; plus a low mist layer
vec3 aerial(vec3 col,vec3 p){
  vec3 v=p-uCam; float d=length(v); v/=max(d,1e-3);
  float hAvg=max(.5*(p.y+uCam.y),-300.);
  float od=d*exp(-hAvg/2600.)*uHaze;
  vec3 T=exp(-od*vec3(.9e-5,1.65e-5,3.2e-5)-od*2.7e-5);
  float k=v.y/uMist.z, mist=uMist.x*exp(-max(uCam.y-uMist.y,-40.)/uMist.z)*(abs(k)<1e-5?d:(1.-exp(-k*d))/k);
  float nz=texture(tNoise,p.xz*.00035+uTime*vec2(.0006,.0002)).r; mist*=.55+.9*nz;
  float Tm=exp(-max(mist,0.));
  vec3 h=normalize(vec3(v.x,max(v.y,.0)+.035,v.z)); vec3 L=skyCol(h)*uFogTint;
  float mu=dot(v,uSunDir); vec3 Lm=L*1.02+uSunCol*uMist.w*phaseHG(mu,.72);
  return (col*T+L*(1.-T))*Tm+Lm*(1.-Tm);
}
vec3 gust(vec2 p){ // x,z sway and strength 0..1
  float g=texture(tNoise,p*.0045-uDrift*.011).g, s=texture(tNoise,p*.021-uDrift*.03).r;
  float a=.25+.9*g*g+.25*s; return vec3(normalize(uWind)*a,a);
}
`;
// ground colour, used by the terrain and by the grass blades growing on it so they always match
export const GROUND = /* glsl */`
vec3 satMid(vec2 p){ vec3 s=texture(tSatMid,p/(2.*MID_H)+.5).rgb; return s*sqrt(s); }
vec3 satFar(vec2 p){ vec3 s=texture(tSatFar,p/(2.*FAR_H)+.5).rgb; return s*sqrt(s); }
vec3 meadow(vec2 p,out float dry){
  float a=texture(tNoise,p*.0031).r,b=texture(tNoise,p*.019+.37).g,c=texture(tNoise,p*.11).r;
  dry=sat((a*.75+b*.6+c*.35-.70)*1.7);
  vec3 g=mix(vec3(.062,.108,.024),vec3(.112,.142,.038),b);
  vec3 o=mix(vec3(.205,.160,.062),vec3(.265,.205,.090),c);
  return mix(g,o,dry*.78);
}
vec3 soilCol(vec2 p){ float c=texture(tNoise,p*.23).g,b=texture(tNoise,p*.031).r; return mix(vec3(.105,.062,.040),vec3(.245,.165,.112),c*.6+b*.4); }
`;
