import { COMMON } from './common.js';
// Single-scattering atmosphere (Rayleigh, Mie, ozone) with a cheap multiple-scattering term.
export const SKY_LUT = /* glsl */`
precision highp float; in vec2 vUv; out vec4 o;
uniform vec3 uSunDir; uniform vec3 uSunE; uniform float uMie; uniform vec3 uBase; uniform float uGrey;
const float RE=6360e3,RA=6440e3; const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6); const vec3 BO=vec3(.65e-6,1.88e-6,.085e-6);
float sph(vec3 p,vec3 d,float r){ float b=dot(p,d),c=dot(p,p)-r*r,h=b*b-c; return h<0.?-1.:-b+sqrt(h); }
vec3 dens(float h){ return vec3(exp(-h/8000.),exp(-h/1300.)*uMie,max(0.,1.-abs(h-25000.)/15000.)); }
vec3 ext(vec3 od){ return exp(-(BR*od.x+4.4e-6*od.y+BO*od.z)); }
vec3 toSun(vec3 p,vec3 s){
  float b=dot(p,s),c=dot(p,p)-RE*RE,h=b*b-c; float shade=1.;
  if(b<0.){ float m=sqrt(max(dot(p,p)-b*b,0.))-RE; shade=smoothstep(-9000.,2500.,m); if(shade<=0.) return vec3(0.); }
  float L=sph(p,s,RA); vec3 od=vec3(0.); for(int i=0;i<12;i++){ float t=(float(i)+.5)/12.; t*=t; float dt=L*2.*(float(i)+.5)/144.; od+=dens(max(length(p+s*L*t)-RE,0.))*dt; }
  return ext(od)*shade;
}
void main(){
  float v=vUv.y*2.-1., el=sign(v)*v*v*1.5707963, az=(vUv.x-.5/128.)/(127./128.)*3.14159265;
  vec3 s=vec3(0.,uSunDir.y,sqrt(1.-uSunDir.y*uSunDir.y)); vec3 d=vec3(sin(az)*cos(el),sin(max(el,-.012)),cos(az)*cos(el)); d=normalize(d);
  vec3 p=vec3(0.,RE+1000.,0.); float L=sph(p,d,RA); 
  float b=dot(p,d),c=dot(p,p)-RE*RE,h=b*b-c; if(b<0.&&h>0.) L=min(L,-b-sqrt(h));
  float mu=dot(d,s),pr=.0597*(1.+mu*mu),g=.78,pm=.1194*(1.-g*g)*(1.+mu*mu)/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
  vec3 od=vec3(0.),acc=vec3(0.); const int N=40;
  for(int i=0;i<N;i++){ float a=float(i)/float(N),e=float(i+1)/float(N); a*=a;e*=e; float dt=(e-a)*L; vec3 q=p+d*(a+e)*.5*L; float hh=max(length(q)-RE,0.);
    vec3 dn=dens(hh); od+=dn*dt*.5; vec3 T=ext(od),S=toSun(q,s); od+=dn*dt*.5;
    float up=dot(q/length(q),s); vec3 ms=vec3(.055,.062,.075)*smoothstep(-.18,.35,up)*(.35+.65*S);
    acc+=T*dt*(BR*dn.x*(S*pr+ms)+4e-6*dn.y*(S*pm+ms)); }
  vec3 sk=acc*uSunE+uBase*(.6+.8*exp(-max(d.y,0.)*5.)); float lum=dot(sk,vec3(.25,.55,.20)),top=uSunE.x*.034+uBase.y; lum=lum/(1.+lum/max(top,1e-5)*.55)*1.12; // under a closed sky everything drifts to an even grey
  o=vec4(mix(sk,lum*vec3(.94,.99,1.05),uGrey),1.);
}`;
export const SKY_FN = /* glsl */`
uniform vec3 uCloudSun,uCloudAmb; uniform vec4 uCloud; // coverage alto, cirrus, cumulus, brightness
uniform vec3 uDisc; uniform mat3 uStarM; uniform float uMoon;
float nT(vec2 p){ return texture(tNoise,p).r; }
float alto(vec2 p){ // mackerel sky, metres
  vec2 w=vec2(texture(tNoise,p*2.1e-5).g,texture(tNoise,p*2.1e-5+.5).g)-.5; vec2 q=p+w*2600.;
  float big=texture(tNoise,q*1.0e-5+.13).r*.62+texture(tNoise,q*3.1e-5).g*.38;
  vec2 e=q+(vec2(texture(tNoise,q*3.1e-4).r,texture(tNoise,q*3.1e-4+.31).r)-.5)*560.; float cell=texture(tNoise,e*vec2(1.0e-4,.72e-4)).b, fine=texture(tNoise,q*5.3e-4).r,ff=texture(tNoise,q*1.9e-3).g;
  float x=(big-(1.-uCloud.x))*2.5+(cell-.5)*.72+(fine-.5)*.50+(ff-.5)*.22; return x<=0.?0.:x/(1.+x*.35);
}
float cirr(vec2 p){ vec2 w=vec2(nT(p*1.1e-5),nT(p*1.1e-5+.4))-.5; mat2 R=mat2(-0.944,0.314,-0.314,-0.944); vec2 v=vec2(nT(p*4.7e-5+.2),nT(p*4.7e-5+.6))-.5,q=R*(p+w*7000.+v*3800.);
  float a=texture(tNoise,q*vec2(1.7e-5,3.2e-5)).r,b=texture(tNoise,q*vec2(5.2e-5,1.25e-4)).g*.8+texture(tNoise,q*vec2(1.6e-4,3.1e-4)+.3).r*.2,m=texture(tNoise,p*7.e-6+.7).g; float x=sat((a*.75+b*.42+m*.8-1.32+uCloud.y)*1.35); return x*x*(1.6-.6*x); }
vec3 starField(vec3 d){
  vec3 e=uStarM*d; vec3 c=vec3(0.);
  vec3 gp=vec3(-.8677,-.1981,.4560), gc=vec3(-.0548,-.8734,-.4839); // galactic pole / centre, equatorial frame
  float lat=dot(e,gp),l=dot(e,gc); vec3 gz=cross(gp,gc); vec2 u=vec2(atan(dot(e,gz),l),asin(clamp(lat,-1.,1.)));
  float bulge=exp(-u.x*u.x*1.6), w=.11+.12*bulge; float n=texture(tNoise,u*vec2(.35,.75)).r*.5+texture(tNoise,u*vec2(1.1,2.1)).g*.3+texture(tNoise,u*vec2(4.,5.)).r*.2;
  float band=exp(-u.y*u.y/(w*w))*(.32+1.25*bulge+.2*cos(u.x+1.6)); 
  float dust=smoothstep(.40,.70,texture(tNoise,u*vec2(.55,1.6)+.21).g*.65+texture(tNoise,u*vec2(1.9,4.)).r*.35)*exp(-pow((u.y-.02)/(w*.55),2.));
  c+=mix(vec3(.62,.74,1.),vec3(1.,.86,.72),bulge)*band*(.08+n*n*n*4.6)*(1.-.95*dust)*.0120;
  for(int k=0;k<2;k++){ float s=k==0?150.:260.; vec3 a=abs(e); vec2 q; float f; if(a.x>a.y&&a.x>a.z){q=e.yz/a.x;f=sign(e.x);} else if(a.y>a.z){q=e.xz/a.y;f=2.*sign(e.y);} else {q=e.xy/a.z;f=3.*sign(e.z);}
    q=(q+f*7.)*s; vec2 i=floor(q),r=hash22(i+f*31.); float dd=length(fract(q)-.15-.7*r),m=hash12(i*1.7+f*11.+float(k)*5.); 
    float th=k==0?.945:.78-band*.55; float b=pow(sat((m-th)/(1.-th)),k==0?9.:7.)*(k==0?.9:.12);
    float tw=.8+.2*sin(uTime*(2.+5.*r.x)+r.y*40.); vec3 tint=mix(vec3(1.,.78,.58),vec3(.65,.80,1.),r.y);
    c+=tint*b*tw*exp(-dd*dd*(k==0?34.:34.))*.30; }
  return c;
}
uniform sampler2D tDome;
#ifdef TWO_DOMES
uniform sampler2D tDomeA; uniform float uDomeK; uniform vec2 uDomeA;
#endif
uniform vec2 uDomeB;
vec4 domeAt(sampler2D t,vec3 d,vec2 s){ vec3 e=normalize(vec3(d.xz*((uCum.z+260.)/max(d.y,.02))+s,uCum.z+260.)).xzy; return textureLod(t,vec2(atan(e.x,e.z)/6.2831853+.5,pow(asin(clamp(e.y,0.,1.))/1.5707963,.6667)),0.); } // carried along by the wind since it was painted
vec4 dome(vec3 d){ vec4 b=domeAt(tDome,d,uDomeB);
#ifdef TWO_DOMES
  b=mix(domeAt(tDomeA,d,uDomeA),b,uDomeK);
#endif
  return b; }
vec3 skyAt(vec3 d){
  vec3 col=skyCol(d); float mu=dot(d,uSunDir);
  float hz=smoothstep(-.01,.10,d.y);
  if(uNight>.01) col+=starField(d)*uNight*smoothstep(0.,.25,d.y+.02);
  // disc
  float disc=smoothstep(.999972,.999984,mu); vec3 D=uDisc*disc;
  if(uMoon>.5){ vec3 mx=normalize(cross(uSunDir,vec3(0,1,0))),my=cross(mx,uSunDir); vec2 q=vec2(dot(d,mx),dot(d,my))/.0115; float r=dot(q,q);
    D=vec3(0.); if(r<1.&&mu>0.){ vec3 n=vec3(q,sqrt(1.-r)); float mar=smoothstep(.42,.62,texture(tNoise,q*.16+.33).r); D=uDisc*(.55+.45*n.z)*(1.-.5*mar)*smoothstep(1.,.9,r); } }
  col+=D*hz;
  if(d.y>.004){
    // clouds live on shells above us; march a few taps toward the sun for self shadowing
    float k=1./(d.y+.055*exp(-d.y*7.)); vec2 wind=uCloudDrift;
    vec2 S=normalize(uSunDir.xz); float fade=smoothstep(.012,.13,d.y);
    vec2 pc=d.xz*k*7600.+wind*14.; float c1=cirr(pc)*fade;
    vec3 warm=mix(uCloudSun,skyCol(normalize(vec3(d.x,.09,d.z))),.25);
    float fw=phaseHG(mu,.55)*3.+.55;
    col=mix(col,(warm*fw*.8+uCloudAmb*.8)*uCloud.w,c1*.62*(.4+.6*fade));
    vec2 pa=d.xz*k*3300.+uCam.xz+wind*9.; float a=alto(pa);
    if(a>.001){ float od=0.; float st=170.+260.*uLowSun; for(int i=1;i<=4;i++) od+=alto(pa+S*st*float(i))*(1.-.12*float(i));
      float light=exp(-od*mix(.62,.60,uLowSun)-a*.35), thin=1.-a; float silver=phaseHG(mu,.82)*(thin*thin*3.+.25);
      vec3 cs=mix(uCloudSun,uCloudSun*mix(vec3(.50,.52,1.15),vec3(1.),smoothstep(-.2,.92,mu)),uLowSun); vec3 cc=cs*(light*(.85+.35*fw)+silver*.9)+uCloudAmb*(.62+.45*thin);
      float al=1.-exp(-a*a*5.-a*1.1); col=mix(col,mix(skyCol(normalize(vec3(d.x,.04,d.z))),cc*uCloud.w,smoothstep(.0,.20,d.y)),al*fade); }
  }
  if(d.y>.004&&uCum.w>0.){ // the grey deck of an overcast day: one sheet with darker rolls under it, closing from the thickest parts outwards
    vec2 q=uCam.xz+d.xz/(d.y+.05)*900.+uCloudDrift*4.; vec2 w=(vec2(texture(tNoise,q*7.e-5).r,texture(tNoise,q*7.e-5+.5).r)-.5)*1500.; float a=texture(tNoise,(q+w)*vec2(1.2e-4,.8e-4)).g,b=texture(tNoise,(q+w*.5)*3.1e-4).r,c=texture(tNoise,(q+w*.3)*9.e-4).g,n=a*.55+b*.30+c*.15;
    float al=smoothstep(0.,.22,n-1.+uCum.w*1.42)*.985; float br=mix(.52,1.42,smoothstep(.30,.72,n)); vec3 g=skyCol(normalize(vec3(d.x,max(d.y,.30),d.z))); vec3 cc=g*br*(1.+.35*phaseHG(mu,.6)*(1.-uNight))*mix(1.12,.92,d.y);
    col=mix(col,mix(skyCol(normalize(vec3(d.x,.04,d.z))),cc,smoothstep(.0,.16,d.y)),al*smoothstep(.0,.09,d.y)); }
  if(d.y>.004&&uCum.x<1.18){ // cumulus, from the painted dome (clouds.js): r sunlight, g skylight, b how much air is in front, a opacity
    vec4 c=dome(d); if(c.a>.002){ float fade=smoothstep(.012,.075,d.y)*(1.-.5*uCum.w); vec3 cs=mix(uCloudSun,uCloudSun*mix(vec3(.62,.62,1.05),vec3(1.),smoothstep(-.5,.8,mu)),uLowSun),cc=(cs*c.r*.62+uCloudAmb*c.g*.95)*uCloud.w; vec3 air=skyCol(normalize(vec3(d.x,.05,d.z))); col=col*(1.-c.a*fade)+(cc*(1.-c.b/c.a)+air*c.b)*fade; } }
  // low haze joins sky and land
  vec3 h=skyCol(normalize(vec3(d.x,.035,d.z)))*uFogTint; col=mix(h,col,smoothstep(-.012,.075,d.y)*.85+.15);
  return col;
}`;
export const SKY_FRAG = '#define TWO_DOMES\n' + COMMON + SKY_FN + 'in vec3 vDir; out vec4 o; void main(){ o=vec4(skyAt(normalize(vDir)),1.); }';
