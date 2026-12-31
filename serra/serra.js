/* includes three.js (MIT) https://threejs.org/license */
var Xu=0,Dc=1,Yu=2;var Dr=1,Ku=2,Gs=3,Vn=0,Mi=1,oe=2,cs=0,Ws=1,hs=2,zc=3,Fc=4,vo=5;var us=100,Zu=101,$u=102,Ju=103,Qu=104,ju=200,zr=201,tf=202,ef=203,Uc=204,kc=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,Ha=0,Va=1,Ga=2,Us=3,Wa=4,qa=5,Xa=6,Ya=7,Oc=0,ff=1,df=2,pn=0,Bc=1,Hc=2,Vc=3,Gc=4,Wc=5,qc=6,Xc=7;var Yc=300,Rn=301,Gn=302,Fr=303,Ur=304,Zi=1e3,ln=1001,Ka=1002,He=1003,yo=1004;var Kc=1005;var Re=1006,pf=1007;var oi=1008;var Ni=1009,Zc=1010,$c=1011,qs=1012,_o=1013,bi=1014,Ti=1015,Xe=1016,Mo=1017,bo=1018,fs=1020,Jc=35902,Qc=35899,jc=1021,th=1022,ei=1023,hn=1026,mn=1027,kr=1028,So=1029,Wn=1030,wo=1031;var Eo=1033,Or=33776,Br=33777,Hr=33778,Vr=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Po=36196,Io=37492,Lo=37496,No=37488,Do=37489,Gr=37490,zo=37491,Fo=37808,Uo=37809,ko=37810,Oo=37811,Bo=37812,Ho=37813,Vo=37814,Go=37815,Wo=37816,qo=37817,Xo=37818,Yo=37819,Ko=37820,Zo=37821,$o=36492,Jo=36494,Qo=36495,jo=36283,tl=36284,Wr=36285,el=36286;var dr=2300,Za=2301,Oa=2302,Ac=2303,Rc=2400,Cc=2401,Pc=2402;var mf=3200;var eh=0,gf=1,Cn="",yi="srgb",as="srgb-linear",pr="linear",Ae="srgb";var Ba=7680;var xf=519,vf=512,yf=513,_f=514,qr=515,Mf=516,bf=517,ih=518,nh=519,Sf=35044,ds=35048;var te="300 es",zi=2e3,mr=2001;function Np(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Dp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dp.Float16Array=Float16Array);function zp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function gr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wf(){let r=gr("canvas");return r.style.display="block",r}var _u={},ks=null;function sh(...r){let t="THREE."+r.shift();ks?ks("log",t,...r):console.log(t,...r)}function Ef(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Zt(...r){r=Ef(r);let t="THREE."+r.shift();if(ks)ks("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Kt(...r){r=Ef(r);let t="THREE."+r.shift();if(ks)ks("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function cn(...r){let t=r.join(" ");t in _u||(_u[t]=!0,Zt(...r))}function Tf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Af={[Ha]:Ha,[Ga]:Xa,[Wa]:Wa,[Us]:qa,[Va]:Va,[Xa]:Ga,[Ya]:Ya,[qa]:Us},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,$a=180/Math.PI;function Xr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[r&255]+hi[r>>8&255]+hi[r>>16&255]+hi[r>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function de(r,t,e){return Math.max(t,Math.min(e,r))}function Fp(r,t){return(r%t+t)%t}function rc(r,t,e){return(1-e)*r+e*t}function il(r){return Math.pow(2,Math.floor(Math.log2(r)))}function rh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function kp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=s[a+0],u=s[a+1],g=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*y;p<0&&(f=-f,u=-u,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+f*o,c=c*m+u*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+g*o,d=d*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],f=s[a+1],u=s[a+2],g=s[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),f=l(i/2),u=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-n)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-n)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new K,Mu=new ri,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],y=n[0],p=n[3],m=n[6],v=n[1],b=n[4],M=n[7],S=n[2],_=n[5],x=n[8];return s[0]=a*y+o*v+l*S,s[3]=a*p+o*b+l*_,s[6]=a*m+o*M+l*x,s[1]=c*y+h*v+d*S,s[4]=c*p+h*b+d*_,s[7]=c*m+h*M+d*x,s[2]=f*y+u*v+g*S,s[5]=f*p+u*b+g*_,s[8]=f*m+u*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,g=e*d+i*f+n*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(n*c-h*i)*y,t[2]=(o*i-n*a)*y,t[3]=f*y,t[4]=(h*e-n*l)*y,t[5]=(n*s-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Qt,bu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let r={enabled:!0,workingColorSpace:as,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ae&&(n.r=En(n.r),n.g=En(n.g),n.b=En(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cn?pr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[as]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),r}var ge=Op();function En(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=gr("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=En(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(En(e[i]/255)*255):e[i]=En(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(lc(n[a].image)):s.push(lc(n[a]))}else s=lc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function lc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Hp=0,cc=new K,ai=class r extends un{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=ln,n=ln,s=Re,a=oi,o=ei,l=Ni,c=r.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Xr(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Yc;ai.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,S=(m+1)/2,_=(h+f)/4,x=(d+y)/4,w=(g+p)/4;return b>M&&b>S?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=_/i,s=x/i):M>S?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=_/n,s=w/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=x/s,n=w/s),this.set(i,n,s,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ai({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vr=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},yr=class extends Ie{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new vr(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Ce=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,c,h,d,f,u,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,f,u,g,y,p)}set(t,e,i,n,s,a,o,l,c,h,d,f,u,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f+y*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Gp)}lookAt(t,e,i){let n=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Nn.crossVectors(i,Ci),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Nn.crossVectors(i,Ci)),Nn.normalize(),fa.crossVectors(Ci,Nn),n[0]=Nn.x,n[4]=fa.x,n[8]=Ci.x,n[1]=Nn.y,n[5]=fa.y,n[9]=Ci.y,n[2]=Nn.z,n[6]=fa.z,n[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],y=i[6],p=i[10],m=i[14],v=i[3],b=i[7],M=i[11],S=i[15],_=n[0],x=n[4],w=n[8],E=n[12],T=n[1],N=n[5],U=n[9],A=n[13],F=n[2],B=n[6],I=n[10],C=n[14],k=n[3],V=n[7],D=n[11],O=n[15];return s[0]=a*_+o*T+l*F+c*k,s[4]=a*x+o*N+l*B+c*V,s[8]=a*w+o*U+l*I+c*D,s[12]=a*E+o*A+l*C+c*O,s[1]=h*_+d*T+f*F+u*k,s[5]=h*x+d*N+f*B+u*V,s[9]=h*w+d*U+f*I+u*D,s[13]=h*E+d*A+f*C+u*O,s[2]=g*_+y*T+p*F+m*k,s[6]=g*x+y*N+p*B+m*V,s[10]=g*w+y*U+p*I+m*D,s[14]=g*E+y*A+p*C+m*O,s[3]=v*_+b*T+M*F+S*k,s[7]=v*x+b*N+M*B+S*V,s[11]=v*w+b*U+M*I+S*D,s[15]=v*E+b*A+M*C+S*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],y=t[7],p=t[11],m=t[15],v=l*u-c*f,b=o*u-c*d,M=o*f-l*d,S=a*u-c*h,_=a*f-l*h,x=a*d-o*h;return e*(y*v-p*b+m*M)-i*(g*v-p*S+m*_)+n*(g*b-y*S+m*x)-s*(g*M-y*_+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],y=t[13],p=t[14],m=t[15],v=e*o-i*a,b=e*l-n*a,M=e*c-s*a,S=i*l-n*o,_=i*c-s*o,x=n*c-s*l,w=h*y-d*g,E=h*p-f*g,T=h*m-u*g,N=d*p-f*y,U=d*m-u*y,A=f*m-u*p,F=v*A-b*U+M*N+S*T-_*E+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*A-l*U+c*N)*B,t[1]=(n*U-i*A-s*N)*B,t[2]=(y*x-p*_+m*S)*B,t[3]=(f*_-d*x-u*S)*B,t[4]=(l*T-a*A-c*E)*B,t[5]=(e*A-n*T+s*E)*B,t[6]=(p*M-g*x-m*b)*B,t[7]=(h*x-f*M+u*b)*B,t[8]=(a*U-o*T+c*w)*B,t[9]=(i*T-e*U-s*w)*B,t[10]=(g*_-y*M+m*v)*B,t[11]=(d*M-h*_-u*v)*B,t[12]=(o*E-a*N-l*w)*B,t[13]=(e*N-i*E+n*w)*B,t[14]=(y*b-g*S-p*v)*B,t[15]=(h*S-d*b+f*v)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,g=s*d,y=a*h,p=a*d,m=o*d,v=l*c,b=l*h,M=l*d,S=i.x,_=i.y,x=i.z;return n[0]=(1-(y+m))*S,n[1]=(u+M)*S,n[2]=(g-b)*S,n[3]=0,n[4]=(u-M)*_,n[5]=(1-(f+m))*_,n[6]=(p+v)*_,n[7]=0,n[8]=(g+b)*x,n[9]=(p-v)*x,n[10]=(1-(f+y))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),l=ws.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Wi.copy(this);let c=1/a,h=1/o,d=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,e.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=zi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===zi)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===mr)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=zi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),u=-(i+n)/(i-n),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===zi)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===mr)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new K,Wi=new Ce,Vp=new K(0,0,0),Gp=new K(1,1,1),Nn=new K,fa=new K,Ci=new K,wu=new Ce,Eu=new ri,fn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Tu=new K,Es=new ri,yn=new Ce,da=new K,cr=new K,qp=new K,Xp=new ri,Au=new K(1,0,0),Ru=new K(0,1,0),Cu=new K(0,0,1),Pu={type:"added"},Yp={type:"removed"},Ts={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,fc=!0,$i=class r extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new K,e=new fn,i=new ri,n=new K(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Qt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(cr,da,this.up):yn.lookAt(da,cr,this.up),this.quaternion.setFromRotationMatrix(yn),n&&(yn.extractRotation(n.matrixWorld),Es.setFromRotationMatrix(yn),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};$i.DEFAULT_UP=new K(0,1,0);var Be=class extends $i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},es={h:0,s:0,l:0};function dc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ye=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ge.workingColorSpace){if(t=Fp(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=dc(a,s,t+1/3),this.g=dc(a,s,t),this.b=dc(a,s,t-1/3)}return ge.colorSpaceToWorking(this,n),this}setStyle(t,e=yi){function i(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let i=Rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return ge.workingToColorSpace(ui.copy(this),t),Math.round(de(ui.r*255,0,255))*65536+Math.round(de(ui.g*255,0,255))*256+Math.round(de(ui.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,s=ui.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=yi){ge.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(es),qi.s===0&&(qi.h=es.h),es.s===0&&(es.h=qi.h);let i=rc(qi.h,es.h,e),n=rc(qi.s,es.s,e),s=rc(qi.l,es.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new ye;ye.NAMES=Rf;var Fi=class extends $i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new K,_n=new K,pc=new K,Mn=new K,As=new K,Rs=new K,Iu=new K,mc=new K,gc=new K,xc=new K,vc=new ee,yc=new ee,_c=new ee,Mr=class r{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xi.subVectors(t,e),n.cross(Xi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Xi.subVectors(n,e),_n.subVectors(i,e),pc.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(_n),l=Xi.dot(pc),c=_n.dot(_n),h=_n.dot(pc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(vc,s.x),a.addScaledVector(yc,s.y),a.addScaledVector(_c,s.z),a}static isFrontFacing(t,e,i,n){return Xi.subVectors(i,e),_n.subVectors(t,e),Xi.cross(_n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Xi.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;As.subVectors(n,i),Rs.subVectors(s,i),mc.subVectors(t,i);let l=As.dot(mc),c=Rs.dot(mc);if(l<=0&&c<=0)return e.copy(i);gc.subVectors(t,n);let h=As.dot(gc),d=Rs.dot(gc);if(h>=0&&d<=h)return e.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(As,a);xc.subVectors(t,s);let u=As.dot(xc),g=Rs.dot(xc);if(g>=0&&u<=g)return e.copy(s);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Rs,o);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Iu.subVectors(s,n),o=(d-h)/(d-h+(u-g)),e.copy(n).addScaledVector(Iu,o);let m=1/(p+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(As,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(s,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),ma.subVectors(this.max,hr),Cs.subVectors(t.a,hr),Ps.subVectors(t.b,hr),Is.subVectors(t.c,hr),!Mc(Zp,Cs,Ps,Is,ma)))return!1;Dn.subVectors(Ps,Cs),zn.subVectors(Is,Ps),is.subVectors(Cs,Is);let e=[0,-Dn.z,Dn.y,0,-zn.z,zn.y,0,-is.z,is.y,Dn.z,0,-Dn.x,zn.z,0,-zn.x,is.z,0,-is.x,-Dn.y,Dn.x,0,-zn.y,zn.x,0,-is.y,is.x,0];return Mc(e,Cs,Ps,Is,ma)?(ga.crossVectors(Dn,zn),e=[ga.x,ga.y,ga.z],Mc(e,Cs,Ps,Is,ma)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new K,new K,new K,new K,new K,new K,new K,new K],Yi=new K,pa=new dn,Cs=new K,Ps=new K,Is=new K,Dn=new K,zn=new K,is=new K,hr=new K,ma=new K,ga=new K,ns=new K,Zp=[1,0,0,0,1,0,0,0,1];function Mc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ns.fromArray(r,s);let o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new K,xa=new Vt,$p=0,Pe=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sf,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}};var br=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var wt=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jp=new dn,ur=new K,bc=new K,Ji=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ur,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(bc)),this.expandByPoint(ur.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qp=0,Di=new Ce,Sc=new $i,Ls=new K,Pi=new dn,fr=new dn,an=new K,va=new K,ya=new K,$t=class r extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?Sr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,Pi.min),ya.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(Pi.min,fr.min),ya.addVectors(Pi.max,fr.max),Pi.expandByPoint(va),Pi.expandByPoint(ya)):(Pi.expandByPoint(fr.min),Pi.expandByPoint(fr.max))}Pi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)an.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(an));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),an.add(Ls)),n=Math.max(n,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new K,l[E]=new K;let h=new K,d=new K,f=new K,u=new Vt,g=new Vt,y=new Vt,p=new K,m=new K;function v(E,T,N){c[E]=c[T]=c[N]=1,h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,N),u.fromBufferAttribute(s,E),g.fromBufferAttribute(s,T),y.fromBufferAttribute(s,N),d.sub(h),f.sub(h),g.sub(u),y.sub(u);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(U),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(U),o[E].add(p),o[T].add(p),o[N].add(p),l[E].add(m),l[T].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,T=b.length;E<T;++E){let N=b[E],U=N.start,A=N.count;for(let F=U,B=Math.min(t.count,U+A);F<B;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new K,S=new K,_=new K,x=new K;function w(E){_.fromBufferAttribute(n,E),x.copy(_);let T=o[E];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),S.crossVectors(x,T);let U=S.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,U)}for(let E=0,T=i.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new K,s=new K,a=new K,o=new K,l=new K,c=new K,h=new K,d=new K;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new Pe(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new K,jp=new K,tm=new Qt,Ki=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wc.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tm.getNormalMatrix(t),n=this.coplanarPoint(wc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,Un=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Ws,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=kc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Sn=new K,Ec=new K,_a=new K,Ma=new K,wr=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ec.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Ec);let s=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=Ma.dot(this.direction),l=-Ma.dot(_a),c=Ma.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=s*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ec).addScaledVector(_a,f),u}intersectSphere(t,e){if(t.radius<0)return null;Sn.subVectors(t.center,this.origin);let i=Sn.dot(this.direction),n=Sn.dot(Sn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,M=Math.abs(l),S=Math.abs(c),_=Math.abs(h),x,w,E,T,N,U,A,F,B,I,C,k;if(M>=S&&M>=_?(E=l,U=d,B=g,k=m,l>=0?(x=c,w=h,T=f,N=u,A=y,F=p,I=v,C=b):(x=h,w=c,T=u,N=f,A=p,F=y,I=b,C=v)):S>=_?(E=c,U=f,B=y,k=v,c>=0?(x=h,w=l,T=u,N=d,A=p,F=g,I=b,C=m):(x=l,w=h,T=d,N=u,A=g,F=p,I=m,C=b)):(E=h,U=u,B=p,k=b,h>=0?(x=l,w=c,T=d,N=f,A=g,F=y,I=m,C=v):(x=c,w=l,T=f,N=d,A=y,F=g,I=v,C=m)),E===0)return null;let V=x/E,D=w/E,O=1/E,L=T-V*U,G=N-D*U,H=A-V*B,Y=F-D*B,Q=I-V*k,rt=C-D*k,ot=Q*Y-rt*H,j=L*rt-G*Q,ct=H*G-Y*L;if(n){if(ot<0||j<0||ct<0)return null}else if((ot<0||j<0||ct<0)&&(ot>0||j>0||ct>0))return null;let et=ot+j+ct;if(et===0)return null;let yt=O*(ot*U+j*B+ct*k);return(et>0?yt<0:yt>0)?null:this.at(yt/et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ja=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lu=new Ce,ss=new wr,ba=new Ji,Nu=new K,Sa=new K,wa=new K,Ea=new K,Du=new K,zu=new K,Fu=new K,Ta=new Vt,Aa=new Vt,Ra=new Vt,Tc=new ee,Ca=new ee,Uu=new K,Pa=new K,Gt=class extends $i{constructor(t=new $t,e=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Tc.fromBufferAttribute(a[c],e),o?Ca.addScaledVector(Tc,d):Ca.addScaledVector(Tc.sub(i),d))}i.add(Ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ss.copy(t.ray).recast(t.near),!(ba.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ba,Nu)===null||ss.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Lu.copy(s).invert(),ss.copy(t.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),b=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=v,S=b;M<S;M+=3){let _=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);n=Ia(this,m,t,i,c,h,d,_,x,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);n=Ia(this,a,t,i,c,h,d,v,b,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),b=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=v,S=b;M<S;M+=3){let _=M,x=M+1,w=M+2;n=Ia(this,m,t,i,c,h,d,_,x,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let v=p,b=p+1,M=p+2;n=Ia(this,a,t,i,c,h,d,v,b,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function im(r,t,e,i,n,s,a,o){let l;if(t.side===Mi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Vn,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:r}}function Ia(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,Sa),r.getVertexAttribute("position",l,wa),r.getVertexAttribute("position",c,Ea);let h=im(r,t,e,i,Sa,wa,Ea,Uu);if(h){let d=new K;Mr.getBarycoord(Uu,Sa,wa,Ea,d),n&&(r.getVertexAttribute("uv",o,Ta),r.getVertexAttribute("uv",l,Aa),r.getVertexAttribute("uv",c,Ra),h.uv=new Vt().addScaledVector(Ta,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),s&&(r.getVertexAttribute("uv1",o,Ta),r.getVertexAttribute("uv1",l,Aa),r.getVertexAttribute("uv1",c,Ra),h.uv1=new Vt().addScaledVector(Ta,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),a&&(r.getVertexAttribute("normal",o,Du),r.getVertexAttribute("normal",l,zu),r.getVertexAttribute("normal",c,Fu),h.normal=new K().addScaledVector(Du,d.x).addScaledVector(zu,d.y).addScaledVector(Fu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new K,materialIndex:0};Mr.getNormal(Sa,wa,Ea,f.normal),h.face=f,h.barycoord=d}return h}var Ui=class extends ai{constructor(t=null,e=1,i=1,n,s,a,o,l,c=He,h=He,d,f){super(null,a,o,l,c,h,n,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class extends Pe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var rs=new Ji,nm=new Vt(.5,.5),La=new K,os=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,s=new Ki,a=new Ki){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],g=s[8],y=s[9],p=s[10],m=s[11],v=s[12],b=s[13],M=s[14],S=s[15];if(n[0].setComponents(c-a,u-h,m-g,S-v).normalize(),n[1].setComponents(c+a,u+h,m+g,S+v).normalize(),n[2].setComponents(c+o,u+d,m+y,S+b).normalize(),n[3].setComponents(c-o,u-d,m-y,S-b).normalize(),i)n[4].setComponents(l,f,p,M).normalize(),n[5].setComponents(c-l,u-f,m-p,S-M).normalize();else if(n[4].setComponents(c-l,u-f,m-p,S-M).normalize(),e===zi)n[5].setComponents(c+l,u+f,m+p,S+M).normalize();else if(e===mr)n[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=nm.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ku=new Ce,to=class r{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];ku.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new os),i[n].setFromProjectionMatrix(ku,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new os),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var eo=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new Ce,Ic=new wr,Na=new Ji,Da=new K,Tn=class extends $i{constructor(t=new $t,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(n),Na.radius+=s,t.ray.intersectsSphere(Na)===!1)return;Ou.copy(n).invert(),Ic.copy(t.ray).applyMatrix4(Ou);let o=s/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,y=u;g<y;g++){let p=c.getX(g);Da.fromBufferAttribute(d,p),Bu(Da,p,l,n,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,y=u;g<y;g++)Da.fromBufferAttribute(d,g),Bu(Da,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bu(r,t,e,i,n,s,a){let o=Ic.distanceSqToPoint(r);if(o<e){let l=new K;Ic.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends ai{constructor(t=[],e=Rn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tr=class extends ai{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends ai{constructor(t,e,i=bi,n,s,a,o=He,l=He,c,h=hn,d=1){if(h!==hn&&h!==mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends Ii{constructor(t,e=bi,i=Rn,n,s,a=He,o=He,l,c=hn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hs=class r extends $t{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function g(y,p,m,v,b,M,S,_,x,w,E){let T=M/x,N=S/w,U=M/2,A=S/2,F=_/2,B=x+1,I=w+1,C=0,k=0,V=new K;for(let D=0;D<I;D++){let O=D*N-A;for(let L=0;L<B;L++){let G=L*T-U;V[y]=G*v,V[p]=O*b,V[m]=F,c.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[m]=_>0?1:-1,h.push(V.x,V.y,V.z),d.push(L/x),d.push(1-D/w),C+=1}}for(let D=0;D<w;D++)for(let O=0;O<x;O++){let L=f+O+B*D,G=f+O+B*(D+1),H=f+(O+1)+B*(D+1),Y=f+(O+1)+B*D;l.push(L,G,Y),l.push(G,H,Y),k+=6}o.addGroup(u,k,E),u+=k,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cr=class r extends $t{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new K,h=new Vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*n;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var io=class r extends $t{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new K,M=new K,S=new K;for(let _=0;_<e.length;_+=3)u(e[_+0],b),u(e[_+1],M),u(e[_+2],S),l(b,M,S,v)}function l(v,b,M,S){let _=S+1,x=[];for(let w=0;w<=_;w++){x[w]=[];let E=v.clone().lerp(M,w/_),T=b.clone().lerp(M,w/_),N=_-w;for(let U=0;U<=N;U++)U===0&&w===_?x[w][U]=E:x[w][U]=E.clone().lerp(T,U/N)}for(let w=0;w<_;w++)for(let E=0;E<2*(_-w)-1;E++){let T=Math.floor(E/2);E%2===0?(f(x[w][T+1]),f(x[w+1][T]),f(x[w][T])):(f(x[w][T+1]),f(x[w+1][T+1]),f(x[w+1][T]))}}function c(v){let b=new K;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(v),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){let v=new K;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let M=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(M,1-S)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],S=a[v+4],_=Math.max(b,M,S),x=Math.min(b,M,S);_>.9&&x<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function u(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){let v=new K,b=new K,M=new K,S=new K,_=new Vt,x=new Vt,w=new Vt;for(let E=0,T=0;E<s.length;E+=9,T+=6){v.set(s[E+0],s[E+1],s[E+2]),b.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),_.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(v).add(b).add(M).divideScalar(3);let N=p(S);y(_,T+0,v,N),y(x,T+2,b,N),y(w,T+4,M,N)}}function y(v,b,M,S){S<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var An=class r extends io{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Pr=class r extends $t{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let b=0;b<c;b++){let M=b*d-s;g.push(M,-v,0),y.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,M=v+c*(m+1),S=v+1+c*(m+1),_=v+1+c*m;u.push(b,M,_),u.push(M,S,_)}this.setIndex(u),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ir=class r extends $t{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new K,f=new K,u=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let v=[],b=m/i,M=a+b*o,S=t*Math.cos(M),_=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=n+E*s;d.x=-_*Math.cos(T),d.y=S,d.z=_*Math.sin(T),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),p.push(E+x,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let b=h[m][v+1],M=h[m][v],S=h[m+1][v],_=h[m+1][v+1];(m!==0||a>0)&&u.push(b,M,_),(m!==i-1||l<Math.PI)&&u.push(M,S,_)}this.setIndex(u),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ps(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Hu(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Hu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(r){let t={};for(let e=0;e<r.length;e++){let i=ps(r[e]);for(let n in i)t[n]=i[n]}return t}function Hu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function sm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ah(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Cf={clone:ps,merge:fi},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new K().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends qt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function za(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:s=t,o=2*e-i;break;case Pc:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*i-e;break;case Pc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(n-e),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,v=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,b=(-1-u)*p+(1.5+u)*y+.5*g,M=u*p-u*y;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+v*a[c+S]+b*a[l+S]+M*a[d+S];return s}},oo=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},lo=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends kn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),y=1-g;for(let p=0;p!==o;++p)s[p]=a[c+p]*y+a[l+p]*g;return s}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=u*f+g*2,v=d[m],b=d[m+1],M=t*f+g*2,S=h[M],_=h[M+1],x=lm(i,e,v,S,n);s[g]=Pf(x,y,b,_,p)}return s}};function Pf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function om(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function lm(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Pf(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=om(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),za(t.settings)&&(i.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case Ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;za(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;za(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&zp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[f+g]||y!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,za(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Vu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Gu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Za;var On=class extends Li{constructor(t,e,i){super(t,e,i)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=dr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};ho.prototype.ValueTypeName="color";var uo=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};uo.prototype.ValueTypeName="number";var fo=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(s,0,a,c-o,a,c,l);return s}},Lr=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Li{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=dr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new mo,go=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=new K,Ua=new ri,on=new K,ls=class extends $i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Ua,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fa,Ua,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,on.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Fn=new K,Wu=new Vt,qu=new Vt,_i=class extends ls{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,qu),e.subVectors(qu,Wu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hn=class extends ls{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ei=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,zs=1,Vs=class extends $i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new _i(Ds,zs,t,e);n.layers=this.layers,this.add(n);let s=new _i(Ds,zs,t,e);s.layers=this.layers,this.add(s);let a=new _i(Ds,zs,t,e);a.layers=this.layers,this.add(a);let o=new _i(Ds,zs,t,e);o.layers=this.layers,this.add(o);let l=new _i(Ds,zs,t,e);l.layers=this.layers,this.add(l);let c=new _i(Ds,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xo=class extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",cm=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",hm="[^"+oh.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",lh),fm=/(WCOD+)?/.source.replace("WCOD",hm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),mm=new RegExp("^"+um+fm+dm+pm+"$"),gm=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],Lc=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);gm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(i)||ka.includes(e.objectIndex)||ka.includes(n)||ka.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Lc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hy=new Float32Array(1);var Nc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};var wn=xm();function xm(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function vm(r){Math.abs(r)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),r=de(r,-65504,65504),wn.floatView[0]=r;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function ym(r){let t=r>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(r&1023)]+wn.exponentTable[t],wn.floatView[0]}var Nr=class{static toHalfFloat(t){return vm(t)}static fromHalfFloat(t){return ym(t)}};function ch(r,t,e,i){let n=_m(i);switch(e){case jc:return r*t;case kr:return r*t/n.components*n.byteLength;case So:return r*t/n.components*n.byteLength;case Wn:return r*t*2/n.components*n.byteLength;case wo:return r*t*2/n.components*n.byteLength;case th:return r*t*3/n.components*n.byteLength;case ei:return r*t*4/n.components*n.byteLength;case Eo:return r*t*4/n.components*n.byteLength;case Or:case Br:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(r,16)*Math.max(t,8)/4;case To:case Ro:return Math.max(r,8)*Math.max(t,8)/2;case Po:case Io:case No:case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Gr:case zo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case $o:case Jo:case Qo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case jo:case tl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Wr:case el:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(r){switch(r){case Ni:case Zc:return{byteLength:1,components:1};case qs:case $c:case Xe:return{byteLength:2,components:1};case Mo:case bo:return{byteLength:2,components:4};case bi:case _o:case Ti:return{byteLength:4,components:1};case Jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function bm(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=r.HALF_FLOAT;else if(h instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(r.bindBuffer(h,l),f.length===0)r.bufferSubData(h,0,d);else{f.sort(n);let u=0;for(let g=1;g<f.length;g++){let y=f[u],p=f[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++u,f[u]=p)}f.length=u+1;for(let g=0,y=f.length;g<y;g++){let p=f[g];r.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,M0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Em,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Nm,beginnormal_vertex:Dm,bsdfs:zm,iridescence_fragment:Fm,bumpmap_pars_fragment:Um,clipping_planes_fragment:km,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Km,displacementmap_vertex:Zm,emissivemap_fragment:$m,emissivemap_pars_fragment:Jm,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:i0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:_0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:D0,morphinstance_vertex:z0,morphcolor_vertex:F0,morphnormal_vertex:U0,morphtarget_pars_vertex:k0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:Z0,opaque_fragment:$0,packing:J0,premultiplied_alpha_fragment:Q0,project_vertex:j0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ig,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:bg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Ig,equirect_vert:Lg,equirect_frag:Ng,linedashed_vert:Dg,linedashed_frag:zg,meshbasic_vert:Fg,meshbasic_frag:Ug,meshlambert_vert:kg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:qg,meshphysical_vert:Xg,meshphysical_frag:Yg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:$g,points_frag:Jg,shadow_vert:Qg,shadow_frag:jg,sprite_vert:t1,sprite_frag:e1},Zr=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Er(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Hs(5,5,5),s=new qt({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:cs});s.uniforms.tEquirect.value=e;let a=new Gt(n,s),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Re),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Gt(new Hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rn||t.mapping===Gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function al(r,t,e){return new Zr(r,{minFilter:oi,generateMipmaps:t,type:Xe,colorSpace:as,depthBuffer:e})}function Ys(r,t,e){return new qt({name:r,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Mi,blending:cs,depthTest:!1,depthWrite:!1})}function Lf(r){return Ys(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nf(r){return Ys(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i1=256,Df=256,n1=512,fh=class{constructor(t){this._cubeMapGenerator=new rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(il(6/s),16),i1),o=Math.min(2*a,Df),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=al(a,!1,!1),i.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Rn||t.mapping===Gn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(il(n),Df),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=al(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s1(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},xn={basic:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:fi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:fi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ye(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:fi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:fi([At.points,At.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:fi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:fi([At.common,At.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:fi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:fi([At.sprite,At.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:fi([At.common,At.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:fi([At.lights,At.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};xn.physical={uniforms:fi([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var nl={r:0,b:0,g:0},r1=new Ce,td=new Qt;td.set(-1,0,0,0,1,0,0,0,1);function a1(r,t,e,i,n,s){let a=new ye(0),o=n===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function y(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let x=_.mapping;(x===Rn||x===Gn||x===Fr||x===Ur)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(S):_=t.get(_)}return _}function p(S){let _=S.background,x=u.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==w){let E=_.image;if(!(E&&(_.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new fh(r)),x.renderTarget=g.fromTexture(_,w,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let _=!1,x=y(S);x===null?b(a,o):x&&x.isColor&&(b(x,1),_=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(S,_){let x=y(_);x&&x.isCubeTexture?(c===void 0&&(c=new Gt(new Hs(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:ps(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Ae,(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Gt(new Pr(2,2),new qt({name:"BackgroundMaterial",uniforms:ps(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,_){S.getRGB(nl,ah(r)),e.buffers.color.setClear(nl.r,nl.g,nl.b,_,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),o=_,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:m,addToRenderList:v,dispose:M}}function o1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(N,U,A,F,B){let I=!1,C=d(N,F,A,U);s!==C&&(s=C,c(s.object)),I=u(N,F,A,B),I&&g(N,F,A,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(N,U,A,F),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function d(N,U,A,F){let B=F.wireframe===!0,I=i[U.id];I===void 0&&(I={},i[U.id]=I);let C=N.isInstancedMesh===!0?N.id:0,k=I[C];k===void 0&&(k={},I[C]=k);let V=k[A.id];V===void 0&&(V={},k[A.id]=V);let D=V[B];return D===void 0&&(D=f(l()),V[B]=D),D}function f(N){let U=[],A=[],F=[];for(let B=0;B<e;B++)U[B]=0,A[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:A,attributeDivisors:F,object:N,attributes:{},index:null}}function u(N,U,A,F){let B=s.attributes,I=U.attributes,C=0,k=A.getAttributes();for(let V in k)if(k[V].location>=0){let O=B[V],L=I[V];if(L===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(L=N.instanceColor)),O===void 0||O.attribute!==L||L&&O.data!==L.data)return!0;C++}return s.attributesNum!==C||s.index!==F}function g(N,U,A,F){let B={},I=U.attributes,C=0,k=A.getAttributes();for(let V in k)if(k[V].location>=0){let O=I[V];O===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(O=N.instanceColor));let L={};L.attribute=O,O&&O.data&&(L.data=O.data),B[V]=L,C++}s.attributes=B,s.attributesNum=C,s.index=F}function y(){let N=s.newAttributes;for(let U=0,A=N.length;U<A;U++)N[U]=0}function p(N){m(N,0)}function m(N,U){let A=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;A[N]=1,F[N]===0&&(r.enableVertexAttribArray(N),F[N]=1),B[N]!==U&&(r.vertexAttribDivisor(N,U),B[N]=U)}function v(){let N=s.newAttributes,U=s.enabledAttributes;for(let A=0,F=U.length;A<F;A++)U[A]!==N[A]&&(r.disableVertexAttribArray(A),U[A]=0)}function b(N,U,A,F,B,I,C){C===!0?r.vertexAttribIPointer(N,U,A,B,I):r.vertexAttribPointer(N,U,A,F,B,I)}function M(N,U,A,F){y();let B=F.attributes,I=A.getAttributes(),C=U.defaultAttributeValues;for(let k in I){let V=I[k];if(V.location>=0){let D=B[k];if(D===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(D=N.instanceColor)),D!==void 0){let O=D.normalized,L=D.itemSize,G=t.get(D);if(G===void 0)continue;let H=G.buffer,Y=G.type,Q=G.bytesPerElement,rt=Y===r.INT||Y===r.UNSIGNED_INT||D.gpuType===_o;if(D.isInterleavedBufferAttribute){let ot=D.data,j=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ct=D.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)m(V.location+et,ot.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let et=0;et<V.locationSize;et++)p(V.location+et);r.bindBuffer(r.ARRAY_BUFFER,H);for(let et=0;et<V.locationSize;et++)b(V.location+et,L/V.locationSize,Y,O,j*Q,(ct+L/V.locationSize*et)*Q,rt)}else{if(D.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot,D.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ot=0;ot<V.locationSize;ot++)p(V.location+ot);r.bindBuffer(r.ARRAY_BUFFER,H);for(let ot=0;ot<V.locationSize;ot++)b(V.location+ot,L/V.locationSize,Y,O,L*Q,L/V.locationSize*ot*Q,rt)}}else if(C!==void 0){let O=C[k];if(O!==void 0)switch(O.length){case 2:r.vertexAttrib2fv(V.location,O);break;case 3:r.vertexAttrib3fv(V.location,O);break;case 4:r.vertexAttrib4fv(V.location,O);break;default:r.vertexAttrib1fv(V.location,O)}}}}v()}function S(){E();for(let N in i){let U=i[N];for(let A in U){let F=U[A];for(let B in F){let I=F[B];for(let C in I)h(I[C].object),delete I[C];delete F[B]}}delete i[N]}}function _(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let A in U){let F=U[A];for(let B in F){let I=F[B];for(let C in I)h(I[C].object),delete I[C];delete F[B]}}delete i[N.id]}function x(N){for(let U in i){let A=i[U];for(let F in A){let B=A[F];if(B[N.id]===void 0)continue;let I=B[N.id];for(let C in I)h(I[C].object),delete I[C];delete B[N.id]}}}function w(N){for(let U in i){let A=i[U],F=N.isInstancedMesh===!0?N.id:0,B=A[F];if(B!==void 0){for(let I in B){let C=B[I];for(let k in C)h(C[k].object),delete C[k];delete B[I]}delete A[F],Object.keys(A).length===0&&delete i[U]}}}function E(){T(),a=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function l1(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function c1(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==ei&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ni&&x!==Ti&&!w&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),_=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:S,samples:_}}function h1(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ki,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!n||g===null||g.length===0||s&&!p)s?h(null):c();else{let v=s?0:i,b=v*4,M=m.clippingState||null;l.value=M,M=h(g,f,b,u);for(let S=0;S!==b;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=u+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,M=u;b!==y;++b,M+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var zf=256,u1=3,f1=20,ed=256,id=16,d1=3,p1=new K,m1=new ye,ol=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=p1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(m1));let p=new Vs(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,il(t))}_fromTexture(t,e){t.mapping===Rn||t.mapping===Gn?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=al(t,!1,!1),i=Math.log2(t)-u1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=al(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=x1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/id);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-d1)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v1());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function g1(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x1(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v1(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function y1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===Fr||u===Ur)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Zr(g.height);return y.fromEquirectangularTexture(r,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Fr||u===Ur,y=u===Rn||u===Gn;if(g||y){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ol(r)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new ol(r)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===Fr?f.mapping=Rn:u===Ur&&(f.mapping=Gn),f}function l(f){let u=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function _1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&cn("WebGLRenderer: "+i+" extension not supported."),n}}}function M1(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let y=s.get(g);y&&(t.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],r.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,b=p.count>=65535?Sr:br,M=new b(Math.ceil(v/3)*6,1),S=M.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,E=0;w<v;w+=3){let T=x[w+0],N=x[w+1],U=x[w+2];S[E++]=T,S[E++]=N,S[E++]=N,S[E++]=U,S[E++]=U,S[E++]=T}}else{m=p.version;for(let x=0,w=0;x<v;x+=3){let E=x+0,T=x+1,N=x+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=N,S[w++]=N,S[w++]=E}}M.version=m;let _=s.get(g);_&&t.remove(_),s.set(g,M)}function f(g){let y=s.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return s.get(g)}function u(){for(let g in n){let y=n[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function b1(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(r.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let y=0;for(let p=0;p<u;p++)y+=f[p];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function w1(r,t,e){let i=new WeakMap,n=new ee;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let E=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*S*4*d),x=new xr(_,M,S,d);x.type=Ti,x.needsUpdate=!0;let w=b*4;for(let T=0;T<d;T++){let N=p[T],U=m[T],A=v[T],F=M*S*4*T;for(let B=0;B<N.count;B++){let I=B*w;u===!0&&(n.fromBufferAttribute(N,B),_[F+I+0]=n.x,_[F+I+1]=n.y,_[F+I+2]=n.z,_[F+I+3]=0),g===!0&&(n.fromBufferAttribute(U,B),_[F+I+4]=n.x,_[F+I+5]=n.y,_[F+I+6]=n.z,_[F+I+7]=0),y===!0&&(n.fromBufferAttribute(A,B),_[F+I+8]=n.x,_[F+I+9]=n.y,_[F+I+10]=n.z,_[F+I+11]=A.itemSize===4?n.w:1)}}f={count:d,texture:x,size:new Vt(M,S)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function E1(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var T1={[Bc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function A1(r,t,e,i,n,s){let a=new Ie(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(h,d),u=new Hn(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,v=null,b=[],M=!1,S=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let w=0;w<b.length;w++){let E=b[w];E.setSize&&E.setSize(_,x)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,w=a.height;b.length>0&&o===null&&(o=new Ie(x,w,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(x,w,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&b.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ii(x,w),s===!0&&(c.format=mn,c.type=fs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<b.length;T++){let N=b[T];N.setSize&&N.setSize(x,w),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(_,x){if(p||_.toneMapping===pn&&b.length===0)return!1;if(v=x,x!==null){let w=x.width,E=x.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return M===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=pn,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=m,p=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let E=a,T=o;for(let N=0;N<b.length;N++){let U=b[N];U.enabled!==!1&&(U.render(_,T,E,w),U.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(g!==_.outputColorSpace||y!==_.toneMapping){g=_.outputColorSpace,y=_.toneMapping,d.defines={},ge.getTransfer(g)===Ae&&(d.defines.SRGB_TRANSFER="");let N=T1[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,_.setRenderTarget(v),_.render(f,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var nd=new ai,sd=new Ii(1,1),rd=new Ar(1),ad=new xr,od=new vr,ld=new Er,Ff=[],Uf=[],kf=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function Ks(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ff[n];if(s===void 0&&(s=new Float32Array(n),Ff[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Qe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function je(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function cl(r,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function R1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function C1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2fv(this.addr,t),je(e,t)}}function P1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;r.uniform3fv(this.addr,t),je(e,t)}}function I1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4fv(this.addr,t),je(e,t)}}function L1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Bf.set(i),r.uniformMatrix2fv(this.addr,!1,Bf),je(e,i)}}function N1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Of.set(i),r.uniformMatrix3fv(this.addr,!1,Of),je(e,i)}}function D1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;kf.set(i),r.uniformMatrix4fv(this.addr,!1,kf),je(e,i)}}function z1(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function F1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2iv(this.addr,t),je(e,t)}}function U1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3iv(this.addr,t),je(e,t)}}function k1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4iv(this.addr,t),je(e,t)}}function O1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function B1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2uiv(this.addr,t),je(e,t)}}function H1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3uiv(this.addr,t),je(e,t)}}function V1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4uiv(this.addr,t),je(e,t)}}function hl(r){return r.version===0&&(r.compareFunction=nh,r.needsUpdate=!0),r}function G1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=hl(sd):s=nd,e.setTexture2D(t||s,n)}function W1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||od,n)}function q1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=hl(rd):s=ld,e.setTextureCube(t||s,n)}function X1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ad,n)}function Y1(r){switch(r){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return N1;case 35676:return D1;case 5124:case 35670:return z1;case 35667:case 35671:return F1;case 35668:case 35672:return U1;case 35669:case 35673:return k1;case 5125:return O1;case 36294:return B1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}function K1(r,t){r.uniform1fv(this.addr,t)}function Z1(r,t){let e=Ks(t,this.size,2);r.uniform2fv(this.addr,e)}function $1(r,t){let e=Ks(t,this.size,3);r.uniform3fv(this.addr,e)}function J1(r,t){let e=Ks(t,this.size,4);r.uniform4fv(this.addr,e)}function Q1(r,t){let e=Ks(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function j1(r,t){let e=Ks(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function tx(r,t){let e=Ks(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ex(r,t){r.uniform1iv(this.addr,t)}function ix(r,t){r.uniform2iv(this.addr,t)}function nx(r,t){r.uniform3iv(this.addr,t)}function sx(r,t){r.uniform4iv(this.addr,t)}function rx(r,t){r.uniform1uiv(this.addr,t)}function ax(r,t){r.uniform2uiv(this.addr,t)}function ox(r,t){r.uniform3uiv(this.addr,t)}function lx(r,t){r.uniform4uiv(this.addr,t)}function cx(r,t,e){let i=this.cache,n=t.length,s=cl(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),je(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=hl(sd):a=nd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function hx(r,t,e){let i=this.cache,n=t.length,s=cl(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),je(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||od,s[a])}function ux(r,t,e){let i=this.cache,n=t.length,s=cl(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),je(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=hl(rd):a=ld;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function fx(r,t,e){let i=this.cache,n=t.length,s=cl(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),je(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ad,s[a])}function dx(r){switch(r){case 5126:return K1;case 35664:return Z1;case 35665:return $1;case 35666:return J1;case 35674:return Q1;case 35675:return j1;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return ix;case 35668:case 35672:return nx;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dx(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Hf(r,t){r.seq.push(t),r.map[t.id]=t}function px(r,t,e){let i=r.name,n=i.length;for(hh.lastIndex=0;;){let s=hh.exec(i),a=hh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Hf(e,c===void 0?new dh(o,r,t):new ph(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new mh(o),Hf(e,d)),e=d}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);px(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Vf(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var mx=37297,gx=0;function xx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Gf=new Qt;function vx(r){ge._getMatrix(Gf,ge.workingColorSpace,r);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(r)){case pr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Wf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+xx(r.getShaderSource(t),o)}else return s}function yx(r,t){let e=vx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[Bc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[Gc]:"ACESFilmic",[qc]:"AgX",[Xc]:"Neutral",[Wc]:"Custom"};function Mx(r,t){let e=_x[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new K;function bx(){ge.getLuminanceCoefficients(sl);let r=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function wx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ex(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Kr(r){return r!==""}function qf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(r){return r.replace(Tx,Ax)}function Ax(r,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(r){return r.replace(Rx,Cx)}function Cx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Kf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Px={[Dr]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Ix(r){return Px[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[Gn]:"ENVMAP_MODE_REFRACTION"};function Nx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function zx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[r.combine]||"ENVMAP_BLENDING_NONE"}function Fx(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nx(e),d=zx(e),f=Sx(e),u=wx(s),g=n.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(y=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?ce.tonemapping_pars_fragment:"",e.toneMapping!==pn?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=gh(a),a=qf(a,e),a=Xf(a,e),o=gh(o),o=qf(o,e),o=Xf(o,e),a=Yf(a),o=Yf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===te?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===te?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,b=m+p+o,M=Vf(n,n.VERTEX_SHADER,v),S=Vf(n,n.FRAGMENT_SHADER,b);n.attachShader(g,M),n.attachShader(g,S),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function _(T){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(M)||"",A=n.getShaderInfoLog(S)||"",F=N.trim(),B=U.trim(),I=A.trim(),C=!0,k=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(C=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,M,S);else{let V=Wf(n,M,"vertex"),D=Wf(n,S,"fragment");Kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+V+`
`+D)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(B===""||I==="")&&(k=!1);k&&(T.diagnostics={runnable:C,programLog:F,vertexShader:{log:B,prefix:y},fragmentShader:{log:I,prefix:p}})}n.deleteShader(M),n.deleteShader(S),x=new Xs(n,g),w=Ex(n,g)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(g,mx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var Ux=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vh(t),e.set(t,i)),i}},vh=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function kx(r){return r===Wn||r===Gr||r===Wr}function Ox(r,t,e,i,n,s){let a=new _r,o=new xh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,E,T,N,U){let A=T.fog,F=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,C=t.get(x.envMap||B,I),k=f[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let D=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=D!==void 0?D.length:0,L=0;F.morphAttributes.position!==void 0&&(L=1),F.morphAttributes.normal!==void 0&&(L=2),F.morphAttributes.color!==void 0&&(L=3);let G,H,Y,Q;if(k){let Tt=xn[k];G=Tt.vertexShader,H=Tt.fragmentShader}else{G=x.vertexShader,H=x.fragmentShader;let Tt=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,Tt,le),Y=Tt.id,Q=le.id}let rt=r.getRenderTarget(),ot=r.state.buffers.depth.getReversed(),j=N.isInstancedMesh===!0,ct=N.isBatchedMesh===!0,et=!!x.map,yt=!!x.matcap,Pt=!!C,lt=Pt&&C.isPMREMTexture===!0,zt=!!x.aoMap,gt=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,se=!!x.displacementMap,xe=!!x.emissiveMap,ue=!!x.metalnessMap,fe=!!x.roughnessMap,pe=x.anisotropy>0,X=x.clearcoat>0,si=x.diffuseRoughness>0,be=x.dispersion>0,re=x.retroreflectivity>0,pt=x.iridescence>0,Se=x.sheen>0,Ut=x.transmission>0,Ot=pe&&!!x.anisotropyMap,z=X&&!!x.clearcoatMap,R=X&&!!x.clearcoatNormalMap,Z=X&&!!x.clearcoatRoughnessMap,ht=si&&!!x.diffuseRoughnessMap,at=pt&&!!x.iridescenceMap,mt=pt&&!!x.iridescenceThicknessMap,vt=Se&&!!x.sheenColorMap,nt=Se&&!!x.sheenRoughnessMap,st=!!x.specularMap,xt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,W=Ut&&!!x.transmissionMap,it=Ut&&!!x.thicknessMap,ut=!!x.gradientMap,dt=!!x.alphaMap,St=x.alphaTest>0,Et=!!x.alphaHash,Yt=!!x.extensions,ft=pn;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ft=r.toneMapping);let ae=lt?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,kt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:G,fragmentShader:H,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ct,batchingColor:ct&&N._colorsTexture!==null,instancing:j,instancingColor:j&&N.instanceColor!==null,instancingMorph:j&&N.morphTexture!==null,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:et,matcap:yt,envMap:Pt,envMapMode:Pt&&C.mapping,envMapPMREM:lt,envMapMaxLod:lt?ae.length-1:null,envMapSize:lt?ae[0].width:null,aoMap:zt,lightMap:gt,bumpMap:It,normalMap:_t,displacementMap:se,emissiveMap:xe,normalMapObjectSpace:_t&&x.normalMapType===gf,normalMapTangentSpace:_t&&x.normalMapType===eh,packedNormalMap:_t&&x.normalMapType===eh&&kx(x.normalMap.format),metalnessMap:ue,roughnessMap:fe,anisotropy:pe,anisotropyMap:Ot,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:si,diffuseRoughnessMap:ht,dispersion:be,retroreflection:re,iridescence:pt,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:Se,sheenColorMap:vt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:xt,specularIntensityMap:Lt,transmission:Ut,transmissionMap:W,thicknessMap:it,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:St,alphaHash:Et,combine:x.combine,mapUv:et&&u(x.map.channel),aoMapUv:zt&&u(x.aoMap.channel),lightMapUv:gt&&u(x.lightMap.channel),bumpMapUv:It&&u(x.bumpMap.channel),normalMapUv:_t&&u(x.normalMap.channel),displacementMapUv:se&&u(x.displacementMap.channel),emissiveMapUv:xe&&u(x.emissiveMap.channel),metalnessMapUv:ue&&u(x.metalnessMap.channel),roughnessMapUv:fe&&u(x.roughnessMap.channel),anisotropyMapUv:Ot&&u(x.anisotropyMap.channel),clearcoatMapUv:z&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&u(x.sheenRoughnessMap.channel),specularMapUv:st&&u(x.specularMap.channel),specularColorMapUv:xt&&u(x.specularColorMap.channel),specularIntensityMapUv:Lt&&u(x.specularIntensityMap.channel),transmissionMapUv:W&&u(x.transmissionMap.channel),thicknessMapUv:it&&u(x.thicknessMap.channel),alphaMapUv:dt&&u(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||pe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(et||dt),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:L,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:ft,decodeVideoTexture:et&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===oe,flipSided:x.side===Mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)w.push(E),w.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=f[x.type],E;if(w){let T=xn[w];E=Cf.clone(T.uniforms)}else E=x.uniforms;return E}function b(x,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Fx(r,w,x,n),c.push(E),h.set(w,E)),E}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:_}}function Bx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Hx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Zf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function $f(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,y,p,m){let v=r[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},r[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,u,g,y,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(f,u,g,y,p,m);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):e.push(b)}function c(f,u,g,y,p,m){let v=o(f,u,g,y,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||Hx),i.length>1&&i.sort(u||Zf),n.length>1&&n.sort(u||Zf)}function d(){for(let f=t,u=r.length;f<u;f++){let g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function Vx(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new $f,r.set(i,[a])):n>=s.length?(a=new $f,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Gx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new ye};break;case"SpotLight":e={position:new K,direction:new K,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new K,halfWidth:new K,halfHeight:new K};break}return r[t.id]=e,e}}}function Wx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var qx=0;function Xx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Yx(r){let t=new Gx,e=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new K,s=new Ce,a=new Ce;function o(c){let h=0,d=0,f=0,u=0,g=0,y=0,p=0,m=0,v=0,b=0,M=0,S=0,_=0,x=0,w=0,E=0;c.sort(Xx);for(let N=0,U=c.length;N<U;N++){let A=c[N],F=A.color,B=A.intensity,I=A.distance,C=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Wn?C=A.shadow.map.texture:C=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=F.r*B,d+=F.g*B,f+=F.b*B;else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,D=e.get(A);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=D,i.sunShadowMap[g]=C;let O=V.getViewportCount();for(let L=0;L<O;L++)i.sunShadowMatrix[y+L]=V.getMatrix(L),i.sunShadowCascade[y+L]=V._cascadeData[L];y+=O,g++}i.sun[u]=k,u++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,D=e.get(A);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,i.directionalShadow[p]=D,i.directionalShadowMap[p]=C,i.directionalShadowMatrix[p]=A.shadow.matrix,S++}i.directional[p]=k,p++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(F).multiplyScalar(B),k.distance=I,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[v]=k;let V=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,V.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[v]=V.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=C,x++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(F).multiplyScalar(B),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[b]=k,b++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let V=A.shadow,D=e.get(A);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,D.shadowCameraNear=V.camera.near,D.shadowCameraFar=V.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=C,i.pointShadowMatrix[m]=A.shadow.matrix,_++}i.point[m]=k,m++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(B),k.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[M]=k,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.sunLength!==u||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==b||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,T.sunLength=u,T.directionalLength=p,T.pointLength=m,T.spotLength=v,T.rectAreaLength=b,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=w,i.version=qx++)}function l(c,h){let d=0,f=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let S=i.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Jf(r){let t=new Yx(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kx(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Jf(r),t.set(n,[o])):s>=a.length?(o=new Jf(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Qx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Qf=new Ce,Yr=new K,uh=new K;function jx(r,t,e){let i=new os,n=new Vt,s=new Vt,a=new ee,o=new so,l=new ro,c={},h=e.maxTextureSize,d={[Vn]:Mi,[Mi]:Vn,[oe]:oe},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Zx,fragmentShader:$x}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Gt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(_,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Ku&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let E=r.getRenderTarget(),T=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),U=r.state;U.setBlending(cs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let A=m!==this.type;A&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=_.length;F<B;F++){let I=_[F],C=I.shadow;if(C===void 0){Zt("WebGLShadowMap:",I,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;n.copy(C.mapSize);let k=C.getFrameExtents();n.multiply(k),s.copy(C.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/k.x),n.x=s.x*k.x,C.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/k.y),n.y=s.y*k.y,C.mapSize.y=s.y));let V=r.state.buffers.depth.getReversed();if(C.camera._reversedDepth=V,C.map===null||A===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Gs){if(I.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ie(n.x,n.y,{format:Wn,type:Xe,minFilter:Re,magFilter:Re,generateMipmaps:!1}),C.map.texture.name=I.name+".shadowMap",C.map.depthTexture=new Ii(n.x,n.y,Ti),C.map.depthTexture.name=I.name+".shadowMapDepth",C.map.depthTexture.format=hn,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=He,C.map.depthTexture.magFilter=He}else I.isPointLight?(C.map=new Zr(n.x),C.map.depthTexture=new Ar(n.x,bi)):(C.map=new Ie(n.x,n.y),C.map.depthTexture=new Ii(n.x,n.y,bi)),C.map.depthTexture.name=I.name+".shadowMap",C.map.depthTexture.format=hn,this.type===Dr?(C.map.depthTexture.compareFunction=V?ih:qr,C.map.depthTexture.minFilter=Re,C.map.depthTexture.magFilter=Re):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=He,C.map.depthTexture.magFilter=He);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==n.x||C.map.height!==n.y)&&C.map.setSize(n.x,n.y);let D=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();I.isPointLight!==!0&&C.updateMatrices(I,w);let O=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:w.layers;for(let L=0;L<D;L++){let G=C.getCamera(L);if(I.isPointLight){let H=C.camera,Y=C.matrix,Q=I.distance||H.far;Q!==H.far&&(H.far=Q,H.updateProjectionMatrix()),Yr.setFromMatrixPosition(I.matrixWorld),H.position.copy(Yr),uh.copy(H.position),uh.add(Jx[L]),H.up.copy(Qx[L]),H.lookAt(uh),H.updateMatrixWorld(),Y.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Qf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Qf,H.coordinateSystem,H.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)r.setRenderTarget(C.map,L),r.clear();else{L===0&&(r.setRenderTarget(C.map),r.clear());let H=C.getViewport(L);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),U.viewport(a)}i=C.getFrustum(L),M(x,w,G,I,O,this.type)}C.isPointLightShadow!==!0&&this.type===Gs&&v(C,w),C.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(E,T,N)};function v(_,x){let w=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ie(n.x,n.y,{format:Wn,type:Xe}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(x,null,w,f,y,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(x,null,w,u,y,null)}function b(_,x,w,E){let T=null,N=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)T=N;else if(T=w.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=T.uuid,A=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let B=F[A];B===void 0&&(B=T.clone(),F[A]=B,x.addEventListener("dispose",S)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,E===Gs?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=r.properties.get(T);U.light=w}return T}function M(_,x,w,E,T,N){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===Gs)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let F=t.update(_),B=_.material;if(Array.isArray(B)){let I=F.groups;for(let C=0,k=I.length;C<k;C++){let V=I[C],D=B[V.materialIndex];if(D&&D.visible){let O=b(_,D,E,N);_.onBeforeShadow(r,_,x,w,F,O,V),r.renderBufferDirect(w,null,F,O,_,V),_.onAfterShadow(r,_,x,w,F,O,V)}}}else if(B.visible){let I=b(_,B,E,N);_.onBeforeShadow(r,_,x,w,F,I,null),r.renderBufferDirect(w,null,F,I,_,null),_.onAfterShadow(r,_,x,w,F,I,null)}}let A=_.children;for(let F=0,B=A.length;F<B;F++)M(A[F],x,w,E,T,N)}function S(_){_.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],T=_.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function tv(r,t){function e(){let W=!1,it=new ee,ut=null,dt=new ee(0,0,0,0);return{setMask:function(St){ut!==St&&!W&&(r.colorMask(St,St,St,St),ut=St)},setLocked:function(St){W=St},setClear:function(St,Et,Yt,ft,ae){ae===!0&&(St*=ft,Et*=ft,Yt*=ft),it.set(St,Et,Yt,ft),dt.equals(it)===!1&&(r.clearColor(St,Et,Yt,ft),dt.copy(it))},reset:function(){W=!1,ut=null,dt.set(-1,0,0,0)}}}function i(){let W=!1,it=!1,ut=null,dt=null,St=null;return{setReversed:function(Et){if(it!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),it=Et;let ft=St;St=null,this.setClear(ft)}},getReversed:function(){return it},setTest:function(Et){Et?ot(r.DEPTH_TEST):j(r.DEPTH_TEST)},setMask:function(Et){ut!==Et&&!W&&(r.depthMask(Et),ut=Et)},setFunc:function(Et){if(it&&(Et=Af[Et]),dt!==Et){switch(Et){case Ha:r.depthFunc(r.NEVER);break;case Va:r.depthFunc(r.ALWAYS);break;case Ga:r.depthFunc(r.LESS);break;case Us:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case qa:r.depthFunc(r.GEQUAL);break;case Xa:r.depthFunc(r.GREATER);break;case Ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=Et}},setLocked:function(Et){W=Et},setClear:function(Et){St!==Et&&(St=Et,it&&(Et=1-Et),r.clearDepth(Et))},reset:function(){W=!1,ut=null,dt=null,St=null,it=!1}}}function n(){let W=!1,it=null,ut=null,dt=null,St=null,Et=null,Yt=null,ft=null,ae=null;return{setTest:function(kt){W||(kt?ot(r.STENCIL_TEST):j(r.STENCIL_TEST))},setMask:function(kt){it!==kt&&!W&&(r.stencilMask(kt),it=kt)},setFunc:function(kt,Tt,le){(ut!==kt||dt!==Tt||St!==le)&&(r.stencilFunc(kt,Tt,le),ut=kt,dt=Tt,St=le)},setOp:function(kt,Tt,le){(Et!==kt||Yt!==Tt||ft!==le)&&(r.stencilOp(kt,Tt,le),Et=kt,Yt=Tt,ft=le)},setLocked:function(kt){W=kt},setClear:function(kt){ae!==kt&&(r.clearStencil(kt),ae=kt)},reset:function(){W=!1,it=null,ut=null,dt=null,St=null,Et=null,Yt=null,ft=null,ae=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],y=null,p=!1,m=null,v=null,b=null,M=null,S=null,_=null,x=null,w=new ye(0,0,0),E=0,T=!1,N=null,U=null,A=null,F=null,B=null,I=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,k=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(V)[1]),C=k>=1):V.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),C=k>=2);let D=null,O={},L=r.getParameter(r.SCISSOR_BOX),G=r.getParameter(r.VIEWPORT),H=new ee().fromArray(L),Y=new ee().fromArray(G);function Q(W,it,ut,dt){let St=new Uint8Array(4),Et=r.createTexture();r.bindTexture(W,Et),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Yt=0;Yt<ut;Yt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D(it+Yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return Et}let rt={};rt[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),rt[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),rt[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(r.DEPTH_TEST),a.setFunc(Us),_t(!1),se(Dc),ot(r.CULL_FACE),gt(cs);function ot(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function j(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function ct(W,it){return W===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===it&&f[r.READ_FRAMEBUFFER]===it?!1:(r.bindFramebuffer(r.FRAMEBUFFER,it),f[r.DRAW_FRAMEBUFFER]=it,f[r.READ_FRAMEBUFFER]=it,!0):f[W]===it?!1:(r.bindFramebuffer(W,it),f[W]=it,!0)}function et(W){return W===r.FRAMEBUFFER&&(W=r.DRAW_FRAMEBUFFER),f[W]||null}function yt(W,it){let ut=g,dt=!1;if(W){ut=u.get(it),ut===void 0&&(ut=[],u.set(it,ut));let St=W.textures;if(ut.length!==St.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let Et=0,Yt=St.length;Et<Yt;Et++)ut[Et]=r.COLOR_ATTACHMENT0+Et;ut.length=St.length,dt=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,dt=!0);dt&&r.drawBuffers(ut)}function Pt(W){return y!==W?(r.useProgram(W),y=W,!0):!1}let lt={[us]:r.FUNC_ADD,[Zu]:r.FUNC_SUBTRACT,[$u]:r.FUNC_REVERSE_SUBTRACT};lt[Ju]=r.MIN,lt[Qu]=r.MAX;let zt={[ju]:r.ZERO,[zr]:r.ONE,[tf]:r.SRC_COLOR,[Uc]:r.SRC_ALPHA,[of]:r.SRC_ALPHA_SATURATE,[rf]:r.DST_COLOR,[nf]:r.DST_ALPHA,[ef]:r.ONE_MINUS_SRC_COLOR,[kc]:r.ONE_MINUS_SRC_ALPHA,[af]:r.ONE_MINUS_DST_COLOR,[sf]:r.ONE_MINUS_DST_ALPHA,[lf]:r.CONSTANT_COLOR,[cf]:r.ONE_MINUS_CONSTANT_COLOR,[hf]:r.CONSTANT_ALPHA,[uf]:r.ONE_MINUS_CONSTANT_ALPHA};function gt(W,it,ut,dt,St,Et,Yt,ft,ae,kt){if(W===cs){p===!0&&(j(r.BLEND),p=!1);return}if(p===!1&&(ot(r.BLEND),p=!0),W!==vo){if(W!==m||kt!==T){if((v!==us||S!==us)&&(r.blendEquation(r.FUNC_ADD),v=us,S=us),kt)switch(W){case Ws:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hs:r.blendFunc(r.ONE,r.ONE);break;case zc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Kt("WebGLState: Invalid blending: ",W);break}else switch(W){case Ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",W);break}b=null,M=null,_=null,x=null,w.set(0,0,0),E=0,m=W,T=kt}return}St=St||it,Et=Et||ut,Yt=Yt||dt,(it!==v||St!==S)&&(r.blendEquationSeparate(lt[it],lt[St]),v=it,S=St),(ut!==b||dt!==M||Et!==_||Yt!==x)&&(r.blendFuncSeparate(zt[ut],zt[dt],zt[Et],zt[Yt]),b=ut,M=dt,_=Et,x=Yt),(ft.equals(w)===!1||ae!==E)&&(r.blendColor(ft.r,ft.g,ft.b,ae),w.copy(ft),E=ae),m=W,T=!1}function It(W,it){W.side===oe?j(r.CULL_FACE):ot(r.CULL_FACE);let ut=W.side===Mi;it&&(ut=!ut),_t(ut),W.blending===Ws&&W.transparent===!1?gt(cs):gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let dt=W.stencilWrite;o.setTest(dt),dt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ue(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):j(r.SAMPLE_ALPHA_TO_COVERAGE)}function _t(W){N!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),N=W)}function se(W){W!==Xu?(ot(r.CULL_FACE),W!==U&&(W===Dc?r.cullFace(r.BACK):W===Yu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):j(r.CULL_FACE),U=W}function xe(W){W!==A&&(C&&r.lineWidth(W),A=W)}function ue(W,it,ut){W?(ot(r.POLYGON_OFFSET_FILL),(F!==it||B!==ut)&&(F=it,B=ut,a.getReversed()&&(it=-it,ut=-ut),r.polygonOffset(it,ut))):j(r.POLYGON_OFFSET_FILL)}function fe(W){W?ot(r.SCISSOR_TEST):j(r.SCISSOR_TEST)}function pe(W){W===void 0&&(W=r.TEXTURE0+I-1),D!==W&&(r.activeTexture(W),D=W)}function X(W,it,ut){ut===void 0&&(D===null?ut=r.TEXTURE0+I-1:ut=D);let dt=O[ut];dt===void 0&&(dt={type:void 0,texture:void 0},O[ut]=dt),(dt.type!==W||dt.texture!==it)&&(D!==ut&&(r.activeTexture(ut),D=ut),r.bindTexture(W,it||rt[W]),dt.type=W,dt.texture=it)}function si(){let W=O[D];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function be(){try{r.compressedTexImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function re(){try{r.compressedTexImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function pt(){try{r.texSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Se(){try{r.texSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Ut(){try{r.compressedTexSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Ot(){try{r.compressedTexSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function z(){try{r.texStorage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function R(){try{r.texStorage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Z(){try{r.texImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function ht(){try{r.texImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function at(W){return d[W]!==void 0?d[W]:r.getParameter(W)}function mt(W,it){d[W]!==it&&(r.pixelStorei(W,it),d[W]=it)}function vt(W){H.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),H.copy(W))}function nt(W){Y.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Y.copy(W))}function st(W,it){let ut=c.get(it);ut===void 0&&(ut=new WeakMap,c.set(it,ut));let dt=ut.get(W);dt===void 0&&(dt=r.getUniformBlockIndex(it,W.name),r.uniformBlockBinding(it,dt,dt),ut.set(W,dt))}function xt(W,it,ut){let St=c.get(it).get(W);l[St]!==ut&&(r.bindBufferBase(r.UNIFORM_BUFFER,St,ut),l[St]=ut)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,O={},f={},l={},u=new WeakMap,g=[],y=null,p=!1,m=null,v=null,b=null,M=null,S=null,_=null,x=null,w=new ye(0,0,0),E=0,T=!1,N=null,U=null,A=null,F=null,B=null,H.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ot,disable:j,bindFramebuffer:ct,getBoundFramebuffer:et,drawBuffers:yt,useProgram:Pt,setBlending:gt,setMaterial:It,setFlipSided:_t,setCullFace:se,setLineWidth:xe,setPolygonOffset:ue,setScissorTest:fe,activeTexture:pe,bindTexture:X,unbindTexture:si,compressedTexImage2D:be,compressedTexImage3D:re,texImage2D:Z,texImage3D:ht,pixelStorei:mt,getParameter:at,updateUBOMapping:st,uniformBlockBinding:xt,texStorage2D:z,texStorage3D:R,texSubImage2D:pt,texSubImage3D:Se,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:vt,viewport:nt,reset:Lt}}function ev(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,y=new FinalizationRegistry(z=>g.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,R){return p?new OffscreenCanvas(z,R):gr("canvas")}function v(z,R,Z){let ht=1,at=Ot(z);if((at.width>Z||at.height>Z)&&(ht=Z/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let mt=Math.floor(ht*at.width),vt=Math.floor(ht*at.height);f===void 0&&(f=m(mt,vt));let nt=R?m(mt,vt):f;return nt.width=mt,nt.height=vt,nt.getContext("2d").drawImage(z,0,0,mt,vt),Zt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+mt+"x"+vt+")."),nt}else return"data"in z&&Zt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),z;return z}function b(z){return z.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function M(z){r.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(z,R,Z,ht,at,mt=!1){if(z!==null){if(r[z]!==void 0)return r[z];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=R;if(R===r.RED&&(Z===r.FLOAT&&(nt=r.R32F),Z===r.HALF_FLOAT&&(nt=r.R16F),Z===r.UNSIGNED_BYTE&&(nt=r.R8),Z===r.UNSIGNED_SHORT&&vt&&(nt=vt.R16_EXT),Z===r.SHORT&&vt&&(nt=vt.R16_SNORM_EXT)),R===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(nt=r.R8UI),Z===r.UNSIGNED_SHORT&&(nt=r.R16UI),Z===r.UNSIGNED_INT&&(nt=r.R32UI),Z===r.BYTE&&(nt=r.R8I),Z===r.SHORT&&(nt=r.R16I),Z===r.INT&&(nt=r.R32I)),R===r.RG&&(Z===r.FLOAT&&(nt=r.RG32F),Z===r.HALF_FLOAT&&(nt=r.RG16F),Z===r.UNSIGNED_BYTE&&(nt=r.RG8),Z===r.UNSIGNED_SHORT&&vt&&(nt=vt.RG16_EXT),Z===r.SHORT&&vt&&(nt=vt.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(nt=r.RG8UI),Z===r.UNSIGNED_SHORT&&(nt=r.RG16UI),Z===r.UNSIGNED_INT&&(nt=r.RG32UI),Z===r.BYTE&&(nt=r.RG8I),Z===r.SHORT&&(nt=r.RG16I),Z===r.INT&&(nt=r.RG32I)),R===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),Z===r.UNSIGNED_INT&&(nt=r.RGB32UI),Z===r.BYTE&&(nt=r.RGB8I),Z===r.SHORT&&(nt=r.RGB16I),Z===r.INT&&(nt=r.RGB32I)),R===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),Z===r.UNSIGNED_INT&&(nt=r.RGBA32UI),Z===r.BYTE&&(nt=r.RGBA8I),Z===r.SHORT&&(nt=r.RGBA16I),Z===r.INT&&(nt=r.RGBA32I)),R===r.RGB&&(Z===r.UNSIGNED_SHORT&&vt&&(nt=vt.RGB16_EXT),Z===r.SHORT&&vt&&(nt=vt.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),R===r.RGBA){let st=mt?pr:ge.getTransfer(at);Z===r.FLOAT&&(nt=r.RGBA32F),Z===r.HALF_FLOAT&&(nt=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(nt=st===Ae?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&vt&&(nt=vt.RGBA16_EXT),Z===r.SHORT&&vt&&(nt=vt.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(z,R){let Z;return z?R===null||R===bi||R===fs?Z=r.DEPTH24_STENCIL8:R===Ti?Z=r.DEPTH32F_STENCIL8:R===qs&&(Z=r.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bi||R===fs?Z=r.DEPTH_COMPONENT24:R===Ti?Z=r.DEPTH_COMPONENT32F:R===qs&&(Z=r.DEPTH_COMPONENT16),Z}function w(z,R){return b(z)===!0||z.isFramebufferTexture&&z.minFilter!==He&&z.minFilter!==Re?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function E(z){let R=new WeakRef(z);i.get(z).__ref=R,g.add(R),y.register(z,R,R)}function T(z){let R=i.get(z).__ref;R!==void 0&&(g.delete(R),y.unregister(R))}function N(z){A(z.target)}function U(z){F(z.target)}function A(z){z.removeEventListener("dispose",N),T(z),I(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&d.delete(z)}function F(z){z.removeEventListener("dispose",U),T(z),k(z)}function B(){for(let z of g){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):A(R))}g.clear(),d.clear()}function I(z){let R=i.get(z);if(R.__webglInit===void 0)return;let Z=z.source,ht=u.get(Z);if(ht){let at=ht[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&C(z),Object.keys(ht).length===0&&u.delete(Z)}i.remove(z)}function C(z){let R=i.get(z);r.deleteTexture(R.__webglTexture);let Z=z.source,ht=u.get(Z);delete ht[R.__cacheKey],a.memory.textures--}function k(z){let R=i.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=z.depthTexture;if(Z&&Z.renderTarget===z&&A(Z),z.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let mt=0;mt<R.__webglFramebuffer[at].length;mt++)r.deleteFramebuffer(R.__webglFramebuffer[at][mt]);else r.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)r.deleteFramebuffer(R.__webglFramebuffer[at]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ht=z.textures;for(let at=0,mt=ht.length;at<mt;at++){let vt=i.get(ht[at]);vt.__webglTexture&&(r.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(ht[at])}i.remove(z)}let V=0;function D(){V=0}function O(){return V}function L(z){V=z}function G(){let z=V;return z>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,z}function H(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function Y(z,R){let Z=i.get(z);if(z.isVideoTexture&&Se(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){let ht=z.image;if(ht===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Z,z,R);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+R)}function Q(z,R){let Z=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){gt(Z,z,R);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+R)}function rt(z,R){let Z=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){gt(Z,z,R);return}e.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+R)}function ot(z,R){let Z=i.get(z);if(z.version>0&&Z.__version!==z.version){It(Z,z,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+R)}let j={[Zi]:r.REPEAT,[ln]:r.CLAMP_TO_EDGE,[Ka]:r.MIRRORED_REPEAT},ct={[He]:r.NEAREST,[yo]:r.NEAREST_MIPMAP_NEAREST,[Kc]:r.NEAREST_MIPMAP_LINEAR,[Re]:r.LINEAR,[pf]:r.LINEAR_MIPMAP_NEAREST,[oi]:r.LINEAR_MIPMAP_LINEAR},et={[vf]:r.NEVER,[nh]:r.ALWAYS,[yf]:r.LESS,[qr]:r.LEQUAL,[_f]:r.EQUAL,[ih]:r.GEQUAL,[Mf]:r.GREATER,[bf]:r.NOTEQUAL};function yt(z,R){let Z=R.magFilter,ht=R.minFilter;if(R.type===Ti&&R.format!==hn&&R.format!==mn&&t.has("OES_texture_float_linear")===!1&&((Z!==He||ht!==He&&ht!==yo)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=He,ht=ht!==He&&ht!==Re&&R.mipmaps.length>0?yo:He),r.texParameteri(z,r.TEXTURE_WRAP_S,j[R.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,j[R.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,j[R.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,ct[Z]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,ct[ht]),R.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===He||R.minFilter!==Kc&&R.minFilter!==oi||R.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Pt(z,R){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",N),E(R));let ht=R.source,at=u.get(ht);at===void 0&&(at={},u.set(ht,at));let mt=H(R);if(mt!==z.__cacheKey){at[mt]===void 0&&(at[mt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),at[mt].usedTimes++;let vt=at[z.__cacheKey];vt!==void 0&&(at[z.__cacheKey].usedTimes--,vt.usedTimes===0&&C(R)),z.__cacheKey=mt,z.__webglTexture=at[mt].texture}return Z}function lt(z,R,Z){return Math.floor(Math.floor(z/Z)/R)}function zt(z,R,Z,ht){let mt=z.updateRanges;if(mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,Z,ht,R.data);else{mt.sort((Lt,W)=>Lt.start-W.start);let vt=0;for(let Lt=1;Lt<mt.length;Lt++){let W=mt[vt],it=mt[Lt],ut=W.start+W.count,dt=lt(it.start,R.width,4),St=lt(W.start,R.width,4);it.start<=ut+1&&dt===St&&lt(it.start+it.count-1,R.width,4)===dt?W.count=Math.max(W.count,it.start+it.count-W.start):(++vt,mt[vt]=it)}mt.length=vt+1;let nt=e.getParameter(r.UNPACK_ROW_LENGTH),st=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Lt=0,W=mt.length;Lt<W;Lt++){let it=mt[Lt],ut=Math.floor(it.start/4),dt=Math.ceil(it.count/4),St=ut%R.width,Et=Math.floor(ut/R.width),Yt=dt,ft=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,St),e.pixelStorei(r.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(r.TEXTURE_2D,0,St,Et,Yt,ft,Z,ht,R.data)}z.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,st),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function gt(z,R,Z){let ht=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=r.TEXTURE_3D);let at=Pt(z,R),mt=R.source;e.bindTexture(ht,z.__webglTexture,r.TEXTURE0+Z);let vt=i.get(mt);if(mt.version!==vt.__version||at===!0){if(e.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ft=ge.getPrimaries(ge.workingColorSpace),ae=R.colorSpace===Cn?null:ge.getPrimaries(R.colorSpace),kt=R.colorSpace===Cn||ft===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let st=v(R.image,!1,n.maxTextureSize);st=Ut(R,st);let xt=s.convert(R.format,R.colorSpace),Lt=s.convert(R.type),W=_(R.internalFormat,xt,Lt,R.normalized,R.colorSpace,R.isVideoTexture);yt(ht,R);let it,ut=R.mipmaps,dt=R.isVideoTexture!==!0,St=vt.__version===void 0||at===!0,Et=mt.dataReady,Yt=w(R,st);if(R.isDepthTexture)W=x(R.format===mn,R.type),St&&(dt?e.texStorage2D(r.TEXTURE_2D,1,W,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,W,st.width,st.height,0,xt,Lt,null));else if(R.isDataTexture)if(ut.length>0){dt&&St&&e.texStorage2D(r.TEXTURE_2D,Yt,W,ut[0].width,ut[0].height);for(let ft=0,ae=ut.length;ft<ae;ft++)it=ut[ft],dt?Et&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,it.width,it.height,xt,Lt,it.data):e.texImage2D(r.TEXTURE_2D,ft,W,it.width,it.height,0,xt,Lt,it.data);R.generateMipmaps=!1}else dt?(St&&e.texStorage2D(r.TEXTURE_2D,Yt,W,st.width,st.height),Et&&zt(R,st,xt,Lt)):e.texImage2D(r.TEXTURE_2D,0,W,st.width,st.height,0,xt,Lt,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){dt&&St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,W,ut[0].width,ut[0].height,st.depth);for(let ft=0,ae=ut.length;ft<ae;ft++)if(it=ut[ft],R.format!==ei)if(xt!==null)if(dt){if(Et)if(R.layerUpdates.size>0){let kt=ch(it.width,it.height,R.format,R.type);for(let Tt of R.layerUpdates){let le=it.data.subarray(Tt*kt/it.data.BYTES_PER_ELEMENT,(Tt+1)*kt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,Tt,it.width,it.height,1,xt,le)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,st.depth,xt,it.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ft,W,it.width,it.height,st.depth,0,it.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Et&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,st.depth,xt,Lt,it.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ft,W,it.width,it.height,st.depth,0,xt,Lt,it.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{dt&&St&&e.texStorage2D(r.TEXTURE_2D,Yt,W,ut[0].width,ut[0].height);for(let ft=0,ae=ut.length;ft<ae;ft++)it=ut[ft],R.format!==ei?xt!==null?dt?Et&&e.compressedTexSubImage2D(r.TEXTURE_2D,ft,0,0,it.width,it.height,xt,it.data):e.compressedTexImage2D(r.TEXTURE_2D,ft,W,it.width,it.height,0,it.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Et&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,it.width,it.height,xt,Lt,it.data):e.texImage2D(r.TEXTURE_2D,ft,W,it.width,it.height,0,xt,Lt,it.data)}else if(R.isDataArrayTexture)if(dt){if(St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,W,st.width,st.height,st.depth),Et)if(R.layerUpdates.size>0){let ft=ch(st.width,st.height,R.format,R.type);for(let ae of R.layerUpdates){let kt=st.data.subarray(ae*ft/st.data.BYTES_PER_ELEMENT,(ae+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,st.width,st.height,1,xt,Lt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Lt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,W,st.width,st.height,st.depth,0,xt,Lt,st.data);else if(R.isData3DTexture)dt?(St&&e.texStorage3D(r.TEXTURE_3D,Yt,W,st.width,st.height,st.depth),Et&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Lt,st.data)):e.texImage3D(r.TEXTURE_3D,0,W,st.width,st.height,st.depth,0,xt,Lt,st.data);else if(R.isFramebufferTexture){if(St)if(dt)e.texStorage2D(r.TEXTURE_2D,Yt,W,st.width,st.height);else{let ft=st.width,ae=st.height;for(let kt=0;kt<Yt;kt++)e.texImage2D(r.TEXTURE_2D,kt,W,ft,ae,0,xt,Lt,null),ft>>=1,ae>>=1}}else if(R.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ft=r.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ft){ft.appendChild(st),d.add(R),ft.onpaint=le=>{let Ke=le.changedElements;for(let Vi of d)Ke.includes(Vi.image)&&(Vi.needsUpdate=!0)},ft.requestPaint();return}let ae;try{ae=ft.getElementImageDefaultSize(st)}catch(le){if(le.name!=="InvalidStateError")throw le;ft.requestPaint();return}let kt=Math.ceil(ae.width),Tt=Math.ceil(ae.height);if(kt===0||Tt===0)return;(St||z.__width!==kt||z.__height!==Tt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,kt,Tt,0,r.RGBA,r.UNSIGNED_BYTE,null),z.__width=kt,z.__height=Tt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,st,{width:kt,height:Tt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ut.length>0){if(dt&&St){let ft=Ot(ut[0]);e.texStorage2D(r.TEXTURE_2D,Yt,W,ft.width,ft.height)}for(let ft=0,ae=ut.length;ft<ae;ft++)it=ut[ft],dt?Et&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,xt,Lt,it):e.texImage2D(r.TEXTURE_2D,ft,W,xt,Lt,it);R.generateMipmaps=!1}else if(dt){if(St){let ft=Ot(st);e.texStorage2D(r.TEXTURE_2D,Yt,W,ft.width,ft.height)}Et&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Lt,st)}else e.texImage2D(r.TEXTURE_2D,0,W,xt,Lt,st);b(R)&&R.mipmapsAutoUpdate===!0&&M(ht),vt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function It(z,R,Z){if(R.image.length!==6)return;let ht=Pt(z,R),at=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+Z);let mt=i.get(at);if(at.version!==mt.__version||ht===!0){e.activeTexture(r.TEXTURE0+Z);let vt=ge.getPrimaries(ge.workingColorSpace),nt=R.colorSpace===Cn?null:ge.getPrimaries(R.colorSpace),st=R.colorSpace===Cn||vt===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let xt=R.isCompressedTexture||R.image[0].isCompressedTexture,Lt=R.image[0]&&R.image[0].isDataTexture,W=[];for(let Tt=0;Tt<6;Tt++)!xt&&!Lt?W[Tt]=v(R.image[Tt],!0,n.maxCubemapSize):W[Tt]=Lt?R.image[Tt].image:R.image[Tt],W[Tt]=Ut(R,W[Tt]);let it=W[0],ut=s.convert(R.format,R.colorSpace),dt=s.convert(R.type),St=_(R.internalFormat,ut,dt,R.normalized,R.colorSpace),Et=R.isVideoTexture!==!0,Yt=mt.__version===void 0||ht===!0,ft=at.dataReady,ae=w(R,it);yt(r.TEXTURE_CUBE_MAP,R);let kt;if(R.isDepthTexture){if(St=x(R.format===mn,R.type),Yt)if(Et)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,St,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,it.width,it.height,0,ut,dt,null)}else if(xt){Et&&Yt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,St,it.width,it.height);for(let Tt=0;Tt<6;Tt++){kt=W[Tt].mipmaps;for(let le=0;le<kt.length;le++){let Ke=kt[le];R.format!==ei?ut!==null?Et?ft&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,Ke.width,Ke.height,ut,Ke.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,St,Ke.width,Ke.height,0,Ke.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ft&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,Ke.width,Ke.height,ut,dt,Ke.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,St,Ke.width,Ke.height,0,ut,dt,Ke.data)}}}else{if(kt=R.mipmaps,Et&&Yt){kt.length>0&&ae++;let Tt=Ot(W[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){Et?ft&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,W[Tt].width,W[Tt].height,ut,dt,W[Tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,W[Tt].width,W[Tt].height,0,ut,dt,W[Tt].data);for(let le=0;le<kt.length;le++){let Vi=kt[le].image[Tt].image;Et?ft&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,Vi.width,Vi.height,ut,dt,Vi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,St,Vi.width,Vi.height,0,ut,dt,Vi.data)}}else{Et?ft&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ut,dt,W[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,ut,dt,W[Tt]);for(let le=0;le<kt.length;le++){let Ke=kt[le];Et?ft&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,ut,dt,Ke.image[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,St,ut,dt,Ke.image[Tt])}}}b(R)&&R.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),mt.__version=at.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function _t(z,R,Z,ht,at,mt){let vt=s.convert(Z.format,Z.colorSpace),nt=s.convert(Z.type),st=_(Z.internalFormat,vt,nt,Z.normalized,Z.colorSpace),xt=i.get(R),Lt=i.get(Z);if(Lt.__renderTarget=R,!xt.__hasExternalTextures){let W=Math.max(1,R.width>>mt),it=Math.max(1,R.height>>mt);at===r.TEXTURE_3D||at===r.TEXTURE_2D_ARRAY?e.texImage3D(at,mt,st,W,it,R.depth,0,vt,nt,null):e.texImage2D(at,mt,st,W,it,0,vt,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),pt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,at,Lt.__webglTexture,0,re(R)):(at===r.TEXTURE_2D||at>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,at,Lt.__webglTexture,mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function se(z,R,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,z),R.depthBuffer){let ht=R.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,mt=x(R.stencilBuffer,at),vt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pt(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re(R),mt,R.width,R.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,re(R),mt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,mt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,z)}else{let ht=R.textures;for(let at=0;at<ht.length;at++){let mt=ht[at],vt=s.convert(mt.format,mt.colorSpace),nt=s.convert(mt.type),st=_(mt.internalFormat,vt,nt,mt.normalized,mt.colorSpace);pt(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re(R),st,R.width,R.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,re(R),st,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,st,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xe(z,R,Z){let ht=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(R.depthTexture);at.__renderTarget=R;let mt=ht?R.depthTexture.image[0]:R.depthTexture.image;(!at.__webglTexture||mt.width!==R.width||mt.height!==R.height)&&(mt.width=R.width,mt.height=R.height,R.depthTexture.needsUpdate=!0),ht?ot(R.depthTexture,0):Y(R.depthTexture,0);let vt=at.__webglTexture,nt=re(R),st=ht?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,xt=R.depthTexture.format===mn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===hn)pt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,st,vt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,xt,st,vt,0);else if(R.depthTexture.format===mn)pt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,st,vt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,xt,st,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(z){let R=i.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let ht=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=ht}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let ht=0;ht<6;ht++)xe(R.__webglFramebuffer[ht],z,ht);else z.texture.mipmaps.length>0?xe(R.__webglFramebuffer[0],z,0):xe(R.__webglFramebuffer,z,0);else if(Z){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=r.createRenderbuffer(),se(R.__webglDepthbuffer[ht],z,!1);else{let at=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,mt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),se(R.__webglDepthbuffer,z,!1);else{let at=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function fe(z,R,Z){let ht=i.get(z);R!==void 0&&_t(ht.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&ue(z)}function pe(z){let R=z.texture,Z=i.get(z),ht=i.get(R);z.addEventListener("dispose",U),E(z);let at=z.textures,mt=z.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=R.version,a.memory.textures++),mt){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let st=0;st<R.mipmaps.length;st++)Z.__webglFramebuffer[nt][st]=r.createFramebuffer()}else Z.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(vt)for(let nt=0,st=at.length;nt<st;nt++){let xt=i.get(at[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&pt(z)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let st=at[nt];Z.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let xt=s.convert(st.format,st.colorSpace),Lt=s.convert(st.type),W=_(st.internalFormat,xt,Lt,st.normalized,st.colorSpace,z.isXRRenderTarget===!0),it=re(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,W,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(mt){e.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),yt(r.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)_t(Z.__webglFramebuffer[nt][st],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else _t(Z.__webglFramebuffer[nt],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(R)?M(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let nt=0,st=at.length;nt<st;nt++){let xt=at[nt],Lt=i.get(xt),W=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(W=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(W,Lt.__webglTexture),yt(W,xt),_t(Z.__webglFramebuffer,z,xt,r.COLOR_ATTACHMENT0+nt,W,0),b(xt)&&M(W)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(nt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,ht.__webglTexture),yt(nt,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)_t(Z.__webglFramebuffer[st],z,R,r.COLOR_ATTACHMENT0,nt,st);else _t(Z.__webglFramebuffer,z,R,r.COLOR_ATTACHMENT0,nt,0);b(R)?M(nt):R.mipmaps.length>0&&r.texParameteri(nt,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&ue(z)}function X(z){let R=z.textures;for(let Z=0,ht=R.length;Z<ht;Z++){let at=R[Z];if(b(at)&&at.mipmapsAutoUpdate===!0){let mt=S(z),vt=i.get(at).__webglTexture;e.bindTexture(mt,vt),M(mt),e.unbindTexture()}}}let si=[];function be(z){if(z.samples>0){if(pt(z)===!1){let R=z.textures,Z=z.width,ht=z.height,at=r.COLOR_BUFFER_BIT,mt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=i.get(z),nt=R.length>1;if(nt)for(let xt=0;xt<R.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<R.length;xt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(at|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(at|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Lt=i.get(R[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,at,r.NEAREST),l===!0&&(si.length=0,si.push(r.COLOR_ATTACHMENT0+xt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&si.push(mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,si))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<R.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Lt=i.get(R[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let R=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function re(z){return Math.min(n.maxSamples,z.samples)}function pt(z){let R=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Se(z){let R=a.render.frame;h.get(z)!==R&&(h.set(z,R),z.update())}function Ut(z,R){let Z=z.colorSpace,ht=z.format,at=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==as&&Z!==Cn&&(ge.getTransfer(Z)===Ae?(ht!==ei||at!==Ni)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Z)),R}function Ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=rt,this.setTextureCube=ot,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=pt,this.dispose=B}function iv(r,t){function e(i,n=Cn){let s,a=ge.getTransfer(n);if(i===Ni)return r.UNSIGNED_BYTE;if(i===Mo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===bo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Jc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Qc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zc)return r.BYTE;if(i===$c)return r.SHORT;if(i===qs)return r.UNSIGNED_SHORT;if(i===_o)return r.INT;if(i===bi)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===Xe)return r.HALF_FLOAT;if(i===jc)return r.ALPHA;if(i===th)return r.RGB;if(i===ei)return r.RGBA;if(i===hn)return r.DEPTH_COMPONENT;if(i===mn)return r.DEPTH_STENCIL;if(i===kr)return r.RED;if(i===So)return r.RED_INTEGER;if(i===Wn)return r.RG;if(i===wo)return r.RG_INTEGER;if(i===Eo)return r.RGBA_INTEGER;if(i===Or||i===Br||i===Hr||i===Vr)if(a===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Ao||i===Ro||i===Co)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===To)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Io||i===Lo||i===No||i===Do||i===Gr||i===zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Po||i===Io)return a===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===No)return s.COMPRESSED_R11_EAC;if(i===Do)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return s.COMPRESSED_RG11_EAC;if(i===zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fo||i===Uo||i===ko||i===Oo||i===Bo||i===Ho||i===Vo||i===Go||i===Wo||i===qo||i===Xo||i===Yo||i===Ko||i===Zo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Jo||i===Qo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===$o)return a===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===tl||i===Wr||i===el)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===jo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qt({vertexShader:nv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends un{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,y=typeof XRWebGLBinding<"u",p=new yh,m={},v=e.getContextAttributes(),b=null,M=null,S=[],_=[],x=new Vt,w=null,E=null,T=new _i;T.viewport=new ee;let N=new _i;N.viewport=new ee;let U=[T,N],A=new xo,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=S[H];return Y===void 0&&(Y=new Bs,S[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=S[H];return Y===void 0&&(Y=new Bs,S[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=S[H];return Y===void 0&&(Y=new Bs,S[H]=Y),Y.getHandSpace()};function I(H){let Y=_.indexOf(H.inputSource);if(Y===-1)return;let Q=S[Y];Q!==void 0&&(Q.update(H.inputSource,H.frame,c||a),Q.dispatchEvent({type:H.type,data:H.inputSource}))}function C(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",C),n.removeEventListener("inputsourceschange",k);for(let H=0;H<S.length;H++){let Y=_[H];Y!==null&&(_[H]=null,S[H].disconnect(Y))}F=null,B=null,p.reset();for(let H in m)delete m[H];if(t.setRenderTarget(b),u=null,f=null,d=null,n=null,M=null,G.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),E!==null){let H=E.camera;H.fov=E.fov,H.zoom=E.zoom,H.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",C),n.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?mn:hn,rt=v.stencil?fs:bi);let j={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(j),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ie(f.textureWidth,f.textureHeight,{format:ei,type:Ni,depthTexture:new Ii(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Ie(u.framebufferWidth,u.framebufferHeight,{format:ei,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),G.setContext(n),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(H){for(let Y=0;Y<H.removed.length;Y++){let Q=H.removed[Y],rt=_.indexOf(Q);rt>=0&&(_[rt]=null,S[rt].disconnect(Q))}for(let Y=0;Y<H.added.length;Y++){let Q=H.added[Y],rt=_.indexOf(Q);if(rt===-1){for(let j=0;j<S.length;j++)if(j>=_.length){_.push(Q),rt=j;break}else if(_[j]===null){_[j]=Q,rt=j;break}if(rt===-1)break}let ot=S[rt];ot&&ot.connect(Q)}}function V(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let Y=H.near,Q=H.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),A.near=N.near=T.near=Y,A.far=N.far=T.far=Q,(F!==A.near||B!==A.far)&&(n.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,B=A.far),A.layers.mask=H.layers.mask|6,T.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;let rt=H.parent,ot=A.cameras;V(A,rt);for(let j=0;j<ot.length;j++)V(ot[j],rt);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&H.isPerspectiveCamera&&(E={camera:H,fov:H.fov,zoom:H.zoom}),D(H,A,rt)};function D(H,Y,Q){Q===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(Q.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=$a*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(H){return m[H]};let O=null;function L(H,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){let Q=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let rt=!1;Q.length!==A.cameras.length&&(A.cameras.length=0,rt=!0);for(let et=0;et<Q.length;et++){let yt=Q[et],Pt=null;if(u!==null)Pt=u.getViewport(yt);else{let zt=d.getViewSubImage(f,yt);Pt=zt.viewport,et===0&&(t.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(M))}let lt=U[et];lt===void 0&&(lt=new _i,lt.layers.enable(et),lt.viewport=new ee,U[et]=lt),lt.matrix.fromArray(yt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(yt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),et===0&&(A.matrix.copy(lt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),rt===!0&&A.cameras.push(lt)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let et=d.getDepthInformation(Q[0]);et&&et.isValid&&et.texture&&p.init(et,n.renderState)}if(ot&&ot.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let et=0;et<Q.length;et++){let yt=Q[et].camera;if(yt){let Pt=m[yt];Pt||(Pt=new Rr,m[yt]=Pt);let lt=d.getCameraImage(yt);Pt.sourceTexture=lt}}}}for(let Q=0;Q<S.length;Q++){let rt=_[Q],ot=S[Q];rt!==null&&ot!==void 0&&ot.update(rt,Y,c||a)}O&&O(H,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let G=new jf;G.setAnimationLoop(L),this.setAnimationLoop=function(H){O=H},this.dispose=function(){}}},rv=new Ce,cd=new Qt;cd.set(-1,0,0,0,1,0,0,0,1);function av(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ah(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,v,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Mi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Mi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ov(r,t,e,i){let n={},s={};function a(v,b){let M=b.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,b){let M=n[v.id];M===void 0&&(g(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",p));let S=b.program;i.updateUBOMapping(v,S);let _=t.render.frame;s[v.id]!==_&&(c(v),s[v.id]=_)}function l(v){let b=r.createBuffer(),M=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,S),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(v){let b=n[v.id],M=v.uniforms,S=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let _=0,x=M.length;_<x;_++){let w=M[_];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)h(w[E],_,E,S);else h(w,_,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,b,M,S){if(f(v,b,M,S)===!0){let _=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let E=0;E<x.length;E++){let T=x[E],N=y(T,!0);d(T,v.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function f(v,b,M,S){let _=v.value,x=b+"_"+M;if(Array.isArray(_)){S[x]===void 0&&(S[x]=[]);let w=S[x],E=!1;for(let T=0;T<_.length;T++)u(_[T],w,T)===!0&&(E=!0);return E}return u(_,S,x)}function u(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let S=b[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let b=v.uniforms,M=0,S=16;for(let x=0,w=b.length;x<w;x++){let E=Array.isArray(b[x])?b[x]:[b[x]];for(let T=0,N=E.length;T<N;T++){let U=E[T],A=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(b[x])||Array.isArray(U.value),B=M;for(let C=0,k=A.length;C<k;C++){let V=A[C],D=y(V,F),O=M%S,L=O%D.boundary,G=O+L;M+=L,G!==0&&S-G<D.storage&&(M+=S-G),C===0&&(B=M),M+=D.storage}let I=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new I((M-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let _=M%S;return _>0&&(M+=S-_),v.__size=M,v.__cache={},this}function y(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function m(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:m}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function cv(){return gn===null&&(gn=new Ui(lv,16,16,Wn,Xe),gn.name="DFG_LUT",gn.minFilter=Re,gn.magFilter=Re,gn.wrapS=ln,gn.wrapT=ln,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var ll=class{constructor(t={}){let{canvas:e=wf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ni}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=u,p=new Set([Eo,wo,So]),m=new Set([Ni,bi,qs,fs,Mo,bo]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,x=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,U=null,A=null,F=null,B=null;this._outputColorSpace=yi;let I=0,C=0,k=null,V=-1,D=null,O=new ee,L=new ee,G=null,H=new ye(0),Y=0,Q=e.width,rt=e.height,ot=1,j=null,ct=null,et=new ee(0,0,Q,rt),yt=new ee(0,0,Q,rt),Pt=!1,lt=new os,zt=new to,gt=!1,It=!1,_t=new Ce,se=new K,xe=new ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return k===null?ot:1}let X=i;function si(P,q){return e.getContext(P,q)}let be,re,pt,Se,Ut,Ot,z,R,Z,ht,at,mt,vt,nt,st,xt,Lt,W,it,ut,dt,St,Et;try{let P={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),X===null){let q="webgl2";if(X=si(q,P),X===null)throw si(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(P){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+P.message),P}function Yt(){be=new _1(X),be.init(),dt=new iv(X,be),re=new c1(X,be,t,dt),pt=new tv(X,be),re.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),A=X.createFramebuffer(),F=X.createFramebuffer(),B=X.createFramebuffer(),Se=new S1(X),Ut=new Bx,Ot=new ev(X,be,pt,Ut,re,dt,Se),z=new y1(T),R=new bm(X),St=new o1(X,R),Z=new M1(X,R,Se,St),ht=new E1(X,Z,R,St,Se),W=new w1(X,re,Ot),st=new h1(Ut),at=new Ox(T,z,be,re,St,st),mt=new av(T,Ut),vt=new Vx,nt=new Kx(be),Lt=new a1(T,z,pt,ht,g,l),xt=new jx(T,ht,re),Et=new ov(X,Se,re,pt),it=new l1(X,be,Se),ut=new b1(X,be,Se),Se.programs=at.programs,T.capabilities=re,T.extensions=be,T.properties=Ut,T.renderLists=vt,T.shadowMap=xt,T.state=pt,T.info=Se}y!==Ni&&(E=new A1(y,e.width,e.height,o,n,s));let ft=new _h(T,X);this.xr=ft,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(P){P===void 0||P===ot||(ot=P,this.setSize(Q,rt,!1))},this.getSize=function(P){return P.set(Q,rt)},this.setSize=function(P,q,tt=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=P,rt=q,e.width=Math.floor(P*ot),e.height=Math.floor(q*ot),tt===!0&&(e.style.width=P+"px",e.style.height=q+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(Q*ot,rt*ot).floor()},this.setDrawingBufferSize=function(P,q,tt){Q=P,rt=q,ot=tt,e.width=Math.floor(P*tt),e.height=Math.floor(q*tt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(y===Ni){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,q,tt,$){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,q,tt,$),pt.viewport(O.copy(et).multiplyScalar(pe()).round())},this.getScissor=function(P){return P.copy(yt)},this.setScissor=function(P,q,tt,$){P.isVector4?yt.set(P.x,P.y,P.z,P.w):yt.set(P,q,tt,$),pt.scissor(L.copy(yt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(P){pt.setScissorTest(Pt=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){ct=P},this.getClearColor=function(P){return P.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,tt=!0){let $=0;if(P){let J=!1;if(k!==null){let Mt=k.texture.format;J=p.has(Mt)}if(J){let Mt=k.texture.type,Nt=m.has(Mt),bt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Wt=bt.r,Jt=bt.g,me=bt.b;Nt?(v[0]=Wt,v[1]=Jt,v[2]=me,v[3]=Ct,X.clearBufferuiv(X.COLOR,0,v)):(b[0]=Wt,b[1]=Jt,b[2]=me,b[3]=Ct,X.clearBufferiv(X.COLOR,0,b))}else $|=X.COLOR_BUFFER_BIT}q&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),E!==null&&E.dispose(),Lt.dispose(),vt.dispose(),nt.dispose(),Ot.dispose(),Ut.dispose(),z.dispose(),ht.dispose(),Z.dispose(),St.dispose(),Et.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",hu),ft.removeEventListener("sessionend",uu),Qn.stop()};function ae(P){P.preventDefault(),sh("WebGLRenderer: Context Lost."),N=!0}function kt(){sh("WebGLRenderer: Context Restored."),N=!1;let P=Se.autoReset,q=xt.enabled,tt=xt.autoUpdate,$=xt.needsUpdate,J=xt.type;Yt(),Se.autoReset=P,xt.enabled=q,xt.autoUpdate=tt,xt.needsUpdate=$,xt.type=J}function Tt(P){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){let q=P.target;q.removeEventListener("dispose",le),Ke(q)}function Ke(P){Vi(P),Ut.remove(P)}function Vi(P){let q=Ut.get(P).programs;q!==void 0&&(q.forEach(function(tt){at.releaseProgram(tt)}),(P.isShaderMaterial||P.isNodeMaterial)&&at.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,tt,$,J,Mt){q===null&&(q=ue);let Nt=J.isMesh&&J.matrixWorld.determinantAffine()<0,bt=Pp(P,q,tt,$,J);pt.setMaterial($,Nt);let Ct=tt.index,Wt=1;if($.wireframe===!0){if(Ct=Z.getWireframeAttribute(tt),Ct===void 0)return;Wt=2}let Jt=tt.drawRange,me=tt.attributes.position,Ft=Jt.start*Wt,he=(Jt.start+Jt.count)*Wt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Wt),he=Math.min(he,(Mt.start+Mt.count)*Wt)),Ct!==null?(Ft=Math.max(Ft,0),he=Math.min(he,Ct.count)):me!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,me.count));let We=he-Ft;if(We<0||We===1/0)return;St.setup(J,$,bt,tt,Ct);let De,Le=it;if(Ct!==null&&(De=R.get(Ct),Le=ut,Le.setIndex(De)),J.isMesh)$.wireframe===!0?(pt.setLineWidth($.wireframeLinewidth*pe()),Le.setMode(X.LINES)):Le.setMode(X.TRIANGLES);else if(J.isLine){let li=$.linewidth;li===void 0&&(li=1),pt.setLineWidth(li*pe()),J.isLineSegments?Le.setMode(X.LINES):J.isLineLoop?Le.setMode(X.LINE_LOOP):Le.setMode(X.LINE_STRIP)}else J.isPoints?Le.setMode(X.POINTS):J.isSprite&&Le.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Le.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let li=J._multiDrawStarts,Dt=J._multiDrawCounts,vi=J._multiDrawCount,we=Ct?R.get(Ct).bytesPerElement:1,jn=Ut.get($).currentProgram.getUniforms();for(let ci=0;ci<vi;ci++)jn.setValue(X,"_gl_DrawID",ci),Le.render(li[ci]/we,Dt[ci])}else if(J.isInstancedMesh)Le.renderInstances(Ft,We,J.count);else if(tt.isInstancedBufferGeometry){let li=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Dt=Math.min(tt.instanceCount,li);Le.renderInstances(Ft,We,Dt)}else Le.render(Ft,We)};function cu(P,q,tt,$){U!==null&&P.isNodeMaterial&&U.setObject($,P),gt===!0&&st.setState(P,tt,!1),P.transparent===!0&&P.side===oe&&P.forceSinglePass===!1?(P.side=Mi,P.needsUpdate=!0,lr(P,q,$),P.side=Vn,P.needsUpdate=!0,lr(P,q,$),P.side=oe):lr(P,q,$)}this.compile=function(P,q,tt=null){tt===null&&(tt=P),U!==null&&U.renderStart(P,q,tt),_=nt.get(tt),_.init(q),w.push(_),tt.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),P!==tt&&P.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),It=this.localClippingEnabled,gt=st.init(this.clippingPlanes,It),gt===!0&&st.setGlobalState(this.clippingPlanes,q),U!==null&&xt.render(_.state.shadowsArray,tt,q);let $=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let bt=Mt[Nt];cu(bt,tt,q,J),$.add(bt)}else cu(Mt,tt,q,J),$.add(Mt)}),_=w.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(P,q,tt=null){let $=this.compile(P,q,tt);return new Promise(J=>{function Mt(){if($.forEach(function(Nt){let Ct=Ut.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&$.delete(Nt)}),$.size===0){J(P);return}setTimeout(Mt,10)}be.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ic=null;function Rp(P){ic&&ic(P)}function hu(){Qn.stop()}function uu(){Qn.start()}let Qn=new jf;Qn.setAnimationLoop(Rp),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(P){ic=P,ft.setAnimationLoop(P),P===null?Qn.stop():Qn.start()},ft.addEventListener("sessionstart",hu),ft.addEventListener("sessionend",uu),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(P,q);let tt=ft.enabled===!0&&ft.isPresenting===!0,$=E!==null&&(k===null||tt)&&E.begin(T,k);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(q),q=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,q,k),_=nt.get(P,w.length),_.init(q),_.state.textureUnits=Ot.getTextureUnits(),w.push(_),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?zt.setFromArrayCamera(q):lt.setFromProjectionMatrix(_t,zi,q.reversedDepth),It=this.localClippingEnabled,gt=st.init(this.clippingPlanes,It),S=vt.get(P,x.length),S.init(),x.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&nc(Nt,q,-1/0,T.sortObjects)}nc(P,q,0,T.sortObjects),S.finish(),U!==null&&U.updateLights(_.state.lightsArray),T.sortObjects===!0&&S.sort(j,ct),fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fe&&Lt.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),gt===!0&&st.beginShadows();let J=_.state.shadowsArray;if(xt.render(J,P,q),gt===!0&&st.endShadows(),($&&E.hasRenderPass())===!1){let Nt=S.opaque,bt=S.transmissive;if(_.setupLights(),q.isArrayCamera){let Ct=q.cameras;if(bt.length>0)for(let Wt=0,Jt=Ct.length;Wt<Jt;Wt++){let me=Ct[Wt];du(Nt,bt,P,me)}fe&&Lt.render(P);for(let Wt=0,Jt=Ct.length;Wt<Jt;Wt++){let me=Ct[Wt];fu(S,P,me,me.viewport)}}else bt.length>0&&du(Nt,bt,P,q),fe&&Lt.render(P),fu(S,P,q)}k!==null&&C===0&&(Ot.updateMultisampleRenderTarget(k),Ot.updateRenderTargetMipmap(k)),$&&E.end(T),P.isScene===!0&&P.onAfterRender(T,P,q),St.resetDefaultState(),V=-1,D=null,w.pop(),w.length>0?(_=w[w.length-1],Ot.setTextureUnits(_.state.textureUnits),gt===!0&&st.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function nc(P,q,tt,$){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){let Nt=q.isArrayCamera?zt:lt;if(!P.frustumCulled||P.intersectsFrustum(Nt)){$&&xe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_t);let bt=ht.update(P),Ct=P.material;Ct.visible&&S.push(P,bt,Ct,tt,xe.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let Nt=q.isArrayCamera?zt:lt;if(!P.frustumCulled||P.intersectsFrustum(Nt)){let bt=ht.update(P),Ct=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),xe.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),xe.copy(bt.boundingSphere.center)),xe.applyMatrix4(P.matrixWorld).applyMatrix4(_t)),Array.isArray(Ct)){let Wt=bt.groups;for(let Jt=0,me=Wt.length;Jt<me;Jt++){let Ft=Wt[Jt],he=Ct[Ft.materialIndex];he&&he.visible&&S.push(P,bt,he,tt,xe.z,Ft,q)}}else Ct.visible&&S.push(P,bt,Ct,tt,xe.z,null,q)}}}let Mt=P.children;for(let Nt=0,bt=Mt.length;Nt<bt;Nt++)nc(Mt[Nt],q,tt,$)}function fu(P,q,tt,$){let{opaque:J,transmissive:Mt,transparent:Nt}=P;_.setupLightsView(tt),gt===!0&&st.setGlobalState(T.clippingPlanes,tt),$&&pt.viewport(O.copy($)),J.length>0&&ha(J,q,tt),Mt.length>0&&ha(Mt,q,tt),Nt.length>0&&ha(Nt,q,tt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function du(P,q,tt,$){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[$.id]===void 0){let Ft=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[$.id]=new Ie(1,1,{generateMipmaps:!0,type:Ft?Xe:Ni,minFilter:oi,samples:Math.max(4,re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=_.state.transmissionRenderTarget[$.id],Nt=$.viewport||O;Mt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(H),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),fe&&Lt.render(tt);let Jt=T.toneMapping;T.toneMapping=pn;let me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),gt===!0&&st.setGlobalState(T.clippingPlanes,$),ha(P,tt,$),Ot.updateMultisampleRenderTarget(Mt),Ot.updateRenderTargetMipmap(Mt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,We=q.length;he<We;he++){let De=q[he],{object:Le,geometry:li,material:Dt,group:vi}=De;if(Dt.side===oe&&Le.layers.test($.layers)){let we=Dt.side;Dt.side=Mi,Dt.needsUpdate=!0,pu(Le,tt,$,li,Dt,vi),Dt.side=we,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ot.updateMultisampleRenderTarget(Mt),Ot.updateRenderTargetMipmap(Mt))}T.setRenderTarget(bt,Ct,Wt),T.setClearColor(H,Y),me!==void 0&&($.viewport=me),T.toneMapping=Jt}function ha(P,q,tt){let $=q.isScene===!0?q.overrideMaterial:null;for(let J=0,Mt=P.length;J<Mt;J++){let Nt=P[J],{object:bt,geometry:Ct,group:Wt}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&$!==null&&(Jt=$),bt.layers.test(tt.layers)&&pu(bt,q,tt,Ct,Jt,Wt)}}function pu(P,q,tt,$,J,Mt){U!==null&&J.isNodeMaterial&&U.setObject(P,J),P.onBeforeRender(T,q,tt,$,J,Mt),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(T,q,tt,$,P,Mt),J.transparent===!0&&J.side===oe&&J.forceSinglePass===!1?(J.side=Mi,J.needsUpdate=!0,T.renderBufferDirect(tt,q,$,J,P,Mt),J.side=Vn,J.needsUpdate=!0,T.renderBufferDirect(tt,q,$,J,P,Mt),J.side=oe):T.renderBufferDirect(tt,q,$,J,P,Mt),P.onAfterRender(T,q,tt,$,J,Mt)}function mu(P){let q=0;for(let tt of P)tt.texture!==null&&q++;return q}function lr(P,q,tt){q.isScene!==!0&&(q=ue);let $=Ut.get(P),J=_.state.lights,Mt=_.state.shadowsArray,Nt=J.state.version,bt=at.getParameters(P,J.state,Mt,q,tt,_.state.lightProbeGridArray),Ct=at.getProgramCacheKey(bt),Wt=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let Jt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=z.get(P.envMap||$.environment,Jt),$.envMapRotation=$.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",le),Wt=new Map,$.programs=Wt,$.programVariants=new Map);let me=Wt.get(Ct);if(me!==void 0){if($.currentProgram===me&&$.lightsStateVersion===Nt)return xu(P,bt),me}else bt.uniforms=at.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,tt,bt),P.onBeforeCompile(bt,T),me=at.acquireProgram(bt,Ct),Wt.set(Ct,me),$.uniforms=bt.uniforms;let Ft=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ft.clippingPlanes=st.uniform),xu(P,bt),$.needsLights=Lp(P),$.lightsStateVersion=Nt,$.needsLights&&(Ft.ambientLightColor.value=J.state.ambient,Ft.sunLights.value=J.state.sun,Ft.sunLightShadows.value=J.state.sunShadow,Ft.directionalLights.value=J.state.directional,Ft.directionalLightShadows.value=J.state.directionalShadow,Ft.spotLights.value=J.state.spot,Ft.spotLightShadows.value=J.state.spotShadow,Ft.rectAreaLights.value=J.state.rectArea,Ft.ltc_1.value=J.state.rectAreaLTC1,Ft.ltc_2.value=J.state.rectAreaLTC2,Ft.pointLights.value=J.state.point,Ft.pointLightShadows.value=J.state.pointShadow,Ft.hemisphereLights.value=J.state.hemi,Ft.sunShadowMatrix.value=J.state.sunShadowMatrix,Ft.sunShadowCascade.value=J.state.sunShadowCascade,Ft.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ft.spotLightMatrix.value=J.state.spotLightMatrix,Ft.spotLightMap.value=J.state.spotLightMap,Ft.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=mu(_.state.lightProbeGridArray),$.currentProgram=me,$.uniformsList=null,me}function Cp(P,q,tt,$,J){let Mt=Ut.get(P),Nt=Mt.currentProgram.id+","+$+","+J,bt=Mt.programVariants.get(Nt);return bt===void 0?(bt=lr(P,q,tt),Mt.programVariants.set(Nt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=J),bt}function gu(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Xs.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function xu(P,q){let tt=Ut.get(P);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function Pp(P,q,tt,$,J){q.isScene!==!0&&(q=ue),Ot.resetTextureUnits();let Mt=q.fog,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,bt=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ge.workingColorSpace,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Wt=z.get($.envMap||Nt,Ct),Jt=$.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,me=!!tt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!tt.morphAttributes.position,he=!!tt.morphAttributes.normal,We=!!tt.morphAttributes.color,De=pn;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=T.toneMapping);let Le=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,li=Le!==void 0?Le.length:0,Dt=Ut.get($),vi=_.state.lights;if(gt===!0&&(It===!0||P!==D)){let Fe=P===D&&$.id===V;st.setState($,P,Fe)}let we=!1,jn=!1;$.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==vi.state.version||J.isBatchedMesh&&Dt.batching===!1||!J.isBatchedMesh&&Dt.batching===!0||J.isBatchedMesh&&Dt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Dt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Dt.instancing===!1||!J.isInstancedMesh&&Dt.instancing===!0||J.isSkinnedMesh&&Dt.skinning===!1||!J.isSkinnedMesh&&Dt.skinning===!0||J.isInstancedMesh&&Dt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Dt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Dt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Dt.instancingMorph===!1&&J.morphTexture!==null||Dt.envMap!==Wt||$.fog===!0&&Dt.fog!==Mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==Jt||Dt.vertexTangents!==me||Dt.morphTargets!==Ft||Dt.morphNormals!==he||Dt.morphColors!==We||Dt.morphTargetsCount!==li||Dt.numLightProbeGrids!==mu(_.state.lightProbeGridArray)?we=!0:(Dt.outputColorSpace!==bt||Dt.toneMapping!==De)&&(jn=!0):(we=!0,Dt.__version=$.version);let ci=Dt.currentProgram;(we===!0||jn===!0)&&(ci=jn===!0?Cp($,q,J,bt,De):lr($,q,J),U&&$.isNodeMaterial&&U.onUpdateProgram($,ci,Dt));let ua=!1,Ln=!1,ts=!1,Me=ci.getUniforms(),ti=Dt.uniforms;if(pt.useProgram(ci.program)&&(ua=!0,Ln=!0,ts=!0),$.id!==V&&(V=$.id,Ln=!0),ua||D!==P){pt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(X,"projectionMatrix",P.projectionMatrix),Me.setValue(X,"viewMatrix",P.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(X,se.setFromMatrixPosition(P.matrixWorld)),re.logarithmicDepthBuffer&&Me.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),D!==P&&(D=P,Ln=!0,ts=!0)}if(Dt.needsLights&&(vi.state.sunShadowMap.length>0&&Me.setValue(X,"sunShadowMap",vi.state.sunShadowMap,Ot),vi.state.directionalShadowMap.length>0&&Me.setValue(X,"directionalShadowMap",vi.state.directionalShadowMap,Ot),vi.state.spotShadowMap.length>0&&Me.setValue(X,"spotShadowMap",vi.state.spotShadowMap,Ot),vi.state.pointShadowMap.length>0&&Me.setValue(X,"pointShadowMap",vi.state.pointShadowMap,Ot)),J.isSkinnedMesh){Me.setOptional(X,J,"bindMatrix"),Me.setOptional(X,J,"bindMatrixInverse");let Fe=J.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Me.setValue(X,"boneTexture",Fe.boneTexture,Ot))}J.isBatchedMesh&&(Me.setOptional(X,J,"batchingTexture"),Me.setValue(X,"batchingTexture",J._matricesTexture,Ot),Me.setOptional(X,J,"batchingIdTexture"),Me.setValue(X,"batchingIdTexture",J._indirectTexture,Ot),Me.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&Me.setValue(X,"batchingColorTexture",J._colorsTexture,Ot));let Gi=tt.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&W.update(J,tt,ci),(Ln||Dt.receiveShadow!==J.receiveShadow)&&(Dt.receiveShadow=J.receiveShadow,Me.setValue(X,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(ti.envMapIntensity.value=q.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=cv()),Ln){if(Me.setValue(X,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&Ip(ti,ts),Mt&&$.fog===!0&&mt.refreshFogUniforms(ti,Mt),mt.refreshMaterialUniforms(ti,$,ot,rt,_.state.transmissionRenderTarget[P.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Fe=M,$e=0;for(let rn of _.state.lightProbeGridArray)rn.texture!==null&&(Fe.textures[$e]=rn.texture,Fe.min[$e]=rn.boundingBox.min,Fe.max[$e]=rn.boundingBox.max,Fe.resolution[$e]=rn.resolution,Fe.intensity[$e]=rn.intensity,$e++);for(let rn in Fe)Fe[rn].length=$e;ti.probesSH.value=Fe.textures,ti.probesMin.value=Fe.min,ti.probesMax.value=Fe.max,ti.probesResolution.value=Fe.resolution,ti.probesIntensity.value=Fe.intensity}Xs.upload(X,gu(Dt),ti,Ot)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xs.upload(X,gu(Dt),ti,Ot),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(X,"center",J.center),Me.setValue(X,"modelViewMatrix",J.modelViewMatrix),Me.setValue(X,"normalMatrix",J.normalMatrix),Me.setValue(X,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let Fe=$.uniformsGroups;for(let $e=0,rn=Fe.length;$e<rn;$e++){let yu=Fe[$e];Et.update(yu,ci),Et.bind(yu,ci)}}return ci}function Ip(P,q){P.ambientLightColor.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Lp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,q,tt){let $=Ut.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ut.get(P.texture).__webglTexture=q,Ut.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:tt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let tt=Ut.get(P);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,tt=0){k=P,I=q,C=tt;let $=null,J=!1,Mt=!1;if(P){let bt=Ut.get(P);if(bt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(X.FRAMEBUFFER,bt.__webglFramebuffer),O.copy(P.viewport),L.copy(P.scissor),G=P.scissorTest,pt.viewport(O),pt.scissor(L),pt.setScissorTest(G),V=-1;return}else if(bt.__webglFramebuffer===void 0)Ot.setupRenderTarget(P);else if(bt.__hasExternalTextures)Ot.rebindTextures(P,Ut.get(P.texture).__webglTexture,Ut.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Jt=P.depthTexture;if(bt.__boundDepthTexture!==Jt){if(Jt!==null&&Ut.has(Jt)&&(P.width!==Jt.image.width||P.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(P)}}let Ct=P.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Wt=Ut.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[q])?$=Wt[q][tt]:$=Wt[q],J=!0):P.samples>0&&Ot.useMultisampledRTT(P)===!1?$=Ut.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?$=Wt[tt]:$=Wt,O.copy(P.viewport),L.copy(P.scissor),G=P.scissorTest}else O.copy(et).multiplyScalar(ot).round(),L.copy(yt).multiplyScalar(ot).round(),G=Pt;if(tt!==0&&($=A),pt.bindFramebuffer(X.FRAMEBUFFER,$)&&pt.drawBuffers(P,$),pt.viewport(O),pt.scissor(L),pt.setScissorTest(G),J){let bt=Ut.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt.__webglTexture,tt)}else if(Mt){let bt=q;for(let Ct=0;Ct<P.textures.length;Ct++){let Wt=Ut.get(P.textures[Ct]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ct,Wt.__webglTexture,tt,bt)}}else if(P!==null&&tt!==0){let bt=Ut.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bt.__webglTexture,tt)}V=-1};function vu(P){let q=Ut.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=re.textureFormatReadable(P.format),q.__typeReadable=re.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,tt,$,J,Mt,Nt,bt=0){if(!(P&&P.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Wt=pt.getBoundFramebuffer(X.READ_FRAMEBUFFER);pt.bindFramebuffer(X.READ_FRAMEBUFFER,Ct);try{let Jt=P.textures[bt],me=Jt.format,Ft=Jt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let he=vu(Jt);if(he.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-$&&tt>=0&&tt<=P.height-J&&X.readPixels(q,tt,$,J,dt.convert(me),dt.convert(Ft),Mt)}finally{pt.bindFramebuffer(X.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,q,tt,$,J,Mt,Nt,bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(q>=0&&q<=P.width-$&&tt>=0&&tt<=P.height-J){let Wt=pt.getBoundFramebuffer(X.READ_FRAMEBUFFER);pt.bindFramebuffer(X.READ_FRAMEBUFFER,Ct);let Jt=P.textures[bt],me=Jt.format,Ft=Jt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let he=vu(Jt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.bufferData(X.PIXEL_PACK_BUFFER,Mt.byteLength,X.STREAM_READ),X.readPixels(q,tt,$,J,dt.convert(me),dt.convert(Ft),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(X.READ_FRAMEBUFFER,Wt);let De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Tf(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Mt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(We),X.deleteSync(De),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,tt=0){let $=Math.pow(2,-tt),J=Math.floor(P.image.width*$),Mt=Math.floor(P.image.height*$),Nt=q!==null?q.x:0,bt=q!==null?q.y:0;Ot.setTexture2D(P,0),pt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,Nt,bt,J,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(P,q,tt=null,$=null,J=0,Mt=0){let Nt,bt,Ct,Wt,Jt,me,Ft,he,We,De=P.isCompressedTexture?P.mipmaps[Mt]:P.image;if(tt!==null)Nt=tt.max.x-tt.min.x,bt=tt.max.y-tt.min.y,Ct=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,Jt=tt.min.y,me=tt.isBox3?tt.min.z:0;else{let Me=Math.pow(2,-J);Nt=Math.floor(P.width*Me),bt=Math.floor(P.height*Me),P.isDataArrayTexture?Ct=De.depth:P.isData3DTexture?Ct=Math.floor(De.depth*Me):Ct=1,Wt=0,Jt=0,me=0}$!==null?(Ft=$.x,he=$.y,We=$.z):(Ft=0,he=0,We=0);let Le=dt.convert(q.format),li=dt.convert(q.type),Dt;q.isData3DTexture?(Ot.setTexture3D(q,0),Dt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ot.setTexture2DArray(q,0),Dt=X.TEXTURE_2D_ARRAY):(Ot.setTexture2D(q,0),Dt=X.TEXTURE_2D),pt.activeTexture(X.TEXTURE0),pt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),pt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),pt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let vi=pt.getParameter(X.UNPACK_ROW_LENGTH),we=pt.getParameter(X.UNPACK_IMAGE_HEIGHT),jn=pt.getParameter(X.UNPACK_SKIP_PIXELS),ci=pt.getParameter(X.UNPACK_SKIP_ROWS),ua=pt.getParameter(X.UNPACK_SKIP_IMAGES);pt.pixelStorei(X.UNPACK_ROW_LENGTH,De.width),pt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De.height),pt.pixelStorei(X.UNPACK_SKIP_PIXELS,Wt),pt.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),pt.pixelStorei(X.UNPACK_SKIP_IMAGES,me);let Ln=P.isDataArrayTexture||P.isData3DTexture,ts=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let Me=Ut.get(P),ti=Ut.get(q),Gi=Ut.get(Me.__renderTarget),Fe=Ut.get(ti.__renderTarget);pt.bindFramebuffer(X.READ_FRAMEBUFFER,Gi.__webglFramebuffer),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let $e=0;$e<Ct;$e++)Ln&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(P).__webglTexture,J,me+$e),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(q).__webglTexture,Mt,We+$e)),X.blitFramebuffer(Wt,Jt,Wt+Nt,Jt+bt,Ft,he,Ft+Nt,he+bt,X.DEPTH_BUFFER_BIT,X.NEAREST);pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Ut.has(P)){let Me=Ut.get(P),ti=Ut.get(q);pt.bindFramebuffer(X.READ_FRAMEBUFFER,F),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,B);for(let Gi=0;Gi<Ct;Gi++)Ln?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.__webglTexture,J,me+Gi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Me.__webglTexture,J),ts?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ti.__webglTexture,Mt,We+Gi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ti.__webglTexture,Mt),J!==0?X.blitFramebuffer(Wt,Jt,Wt+Nt,Jt+bt,Ft,he,Ft+Nt,he+bt,X.COLOR_BUFFER_BIT,X.NEAREST):ts?X.copyTexSubImage3D(Dt,Mt,Ft,he,We+Gi,Wt,Jt,Nt,bt):X.copyTexSubImage2D(Dt,Mt,Ft,he,Wt,Jt,Nt,bt);pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ts?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Dt,Mt,Ft,he,We,Nt,bt,Ct,Le,li,De.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Dt,Mt,Ft,he,We,De.width,De.height,Ct,Le,De.data):X.texSubImage3D(Dt,Mt,Ft,he,We,Nt,bt,Ct,Le,li,De):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Mt,Ft,he,Nt,bt,Le,li,De.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Mt,Ft,he,De.width,De.height,Le,De.data):X.texSubImage2D(X.TEXTURE_2D,Mt,Ft,he,Nt,bt,Le,li,De);pt.pixelStorei(X.UNPACK_ROW_LENGTH,vi),pt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,we),pt.pixelStorei(X.UNPACK_SKIP_PIXELS,jn),pt.pixelStorei(X.UNPACK_SKIP_ROWS,ci),pt.pixelStorei(X.UNPACK_SKIP_IMAGES,ua),Mt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Dt),pt.unbindTexture()},this.initRenderTarget=function(P){Ut.get(P).__webglFramebuffer===void 0&&Ot.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ot.setTextureCube(P,0):P.isData3DTexture?Ot.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ot.setTexture2DArray(P,0):Ot.setTexture2D(P,0),pt.unbindTexture()},this.resetState=function(){I=0,C=0,k=null,pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Bt=`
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
`,ul=`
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
`;var hd=`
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
}`,$r=`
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
}`,ud=`#define TWO_DOMES
`+Bt+$r+"in vec3 vDir; out vec4 o; void main(){ o=vec4(skyAt(normalize(vDir)),1.); }";var qe=512;function ie(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fd(){let r=document.createElement("canvas");r.width=qe*4,r.height=qe*3;let t=r.getContext("2d",{willReadFrequently:!0}),e=ie(5),i=(u,g)=>u+(g-u)*e(),n=(u,g,y)=>`hsl(${u},${g}%,${y}%)`,s=(u,g)=>{t.save(),t.beginPath(),t.rect(u%4*qe,(u>>2)*qe,qe,qe),t.clip(),t.translate(u%4*qe+qe/2,(u>>2)*qe+qe/2),g(),t.restore()};t.lineCap="round";let a=(u,g,y,p,m,v,b)=>{let M=Math.max(8,m/7|0),S=m/M;for(let _=0;_<M;_++){let x=_/M,w=v*(1-.45*x*x),E=i(68,92),T=b*(.62+.75*x)+i(-1.6,1.6);y+=p/M;let N=u+Math.cos(y)*S,U=g+Math.sin(y)*S;t.strokeStyle=n(E,23,T*.72),t.lineWidth=w*.8,t.beginPath(),t.moveTo(u,g),t.lineTo(N,U),t.stroke(),t.lineWidth=Math.max(1.6,w*.26);for(let A of[-1,1])t.strokeStyle=n(E,24,T*(A>0?1.15:.92)),t.beginPath(),t.moveTo(u,g),t.lineTo(u+Math.cos(y+A*.62)*w*1.25,g+Math.sin(y+A*.62)*w*1.25),t.stroke();u=N,g=U}};s(0,()=>{for(let u=0;u<92;u++){let g=u/92,y=u*2.39996+i(-.2,.2),p=i(0,30);a(Math.cos(y)*p,Math.sin(y)*p,y,i(-.35,.35),i(185,226)*(1-.62*g),13,9+13*g)}}),s(7,()=>{for(let u=0;u<84;u++){let g=u/84,y=i(-1,1),p=y*(1.62-.35*g),m=(330+85*Math.cos(p))*i(.74,1)*(1-.28*g)*(1-.22*Math.abs(y));a(i(-16,16),236-i(0,40),-1.5708+p,-p*i(.42,.8),m,13,8+12*g)}}),s(8,()=>{for(let u=0;u<4;u++)for(let g=0;g<3;g++)a(-192+u*128+(g-1)*7,254,-1.5708+(g-1)*.03,0,486-Math.abs(g-1)*26,34,[12,12,17][g])}),s(1,()=>{for(let u=0;u<700;u++){let g=u%9,y=g*.698+.3,p=Math.cos(y)*(g?78:0),m=Math.sin(y)*(g?78:0),v=i(0,6.283),b=i(70,150);t.strokeStyle=n(i(80,104),i(20,34),7+17*(u/700)+i(0,5)),t.lineWidth=i(2,3.4),t.beginPath(),t.moveTo(p,m),t.quadraticCurveTo(p+Math.cos(v)*b*.6,m+Math.sin(v)*b*.6,p+Math.cos(v+.18)*b,m+Math.sin(v+.18)*b),t.stroke()}});let o=(u,g,y,p,m,v,b)=>{t.save(),t.translate(u,g),t.rotate(y),t.fillStyle=v,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(p*.45,-m,p,0),t.quadraticCurveTo(p*.45,m,0,0),t.fill(),t.fillStyle=b,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(p*.45,-m,p,0),t.closePath(),t.fill(),t.restore()},l=(u,g,y,p,m,v,b,M,S=218,_)=>{let x=[i(0,6),i(0,6),i(0,6)],w=E=>.8+.13*Math.sin(3*E+x[0])+.1*Math.sin(5*E+x[1])+.06*Math.sin(9*E+x[2]);for(let E=0;E<g;E++){let T=i(0,6.283),N=i(10,90),U=Math.cos(T)*N,A=Math.sin(T)*N,F=T+i(-.7,.7),B=S*w(F)*i(.6,.98),I=Math.cos(F)*B,C=Math.sin(F)*B;t.strokeStyle=n(28,18,i(10,20)),t.lineWidth=i(1.5,4),t.beginPath(),t.moveTo(U,A),t.quadraticCurveTo((U+I)/2+i(-26,26),(A+C)/2+i(-26,26),I,C),t.stroke()}for(let E=0;E<u;E++){let T=i(0,6.283),N=S*w(T)*Math.pow(e(),.58)-y*.55,U=Math.cos(T)*N,A=Math.sin(T)*N,F=E/u,B=_&&e()<_[0],I=B?i(_[3],_[4]):b+(M-b)*F*i(.65,1.15),C=B?i(_[1],_[2]):i(m[0],m[1]),k=B?_[5]:v;o(U,A,T+i(-1.5,1.5),y*i(.7,1.2),p*i(.7,1.2),n(C,k,I),n(C,k,I+3.5))}};s(2,()=>l(760,26,40,12,[70,98],32,5,23)),s(3,()=>l(1700,34,22,6.5,[60,88],30,6,26)),s(4,()=>l(900,26,24,10,[72,92],26,8,23,218,[.46,268,288,38,62,30])),s(5,()=>l(300,44,27,9,[46,72],40,15,38)),s(6,()=>{t.strokeStyle=n(60,25,18),t.lineWidth=7,t.beginPath(),t.moveTo(-qe/2,0),t.lineTo(qe/2-6,0),t.stroke();let u=30;for(let g=0;g<u;g++){let y=g/u,p=232*Math.sin(Math.PI*Math.min(1,y*.9+.13))**.75,m=-qe/2+26+y*(qe-42);for(let v of[-1,1]){let b=i(12,21);t.strokeStyle=n(75,30,b),t.lineWidth=2.5,t.beginPath(),t.moveTo(m,0),t.lineTo(m+p*.3,v*p),t.stroke();let M=Math.max(4,p/9|0);for(let S=1;S<M;S++){let _=S/M,x=11.5*(1-_*.65);for(let w of[-1,1])o(m+_*p*.3,v*_*p,w>0?v*.35:3.1416-v*.15,x,3.4,n(i(74,94),38,b+i(-2,5)),n(82,36,b+5))}}}});let c=t.getImageData(0,0,r.width,r.height),h=c.data,d=r.width;for(let u=0;u<9;u++){let g=u%4*qe,y=(u>>2)*qe,p=[0,0,0],m=0;for(let v=0;v<qe;v+=2)for(let b=0;b<qe;b+=2){let M=((y+v)*d+g+b)*4;h[M+3]>200&&(p[0]+=h[M],p[1]+=h[M+1],p[2]+=h[M+2],m++)}p=p.map(v=>v/m);for(let v=0;v<qe;v++)for(let b=0;b<qe;b++){let M=((y+v)*d+g+b)*4,S=h[M+3]/255;for(let _=0;_<3;_++)h[M+_]=h[M+_]*S+p[_]*(1-S);u!==6&&(b<3||v<3||b>qe-4||v>qe-4&&u<7)&&(h[M+3]=0)}}let f=new Ui(new Uint8Array(h.buffer),d,r.height,ei);return f.colorSpace=yi,f.magFilter=Re,f.minFilter=oi,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Mh=`
vec4 water(vec3 w,vec2 s,float depth,vec3 shallow,vec3 deep,float k){
  vec3 vd=w-uCam; float dist=length(vd); vd/=dist; float calm=1./(1.+dist*.03);
  vec3 n=normalize(vec3(s.x,1.,s.y)); float F=.055+.945*pow(1.-sat(dot(-vd,n)),5.); vec3 R=reflect(vd,normalize(vec3(s.x*calm,1.,s.y*calm))); R.y=abs(R.y)+.004;
  float t=.7,hit=0.,can=0.; vec3 q=w; for(int i=0;i<30;i++){ q=w+R*t; can=cover(q.xz).r; can=can>1.2?can*(.75+.75*texture(tNoise,q.xz*.043).g):0.; if(q.y<groundH(q.xz)+can){ hit=1.; break; } t*=1.24; }
  vec3 refl=skyAt(normalize(R)); if(hit>.5){ vec3 al=can>1.?mix(vec3(.022,.034,.012),vec3(.050,.066,.020),texture(tNoise,q.xz*.11).r):vec3(.085,.115,.032); refl=aerial(al*(ambient(vec3(0.,1.,0.))*.75+uSunCol*.42*terrainVis(q+vec3(0.,2.,0.),.6)),q); }
  float roof=smoothstep(1.,3.,cover(w.xz).r); if(roof>0.){ vec2 g=w.xz+R.xz/max(R.y,.12)*9.; float leaf=texture(tNoise,g*.055).g*.6+texture(tNoise,g*.19).r*.4; vec3 shade=mix(vec3(.010,.016,.006),vec3(.030,.044,.014),leaf)*(ambient(vec3(0.,1.,0.))+uSunCol*.10); refl=mix(refl,mix(skyAt(normalize(R)),shade,smoothstep(.40,.52,leaf)),roof); } // under trees: dark leaves with sky between them
  float vis=sunVis(w,n); vec3 body=mix(shallow,deep,smoothstep(.03,.6,depth))*(uSunCol*max(uSunDir.y,0.)*vis+ambient(vec3(0.,1.,0.)))*.8;
  float al=mix(smoothstep(0.,.05,depth)*.45,1.,smoothstep(.03,.40,depth))*k; al=max(al,F*smoothstep(0.,.05,depth)); return vec4(aerial(mix(body,min(refl,vec3(24.)),F/max(al,.05)*mix(al,1.,step(.99,k))),w),al);
}`;function dd(r,t,e,i,n){let s=Math.max(i.a,i.b),a=new Cr(1,72),o=a.attributes.position;for(let b=0;b<o.count;b++){let M=o.getX(b),S=-o.getY(b),_=Math.hypot(M,S)?1.14/_e(i.x+M*s,i.z+S*s):0;o.setXYZ(b,i.x+M*_*s,i.y,i.z+S*_*s)}let l={value:[new K(0,0,0),new K(0,0,0),new K(0,0,0)]},c=new Gt(a,new qt({glslVersion:te,transparent:!0,depthWrite:!0,uniforms:{...r,...t,uRing:l},vertexShader:"out vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Bt+$r+Mh+`
in vec3 vW; layout(location=0) out vec4 o; uniform vec3 uRing[3];
void main(){
  vec2 p=vW.xz; float depth=vW.y-groundH(p); if(depth<0.) discard; 
  float gu=gust(p).z; vec2 a=texture(tNoise,p*.21-uDrift*.05).rg-.5,b=texture(tNoise,mat2(.8,.6,-.6,.8)*p*.57+uTime*vec2(.013,-.021)).rg-.5; vec2 s=(a*.9+b*.5)*(.012+.050*gu*gu);
  for(int i=0;i<3;i++){ vec2 q=p-uRing[i].xy; float r=length(q); s+=q/max(r,.01)*cos(r*13.-uTime*7.)*exp(-r*1.1)*.10*uRing[i].z; }
  o=water(vW,s,depth,vec3(.105,.074,.042),vec3(.026,.032,.018),1.);
}`}));c.renderOrder=60;let h=ie(n?57:31),d=[],f=[],u=[],g=[],y=[];for(let b=0;b<(n?170:420);b++){let M=1.24+h()*2.5+(h()<.25?2.6:0),S=.9+h()*.24,_=Math.cos(M),x=Math.sin(M);if(Math.sin(M*5-.1)<-.35)continue;let w=.3,E=2;for(let G=0;G<14;G++){let H=(w+E)/2;_e(i.x+_*H*s,i.z+x*H*s)<S?w=H:E=H}let T=i.x+_*w*s+(h()-.5)*.5,N=i.z+x*w*s+(h()-.5)*.5,U=e.heightAt(T,N)-.05,A=(.8+h()*1.1)*(n?.42:1),F=.01+h()*.009,B=(h()-.5)*.5*A,I=(h()-.5)*.5*A,C=.7+h()*.6,k=h()<.3,V=k?[.26*C,.2*C,.09*C]:[.075*C,.125*C,.035*C],D=!n&&h()<.16,O=(G,H,Y,Q,rt,ot)=>{let j=d.length/3,ct=Math.cos(ot),et=Math.sin(ot),yt=3;for(let Pt=0;Pt<=yt;Pt++){let lt=Pt/yt,zt=G+(H-G)*lt,gt=(zt/A)**2,It=Y+(Q-Y)*lt;for(let _t of[-1,1])d.push(T+B*gt+ct*_t*It,U+zt,N+I*gt+et*_t*It),f.push(-et*.5,.75,ct*.5),u.push(...rt.map(se=>se*(.55+.6*lt))),g.push(gt);Pt&&y.push(j+Pt*2-2,j+Pt*2-1,j+Pt*2,j+Pt*2,j+Pt*2-1,j+Pt*2+1)}},L=h()*6.28;if(O(0,A,F,.002,V,L),O(0,A*.9,F,.002,V,L+1.6),D)for(let G of[0,1.57])O(A*.8,A*.97,.016,.016,[.1,.05,.025],L+G)}if(n)for(let b=0;b<46;b++){let M=-1.09+h()*3.6,S=Math.cos(M),_=Math.sin(M),x=.3,w=2,E=1+h()**2*.42;for(let B=0;B<14;B++){let I=(x+w)/2;_e(i.x+S*I*s,i.z+_*I*s)<E?x=I:w=I}let T=i.x+S*x*s,N=i.z+_*x*s,U=e.heightAt(T,N)-.02,A=.3+h()*.38,F=7+h()*5|0;for(let B=0;B<F;B++){let I=B*2.4+h(),C=Math.cos(I),k=Math.sin(I),V=A*(.75+h()*.5),D=.45+.75*h(),O=.8+h()*.5,L=d.length/3,G=h()<.12,H=G?[.2*O,.11*O,.04*O]:[.115*O,.185*O,.04*O];for(let Y=0;Y<=5;Y++){let Q=Y/5,rt=V*.19*Math.sin(Math.PI*Math.min(1,Q*.86+.1))**.8,ot=V*Q*(1-.15*Q),j=V*D*(Q-.62*Q*Q);for(let ct of[-1,0,1])d.push(T+C*ot-k*rt*ct,U+j-(ct?0:rt*.28),N+k*ot+C*rt*ct),f.push(-C*.35-k*ct*.35,.85,-k*.35+C*ct*.35),u.push(...H.map((et,yt)=>et*(ct?.75+.5*Q:1.15)+(ct?0:[.03,.03,.012][yt]))),g.push(Q*Q*.25);if(Y)for(let ct of[0,1]){let et=L+(Y-1)*3+ct;y.push(et,et+1,et+3,et+3,et+1,et+4)}}}}let p=new $t;p.setAttribute("position",new wt(d,3)),p.setAttribute("normal",new wt(f,3)),p.setAttribute("aC",new wt(u,3)),p.setAttribute("aT",new wt(g,1)),p.setIndex(y);let m=new Gt(p,new qt({glslVersion:te,side:oe,uniforms:r,vertexShader:Bt+"in vec3 aC; in float aT; out vec3 vW,vN,vC; void main(){ vW=position; vec3 g=gust(position.xz); vW.xz+=(g.xy*.30+.03*vec2(sin(uTime*2.3+position.x*3.),cos(uTime*1.9+position.z*3.)))*aT; vN=normal; vC=aC; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Bt+"in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float vis=sunVis(vW,n); vec3 c=vC*(uSunCol*vis*(.25+.75*sat(dot(n,uSunDir)))+ambient(n)); c+=vC*vec3(1.2,1.2,.6)*uSunCol*vis*pow(sat(dot(-v,uSunDir)),3.)*.8; o=vec4(aerial(c,vW),1.); }"}));m.renderOrder=2;let v=new Be;return v.add(c,m),v.rings=l.value,v}var fl=2,bh=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},pd=(r,t)=>r.map((e,i)=>{let n=0,s=0;for(let a=-t;a<=t;a++){let o=r[i+a];if(o===void 0)continue;let l=Math.exp(-3*a*a/t/t);n+=o*l,s+=l}return n/s});function md(r,t){let e=r.near,i=t.map((s,a)=>{let o=[],l=0;return s.forEach(([c,h,d],f)=>{let u=s[f+1];if(!u)return;let g=Math.hypot(u[0]-c,u[1]-h),y=(u[0]-c)/g,p=(u[1]-h)/g;for(let m=l?fl-l:0;m<g;m+=fl){let v=o.length*fl,b=(ve(v/15+a*31,3)*2+ve(v/6,a*17+8)*.5)*Math.min(1,v/20),M=m/g;o.push({x:c+y*m-p*b,z:h+p*m+y*b,w:(d+(u[2]-d)*M)*(1+.35*ve(v/9,a+40)),s:v}),l=g-m}}),o});for(let s of i){let a=1e9;s.forEach(o=>{o.h=r.nearH(o.x,o.z)}),pd(s.map(o=>o.h),6).forEach((o,l)=>{let c=bh(0,30,l*fl);s[l].w*=.45+.55*c,a=Math.min(a-.004,o-.22-.28*c-.3*s[l].w),s[l].bed=a})}let n=new Map;for(let s of i)for(let a=0;a+1<s.length;a++){let o=s[a],l=s[a+1],c=o.w+9,h=l.x-o.x,d=l.z-o.z,f=h*h+d*d,u=g=>Math.floor((g+ke)/3-.5);for(let g=u(o.z-c);g<=u(o.z+c)+1;g++)for(let y=u(o.x-c);y<=u(o.x+c)+1;y++){if(g<0||y<0||g>=Ht||y>=Ht)continue;let p=(y+.5)*3-ke,m=(g+.5)*3-ke,v=Math.min(1,Math.max(0,((p-o.x)*h+(m-o.z)*d)/f)),b=Math.hypot(p-o.x-h*v,m-o.z-d*v);if(b>c)continue;let M=Math.max(0,b-o.w),S=o.bed+(l.bed-o.bed)*v+.26*M**1.35,_=g*Ht+y,x=1-bh(o.w+4,o.w+9,b),w=Math.min(0,S-e[_])*x;w<(n.get(_)||0)&&n.set(_,w)}}for(let[s,a]of n)e[s]+=a;r.wet=new Map,r.decks=[];for(let s of i){let a=s.map(h=>r.nearH(h.x,h.z)),o=-1e9,l=r.wet.get(dl(s.at(-1).x,s.at(-1).z));l&&(o=l.y);let c=new Array(s.length);for(let h=s.length-1;h>=0;h--)c[h]=o=Math.max(o,a[h]+.07+.1*s[h].w);pd(c,3).forEach((h,d)=>{s[d].y=Math.max(h,a[d]+.07)}),s.forEach((h,d)=>{let f=s[Math.max(0,d-2)],u=s[Math.min(s.length-1,d+2)],g=Math.hypot(u.x-f.x,u.z-f.z)||1;h.tx=(u.x-f.x)/g,h.tz=(u.z-f.z)/g,h.fall=Math.max(0,(f.y-u.y)/g);let y=Math.ceil(h.w+1);for(let p=-y;p<=y;p++)for(let m=-y;m<=y;m++)if(p*p+m*m<=y*y){let v=dl(h.x+p,h.z+m);r.wet.has(v)||r.wet.set(v,h)}})}for(let s in r.paths)s!=="yard"&&r.paths[s].forEach(([a,o],l,c)=>{let h=c[l+1];if(h)for(let d of i)for(let f=0;f+1<d.length;f++){let u=d[f],g=d[f+1],y=h[0]-a,p=h[1]-o,m=g.x-u.x,v=g.z-u.z,b=y*v-p*m;if(Math.abs(b)<1e-6)continue;let M=((u.x-a)*v-(u.z-o)*m)/b,S=((u.x-a)*p-(u.z-o)*y)/b;if(M<0||M>=1||S<0||S>=1)continue;let _=Math.hypot(y,p),x=y/_,w=p/_,E=a+y*M,T=o+p*M,N=!/^foot/.test(s),U=C=>r.nearH(E+x*C,T+w*C),A=C=>{let k=u.w+.9;for(;k<u.w+6&&Math.min(U(C*k),U(C*(k+.5)))<u.y+(N?.42:.3);)k+=.25;return k+.3};if(r.decks.some(C=>Math.hypot(C.x-E,C.z-T)<5))continue;let F=A(-1),B=A(1),I=(B-F)/2;r.decks.push({x:E+x*I,z:T+w*I,ux:x,uz:w,half:(F+B)/2,w:N?1.75:.62,a:Math.max(u.y+.4,U(-F)+.05),b:Math.max(u.y+.4,U(B)+.05),rot:Math.atan2(x,w)})}});return i}var dl=(r,t)=>Math.floor(r)*8192+Math.floor(t);function gd(r,t,e,i){let n=[],s=[],a=[],o=[];for(let S of e.creeks){let _=n.length/3,x=6;S.forEach((w,E)=>{let T=w.w+.55;for(let N=0;N<=x;N++){let U=(N/x*2-1)*T;n.push(w.x-w.tz*U,w.y,w.z+w.tx*U),s.push(w.s,U,w.fall,T),a.push(w.tx,w.tz)}if(E)for(let N=0;N<x;N++){let U=_+(E-1)*(x+1)+N,A=U+x+1;o.push(U,U+1,A,A,U+1,A+1)}})}let l=new $t;l.setAttribute("position",new wt(n,3)),l.setAttribute("aQ",new wt(s,4)),l.setAttribute("aT",new wt(a,2)),l.setIndex(o);let c=new Gt(l,new qt({glslVersion:te,transparent:!0,side:oe,uniforms:{...r,...t},vertexShader:Bt+"in vec4 aQ; in vec2 aT; out vec3 vW; out vec4 vQ; out vec2 vT; void main(){ vW=position; vQ=aQ; vT=aT; vec3 w=position; w.y-=curve(w.xz); w.y+=min(.35,max(0.,distance(w,uCam)-60.)*.0016); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:Bt+$r+Mh+`
in vec3 vW; in vec4 vQ; in vec2 vT; layout(location=0) out vec4 o;
void main(){
  float depth=vW.y-groundH(vW.xz),rag=texture(tNoise,vec2(vQ.x*.055+.5*step(0.,vQ.y),.37)).r*.45+texture(tNoise,vec2(vQ.x*.31,.5*step(0.,vQ.y)+.1)).g*.22,edge=(1.-smoothstep(vQ.w-rag-.12,vQ.w-rag+.06,abs(vQ.y)))*smoothstep(0.,2.5,vQ.x); if(depth<0.||edge<=0.) discard; float turb=smoothstep(.015,.20,vQ.z),d=distance(vW,uCam),near=1./(1.+d*.05);
  float u=vQ.x-uTime*.95; vec2 a=texture(tNoise,vec2(vQ.y*.21,u*.085)).rg-.5,b=texture(tNoise,vec2(vQ.y*.55+.3,(u-uTime*.35)*.20)).rg-.5; vec2 s=(a*.8+b)*(.10+.34*turb)*near; vec2 side=vec2(-vT.y,vT.x);
  vec4 c=water(vW,vT*s.x+side*s.y,depth*4.5+.05,vec3(.030,.034,.024),vec3(.014,.018,.012),.93);
  float n1=texture(tNoise,vec2(vQ.y*.42,u*.075)).r,n2=texture(tNoise,vec2(vQ.y*1.3+.4,(u-uTime*.3)*.33)).g,n3=texture(tNoise,vec2(vQ.y*2.9,(u-uTime*.5)*.9)).r; float n=n1*.45+n2*.33+n3*.22; float foam=smoothstep(.60-.12*turb,.80-.12*turb,n+.07*(1.-smoothstep(.02,.14,depth)))*(.12+.88*turb)*(.45+.55*smoothstep(.3,.7,n3)); // white threads where it hurries
  vec3 white=vec3(.62,.66,.68)*(ambient(vec3(0.,1.,0.))+uSunCol*sunVis(vW,vec3(0.,1.,0.))*max(uSunDir.y,.08)); c=mix(c,vec4(aerial(white,vW),1.),foam*.85); c.a*=edge; o=c;
}`}));c.renderOrder=60,c.frustumCulled=!1;let h=ie(88),d=[],f=[],u=[],g=[0,1].map(S=>new An(1,S+1).attributes.position.array),y=0,p=(S,_,x,w,E=.15)=>{let T=e.nearH(S,_)+x*E,N=g[x>.3?1:0],U=x*(.9+h()*.7),A=x*(.55+h()*.35),F=x*(.8+h()*.5),B=h()*6.3,I=Math.cos(B),C=Math.sin(B),k=h()*50,V=.7+h()*.7;y++;for(let D=0;D<N.length;D+=3){let O=N[D],L=N[D+1],G=N[D+2],H=1+.28*ve(O*1.7+k,G*1.7+L*1.3+k),Y=O*U*H,Q=L*A*H,rt=G*F*H,ot=O/U,j=L/A,ct=G/F,et=Math.hypot(ot,j,ct);d.push(S+Y*I+rt*C,T+Q,_-Y*C+rt*I),f.push((ot*I+ct*C)/et,j/et,(ct*I-ot*C)/et),u.push(V,w,0)}};for(let S of e.creeks){let _=S[0],x=(w,E,T,N)=>p(_.x+_.tx*w-_.tz*E,_.z+_.tz*w+_.tx*E,T,_.y,N);x(-.9,.1,1.25,.3),x(-.2,1.25,.95,.2),x(-.1,-1.2,.85,.2),x(.7,.15,.55,.55);for(let w=0;w<26;w++){let E=h()*6.3,T=1.2+h()*3.4,N=Math.cos(E)*T-1,U=Math.sin(E)*T;N>.3&&Math.abs(U)<.55||x(N,U,.16+h()**2*.75,.15)}}for(let S of e.creeks)for(let _ of S){if(Math.hypot(_.x,_.z)>560)continue;let x=bh(.02,.2,_.fall);for(let w=0;w<2;w++){if(h()>.62+.3*x)continue;let E=(h()*2-1)*(_.w+.55),T=h()**2.6,N=.08+T*(.3+.45*x),U=_.x-_.tz*E+(h()-.5)*2,A=_.z+_.tx*E+(h()-.5)*2;e.decks.some(F=>Math.hypot(F.x-U,F.z-A)<F.w+1.8)||p(U,A,N,_.y)}}let m=new $t;m.setAttribute("position",new wt(d,3)),m.setAttribute("normal",new wt(f,3)),m.setAttribute("aC",new wt(u,3));let v=new Gt(m,new qt({glslVersion:te,uniforms:r,vertexShader:Bt+"in vec3 aC; out vec3 vW,vN,vC; void main(){ vW=position; vN=normal; vC=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Bt+"in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float t=texture(tNoise,vW.xz*.55+vW.y*.4).g,u=texture(tNoise,vW.xz*1.9+vW.y).r; n=normalize(n+(vec3(t,u,t*u)-.35)*.45); vec3 a=vec3(.105,.098,.090)*vC.x*(.5+.7*t+.4*u); a=mix(a,vec3(.050,.078,.020)*(.6+.8*u),smoothstep(.45,.85,n.y+(t-.5)*.9)*smoothstep(.10,.35,vW.y-vC.y)); float wet=1.-smoothstep(.02,.14,vW.y-vC.y+(t-.5)*.1); a*=1.-.55*wet; float vis=sunVis(vW,n); vec3 c=a*(uSunCol*vis*max(dot(n,uSunDir),0.)+ambient(n)); c+=wet*uSunCol*vis*pow(sat(dot(n,normalize(v+uSunDir))),60.)*.5; o=vec4(aerial(c,vW),1.); }"}));v.renderOrder=2;let b=new Gt(m,new qt({glslVersion:te,uniforms:{uVP:i},side:oe,vertexShader:"uniform mat4 uVP; void main(){ gl_Position=uVP*vec4(position,1.); }",fragmentShader:"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"}));b.frustumCulled=!1;let M=new Be;return M.add(c,v),{group:M,shadow:b,count:y}}var hv=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},Si=[{x:-11.24,z:-12.75,a:9.2,b:6.8,y:55.95,r:-2.29,k:0},{x:-227.7,z:240.74,a:11.2,b:7.4,y:130.6,r:-1.55,k:.74}],[Ee,pl]=Si,uv=(r,t,e)=>{let i=t-r.x,n=e-r.z,s=Math.cos(r.r),a=Math.sin(r.r),o=(i*s+n*a)/r.a,l=(n*s-i*a)/r.b,c=Math.atan2(l,o);return Math.hypot(o,l)/(1+.1*Math.sin(c*2+1+r.k)+.07*Math.sin(c*3+.5+r.k*3))},ki=(r,t)=>Math.hypot(r-pl.x,t-pl.z)<60?pl:Ee,_e=(r,t)=>uv(ki(r,t),r,t),di={x:-5.2,z:251.2,rot:-.24,y:75.6},Qi=[[286.6,-62,2.54,"big"],[278,-83.8,1.19,"shed"],[441.7,95.8,2.09,"house"],[464,102.9,-2.79,"shed"],[517.1,384,2.79,"house"],[518.4,409.5,1.39,"shed"],[1210.7,756.3,2.49,"house"],[2028.4,-348.5,-1.19,"big"],[2021.5,-374.4,-2.89,"shed"],[1719.5,-844,-1.39,"house"],[2199.5,716.5,2.69,"chapel"],[2236.3,716,-2.09,"house"],[2205.3,668.7,-1.29,"house"],[1521.5,1762.1,-2.79,"big"],[1490.7,1757.4,2.49,"shed"],[2929.6,1544.6,-2.29,"house"],[2498.4,-250.9,-1.59,"house"],[-530.3,2483.2,2.69,"house"],[-217.7,-863.9,.01,"house"],[1324.9,1103.6,-2.19,"house"],[di.x,di.z,di.rot,"chale"]],Sh=[[8113,-4497],[516,1958],[1494,261],[2607,-1558],[1611,623],[2475,1282],[-2266,4851],[-831,-1501],[399,-2849],[2989,7976],[3584,-1408],[1496,299],[-3951,-2834],[-1571,2613],[-4278,-3445],[-5159,-2869],[-4948,-3566],[-4914,-3075],[-4802,-3389],[-5315,-3220],[-4584,-2647],[-4713,-3779],[-5128,-2691],[-4751,-3676],[-5212,-2921],[-4952,-3425],[-5188,-3995],[-5139,-3433],[-4607,-3694],[-5448,-3005],[-4937,-2975],[-4781,-3021],[-5155,-3250],[-5172,-3811],[-4519,-3503],[-4858,-3171],[-4708,-3519],[-5256,-2483],[-5370,-3683],[-5502,-2930],[-5069,-2982],[-4717,-3401],[-5191,-2757],[-4126,-3255],[-4613,-3263],[-5004,-3117],[-4958,-3711],[-4685,-3876],[-5253,-3394],[-5017,-3484],[-5080,-3301],[-4678,-3795],[-4546,-3601],[-5149,-3058],[-5119,-3079],[-5249,-3172],[-5321,-3805],[-4797,-3700],[-4443,-3556],[-4026,-2967],[-4846,-3808],[-4764,-3493],[-4893,-3198],[-4518,-3692],[-4787,-3661],[-4798,-3378],[-5199,-3538],[-5154,-3625],[-4862,-2923],[-4778,-2698],[-4537,-3336],[-5076,-3128],[-5102,-3005],[-5120,-3784],[-4681,-2775],[-4195,-3214],[-5109,-3123],[-4805,-3248],[-4572,-3200],[-4918,-3855],[-4774,-3674],[-5403,-2916],[-5217,-3003],[-5254,-2664],[-5144,-3012],[-4445,-3094],[-5467,-2970],[-5058,-3358],[-4489,-2518],[-4122,-3413]],Oi=[[-25.34,-8.32,80.6],[41.26,-5.98,98.6],[-249.95,239.69,94.6],[192.8,139.45,103.6],[202.31,-209.95,148.6],[-144.29,-100.76,78.6],[306.71,158.87,83.6],[-2.73,242.77,100.6]],ji={x:-350.69,z:230.52,az:94.6,h:.82},ml=[-355.96,229.83],qn=[.9965,.084],fv=[[0,0,.1,.2,.1,.7,1.7,1.6,1.1,.2,.4,1.2,.2,-.5,-.3,-1,-1.2,-1.2,-1.8,-.7,2.2,1.6,.5,.2,-.7,-1.3],[0,0,-.1,-.4,.9,2,1.2,-.5,-1.3,-.9,-.1,.1,-.9,-1,-.3,.4,.9,1,-.2,-1.5,-1.7,1.9,1.9,.3,1.1,.9]],gl=(r,t)=>{let e=fv[t<0?0:1],i=Math.min(24.999,Math.max(0,r/6)),n=Math.floor(i);return 4.5+.275*Math.max(0,r)+e[n]+(e[n+1]-e[n])*(i-n)},Jr=(r,t)=>{let e=r-ml[0],i=t-ml[1],n=e*qn[0]+i*qn[1],s=e*qn[1]-i*qn[0],a=gl(n,s);return{s:n,d:s,w:a,in:n>-5&&n<147-(s/13)**2*.6&&Math.abs(s)<a}},wh=(r,t)=>[ml[0]+qn[0]*r+qn[1]*t,ml[1]+qn[1]*r-qn[0]*t],xd=[-358.12,230.41],dv=(r,t)=>{let e=Math.hypot(r-xd[0],t-xd[1])/60;return e<1?13*(1-e*e)**2:0},vd=(r,t,e)=>e+dv(r,t),yd=(r,t,e)=>{let i=Math.hypot(r-di.x,t-di.z);return i<17?e+(di.y-e)*(1-hv(7.5,16,i)):e};function _d(){let t=new Uint8Array(1048576),e=ie(3),i=new Float32Array(65536);for(let u=0;u<65536;u++)i[u]=e()*2-1;let n=(u,g,y)=>{let p=new Float32Array(262144),m=1;for(let v=0;v<y;v++){let b=g<<v,M=b/512;for(let S=0;S<512;S++){let _=S*M,x=_|0,w=_-x,E=w*w*w*(w*(w*6-15)+10),T=x*157+u*911+v*37,N=(x+1)%b*157+u*911+v*37;for(let U=0;U<512;U++){let A=U*M,F=A|0,B=A-F,I=B*B*B*(B*(B*6-15)+10),C=(F+1)%b,k=(O,L,G,H)=>{let Y=O*3461+L*7919&65535;return i[Y]*G+i[Y+32749&65535]*H},V=k(F,T,B,w)*(1-I)+k(C,T,B-1,w)*I,D=k(F,N,B,w-1)*(1-I)+k(C,N,B-1,w-1)*I;p[S*512+U]+=(V*(1-E)+D*E)*m}}m*=.52}return p},s=u=>{let g=new Float32Array(262144),y=Array.from({length:u*u},()=>[e(),e()]);for(let p=0;p<512;p++)for(let m=0;m<512;m++){let v=m*u/512,b=p*u/512,M=v|0,S=b|0,_=9;for(let x=-1;x<=1;x++)for(let w=-1;w<=1;w++){let E=y[(S+x+u)%u*u+(M+w+u)%u],T=M+w+E[0]-v,N=S+x+E[1]-b;_=Math.min(_,T*T+N*N)}g[p*512+m]=1-Math.sqrt(_)}return g},a=u=>{let g=0,y=0;for(let p of u)g+=p;g/=u.length;for(let p of u)y+=(p-g)**2;return y=Math.sqrt(y/u.length),u.map(p=>Math.min(1,Math.max(0,.5+(p-g)/y*.17)))},o=s(13),l=s(29),c=a(n(1,5,6)),h=a(n(2,6,6)),d=a(o.map((u,g)=>u+l[g]*.5));for(let u=0;u<512*512;u++)t[u*4]=c[u]*255,t[u*4+1]=h[u]*255,t[u*4+2]=d[u]*255,t[u*4+3]=e()*255;let f=new Ui(t,512,512,ei);return f.wrapS=f.wrapT=Zi,f.magFilter=Re,f.minFilter=oi,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Eh=new Uint8Array(512);{let r=7,t=[...Array(256).keys()];for(let e=255;e>0;e--){r=r*16807%2147483647;let i=r%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)Eh[e]=t[e&255]}function ve(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,a=n*n*(3-2*n),o=s*s*(3-2*s),l=e&255,c=i&255,h=(d,f)=>Eh[Eh[d&255]+(f&255)];return((h(l,c)*(1-a)+h(l+1,c)*a)*(1-o)+(h(l,c+1)*(1-a)+h(l+1,c+1)*a)*o)/127.5-1}var Ht=1024,ke=1536,Zs=8192,pv=46080,Th=1181;async function bd(r){let t=await fetch(r);if(!t.ok)throw new Error(r+" "+t.status);return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function Md(r,t){let e=await bd(r),i=Ht*Ht,n=new Float32Array(i),s=new Int32Array(Ht);for(let a=0,o=0;a<Ht;a++){let l=0;for(let c=0;c<Ht;c++,o++){let h=e[o]|e[o+i]<<8,d=h>>>1^-(h&1);s[c]+=d,l+=s[c],n[o]=l*t-Th}}return n}async function mv(r){let t=await bd(r),e=t[0]|t[1]<<8|t[2]<<16,i=t[4]|t[5]<<8,n=o=>8+o*e,s=[],a=0;for(let o=0;o<e;o++)a=a+(t[n(2)+o]|t[n(3)+o]<<8)&65535,s.push({x:(t[n(0)+o]|t[n(1)+o]<<8)/40-800,z:a/40-800,sp:t[n(4)+o],s:t[n(5)+o]/100,a:t[n(6)+o]/256*6.2832,lean:t[n(7)+o]+t[n(8)+o]/256,own:o<i});return s}async function Qr(r){let t=await(await fetch(r)).blob();return createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}var jr=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},$s=()=>new Promise(r=>setTimeout(r)),xl=class{async load(t,e){let i=p=>m=>(e(p),m),[n,s,a,o,l,c,h,d,f,u]=await Promise.all([Md(t+"mid.bin",.2).then(i(.2)),Md(t+"far.bin",1).then(i(.2)),Qr(t+"cover.webp").then(i(.05)),Qr(t+"canopy_mid.webp").then(i(.05)),Qr(t+"sat_mid.webp").then(i(.1)),Qr(t+"sat_far.webp").then(i(.1)),Qr(t+"forest_far.webp").then(i(.05)),fetch(t+"paths.json").then(p=>p.json()),fetch(t+"creeks.json").then(p=>p.json()),mv(t+"trees.bin")]);Object.assign(this,{mid:n,far:s,paths:d,woods:u}),this.coverPx=this.pixels(a),this.canMidPx=this.pixels(o),this.satPx=this.pixels(l,1024);for(let p=0;p<Ht*Ht*4;p+=4)this.coverPx[p]<13&&(this.coverPx[p]=0);this.trail=this.steps(d),await $s(),await this.bakeNear(),this.creeks=md(this,f),await $s();let g=p=>{let m=new Ui(p,Ht,Ht,kr,Ti);return m.needsUpdate=!0,m},y=(p,m=!0)=>{let v=new ai(p);return v.flipY=!1,v.generateMipmaps=m,v.minFilter=m?oi:Re,v.anisotropy=8,v.needsUpdate=!0,v};this.tex={tNear:g(this.near),tMid:g(n),tFar:g(s),tCover:y(new ImageData(this.coverPx,Ht,Ht)),tSatMid:this.packed(l,o),tSatFar:this.packed(c,h)},await $s(),this.tex.tPath=this.pathMask(),this.tex.tNorN=this.normals(this.near,3),await $s(),this.tex.tNorM=this.normals(n,16),await $s(),this.tex.tNorF=this.normals(s,90)}steps(t){let e=new Set;for(let i in t){let n=i==="road"||i==="track"?3:i==="drive"?2:1;t[i].forEach(([s,a],o,l)=>{let c=l[o+1];if(!c)return;let h=Math.ceil(Math.hypot(c[0]-s,c[1]-a));for(let d=0;d<h;d++)for(let f=-n;f<=n;f++)for(let u=-n;u<=n;u++)e.add((Math.floor(s+(c[0]-s)*d/h)+f)*8192+Math.floor(a+(c[1]-a)*d/h)+u)})}return e}pathMask(){let i=document.createElement("canvas");i.width=i.height=2560;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,2560,2560),n.setTransform(2.5,0,0,2.5,2560/2,2560/2),n.lineCap=n.lineJoin="round";let s=(m,v)=>m.map(([b,M],S)=>{let _=m[Math.max(0,S-1)],x=m[Math.min(m.length-1,S+1)],w=Math.hypot(x[0]-_[0],x[1]-_[1])||1;return[b-(x[1]-_[1])/w*v,M+(x[0]-_[0])/w*v]}),a=(m,v,b)=>{n.strokeStyle=`rgba(255,0,0,${b})`,n.lineWidth=v,n.beginPath(),m.forEach(([M,S],_)=>{let x=m[_+1];_?x?n.quadraticCurveTo(M,S,(M+x[0])/2,(S+x[1])/2):n.lineTo(M,S):n.moveTo(M,S)}),n.stroke()},o=(m,v,b,M)=>{let S=n.createRadialGradient(m,v,b*.35,m,v,b);S.addColorStop(0,`rgba(255,0,0,${M})`),S.addColorStop(1,"rgba(255,0,0,0)"),n.fillStyle=S,n.beginPath(),n.arc(m,v,b,0,7),n.fill()};for(let m of Si){let v=b=>{n.beginPath();for(let M=0;M<=60;M++){let S=M/60*6.2832,_=.2,x=3;for(let w=0;w<12;w++){let E=(_+x)/2;_e(m.x+Math.cos(S)*E*9,m.z+Math.sin(S)*E*9)<b?_=E:x=E}n.lineTo(m.x+Math.cos(S)*_*9,m.z+Math.sin(S)*_*9)}n.fill()};for(let[b,M]of[[1.32,.16],[1.24,.22],[1.16,.35],[1.09,.6],[1.03,1]])n.fillStyle=`rgba(255,0,0,${M})`,v(b);for(let[b,M,S]of[[8.3,3.6,3.4],[5.4,7.9,3],[7.3,-2.3,2.6]])o(m.x+b,m.z+M,S,.7)}o(290.5,-68.2,8,.5),o(282.9,-81.4,8,.6),o(7.6,250.6,6,.55),o(5.1,256.8,4,.3),o(-348.57,230.65,3,.5);for(let m of this.creeks)for(let[v,b]of[[1.5,.2],[.8,.4],[.3,.8]])for(let M=0;M+1<m.length;M++){let S=m[M],_=m[M+1];Math.max(Math.abs(S.x),Math.abs(S.z))>520||(n.lineCap="butt",n.strokeStyle=`rgba(255,0,0,${b})`,n.lineWidth=2*S.w+v,n.beginPath(),n.moveTo(S.x,S.z),n.lineTo(_.x,_.z),n.stroke(),v<2&&(n.globalCompositeOperation="lighter",n.strokeStyle=`rgba(0,255,0,${v})`,n.lineWidth=2*S.w+v*1.4,n.stroke(),n.globalCompositeOperation="source-over"))}n.lineCap="round";for(let[m,v]of Oi)o(m,v,1.8,.55);let{road:l,track:c,drive:h,foot:d,foot2:f,foot3:u,foot5:g,yard:y}=this.paths;for(let m of[l,c]){a(m,4.6,.16),a(m,3.4,.24);for(let v of[-.82,.82])a(s(m,v),1.15,.4),a(s(m,v),.6,.7)}a(h,3.6,.14);for(let m of[-.74,.74])a(s(h,m),.95,.35),a(s(h,m),.5,.55);for(let m of[d,f,u,g,y])a(m,1.1,.2),a(m,.62,.32),a(m,.34,.5);let p=new Tr(i);return p.flipY=!1,p.anisotropy=8,p}packed(t,e){let n=this.pixels(t,2048),s=this.pixels(e,2048),a=new Uint8Array(n.buffer);for(let l=0;l<2048*2048;l++)a[l*4+3]=s[l*4];let o=new Ui(a,2048,2048,ei);return o.magFilter=Re,o.minFilter=oi,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}pixels(t,e){let i=document.createElement("canvas");i.width=i.height=e||t.width;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0,i.width,i.height),n.getImageData(0,0,i.width,i.height).data}normals(t,e){let i=new Uint16Array(Ht*Ht*4),n=Nr.toHalfFloat,s=n(1);for(let o=0,l=0;o<Ht;o++)for(let c=0;c<Ht;c++,l++){let h=t[c?l-1:l],d=t[c<Ht-1?l+1:l],f=t[o?l-Ht:l],u=t[o<Ht-1?l+Ht:l],g=(h-d)/(2*e),y=(f-u)/(2*e),p=1/Math.sqrt(g*g+y*y+1);i[l*4]=n(g*p),i[l*4+1]=n(p),i[l*4+2]=n(y*p),i[l*4+3]=s}let a=new Ui(i,Ht,Ht,ei,Xe);return a.magFilter=Re,a.minFilter=oi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}async bakeNear(){let t=this.near=new Float32Array(Ht*Ht),e=this.coverPx,i=this.mid,n=o=>{let l=o*o,c=l*o;return[(1-3*o+3*l-c)/6,(4-6*l+3*c)/6,(1+3*o+3*l-3*c)/6,c/6]},s=[];for(let o=0;o<Ht;o++){let l=((o+.5)*3-ke+Zs)/16-.5,c=Math.floor(l);s.push([c,n(l-c)])}for(let o=0,l=0;o<Ht;o++){let[c,h]=s[o],d=(o+.5)*3-ke;for(let f=0;f<Ht;f++,l++){let[u,g]=s[f],y=(f+.5)*3-ke,p=0;for(let b=0;b<4;b++){let M=(c-1+b)*Ht+u-1;p+=h[b]*(g[0]*i[M]+g[1]*i[M+1]+g[2]*i[M+2]+g[3]*i[M+3])}let m=1-jr(1150,1300,Math.max(Math.abs(y),Math.abs(d))),v=e[l*4+2]/255;p+=m*(1-v)*(ve(y/47+9,d/47)*1.1+ve(y/19,d/19+5)*.42+ve(y/8,d/8)*.12),t[l]=vd(y,d,p)}o%128===127&&await $s()}let a=t.slice();for(let o=6;o<Ht-6;o++)for(let l=6;l<Ht-6;l++){let c=o*Ht+l,h=e[c*4+2]/255;if(h<.02)continue;let d=0,f=0;for(let u=-4;u<=4;u++)for(let g=-4;g<=4;g++){let y=c+u*Ht+g,p=.02+(e[y*4+2]/255)**4;d+=a[y]*p,f+=p}t[c]=a[c]*(1-h)+(d/f-.12)*h}for(let o=0;o<Ht;o++){let l=(o+.5)*3-ke;if(Math.abs(l-di.z)<20)for(let c=0;c<Ht;c++){let h=(c+.5)*3-ke;Math.abs(h-di.x)<20&&(t[o*Ht+c]=yd(h,l,t[o*Ht+c]))}}for(let o of Si)for(let l=0;l<Ht;l++){let c=(l+.5)*3-ke;if(!(Math.abs(c-o.z)>30))for(let h=0;h<Ht;h++){let d=(h+.5)*3-ke;if(Math.abs(d-o.x)>30)continue;let f=_e(d,c),u=l*Ht+h,g=f<1?o.y-1.5*(1-f*f):o.y+.5*jr(1,1.35,f);t[u]+=(g-t[u])*(1-jr(1.35,2.3,f))}}}bil(t,e,i,n){let s=Math.min(1022.999,Math.max(0,(e+n)/(2*n)*Ht-.5)),a=Math.min(1022.999,Math.max(0,(i+n)/(2*n)*Ht-.5)),o=s|0,l=a|0,c=s-o,h=a-l,d=l*Ht+o;return(t[d]*(1-c)+t[d+1]*c)*(1-h)+(t[d+Ht]*(1-c)+t[d+Ht+1]*c)*h}nearH(t,e){let i=Math.min(1022.999,Math.max(1,(t+ke)/3)),n=Math.min(1022.999,Math.max(1,(e+ke)/3)),s=i|0,a=n|0,o=i-s-.5,l=n-a-.5,c=this.near,h=a*Ht+s,d=.5*(.5-o)**2,f=.75-o*o,u=.5*(.5+o)**2,g=y=>c[y-1]*d+c[y]*f+c[y+1]*u;return g(h-Ht)*.5*(.5-l)**2+g(h)*(.75-l*l)+g(h+Ht)*.5*(.5+l)**2}heightAt(t,e){let i=Math.max(Math.abs(t),Math.abs(e));if(i<1300)return this.nearH(t,e);let n=i<8100?this.bil(this.mid,t,e,Zs):0;if(i<1500){let o=1-jr(1300,1500,i);return n*(1-o)+this.nearH(t,e)*o}if(i<7200)return n;let s=this.bil(this.far,t,e,pv);if(i>=8100)return s;let a=1-jr(7200,8100,i);return s*(1-a)+n*a}normalAt(t,e,i=1.5){let n=this.heightAt(t-i,e)-this.heightAt(t+i,e),s=this.heightAt(t,e-i)-this.heightAt(t,e+i),a=Math.hypot(n,s,2*i);return[n/a,2*i/a,s/a]}onPath(t,e){return this.trail.has(Math.floor(t)*8192+Math.floor(e))}wetAt(t,e){return this.wet.get(dl(t,e))}deckAt(t,e){for(let i of this.decks){let n=t-i.x,s=e-i.z,a=n*i.ux+s*i.uz;if(Math.abs(a)<i.half&&Math.abs(n*i.uz-s*i.ux)<i.w+.15)return i.a+(i.b-i.a)*(a/i.half*.5+.5)}}taken(t,e){return this.wetAt(t,e)||Oi.some(i=>Math.abs(i[0]-t)<3&&Math.abs(i[1]-e)<3)||Si.some(i=>Math.abs(t-i.x)<22&&Math.abs(e-i.z)<20)&&_e(t,e)<1.7||Math.hypot(t-ji.x,e-ji.z)<5||Qi.some(i=>Math.abs(i[0]-t)<15&&Math.abs(i[1]-e)<15)}coverAt(t,e){let i=Math.floor((t+ke)/3),n=Math.floor((e+ke)/3);if(i<0||n<0||i>=Ht||n>=Ht){let a=Math.floor((t+Zs)/16),o=Math.floor((e+Zs)/16);return a<0||o<0||a>=Ht||o>=Ht?[0,0]:[this.canMidPx[(o*Ht+a)*4]/8,0]}let s=(n*Ht+i)*4;return[this.coverPx[s]/8,this.coverPx[s+1]/255]}satAt(t,e){let i=Math.floor((t+Zs)/16),n=Math.floor((e+Zs)/16),s=(n*Ht+i)*4,a=this.satPx;return[a[s]/255,a[s+1]/255,a[s+2]/255]}};var vl=class{constructor(t){this.land=t,this.dir=[-.979,-.203],this.speed=3.2,this.time=0,this.thermals=[]}set(t){this.speed=t}update(t){this.time+=t}at(t,e,i){let n=this.land,s=n.heightAt(t,i),a=60,o=(n.heightAt(t+a,i)-n.heightAt(t-a,i))/(2*a),l=(n.heightAt(t,i+a)-n.heightAt(t,i-a))/(2*a),c=Math.max(0,e-s),h=.55+.45*Math.min(1,c/60),d=1+.22*Math.sin(this.time*.31+t*.004)+.14*Math.sin(this.time*.83+i*.009),f=this.dir[0]*this.speed*h*d,u=this.dir[1]*this.speed*h*d,g=(f*o+u*l)*Math.exp(-c/180);for(let y of this.thermals){let p=Math.hypot(t-y.x-this.dir[0]*c*.25,i-y.z-this.dir[1]*c*.25)/y.r;p<2&&(g+=y.w*(1-p*p)*Math.exp(-p*p)*Math.min(1,c/80))}return[f,g,u]}};var Bi=192,Sd=1.25,gv=9;function wd(r){let t=new Be,e=new Float32Array((Bi+1)*(Bi+1)*3);for(let c=0,h=0;c<=Bi;c++)for(let d=0;d<=Bi;d++)e[h++]=d,e[h++]=0,e[h++]=c;let i=new Pe(e,3),n=new Ji(new K,1e9),s=(c,h)=>{let d=[],f=Bi/4;for(let g=0;g<Bi;g++)for(let y=0;y<Bi;y++){if(c!==null&&y>=f+c&&y<3*f+c&&g>=f+h&&g<3*f+h)continue;let p=g*(Bi+1)+y,m=p+1,v=p+Bi+1,b=v+1;y+g&1?d.push(p,v,m,m,v,b):d.push(p,v,b,p,b,m)}let u=new $t;return u.setAttribute("position",i),u.setIndex(new Pe(new Uint16Array(d),1)),u.boundingSphere=n,u},a=s(null),o={};for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)o[c+","+h]=s(c,h);let l=[];for(let c=0;c<gv;c++){let h=new qt({glslVersion:te,uniforms:{...r,uGrid:{value:new K(0,0,Sd*2**c)}},vertexShader:xv,fragmentShader:vv}),d=new Gt(c?o["0,0"]:a,h);d.frustumCulled=!1,d.renderOrder=5+c,t.add(d),l.push(d)}return t.update=c=>{let h=0,d=0;l.forEach((f,u)=>{let g=Sd*2**u,y=2*g,p=Math.round(c.x/y)*y,m=Math.round(c.z/y)*y;f.material.uniforms.uGrid.value.set(p,m,g),u&&(f.geometry=o[Math.round((h-p)/g)+","+Math.round((d-m)/g)]||o["0,0"]),h=p,d=m})},t}var xv=Bt+`
uniform vec3 uGrid; out vec3 vP; out float vShell;
void main(){
  vec2 ij=position.xz,d=(ij-${Bi/2}.)/${Bi/2}.; float a=sat((max(abs(d.x),abs(d.y))-.72)/.22);
  ij-=fract(ij*.5)*2.*a; vec2 p=(ij-${Bi/2}.)*uGrid.z+uGrid.xy;
  float h=groundH(p); vShell=0.;
  float e=edge(p); if(e>2350.){ // past the drawn trees the forest itself becomes the surface
    float w=smoothstep(2350.,2620.,e), c=e<7600.?texture(tSatMid,p/(2.*MID_H)+.5).a*31.9:texture(tSatFar,p/(2.*FAR_H)+.5).a*11.;
    vShell=w; h+=w*c*(.75+.5*texture(tNoise,p*.0021).r); }
  vP=vec3(p.x,h-curve(p),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,vv=Bt+ul+`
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
    float cut=smoothstep(.80,.70,n.y)*(1.-fl); near_=mix(near_,soilCol(p*1.7)*.8,cut*.8); ${Si.map(r=>`near_*=mix(1.,.42,(1.-smoothstep(.05,.42,P.y-${r.y.toFixed(2)}))*(1.-smoothstep(13.,16.,distance(p,vec2(${r.x.toFixed(2)},${r.z.toFixed(2)})))));`).join(" ")} if(e<511.) near_*=1.-.74*texture(tPath,p/1024.+.5).g; // wet mud

    alb=mix(alb,near_,wn); ao*=mix(1.,.34,smoothstep(1.5,6.,textureLod(tCover,p/(2.*NEAR_H)+.5,1.6).r*31.9)*wn);
    vec2 bn=vec2(texture(tNoise,p*.27+vec2(.003,0.)).r-f1,texture(tNoise,p*.27+vec2(0.,.003)).r-f1)*mix(2.,4.5,so);
    n=normalize(n-vec3(bn.x,0.,bn.y)*fade*wn);
  }
  float vis=sunVis(P+vec3(0.,vShell*3.,0.),n); float nl=max(dot(n,uSunDir),0.);
  vec3 v=normalize(uCam-vP); float rough=forest*vShell; nl=mix(nl,sat(dot(n,uSunDir)*.75+.25)*.9,rough);
  vec3 col=alb*(uSunCol*nl*vis+ambient(n)*ao);
  float back=pow(sat(dot(-v,uSunDir)),4.); col+=alb*uSunCol*vis*back*.35*(1.-rough)*wn*sat(nl*4.); // grass glows against the light
  o=vec4(aerial(col,vP),1.);
}`;var Xt=(r,t,e)=>new K(r,t,e),Ah=class{constructor(t,e){this.perch=[],this.r=ie(t),this.g=ie(t+77),this.f=ie(t+999),this.q=e,this.p=[],this.n=[],this.u=[],this.d=[],this.ix=[],this.cc=Xt(0,0,0),this.cr=Xt(1,1,1)}R(t,e){return t+(e-t)*this.r()}vert(t,e,i,n,s,a,o,l){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(i,n),this.d.push(s,a,o,l),this.p.length/3-1}tube(t,e,i,n=1,s=0){i=Math.max(3,Math.round(i*(this.q<1?.6:1)));let a=null,o=Xt(.31,.1,.94),l=0;for(let c=0;c<t.length;c++){let h=(c<t.length-1?t[c+1].clone().sub(t[c]):t[c].clone().sub(t[c-1])).normalize(),d=o.clone().cross(h).normalize(),f=h.clone().cross(d);c&&(l+=t[c].distanceTo(t[c-1]));let u=[];for(let g=0;g<=i;g++){let y=g/i*6.28318,p=d.clone().multiplyScalar(Math.cos(y)).addScaledVector(f,Math.sin(y));u.push(this.vert(t[c].clone().addScaledVector(p,e[c]),p,g/i,l,0,n,Math.min(1,t[c].y/22)*.5,s))}if(a)for(let g=0;g<i;g++)this.ix.push(a[g],u[g],a[g+1],a[g+1],u[g],u[g+1]);a=u}}card(t,e,i,n,s=1,a=1,o=1){let l=n.clone().normalize(),c=Xt(this.R(-1,1),this.R(-.6,.6),this.R(-1,1)).cross(l).normalize(),h=l.clone().cross(c),d=[],f=Xt((t.x-this.cc.x)/this.cr.x,(t.y-this.cc.y)/this.cr.y,(t.z-this.cc.z)/this.cr.z),u=Math.min(1,f.length());f.normalize();for(let[g,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let p=t.clone().addScaledVector(c,g*e*.5).addScaledVector(h,y*e*.5*o),m=f.clone().multiplyScalar(1.1).addScaledVector(l,.16).addScaledVector(c,g*.3).addScaledVector(h,y*.3).normalize();d.push(this.vert(p,m,(i%4+.5+g*.498)/4,((i>>2)+.5-y*.498)/3,1,s*(.62+.38*u*u),a,0))}this.ix.push(d[0],d[1],d[2],d[0],d[2],d[3])}tuft(t,e,i,n,s,a,o){for(let l=0;l<s;l++)this.card(t.clone().add(Xt(this.R(-.2,.2),this.R(-.15,.15),this.R(-.2,.2)).multiplyScalar(e)),e*this.R(.85,1.15),i,n.clone().add(Xt(this.R(-1,1),this.R(-1,1),this.R(-1,1)).multiplyScalar(l?1.1:.3)),a,o)}brush(t,e,i,n){let s=(m,v)=>m+(v-m)*this.f(),a=e.clone().normalize(),o=Xt(s(-1,1),.1,s(-1,1)).cross(a).normalize(),l=a.clone().cross(o),c=t.clone().addScaledVector(a,i*.3),h=this.q>=1,d=m=>m.clone().sub(c).multiplyScalar(1/i).addScaledVector(Xt((m.x-this.cc.x)/this.cr.x,(m.y-this.cc.y)/this.cr.y,(m.z-this.cc.z)/this.cr.z),.32).add(Xt(0,.12,0)).normalize(),f=(m,v,b,M,S)=>this.vert(m,d(m),v,b,1,n*M,S,0),u=.498,g=h?3:2,y=s(0,3);for(let m=0;m<g;m++){let v=y+m/g*3.1416,b=o.clone().multiplyScalar(Math.cos(v)).addScaledVector(l,Math.sin(v)),M=h?.88:1,S=[[-1,0],[1,0],[1,1],[-1,1]].map(([_,x])=>f(t.clone().addScaledVector(b,_*i*.6*M).addScaledVector(a,(x*1.02-.06)*i*M),(3.5+_*u)/4,(1.5+u-x*2*u)/3,x?1:.5,.4));this.ix.push(S[0],S[1],S[2],S[0],S[2],S[3])}{let m=t.clone().addScaledVector(a,i*(h?.42:.5)),v=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,M])=>f(m.clone().addScaledVector(o,b*i*.56).addScaledVector(l,M*i*.56),(.5+b*u)/4,(.5+M*u)/3,.86,.4));this.ix.push(v[0],v[1],v[2],v[0],v[2],v[3])}if(!h)return;let p=30;for(let m=0;m<p;m++){let v=m*2.39996+s(-.2,.2),b=1.62*Math.sqrt((m+.5)/p),M=o.clone().multiplyScalar(Math.cos(v)).addScaledVector(l,Math.sin(v)),S=i*s(.82,1.06)*(1-.2*b/1.6),_=i*.055,x=M.clone().cross(a).addScaledVector(M,s(-.5,.5)).addScaledVector(a,s(-.3,.3)).normalize(),w=m%4,E=t.clone(),T=null;for(let N=0;N<=3;N++){let U=N/3,A=b*(1.06-.62*U);N&&(E=E.clone().addScaledVector(M,Math.sin(A)*S/3).addScaledVector(a,Math.cos(A)*S/3));let F=[-1,1].map(B=>f(E.clone().addScaledVector(x,B*_),(w+.5+B*.4)/16,(2.5+u-U*2*u)/3,.46+.54*U,.4+.3*U));T&&this.ix.push(T[0],T[1],F[0],F[0],T[1],F[1]),T=F}}}geo(){let t=new $t;return t.userData.perch=this.perch,t.setAttribute("position",new wt(this.p,3)),t.setAttribute("normal",new wt(this.n,3)),t.setAttribute("uv",new wt(this.u,2)),t.setAttribute("aD",new wt(this.d,4)),t.setIndex(this.ix),t}},Rh=(r,t,e,i,n)=>{let s=r.R(0,6.28),a=Math.cos(s),o=Math.sin(s),l=[];for(let c=0;c<=n;c++){let h=c/n,d=e*h*t+Math.sin(h*3.14)*i;l.push(Xt(a*d,t*h-(c?0:.6),o*d))}return l},yl=(r,t)=>{let e=Math.min(.9999,t)*(r.length-1),i=e|0;return r[i].clone().lerp(r[i+1],e-i)};function ms(r,t,e){let i=r.q,n=Rh(r,t*.965,e.lean??.015,e.bow??.3,i<1?5:12),s=n.length-1,a=n.map((p,m)=>t*.0168*(1-.42*m/s-.3*(m/s)**8)*(m?1:1.35));r.tube(n,a,11,1,1);let o=e.whorls,l=n[s],c=e.R,h=e.S;r.cc=Xt(l.x,l.y-t*e.depth*.5,l.z),r.cr=Xt(c,t*e.depth*.62,c);let d=p=>l.y+h*.1-c*(e.drop??.2)*(p/c)**2.5,f=[],u=(p,m,v,b,M,S)=>{let _=i<1?3:S,x=[];for(let w=0;w<=_;w++){let E=w/_;x.push(Xt(p.x+(m.x-p.x)*E,p.y+(m.y-p.y)*E**b-M*Math.sin(3.1416*E),p.z+(m.z-p.z)*E))}return r.tube(x,x.map((w,E)=>v*(1-.62*E/_)),5,.62,1),w=>Xt(p.x+(m.x-p.x)*w,p.y+(m.y-p.y)*w**b-M*Math.sin(3.1416*w),p.z+(m.z-p.z)*w)},g=e.gap??0,y=r.g()*6.283;for(let p=0;p<(e.stubs??0);p++){let m=1-e.depth-.03-r.g()**1.4*.42,v=yl(n,m),b=r.g()*6.283,M=.18+r.g()**2*1.15,S=r.g()*.5-.15,_=.028+.018*r.g();r.tube([v,Xt(v.x+Math.cos(b)*(M*.5+.15),v.y+S*M*.4,v.z+Math.sin(b)*(M*.5+.15)),Xt(v.x+Math.cos(b)*(M+.15),v.y+S*M,v.z+Math.sin(b)*(M+.15))],[_*1.5,_*1.05,_*.8],5,.8,1)}for(let p=0;p<(e.dead??0);p++){let m=yl(n,1-e.depth-.02-r.g()*.1),v=y+2+r.g()*3,b=c*(.35+.35*r.g()),M=Xt(m.x+Math.cos(v)*b,m.y-b*(.02+.22*r.g()),m.z+Math.sin(v)*b),S=u(m,M,.05,1.5,-.05*b,5);for(let _=0;_<3;_++){let x=S(.45+.2*_),w=_%2?1:-1,E=.4+r.g()*.7;r.tube([x,Xt(x.x+Math.cos(v+w*.8)*E,x.y+E*(r.g()*.5-.2),x.z+Math.sin(v+w*.8)*E)],[.018,.007],3,.7,1)}}for(let p=0;p<o;p++){let m=p/(o-1),v=yl(n,1-(e.depth*(1-m)+.012)),b=e.young?c*(1.02-.84*m):c*(1-.66*m**1.25),M=Math.round(r.R(5.6,8)-(e.young?1:1.6*m)),S=r.R(0,6.283);for(let _=0;_<M;_++){let x=S+_/M*6.283+r.R(-.2,.2)*(1+1.2*g),w=b*r.R(.8-.5*g,1.06),E=Math.cos(x),T=Math.sin(x),N=e.young?v.y+w*(.1+.5*m):Math.max(v.y+w*.1,d(w)-h*(.55+.9*(1-m)*r.r())),U=Xt(v.x+E*w,N,v.z+T*w),A=e.young?1.5:1.15+1.5*(e.bowl??1);{let I=r.g(),C=Math.cos(x-y)>1-(e.hole??0)&&m<.75;if(m<.95&&(I<g||C&&I<.85)){if(r.g()<.55){let k=.12+.22*r.g();u(v,Xt(v.x+E*w*k,v.y+w*k*.1,v.z+T*w*k),.03+.01*w,1.2,0,2)}continue}}let F=u(v,U,.03+.0125*w,A,w*(e.young?.05:.035*(e.bowl??1)),6);f.push([U,E,T,1]);let B=Math.round((e.young?1.4:4.2)*w/c+r.R(-.3,.5));for(let I=0;I<B;I++){let C=.56+.36*(I+r.r()*.7)/Math.max(1,B),k=F(C),V=I%2?1:-1,D=(w*.3*(1.25-C)+h*.55)*r.R(.85,1.15),O=V*r.R(.65,1.05),L=E*Math.cos(O)-T*Math.sin(O),G=T*Math.cos(O)+E*Math.sin(O),H=Xt(k.x+L*D,0,k.z+G*D),Y=Math.hypot(H.x-l.x,H.z-l.z);H.y=e.young?k.y+D*.35:k.y+Math.max(.18*D,(d(Y)-h*.75-k.y)*r.R(.35,.85)),u(k,H,.016+.004*w,1.9,0,3),f.push([H,L,G,r.R(.74,.95)])}}}f.push([l.clone().add(Xt(0,-.1,0)),0,0,1.05]);for(let[p,m,v,b]of f){let M=Math.hypot(p.x-l.x,p.z-l.z),S=e.young?0:Math.min(1,Math.max(0,(d(M)-h*.5-p.y)/(h*1.6))),_=Xt(m*.34,1,v*.34).normalize(),x=h*b*(e.young?.62+.5*(l.y-p.y)/(t*e.depth):1);r.brush(p,_,x,1-.38*S),S<.2&&r.perch.push([p.x+_.x*x*.86,p.y+_.y*x*.86,p.z+_.z*x*.86])}}function yv(r,t){let e=r.q,i=Rh(r,t,.008,.15,6);r.tube(i,i.map((s,a)=>t*.0125*(1-.9*a/6)),8,1,2),r.cc=Xt(0,t*.55,0),r.cr=Xt(t*.2,t*.5,t*.2);let n=e<1?11:17;for(let s=0;s<n;s++){let a=s/n,o=.26+.73*a,l=yl(i,o),c=t*.215*(1-a)**.75*(a<.14?.75:1)+.4,h=e<1?5:6,d=r.R(0,6.28);for(let f=0;f<h;f++){let u=d+f/h*6.283+r.R(-.3,.3),g=c*r.R(.75,1.12),y=Math.cos(u),p=Math.sin(u),m=b=>Xt(l.x+y*g*b,l.y+g*(.12+.38*a)*b+g*.16*b*b,l.z+p*g*b);(e>=1||f%2)&&r.tube([m(0),m(.5),m(1)],[.055,.035,.012],3,.55,2);let v=e<1?2:4;for(let b=0;b<v;b++){let M=.35+.68*(b+.5)/v;r.tuft(m(M),(e<1?2.3:1.55)*(.65+.5*(1-a)),1,Xt(y*.4,1,p*.4),e<1?1:2,.55+.45*M,.7)}}}r.perch.push([i[6].x,t*1.02,i[6].z]),r.tuft(Xt(i[6].x,t*.985,i[6].z),1.3,1,Xt(1,.4,0),2,1,.8)}function ta(r,t,e){let i=r.q,n=[],s=e.stems||1;r.cc=Xt(0,t*(e.cy??.68),0),r.cr=Xt(t*e.w,t*(e.ch??.36),t*e.w);let a=(l,c,h,d,f)=>{let u=f===0?4:2,g=[l.clone()],y=c.clone(),p=l.clone();for(let S=1;S<=u;S++)y.add(Xt(r.R(-.16,.16),r.R(0,.1),r.R(-.16,.16)).multiplyScalar(e.twist??1)).normalize(),p=p.clone().addScaledVector(y,h/u),g.push(p);let m=d*(f>=e.levels-1?.35:.66);(f<(i<1?3:4)||e.bare)&&r.tube(g,g.map((S,_)=>d+(m-d)*_/u),f?f>2?3:5:8,f?.75:1,0);let v=e.levels;if(f>=v-2&&f<v&&n.push([g[1],y,f]),f>=v){n.push([p,y,f]);return}let b=f===0?3+(r.r()>.5):2+(r.r()>.62),M=r.R(0,6.28);for(let S=0;S<b;S++){let _=p.clone().addScaledVector(y,-m*1.1),x=M+S/b*6.283+r.R(-.4,.4),w=(f?.62:.52)*(e.spread??1)*r.R(.7,1.25),E=Xt(1,0,.2).cross(y).normalize(),T=y.clone().cross(E);a(_,y.clone().multiplyScalar(Math.cos(w)).addScaledVector(E,Math.cos(x)*Math.sin(w)).addScaledVector(T,Math.sin(x)*Math.sin(w)).add(Xt(0,.12,0)).normalize(),h*(f?.74:.5)*r.R(.8,1.15),m*.9,f+1)}};for(let l=0;l<s;l++){let c=l*2.4+r.R(0,1);a(Xt(Math.cos(c)*.3*(s-1),-.5,Math.sin(c)*.3*(s-1)),Xt(Math.cos(c)*(s>1?.24:.05),1,Math.sin(c)*(s>1?.24:.05)).normalize(),t*(e.bole??.42)*r.R(.88,1.08),t*.019/Math.sqrt(s),0)}if(e.skirt)for(let l=0;l<9;l++){let c=l*2.4+r.R(-.4,.4),h=t*r.R(.36,.54),d=t*e.w*r.R(.35,.62),f=Xt(Math.cos(c)*d,h,Math.sin(c)*d),u=Xt(0,h*.72,0);r.tube([u,u.clone().lerp(f,.5).add(Xt(0,-.1,0)),f],[t*.005,t*.0035,t*.0015],4,.6,0),n.push([Xt(Math.cos(c)*d,h,Math.sin(c)*d),Xt(Math.cos(c),.4,Math.sin(c)),9])}for(let[l,,c]of n)c===e.levels&&r.perch.push([l.x,l.y+(e.bare?0:t*(e.ls??.13)*.55),l.z]);let o=(e.dens??1)*(i<1?1:2.4);for(let[l,c,h]of n){let d=o*(h>=e.levels?1:.6);d=Math.floor(d)+(r.r()<d%1);for(let f=0;f<d;f++){let u=t*(e.ls??.13)*(i<1?1.45:1),g=l.clone().add(Xt(r.R(-1,1),r.R(-.6,.8),r.R(-1,1)).multiplyScalar(u*.45)),y=(g.y-r.cc.y)/r.cr.y;r.card(g,u*r.R(.8,1.2),e.tile,c.clone().add(Xt(r.R(-1,1),r.R(-.4,1.2),r.R(-1,1))),Math.min(1,.72+.3*y),1)}}}function _v(r,t){let e=Rh(r,t,.05,.1,4);r.tube(e,[.17,.14,.13,.13,.12],7,.6,3);let i=e[4];r.cc=Xt(i.x,t-.8,i.z),r.cr=Xt(2,1.5,2);let n=r.q<1?11:20;for(let s=0;s<n;s++){let a=s*2.4,o=r.R(1.6,2.3),l=.15+1.05*s/n,c=Math.cos(a),h=Math.sin(a),d=-h,f=c,u=5,g=null;for(let y=0;y<=u;y++){let p=y/u,m=o*p*.95,v=o*(l*p-(.55+l*.55)*p*p),b=.36,M=[-1,1].map(S=>r.vert(Xt(i.x+c*m+d*S*b,i.y+v-Math.abs(S)*.03,i.z+h*m+f*S*b),Xt(-c*(p-.3)*.4+d*S*.3,1,-h*(p-.3)*.4+f*S*.3).normalize(),(2+.004+p*.992)/4,(1+.5+S*.49)/3,1,.55+.45*p,p,0));g&&r.ix.push(g[0],M[0],g[1],g[1],M[0],M[1]),g=M}}}function Mv(r,t){r.cc=Xt(0,t*.25,0),r.cr=Xt(t*.62,t*.75,t*.62);let e=r.q<1?9:26;for(let i=0;i<e;i++){let n=i*2.4,s=Math.asin((i+.5)/e),a=t*.42*r.R(.7,1.1),o=Xt(Math.cos(n)*Math.cos(s)*a,t*.16+Math.sin(s)*a*1.35,Math.sin(n)*Math.cos(s)*a);r.card(o,t*(r.q<1?.62:.44)*r.R(.8,1.2),3,Xt(Math.cos(n)+r.R(-.6,.6),.5+r.R(-.5,.5),Math.sin(n)+r.R(-.6,.6)),.85,.6)}}var tn=[{id:"araucariaA",h:21,f:r=>ms(r,21,{depth:.2,R:7,S:1.62,whorls:6,gap:.08,stubs:7})},{id:"araucariaB",h:18,f:r=>ms(r,18,{depth:.22,R:5.7,S:1.5,whorls:5,lean:.06,bow:1,bowl:.12,drop:.12,gap:.1,stubs:6,dead:1})},{id:"araucariaC",h:24,f:r=>ms(r,24,{depth:.24,R:7.9,S:1.75,whorls:7,bow:.4,drop:.26,gap:.14,stubs:9,dead:1})},{id:"araucariaJovem",h:11,f:r=>ms(r,11,{depth:.74,R:2.9,S:1.15,whorls:10,young:1})},{id:"pinus",h:20,f:r=>yv(r,20)},{id:"canela",h:13,f:r=>ta(r,13,{w:.34,cy:.6,ch:.42,levels:4,tile:2,dens:1.7,ls:.18,bole:.25,spread:.95,skirt:1})},{id:"guamirim",h:11,f:r=>ta(r,11,{w:.32,cy:.6,ch:.42,levels:4,tile:3,dens:1.35,ls:.165,stems:2,bole:.25,skirt:1})},{id:"bracatinga",h:14,f:r=>ta(r,14,{w:.24,cy:.68,ch:.36,levels:4,tile:3,dens:1.3,ls:.15,bole:.4,spread:.78})},{id:"florida",h:11,f:r=>ta(r,11,{w:.32,cy:.62,ch:.4,levels:4,tile:4,dens:1.2,ls:.16,bole:.28})},{id:"nua",h:12,f:r=>ta(r,12,{w:.3,levels:5,tile:5,dens:.24,ls:.1,bole:.42,bare:1,spread:.95,twist:1.7})},{id:"xaxim",h:3.4,f:r=>_v(r,3.4)},{id:"vassoura",h:1.5,f:r=>Mv(r,1.5)},{id:"araucariaD",h:20,f:r=>ms(r,20,{depth:.24,R:6.8,S:1.55,whorls:6,lean:.03,bow:.7,bowl:.8,gap:.16,hole:.75,stubs:11,dead:2})},{id:"araucariaE",h:22,f:r=>ms(r,22,{depth:.3,R:5.6,S:1.45,whorls:6,lean:.02,bow:-.6,bowl:.5,drop:.1,gap:.36,stubs:12,dead:3})},{id:"araucariaF",h:16,f:r=>ms(r,16,{depth:.46,R:4.9,S:1.4,whorls:8,lean:.03,bow:.5,bowl:.6,drop:.34,gap:.2,hole:.3,stubs:6,dead:1})}],Ed=[0,1,2,3,12,13,14],Ch=(r,t)=>{let e=new Ah(100+r*17,t);return tn[r].f(e),e.perch.sort((i,n)=>n[1]-i[1]).splice(9),e.geo()};var en=8,Ph=2,ea=tn.length,_l=78,Ml=26,bv=5,Sv=2600,Rd="vec2 leanOff(float w,float y){ float A=floor(w)/1000.,q=fract(w)*6.2832,t=clamp(y/20.,0.,1.2); return vec2(cos(q),sin(q))*A*y*(.35+.65*t)+vec2(-sin(q),cos(q))*(fract(q*3.7)-.5)*A*18.*sin(3.1416*min(t,1.)); }",Cd=(r,t)=>{let e=Math.floor(r)/1e3,i=r%1*6.2832,n=Math.min(1.2,Math.max(0,t/20)),s=e*t*(.35+.65*n),a=(i*3.7%1-.5)*e*18*Math.sin(3.1416*Math.min(n,1));return[Math.cos(i)*s-Math.sin(i)*a,Math.sin(i)*s+Math.cos(i)*a]},Ih=`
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
}`,Td=r=>Bt+Rd+`
in vec4 aD; in vec4 iA; in vec4 iB; // iA: xyz scale, iB: cos sin tint seed
uniform vec4 uRange; ${r?"uniform mat4 uVP;":""}
out vec3 vW,vN,vL; out vec2 vU; out vec4 vD; out float vFade,vTint; flat out vec3 vB;
void main(){ vB=iA.xyz;
  vec3 p=position*iA.w; vL=p; p=vec3(p.x*iB.x+p.z*iB.y,p.y,-p.x*iB.y+p.z*iB.x); vec3 w=p+iA.xyz; w.xz+=leanOff(iB.w,max(p.y,0.));
  vec3 g=gust(iA.xz); float s=aD.z; float hh=sat(p.y/18.);
  w.xz+=g.xy*(hh*hh*.34)+ (aD.x>.5?1.:0.)*vec2(sin(uTime*2.1+dot(w,vec3(1.3,.7,.9))),cos(uTime*1.7+dot(w,vec3(.8,1.1,1.4))))*.035*s*(.4+g.z);
  float d=distance(iA.xyz,uCam); vFade=min(smoothstep(uRange.x-1.,uRange.x+uRange.z,d),1.-smoothstep(uRange.y-uRange.z,uRange.y,d));
  vN=vec3(normal.x*iB.x+normal.z*iB.y,normal.y,-normal.x*iB.y+normal.z*iB.x); vU=uv; vD=aD; vTint=iB.z; vW=w;
  gl_Position=${r?"uVP*vec4(w,1.)":"projectionMatrix*viewMatrix*vec4(w,1.)"}; if(vFade<=0.) gl_Position=vec4(2.,2.,2.,1.);
}`,wv=Bt+Ih+`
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
}`,Ev="in vec4 aD; out vec3 vN,vL; out vec2 vU; out vec4 vD; void main(){ vN=normal; vL=position; vU=uv; vD=aD; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Tv=Bt+Ih+`in vec3 vN,vL; in vec2 vU; in vec4 vD; uniform sampler2D tLeaf; layout(location=0) out vec4 o; layout(location=1) out vec4 o1;
void main(){ vec3 alb; if(vD.x>.5){ vec4 t=texture(tLeaf,vU); if(t.a<.42) discard; alb=t.rgb; } else alb=barkCol(vL,vU,vD.w,vN); vec3 n=normalize(vN); o=vec4(sqrt(alb),1.); o1=vec4(n*.5+.5,vD.y*(vD.x>.5?1.:.5)); }`,Av=Bt+Rd+`
in vec4 iA,iB; in float iS; uniform vec4 uSpec[${ea}]; uniform float uNearR; out vec3 vW; out vec2 vU,vU2; out float vMix,vTint,vFade; flat out vec2 vRot; flat out vec3 vB;
void main(){ vB=iA.xyz;
  vec4 sp=uSpec[int(iS+.5)]; float R=sp.x*iA.w,cy=sp.y*iA.w; vec3 c=iA.xyz+vec3(0.,cy,0.); vec3 v=uCam-c; float d=length(v); v/=d;
  vFade=smoothstep(uNearR-${bv}.,uNearR,distance(iA.xyz,uCam));
  vec3 r=normalize(cross(vec3(0.,1.,0.),v)),u=cross(v,r); vec2 q=position.xy; vec3 w=c+(r*q.x+u*q.y)*R; w.xz+=leanOff(iB.w,max(0.,w.y-iA.y));
  vec3 g=gust(iA.xz); float hh=sat((q.y+1.)*.5); w.xz+=g.xy*hh*hh*.22;
  float az=atan(v.x*iB.x-v.z*iB.y,v.x*iB.y+v.z*iB.x); float f=az/6.2831853*${en}.+${en}.; float f0=floor(f); vMix=f-f0;
  float el=asin(clamp(v.y,-1.,1.)); float row=el>.38?1.:0.; vec2 cell=vec2(q.x*.5+.5,q.y*.5+.5);
  vec2 N=vec2(${en*Ph}.,${ea}.); vU=(vec2(mod(f0,${en}.)+row*${en}.,iS)+cell)/N; vU2=(vec2(mod(f0+1.,${en}.)+row*${en}.,iS)+cell)/N;
  vRot=iB.xy; vTint=iB.z; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w.x,w.y-curve(w.xz),w.z,1.); if(vFade<=0.) gl_Position=vec4(2.,2.,2.,1.);
}`,Rv=Bt+Ih+`
in vec3 vW; in vec2 vU,vU2; in float vMix,vTint,vFade; flat in vec2 vRot; flat in vec3 vB; uniform sampler2D tImpA,tImpN; uniform vec2 uTile; layout(location=0) out vec4 o;
void main(){
  float k=smoothstep(.25,.75,vMix),cut=mix(1.1,.45,smoothstep(.05,1.,vFade)); // between two baked views: a true blend of both
  vec2 gx=dFdx(vU),gy=dFdy(vU); vec4 t=mix(textureGrad(tImpA,vU,gx,gy),textureGrad(tImpA,vU2,gx,gy),k); vec2 dx=gx*uTile,dy=gy*uTile; float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
  float a=t.a*(1.+min(lod,5.)*.26); a=(a-cut)/max(fwidth(t.a),.06)+.5; if(a<.08) discard;
  vec4 m=mix(textureGrad(tImpN,vU,gx,gy),textureGrad(tImpN,vU2,gx,gy),k)/max(t.a,.02); t.rgb/=max(t.a,.02); /* undo blending with the empty background */ vec3 n=normalize(m.xyz*2.-1.+1e-4); n=vec3(n.x*vRot.x+n.z*vRot.y,n.y,-n.x*vRot.y+n.z*vRot.x);
  vec3 alb=t.rgb*t.rgb*mix(vec3(.80,.90,.86),vec3(1.14,1.05,.82),vTint); vec3 v=normalize(uCam-vW);
  float vis=terrainVis(vW+uSunDir*1.5,1.); vec3 c=leafLight(alb,n,v,vis,m.a*1.04*sqrt(canopyShade(vB,vW.y-vB.y)),smoothstep(.45,.6,m.a+.1));
  o=vec4(aerial(c,vW),sat(a));
}`,Ad=[9.8,2],bl=class{constructor(t,e,i){this.U=t,this.land=e,this.q=i,this.group=new Be,this.shadow=new Fi,this.last=new K(1e9,0,0)}place(){let t=this.land,e=ie(42),i=this.trees=[],n=this.q.trees,s=this.cells=new Map,a=700,o=(d,f)=>Math.min(1,Math.max(0,.5+.38*ve(d/70,f/70)+(e()-.5)*.6)),l=(d,f,u,g,y=1)=>{let p=(b,M)=>{let S=Math.sin(d*b+f*M)*43758.5453;return S-Math.floor(S)};u<3&&p(12.99,78.23)<.5&&(u=12+Math.floor(p(39.3,11.1)*3));let m=g/tn[u].h,v=(u===4?18:u===3?55:u<3||u>11?105:90)*p(7.17,31.7)**1.5;i.push({lean:Math.floor(v)+p(3.1,17.7)*.999,x:d,z:f,y:t.heightAt(d,f)-.08,s:m*y,sp:u,a:e()*6.283,tint:o(d,f)})};for(let d of t.woods)(d.own||e()<n)&&i.push({...d,y:t.heightAt(d.x,d.z)-.08,tint:o(d.x,d.z)});t.woods=null;let c=(d,f,u)=>{let g=ve(d/260+3.3,f/260+1.7),y=ve(d/150+20,f/150),p=e();if(g>.46)return[4,u*1.1+5+e()*4];if(p<.11+.16*Math.max(0,y)){let m=e();return m<.3?[0,16+e()*6]:m<.55?[1,14+e()*5]:m<.75?[2,18+e()*6]:[3,6+e()*6]}return p<.6?[5,u*.9+2.5+e()*3.5]:p<.8?[6,u*.8+2.2+e()*3]:p<.91?[7,u+3+e()*3.5]:p<.935?[8,u*.8+3+e()*2]:[9,u*.9+3+e()*3]},h=(d,f,u,g)=>{let y=Math.ceil(f/u);for(let p=-y;p<y;p++)for(let m=-y;m<y;m++){let v=(m+e())*u,b=(p+e())*u,M=Math.max(Math.abs(v),Math.abs(b)),S=Math.hypot(v,b)<a;if(M<d||M>=f||S!==!d)continue;let[_,x]=t.coverAt(v,b);if(!(t.onPath(v,b)||t.taken(v,b))){if(S)if(_>2){let w=(E,T)=>{let N=v+e()*4-2,U=b+e()*4-2;t.coverAt(N,U)[0]>1&&!t.onPath(N,U)&&l(N,U,E,T)};e()<.1&&w(10,1.7+e()*2.2),e()<.55&&w(11,1+e()*1.7)}else x<.25&&e()<.0345&&Math.hypot(v-Ad[0],b-Ad[1])>46&&ve(v/60,b/60+40)>.1&&!Jr(v,b).in&&Oi.every(w=>Math.hypot(w[0]-v,w[1]-b)>14)&&l(v,b,11,.7+e()*1.3);else if(_>2){if(e()<Math.min(1,.35+_*.11)){let[w,E]=c(v,b,_);l(v,b,w,E,g)}}else if(x<.25){let w=e(),E=u*u/30;w<.0045*E?l(v,b,[0,1,2][e()*3|0],15+e()*7):w<.0105*E&&l(v,b,e()<.6?9:6,6+e()*5)}}}};h(0,701,5.4/Math.sqrt(n),1),h(1,1530,8.6/Math.sqrt(n),1.22),h(1530,Sv,14/Math.sqrt(n),1.6);for(let d of i){let f=Math.floor(d.x/8)+","+Math.floor(d.z/8);(s.get(f)||s.set(f,[]).get(f)).push(d)}}bake(t){let e=this.leaf=fd(),i=this.q.tile,n=i*en*Ph,s=i*ea,a=new Ie(n,s,{count:2,minFilter:oi,magFilter:Re,generateMipmaps:!0,anisotropy:4}),o=new qt({glslVersion:te,uniforms:{...this.U,tLeaf:{value:e}},vertexShader:Ev,fragmentShader:Tv,side:oe});this.geo=tn.map((d,f)=>[Ch(f,1),Ch(f,.5)]),this.spec=[];let l=new Hn(-1,1,1,-1,.1,200),c=new Fi,h=t.autoClear;t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.autoClear=!1,a.scissorTest=!0;for(let d=0;d<ea;d++){let f=this.geo[d][0];f.computeBoundingBox();let u=f.boundingBox,g=0,y=f.attributes.position;for(let b=0;b<y.count;b++)g=Math.max(g,Math.hypot(y.getX(b),y.getZ(b)));let p=u.max.y/2,m=Math.max(g,p)*1.03;this.spec.push(new ee(m,p,0,0));let v=new Gt(f,o);c.clear(),c.add(v),l.left=l.bottom=-m,l.right=l.top=m,l.updateProjectionMatrix();for(let b=0;b<Ph;b++)for(let M=0;M<en;M++){let S=M/en*6.2831853,_=b*.72,x=80;l.position.set(Math.sin(S)*Math.cos(_)*x,p+Math.sin(_)*x,Math.cos(S)*Math.cos(_)*x),l.lookAt(0,p,0),a.viewport.set((b*en+M)*i,d*i,i,i),a.scissor.copy(a.viewport),t.setRenderTarget(a),t.render(c,l)}}a.scissorTest=!1,t.setRenderTarget(null),t.autoClear=h,this.rt=a}build(){let t=this.U,e={value:this.leaf},i=new qt({glslVersion:te,uniforms:{...t,tLeaf:e,tImpA:{value:this.rt.textures[0]},tImpN:{value:this.rt.textures[1]},uSpec:{value:this.spec},uNearR:{value:_l},uTile:{value:new Vt(this.rt.width,this.rt.height)}},vertexShader:Av,fragmentShader:Rv,side:oe});i.alphaToCoverage=this.q.samples>0,i.forceSinglePass=!0;let n=new Map;for(let l of this.trees){if(l.sp===11&&Math.hypot(l.x,l.z)>760)continue;let c=Math.floor(l.x/200)+","+Math.floor(l.z/200);(n.get(c)||n.set(c,[]).get(c)).push(l)}let s=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]);for(let l of n.values()){let c=l.length,h=new Float32Array(c*4),d=new Float32Array(c*4),f=new Float32Array(c),u=new dn;l.forEach((p,m)=>{h.set([p.x,p.y,p.z,p.s],m*4),d.set([Math.cos(p.a),Math.sin(p.a),p.tint,p.lean],m*4),f[m]=p.sp,u.expandByPoint(new K(p.x,p.y,p.z)),u.expandByPoint(new K(p.x,p.y+28,p.z))});let g=new Ei;g.setAttribute("position",new Pe(s,3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("iA",new Je(h,4)),g.setAttribute("iB",new Je(d,4)),g.setAttribute("iS",new Je(f,1)),g.instanceCount=c,g.boundingSphere=u.getBoundingSphere(new Ji),g.boundingSphere.radius+=12;let y=new Gt(g,i);y.renderOrder=3,y.userData.c=g.boundingSphere.center,this.group.add(y)}this.impostors=this.group.children.slice(),this.sets=[];let a=this.cap=1100,o=this.uVP={value:new Ce};for(let l=0;l<ea;l++)for(let c=0;c<2;c++){let h=new Ei,d=this.geo[l][c];for(let b of["position","normal","uv","aD"])h.setAttribute(b,d.attributes[b]);h.setIndex(d.index);let f=new Je(new Float32Array(a*4),4),u=new Je(new Float32Array(a*4),4);f.setUsage(ds),u.setUsage(ds),h.setAttribute("iA",f),h.setAttribute("iB",u),h.instanceCount=0;let g=c?[Ml-5,_l,5,1]:[-10,Ml,5,-1],y=(b,M,S)=>new qt({glslVersion:te,uniforms:{...t,tLeaf:e,uRange:{value:new ee(...g)},uVP:o},vertexShader:b,fragmentShader:M,side:oe,...S}),p=y(Td(!1),wv);p.alphaToCoverage=this.q.samples>0,p.forceSinglePass=!0;let m=new Gt(h,p);m.frustumCulled=!1,m.renderOrder=c?1:0,this.group.add(m);let v={s:l,l:c,g:h,a:f,b:u,m,sh:null};if(c){let b=new Ei;for(let w in h.attributes)b.setAttribute(w,h.attributes[w]);b.setIndex(d.index);let M=new Je(new Float32Array(a*4),4),S=new Je(new Float32Array(a*4),4);b.setAttribute("iA",M),b.setAttribute("iB",S);let _=y(Td(!0),Cv);_.uniforms.uRange.value.set(-10,200,1,1),_.forceSinglePass=!0;let x=new Gt(b,_);x.frustumCulled=!1,this.shadow.add(x),v.sh={g:b,a:M,b:S,m:x}}this.sets.push(v)}}near(t,e,i,n){let s=Math.ceil(i/8),a=Math.floor(t/8),o=Math.floor(e/8);for(let l=-s;l<=s;l++)for(let c=-s;c<=s;c++){let h=this.cells.get(a+c+","+(o+l));if(h)for(let d of h)n(d,Math.hypot(d.x-t,d.z-e))}}update(t){if(t.distanceToSquared(this.last)<6)return!1;this.last.copy(t);for(let e of this.sets)e.n=0,e.k=0;this.near(t.x,t.z,_l+4,(e,i)=>{let n=Math.hypot(i,e.y-t.y);if(n>_l+4)return;let s=(l,c)=>{l.a.array.set([e.x,e.y,e.z,e.s],c*4),l.b.array.set([Math.cos(e.a),Math.sin(e.a),e.tint,e.lean],c*4)},a=this.sets[e.sp*2],o=this.sets[e.sp*2+1];n<Ml+4&&a.n<this.cap&&s(a,a.n++),n>Ml-9&&o.n<this.cap&&s(o,o.n++),o.k<this.cap&&s(o.sh,o.k++)});for(let e of this.sets)e.g.instanceCount=e.n,e.m.visible=e.n>0,e.a.needsUpdate=e.b.needsUpdate=!0,e.sh&&(e.sh.g.instanceCount=e.k,e.sh.m.visible=e.k>0,e.sh.a.needsUpdate=e.sh.b.needsUpdate=!0);return this.impostors.forEach(e=>{let i=Math.hypot(e.userData.c.x-t.x,e.userData.c.z-t.z);e.renderOrder=2+i/1e3}),!0}},Cv="precision highp float; in vec2 vU; in vec4 vD; in float vFade; uniform sampler2D tLeaf; layout(location=0) out vec4 o; void main(){ if(vD.x>.5&&texture(tLeaf,vU).a<.45) discard; o=vec4(1.); }";function Pd(r,t){let e=new Be,i=(s,a,o,l,c,h,d)=>{let f=ie(9+a),u=[],g=[];for(let M=0;M<o;M++){let S=f()*6.283,_=Math.sqrt(f())*.5,x=.25+f()*.75,w=.55+f()*.45,E=u.length/4;for(let T=0;T<=l;T++)for(let N of T===l?[0]:[-1,1])u.push(M+(N+1)*.25,T/l,S,Math.round(x*10)+w*.99);for(let T=0;T<l;T++){let N=E+T*2;T===l-1?g.push(N,N+1,N+2):g.push(N,N+1,N+2,N+1,N+3,N+2)}}let y=new Ei;y.setAttribute("position",new Pe(new Float32Array(u.length/4*3),3)),y.setAttribute("aB",new wt(u,4)),y.setIndex(g);let p=new Float32Array(s*4),m=Math.ceil(Math.sqrt(s));for(let M=0;M<s;M++)p[M*4]=(M%m+f())/m*a,p[M*4+1]=((M/m|0)+f())/m*a,p[M*4+2]=f(),p[M*4+3]=f();y.setAttribute("iO",new Je(p,4)),y.instanceCount=s;let v=new qt({glslVersion:te,uniforms:{...r,uL:{value:new ee(a,c,h,d)}},vertexShader:Pv,fragmentShader:Iv,side:oe});v.forceSinglePass=!0;let b=new Gt(y,v);return b.frustumCulled=!1,b.renderOrder=4,e.add(b),b},n=t.grass;return n>0&&(i(Math.round(3e4*n),26,7,3,.0065,.15,0),i(Math.round(42e3*n),84,5,2,.017,.19,10)),e}var Pv=Bt+ul+`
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
}`,Iv=Bt+`
in vec3 vW,vN,vC; in float vT; layout(location=0) out vec4 o;
void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float vis=sunVis(vW,n),nl=dot(n,uSunDir); vec3 c=vC*(uSunCol*vis*sat(nl*.8+.2)+ambient(n)*mix(.55,1.,vT));
  c+=vC*vec3(1.2,1.25,.6)*uSunCol*vis*pow(sat(dot(-v,uSunDir)),3.)*.85*vT; o=vec4(aerial(c,vW),1.); }`;var Id=r=>Bt+`
in vec3 aC; in vec4 aB; // leg number, how much it follows the leg, kind (1 2 ears, 3 tail, 4 eye), how far out on it
uniform vec4 uNeck,uSwing,uFlex,uMisc,uRigA,uRigB,uRigC; ${r?"uniform mat4 uVP;":""} out vec3 vW,vN,vC,vO; out float vE;
void turn(inout vec3 p,inout vec3 n,vec2 c,float a){ float s=sin(a),k=cos(a); vec2 q=p.yz-c; p.yz=vec2(q.x*k-q.y*s,q.x*s+q.y*k)+c; n.yz=vec2(n.y*k-n.z*s,n.y*s+n.z*k); }
void yaw(inout vec3 p,inout vec3 n,float z,float a){ float s=sin(a),k=cos(a); vec2 q=vec2(p.x,p.z-z); p.xz=vec2(q.x*k+q.y*s,q.y*k-q.x*s)+vec2(0.,z); n.xz=vec2(n.x*k+n.z*s,n.z*k-n.x*s); }
void main(){ vec3 p=position,n=normal; vO=p; vE=step(3.5,aB.z);
  if(aB.y>0.){ int i=int(aB.x+.5); bool f=i<2; vec2 hip=f?uRigB.xy:uRigB.zw,kn=f?uRigC.xy:uRigC.zw; float fx=uFlex[i]; turn(p,n,kn,(f?fx:-fx*.75)*smoothstep(kn.x+.07,kn.x-.07,p.y)*aB.y); turn(p,n,hip,-uSwing[i]*aB.y*smoothstep(hip.x+.12,hip.x-.20,position.y)); }
  if(aB.z>.5&&aB.z<2.5){ float e=aB.z<1.5?uMisc.y:uMisc.z; p.y-=e*.16*aB.w; p.z-=abs(e)*.07*aB.w; }
  else if(aB.z>2.5&&aB.z<3.5){ p.x+=uMisc.x*aB.w*aB.w*.42; turn(p,n,vec2(uRigA.y>-9.?1.25:0.,-.83),uMisc.w*smoothstep(0.,.25,aB.w)*(1.-.35*aB.w)); }
  vec2 d=uRigA.zw-uRigA.xy; float L=length(d); d/=L; float t=dot(position.yz-uRigA.xy,d)/L; // along the neck
  if(t>0.){ float h=smoothstep(.86,1.16,t),w=smoothstep(.02,.80,t); yaw(p,n,uRigA.w,uNeck.w*h); turn(p,n,uRigA.zw,uNeck.z*h); p.yz+=d*L*.30*max(uNeck.x,0.)/1.45*w; yaw(p,n,uRigA.y,uNeck.y*w); turn(p,n,uRigA.xy,uNeck.x*w); }
  vec4 w=modelMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vC=aC; vW=w.xyz; gl_Position=${r?"uVP*w":"projectionMatrix*viewMatrix*w"}; }`,Lv=Bt+`in vec3 vW,vN,vC,vO; in float vE; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(!gl_FrontFacing) n=-n; float d=distance(uCam,vW),nr=1.-smoothstep(6.,22.,d);
  float a1=texture(tNoise,vec2(vO.z*1.1+vO.x*.3,vO.y*.55)).g,hair=texture(tNoise,vec2(vO.z*2.1+vO.y*1.3,vO.y*8.+vO.x*5.)).r-.5; n=normalize(n+vec3(hair,-.5*abs(hair),hair)*.30*nr); vec3 a=vC*(.80+.40*a1)*(1.+hair*.55*nr);
  float ao=mix(.45,1.,smoothstep(-.9,.35,n.y))*mix(.75,1.,smoothstep(.35,.95,vO.y)),vis=sunVis(vW,n); vec3 c=a*(uSunCol*vis*sat(dot(n,uSunDir)*.88+.12)+ambient(n)*ao); float rim=pow(1.-sat(dot(n,v)),3.); c+=(a+.02)*uSunCol*vis*rim*.45*sat(dot(-v,uSunDir)+.45);
  vec3 h=normalize(v+uSunDir); c+=uSunCol*vis*(vE>.5?pow(sat(dot(n,h)),90.)*1.2:pow(sat(dot(n,h)),14.)*.018); if(vE>.5) c+=vec3(.02)*ambient(vec3(0.,1.,0.)); o=vec4(aerial(c,vW),1.); }`;var Nv=(r,t,e,i)=>{let n=r[3]-r[0],s=r[4]-r[1],a=r[5]-r[2],o=t-r[0],l=e-r[1],c=i-r[2],h=Math.min(1,Math.max(0,(o*n+l*s+c*a)/(n*n+s*s+a*a+1e-9))),d=o-n*h,f=l-s*h,u=c-a*h;return Math.sqrt(d*d+f*f+u*u)-(r[6]+(r[7]-r[6])*h)};function Dv(r,t,e){let i=(L,G)=>t(L,e?G*1.5:G),n=r==="calf",s=r==="bull",a=[10,0,0],o=[.27,.16,.125],l=[.05,.042,.035],c=[.46,.4,.3],h=[.01,.008,.008],d=L=>[...L(1,0),...L(-1,1)],f=[[0,1,-.36,0,.99,.25,.36,.345,.2],[0,.87,-.24,0,.86,.1,.32,.31,.25],[0,1.29,-.55,0,1.31,.32,.085,.105,.16],[-.2,1.235,-.5,.2,1.235,-.5,.085,.085,.12],[0,1.13,-.56,0,1.11,-.68,.25,.2,.2],[-.09,1.17,-.74,.09,1.17,-.74,.09,.09,.2],[0,.8,.48,0,.92,.68,.17,.13,.16],...d(L=>[[L*.14,1.18,.34,L*.165,.86,.47,.155,.135,.14],[L*.16,1.04,-.62,L*.185,.78,-.6,.205,.125,.12],[L*.11,1.06,-.68,L*.15,.8,-.67,.155,.12,.18]])],u=[[0,1.17,.46,0,1.37,.98,.2,.125,.16],[0,1.02,.6,0,1.25,.98,.13,.09,.14],[0,.86,.66,0,1.08,.92,.045,.042,.1]],g=[[0,1.385,1,0,1.3,1.15,.122,.102,.08],[-.066,1.43,1.035,.066,1.43,1.035,.066,.066,.06],...d(L=>[[L*.056,1.255,1.05,L*.04,1.145,1.27,.086,.058,.05],[L*.088,1.375,1.105,L*.082,1.345,1.14,.034,.032,.04]]),[0,1.3,1.15,0,1.175,1.335,.092,.08,.05],[-.04,1.135,1.345,.04,1.135,1.345,.07,.07,.04],[-.036,1.15,1.392,.036,1.15,1.392,.046,.046,.02,...o],[-.026,1.085,1.345,.026,1.085,1.345,.046,.046,.03]],y=d((L,G)=>[[L*.17,.76,.44,L*.17,.47,.43,.092,.056,.05,0,G],[L*.17,.47,.437,L*.17,.43,.437,.061,.058,.03,0,G],[L*.17,.43,.43,L*.17,.15,.42,.044,.04,.03,0,G],[L*.17,.13,.42,L*.17,.115,.425,.053,.051,.025,0,G],[L*.17,.075,.43,L*.17,.035,.455,.052,.062,.018,l,G],[L*.185,.78,-.61,L*.18,.55,-.765,.112,.06,.05,0,2+G],[L*.18,.55,-.775,L*.18,.5,-.765,.062,.055,.03,0,2+G],[L*.18,.5,-.76,L*.175,.15,-.7,.048,.042,.03,0,2+G],[L*.175,.13,-.7,L*.175,.115,-.695,.054,.052,.025,0,2+G],[L*.175,.075,-.69,L*.175,.035,-.665,.052,.062,.018,l,2+G]]),p=n?.84:s?1.04:1,m=n?1.26:s?1.14:1,v=[1.38,1],b=[],M=[],S=(L,G,H=-1)=>{let Y=L.slice(0,9);G(Y),b.push([...Y,...typeof L[9]=="number"&&H<0?L.slice(9,12):Array.isArray(L[9])?L[9]:a]),M.push(H)};for(let L of f)S(L,G=>{G[2]*=p,G[5]*=p;let H=n?.76:s?1.1:1;G[6]*=H,G[7]*=H,n&&(G[1]+=(1.1-G[1])*.22,G[4]+=(1.1-G[4])*.22)});if(n||S(r==="cow"?[0,.69,-.46,0,.63,-.36,.125,.1,.08,.44,.26,.2]:[0,1.36,.28,0,1.38,.52,.13,.15,.2],L=>{}),r==="cow")for(let[L,G]of[[-.05,-.42],[.05,-.42],[-.05,-.33],[.05,-.33]])S([L,.56,G,L,.5,G,.02,.016,.012,.4,.22,.17],H=>{});let _=v[1]*(n?.9:1),x=v[0]+(n?.03:0),w=(L,G)=>{L[G+1]=x+(L[G+1]-v[0])*m,L[G+2]=_+(L[G+2]-v[1])*m*(n?.84:1),L[G]*=m};for(let L of u)S(L,G=>{let H=n?.82:s?1.32:1;G[6]*=H,G[7]*=H;for(let Y of[2,5])G[Y]=G[Y]>.9?G[Y]+_-v[1]:G[Y]*p;n&&(G[1]+=(1.15-G[1])*.25,G[4]+=.03)});for(let L of g)S(L,G=>{w(G,0),w(G,3);for(let H of[6,7])G[H]*=m*(n?.93:1)});for(let L of y)S(L,G=>{G[2]*=p,G[5]*=p;let H=n?1.02:s?1.14:1;G[6]*=H,G[7]*=H,n&&(G[0]*=.82,G[3]*=.82)},L[10]);let E=i(b,n?.036:.029),T=(L,G)=>{let H=L.attributes.position.array,Y=new Float32Array(H.length/3*4);for(let Q=0;Q<H.length/3;Q++)Y.set(G(H[Q*3],H[Q*3+1],H[Q*3+2]),Q*4);return L.setAttribute("aB",new Pe(Y,4)),L};T(E,(L,G,H)=>{if(G>.95)return[0,0,0,0];let Y=9,Q=9,rt=0;return b.forEach((ot,j)=>{let ct=Nv(ot,L,G,H);M[j]>=0?ct<Y&&(Y=ct,rt=M[j]):Q=Math.min(Q,ct)}),[rt,Math.min(1,Math.max(0,.5+(Q-Y)/.1)),0,0]});let N=(L,G)=>i(L.map(H=>{let Y=[...H];return w(Y,0),w(Y,3),Y[6]*=m,Y[7]*=m,Y}),G),U=[E],A=n?1.18:1;for(let[L,G]of[[1,1],[-1,2]])U.push(T(N([[L*.1,1.405,.985,L*.21*A,1.405,.955,.03,.05,.02,...a],[L*.21*A,1.405,.955,L*.315*A,1.37,.945,.05,.014,.02,...a]],.014),H=>[0,0,G,Math.min(1,Math.max(0,(Math.abs(H)/m-.1)/.2))]));let F=()=>[0,0,0,0];n||U.push(T(N(d(L=>s?[[L*.08,1.46,1,L*.2,1.49,1.02,.038,.03,.01,...c],[L*.2,1.49,1.02,L*.26,1.56,1.08,.03,.01,.01,...c]]:[[L*.07,1.465,1,L*.19,1.53,1.01,.028,.02,.01,...c],[L*.19,1.53,1.01,L*.235,1.63,1.06,.02,.007,.01,...c]]),.013),F)),U.push(T(N(d(L=>[[L*.104,1.355,1.122,L*.106,1.35,1.134,.021,.02,.005,...h]]),.01),()=>[0,0,4,0]),T(N(d(L=>[[L*.038,1.165,1.428,L*.047,1.172,1.42,.012,.01,.005,...h]]),.01),F));let B=n?.84:p,I=[[0,1.24,-.79,0,1.17,-.885,.04,.027,.03,...a],[0,1.17,-.885,.01,.74,-.915,.027,.018,.02,...a],[.01,.76,-.915,.01,.47,-.905,.024,.04,.02,.07,.05,.04]];n&&(I[2][4]=.62),I.forEach(L=>{L[2]=L[2]*B,L[5]=L[5]*B}),U.push(T(i(I,.014),(L,G)=>[0,0,3,Math.min(1,Math.max(0,(1.25-G)/.8))]));let C=new $t,k={position:[],normal:[],aC:[],aB:[]},V=[],D=0;for(let L of U){for(let G in k)for(let H of L.attributes[G].array)k[G].push(H);for(let G of L.index.array)V.push(G+D);D+=L.attributes.position.count}for(let L in k)C.setAttribute(L,new wt(k[L],L==="aB"?4:3));C.setIndex(V),C.computeBoundingSphere(),C.boundingSphere.radius*=1.5;let O=p;return C.rig={A:[1.15,.5*p,x,_],B:[.88,.43*p,.93,-.6*p],C:[.45,.437*O,.525,-.77*O]},C.face=_+.05,C}var zv=[[.155,.06,.03,0],[.03,.024,.022,0],[.5,.42,.31,0],[.15,.056,.028,1],[.052,.036,.028,2],[.105,.062,.036,3],[.27,.26,.245,3],[.14,.055,.03,2]];function Fv(r,[t,e,i,n],s){let a=new $t;for(let h of["position","normal","aB"])a.setAttribute(h,r.attributes[h]);a.setIndex(r.index),a.boundingSphere=r.boundingSphere;let o=r.attributes.aC.array.slice(),l=r.attributes.position.array,c=s*7.3;for(let h=0;h<o.length;h+=3){let d=Math.min(1,o[h]/10),f=l[h],u=l[h+1],g=l[h+2];if(d<.003)continue;let y=Math.sin(f*7+g*4.1+1+c)+Math.sin(u*8.3-g*5.7+c*1.7)+Math.sin(g*9.1+f*5+u*3+c*.6),p=Math.sin(f*41+u*23+c)+Math.sin(g*37-u*31)+Math.sin(g*19+f*29),m=0,v=.9+.05*y;n===1?m=g>r.face||u<.66&&Math.abs(g)<.5&&Math.abs(f)<.16||u<.34?1:0:n===2?m=y+p*.45<-.15+(u<.8?.9:0)&&g<r.face-.06?1:0:n===3&&(v*=g>r.face-.1||u<.5?.62:1,Math.abs(f)<.1&&u>1.2&&g<.4&&(v*=1.25)),v-=u<.4?.12:0;let b=1/Math.max(.06,1-d),M=[t,e,i].map(_=>(_+(.56-_)*m*.95)*v),S=[o[h+1]*b*1.35,o[h+1]*b,o[h+2]*b];for(let _=0;_<3;_++)o[h+_]=d>.94?M[_]:M[_]*d+S[_]*(1-d)}return a.setAttribute("aC",new Pe(o,3)),a.rig=r.rig,a}var Pn=r=>Math.atan2(Math.sin(r),Math.cos(r)),nn=(r,t,e)=>Math.max(t,Math.min(e,r)),Ld=r=>r*r*(3-2*r),ne=Math.random,Nd=[.25,.75,0,.5],Uv=[0,.5,.5,0],kv=[.45,.57,0,.11],Sl=class{constructor(t,e){this.host=t,this.land=t.land,this.all=[];let i={},n=ie(23);for(let d of["cow","calf","bull"])i[d]=Dv(d,e,t.forest.q.grass<.6);this.shore=[.26,.76,1.26,-.54,1.81].map(d=>{let f=.3,u=Math.cos(d),g=Math.sin(d);for(;_e(Ee.x+u*f*Ee.a,Ee.z+g*f*Ee.a)<1.02;)f+=.01;let y=Ee.x+u*f*Ee.a,p=Ee.z+g*f*Ee.a,m=Math.hypot(y-Ee.x,p-Ee.z),v=(y-Ee.x)/m,b=(p-Ee.z)/m;return{x:y+v*.74,z:p+b*.74,ox:y+v*3.4,oz:p+b*3.4,a:Math.atan2(-v,-b),who:null}});let s=(d,f,u,g,y,p)=>{let m=d==="calf"?.56+n()*.1:d==="bull"?1.1:.94+n()*.1,v={kind:d,calf:d==="calf",s:m,x:u,z:g,a:n()*6.28,v:0,w:0,ph:n(),off:[...Nd],mv:0,amp:0,lie:0,neck:0,nod:0,yaw:0,hy:0,pitch:0,roll:0,y:this.land.heightAt(u,g),herd:y,mother:p,kids:[],task:"graze",t:3+n()*14,seed:n()*100,tail:0,up:0,ear:[0,0],buck:0,way:[[u,g]],spin:0,sx:u,sz:g,cd:n()*12,hold:0,path:[]};return v.m=this.mesh(Fv(i[d],zv[f],v.seed)),v.m.scale.setScalar(m),p?.kids.push(v),this.all.push(v),v},a=(d,f,u)=>{for(let g=0;g<40;g++){let y=n()*6.28,p=u*(.4+n()*.6),m=d+Math.cos(y)*p,v=f+Math.sin(y)*p;if(this.free(m,v)&&(u>5||this.clear(d,f,m,v)))return[m,v]}return[d,f]},o=(d,f,u,g)=>{let y={x:d,z:f,R:u};for(let[p,m,v,b,M]of g){let S=v===void 0?a(d,f,u*.7):[v,b];if(!this.free(...S))continue;let _=s(p,m,S[0],S[1],y);M!==void 0&&s("calf",M,...a(S[0],S[1],2.6),y,_)}return y};o(13.1,5.8,32,[["cow",4,28.8,14.6,4],["cow",0,39.5,14.5],["cow",3,3.1,-4.1,3],["cow",2,10,-12.8,0],["cow",5,-9.4,13.6],["cow",1,36.9,-.5]]);let l=(d,f)=>t.open(d,f,0,90)||[d,f],c=l(150.8,80.3),h=l(115.7,-262);o(c[0],c[1],34,[["bull",0],["cow",0,void 0,void 0,5],["cow",6],["cow",7,void 0,void 0,7],["cow",2]]),o(h[0],h[1],34,[["cow",3,void 0,void 0,3],["cow",1,void 0,void 0,1],["cow",4],["bull",1]]),[2,5].forEach((d,f)=>{let u=this.all.filter(y=>!y.calf)[d],g=this.shore[f];u&&(g.who=u,u.slot=g,u.x=g.x,u.z=g.z,u.a=g.a,u.task="drink",u.t=14+f*13,u.way=[[g.ox,g.oz]],u.kids.forEach(y=>{y.x=g.ox+f,y.z=g.oz}))})}mesh(t){let e=this.host,i=()=>({value:new ee}),n={uNeck:i(),uSwing:i(),uFlex:i(),uMisc:i(),uRigA:{value:new ee(...t.rig.A)},uRigB:{value:new ee(...t.rig.B)},uRigC:{value:new ee(...t.rig.C)},uVP:e.uVP},s=(l,c)=>new qt({glslVersion:te,uniforms:{...e.U,...n},vertexShader:l,fragmentShader:c,side:oe}),a=new Gt(t,s(Id(!1),Lv));a.renderOrder=1,e.group.add(a);let o=new Gt(t,s(Id(!0),"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"));return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,e.shadow.add(o),a.userData={u:n,s:o},a}free(t,e){let i=this.land;return Math.hypot(t,e)<505&&i.coverAt(t,e)[0]<1&&_e(t,e)>1.1&&!i.wetAt(t,e)&&!Qi.some(n=>Math.abs(n[0]-t)<11&&Math.abs(n[1]-e)<11)&&!Oi.some(n=>Math.hypot(n[0]-t,n[1]-e)<1.9)}clear(t,e,i,n){let s=Math.hypot(i-t,n-e),a=Math.ceil(s/.3),o=!this.free(t,e);if(!o&&s>.1&&!this.free(t+(i-t)*.1/s,e+(n-e)*.1/s))return!1;for(let l=1;l<=a;l++)if(this.free(t+(i-t)*l/a,e+(n-e)*l/a))o=!1;else if(!o||l*.3>1.5)return!1;return!0}route(t,e,i){if(this.clear(t.x,t.z,e,i))return[[e,i]];if(Math.hypot(t.x-Ee.x,t.z-Ee.z)>60)return null;let n=(d,f)=>Math.atan2((f-Ee.z)/Ee.b,(d-Ee.x)/Ee.a),s=n(t.x,t.z),a=Pn(n(e,i)-s),o=Math.max(1,Math.ceil(Math.abs(a)/.45)),l=[];for(let d=0;d<=o;d++){let f=s+a*d/o,u=1;for(;_e(Ee.x+Math.cos(f)*u*Ee.a,Ee.z+Math.sin(f)*u*Ee.b)<1.42;)u+=.04;l.push([Ee.x+Math.cos(f)*u*Ee.a,Ee.z+Math.sin(f)*u*Ee.b])}for(l.push([e,i]);l.length>1&&this.clear(t.x,t.z,...l[1]);)l.shift();let[c,h]=[t.x,t.z];for(let d of l){if(!this.clear(c,h,...d))return null;[c,h]=d}return l}go(t,e,i,n,s,a){let o=this.route(t,e,i);if(!o)return!1;let l=0,c=t.x,h=t.z;for(let d of o)l+=Math.hypot(d[0]-c,d[1]-h),[c,h]=d;return t.path=o,t.sp=n,t.task="go",t.then=s,t.tt=a,t.t=l/n*1.8+8,!0}be(t,e,i){if(e==="lie"&&(_e(t.x,t.z)<1.8||this.land.onPath(t.x,t.z)||this.all.some(n=>n!==t&&Math.hypot(n.x-t.x,n.z-t.z)<1.5*(n.s+t.s)))){if(this.roam(t,3,9)){t.then=t.calf?"stand":"lie",t.tt=i;return}e="stand",i=6}t.task=e,t.t=i,t.look=null}roam(t,e,i,n=.78){let s=t.herd;for(let a=0;a<14;a++){let o=t.a+(ne()-.5)*(a<7?2.2:6.28),l=e+ne()*(i-e),c=t.x+Math.sin(o)*l,h=t.z+Math.cos(o)*l;if(!(Math.hypot(c-s.x,h-s.z)>s.R&&Math.hypot(c-s.x,h-s.z)>Math.hypot(t.x-s.x,t.z-s.z)-1)&&!this.all.some(d=>d!==t&&Math.hypot(d.x-c,d.z-h)<2.6)&&this.go(t,c,h,n,"graze",8+ne()*16))return!0}return!1}beside(t,e,i,n){let s=t.mother,a=Math.sin(s.a),o=Math.cos(s.a);for(let[h,d]of[[1.5,-.2],[-1.5,-.2],[1.3,-1.6],[-1.3,-1.6],[0,-2.6],[2.2,.8],[-2.2,.8]].sort(()=>ne()-.5))if(this.go(t,s.x+o*h+a*d,s.z-a*h+o*d,e,i,n))return!0;let l=s.way;for(let h=l.length-1;h>=0;h--)if(Math.hypot(l[h][0]-t.x,l[h][1]-t.z)>1&&this.go(t,l[h][0],l[h][1],e,"stand",.3))return!0;if((t.lost||0)>this.t)return!1;t.lost=this.t+5;let c=this.search(t,s.x,s.z);return c?(t.path=c,t.sp=e,t.task="go",t.then="stand",t.tt=.3,t.t=c.length*2/e*1.8+8,!0):!1}search(t,e,i){let s=(l,c)=>(l+60)*121+c+60,a=new Map([[s(0,0),null]]),o=[[0,0]];for(let l=0;l<Math.min(o.length,1500);l++){let[c,h]=o[l],d=t.x+c*2,f=t.z+h*2;if(Math.hypot(d-e,f-i)<3.5){let u=[];for(let g=o[l];g;g=a.get(s(...g)))u.unshift([t.x+g[0]*2,t.z+g[1]*2]);return u.length>1?u.slice(1):u}for(let[u,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let y=c+u,p=h+g;Math.abs(y)>60||Math.abs(p)>60||a.has(s(y,p))||!this.clear(d,f,t.x+y*2,t.z+p*2)||(a.set(s(y,p),o[l]),o.push([y,p]))}}return null}think(t,e){let i=ne();if(t.look=null,t.slot&&(t.slot.who=null,t.slot=null),!t.calf){if(t.hold>0)return this.be(t,i<.6?"graze":"stand",5+ne()*6);if(e>.5&&i<.8)return this.be(t,"lie",60+ne()*120);if(i<.38)return this.be(t,"graze",8+ne()*16);if(i<.7&&this.roam(t,4,14))return;if(i<.78)return this.be(t,"stand",5+ne()*9);if(i<.86)return this.be(t,"lie",40+ne()*60);if(Math.hypot(t.x-Ee.x,t.z-Ee.z)<62){let o=this.shore.filter(l=>!l.who).sort((l,c)=>Math.hypot(l.x-t.x,l.z-t.z)-Math.hypot(c.x-t.x,c.z-t.z))[0];if(o&&this.go(t,o.ox,o.oz,.8,"drink",25+ne()*40)){o.who=t,t.slot=o;return}}return this.be(t,"graze",8+ne()*12)}let n=t.mother,s=Math.hypot(n.x-t.x,n.z-t.z),a=Math.abs(n.v)<.1&&n.lie<.1;if(!(s>7&&this.beside(t,s>13?2.4:1.2,"stand",2+ne()*3))){if(e>.5||n.task==="lie"&&i<.5){if(s<3.2)return this.be(t,"lie",30+ne()*60);if(this.beside(t,.9,"lie",30+ne()*60))return}if(i<.22&&a&&(n.task==="graze"||n.task==="stand")&&e<.5){let o=ne()<.5?1:-1;n.hold=30;let l=this.teat(t,o);if(this.go(t,l.ox,l.oz,1,"nurse",12+ne()*12)){t.side=o;return}n.hold=0}if(i<.44&&e<.5)return t.laps=3+ne()*5|0,this.play(t);if(i<.56){let o=this.host.walkers.filter(l=>l.st!=="fly"&&Math.hypot(l.x-n.x,l.z-n.z)<15)[0];if(o&&this.go(t,o.x+(t.x-o.x)*.12,o.z+(t.z-o.z)*.12,1,"stand",3)){t.look=o;return}}if(i<.78)return this.be(t,"graze",4+ne()*6);if(i<.88)return this.be(t,"lie",20+ne()*40);this.beside(t,.9,"stand",2+ne()*4)||this.be(t,"stand",2+ne()*4)}}play(t){let e=t.mother;if((t.laps-=1)<0){this.beside(t,1.3,"stand",3)||this.be(t,"stand",3);return}let i=this.all.find(n=>n.calf&&n!==t&&Math.hypot(n.x-e.x,n.z-e.z)<13);i&&ne()<.4&&["stand","graze"].includes(i.task)&&!i.cdp&&(i.laps=3,i.cdp=1,this.play(i),i.cdp=0);for(let n=0;n<12;n++){let s=t.a+(ne()-.5)*(n<8?2.2:5),a=4+ne()*6,o=t.x+Math.sin(s)*a,l=t.z+Math.cos(s)*a;if(Math.hypot(o-e.x,l-e.z)<10&&this.clear(t.x,t.z,o,l)&&this.go(t,o,l,2.3+ne()*1.5,"play",.2+ne()*.9)){ne()<.35&&(t.buck=.001);return}}this.be(t,"stand",2)}teat(t,e){let i=t.mother,n=Math.cos(i.a),s=Math.sin(i.a),a=(d,f)=>[i.x+n*d+s*f,i.z-s*d+n*f],o=i.s,l=t.s,c=a(e*(.3*o+1.02*l),-.42*o+.32*l),h=a(e*(.4*o+2.1*l),-.42*o+.7*l);return{x:c[0],z:c[1],ox:h[0],oz:h[1],a:i.a-e*(Math.PI/2+.25)}}steer(t,e,i,n,s,a){let o=e-t.x,l=i-t.z,c=Math.hypot(o,l)||.001;o/=c,l/=c;for(let g of a){let y=t.x-g.x,p=t.z-g.z,m=Math.hypot(y,p)||.1,v=1.5*((g.s||.8)+t.s);if(m<v&&g!==t.goal){let b=(1-m/v)*1.1,M=y*l-p*o>0?1:-1;o+=y/m*b+l*M*b*.8,l+=p/m*b-o*M*b*.8}}let h=Pn(Math.atan2(o,l)-t.a),d=t.calf?1.1+1*Math.abs(t.v):.62,f=nn(h*1.8,-d,d);t.w+=(f-t.w)*Math.min(1,s*(t.calf?7:3));let u=n*Math.max(Math.abs(h)>1.3?.1:.22,Math.cos(h))*nn(c/(n*1.1)+.15,.2,1);return t.v+=nn(u-t.v,-s*(t.calf?5:1.1),s*(t.calf?3.6:.7)),c}rest(t,e){t.v+=nn(-t.v,-e*(t.calf?6:1.3),e*(t.calf?6:1.3)),t.w-=t.w*Math.min(1,e*5)}update(t,e,i,n,s){this.t=e;let a=this.land,o=i.x,l=i.z,c=i.y-a.heightAt(o,l)<4,h=this.px===void 0?0:Math.hypot(o-this.px,l-this.pz)/Math.max(t,.001);this.px=o,this.pz=l,this.ps=(this.ps||0)+(Math.min(h,12)-(this.ps||0))*Math.min(1,t*4),s?.forEach(u=>{u.z*=1-Math.min(1,t*1.5)});let d=0,f={x:o,z:l,s:.6};for(let u of this.all){u.t-=t,u.cd-=t,u.hold=Math.max(0,u.hold-t);let g=Math.hypot(o-u.x,l-u.z),y=c&&g<26,p=this.all.filter(E=>E!==u&&Math.abs(E.x-u.x)<4&&Math.abs(E.z-u.z)<4&&!(u.task==="nurse"&&E===u.mother));c&&g<3&&p.push(f);let m=-.05,v=0,b=u.look,M=u.task==="lie"?1:0,S=u.mother,_=S?Math.hypot(S.x-u.x,S.z-u.z):0;if(y&&!M){if(u.calf)u.cd<0&&this.ps>4.2&&g<9&&u.task!=="play"?(u.cd=14,u.laps=0,this.beside(u,3.4,"stand",4)&&(u.buck=ne()<.5?.001:0)):u.cd<0&&g<1.7?(u.cd=9,this.beside(u,2.6,"stand",4)):u.cd<0&&g<20&&g>4&&_<13&&this.ps<3.6&&n<.5&&["graze","stand"].includes(u.task)&&e>(this.visit||0)&&ne()<t*.06&&(u.cd=90+ne()*120,this.visit=e+70+ne()*80,this.be(u,"curious",22+ne()*20),u.leg={n:0,t:0},u.bold=2.8+ne()*ne()*5);else if(g<2.3&&u.cd<0&&u.task!=="drink"&&u.hold<=0){u.cd=7;let E=Math.atan2(u.x-o,u.z-l);for(let T of[0,.6,-.6,1.2,-1.2])if(this.go(u,u.x+Math.sin(E+T)*5,u.z+Math.cos(E+T)*5,1,"stand",5)){u.look=f;break}}!b&&g<(u.calf?13:8)&&(!u.calf||Math.sin(e*.21+u.seed*5)>.25)&&(u.task==="stand"||u.task==="graze"&&Math.sin(e*.23+u.seed)>(u.kids.length?.1:.55))&&(b=f,u.task==="graze"&&(M=.5))}if(!u.calf&&Math.hypot(u.x-u.way.at(-1)[0],u.z-u.way.at(-1)[1])>1.5&&(u.way.push([u.x,u.z]),u.way.length>90&&u.way.shift()),S&&_>9&&!["go","nurse"].includes(u.task)&&this.beside(u,_>16?2.8:1.7,"stand",2),u.lie>.02&&u.task!=="lie")this.rest(u,t);else switch(u.task){case"go":{if(!u.path.length){this.think(u,n);break}let[E,T]=u.path[0],N=Math.max(0,...u.kids.map(B=>Math.hypot(B.x-u.x,B.z-u.z))),U=N>17?.1:N>9?.4:1,A=this.steer(u,E,T,u.sp*U,t,p),F=u.path.length===1;if(U<1&&(u.t+=t*.8),m=u.sp>1.8?-.32:.16+.05*Math.sin(u.ph*12.57),A<(F?.45:1.1)+u.v*.15||u.spin>4||F&&A<1.7&&Math.abs(Pn(Math.atan2(E-u.x,T-u.z)-u.a))>1.2)if(u.spin=0,!F)u.path.shift();else if(u.then==="play")this.play(u);else{let B=u.look;this.be(u,u.then,u.tt),u.look=B,u.then==="drink"&&(u.in=1),u.then==="nurse"&&(u.in=1)}else u.t<0&&this.think(u,n);break}case"drink":{let E=u.slot;if(!E){this.think(u,n);break}if(u.in){this.steer(u,E.x+Math.sin(E.a)*.5,E.z+Math.cos(E.a)*.5,.55,t,[])<.75&&Math.abs(Pn(E.a-u.a))<.5&&(u.in=0),u.t<-20&&(u.t=0,u.in=0),m=.4;break}if(u.t<0){this.be(u,"back",4.2);break}if(this.rest(u,t),u.a+=Pn(E.a-u.a)*Math.min(1,t*.8),M=Math.sin(e*.17+u.seed)<-.72?.5:0,!M&&(m=1.47+.012*Math.sin(e*5),v=-.34,u.neck>1.35&&s&&d<s.length)){let T=s[d++];T.x=u.x+Math.sin(u.a)*1*u.s,T.y=u.z+Math.cos(u.a)*1*u.s,T.z=Math.min(1,T.z+t*2.5)}break}case"back":u.v+=nn(-.42-u.v,-t,t),u.w*=1-Math.min(1,t*4),m=.05,(u.t<0||u.slot&&Math.hypot(u.x-u.slot.x,u.z-u.slot.z)>1.7)&&(this.roam(u,7,18)||this.think(u,n),u.slot&&(u.slot.who=null,u.slot=null));break;case"graze":m=M?-.12:1.42+.05*Math.sin(e*1.9+u.seed),v=M?0:-.3+.07*Math.sin(e*2.7+u.seed),!M&&u.hold<=0&&Math.sin(e*.55+u.seed*3)>.35&&this.free(u.x+Math.sin(u.a)*1.7*u.s,u.z+Math.cos(u.a)*1.7*u.s)&&!p.some(T=>{let N=Pn(Math.atan2(T.x-u.x,T.z-u.z)-u.a);return Math.abs(N)<.8&&Math.hypot(T.x-u.x,T.z-u.z)<2.4})?(u.v+=nn(.24-u.v,-t,t*.5),u.w+=(.1*Math.sin(e*.13+u.seed)-u.w)*t):this.rest(u,t),u.t<0&&this.think(u,n);break;case"nurse":{let E=this.teat(u,u.side);if(Math.abs(S.v)>.25||S.lie>.1||u.t<0){S.hold=0,this.beside(u,1,"stand",3)||this.be(u,"stand",2);break}let T=Math.hypot(E.x-u.x,E.z-u.z);u.in&&T>.4&&u.spin<4?(u.t<0&&(u.in=0),this.steer(u,E.x,E.z,.6,t,[])):(u.in=0,this.rest(u,t),u.x+=(E.x-u.x)*Math.min(1,t*1.5),u.z+=(E.z-u.z)*Math.min(1,t*1.5),u.w=nn(Pn(E.a-u.a)*1.5,-.9,.9)),T<.4&&(m=.3+.1*Math.max(0,Math.sin(e*5.5+u.seed))*(Math.sin(e*.9)>.3?1:.3),v=-.55);break}case"curious":{let E=u.leg,T=g<u.bold+.5;if(g>24||_>15||u.t<0||!c){this.beside(u,ne()<.4?2.6:1.2,"stand",3)||this.be(u,"stand",2);break}if((E.t-=t)<0){let N=ne();if(E.n>1&&N<.16+(T?.15:0)){u.t=-1;break}E.do=E.do==="walk"?N<.3?"mother":N<.55?"you":N<.75?"around":N<.9?"sniff":"back":T?N<.4?"you":N<.7?"mother":"sniff":"walk",E.n++,E.t=E.do==="walk"?1.2+ne()*2.4:E.do==="back"?.7+ne()*.6:1.2+ne()*3.2,E.off=(ne()<.5?-1:1)*(.25+ne()*.75),E.sp=.5+ne()*.55,E.look={x:u.x+Math.sin(u.a+E.off*1.7)*9,z:u.z+Math.cos(u.a+E.off*1.7)*9}}if(E.do==="walk"&&!T){let N=Math.atan2(o-u.x,l-u.z)+E.off,U=u.x+Math.sin(N)*3,A=u.z+Math.cos(N)*3;if(this.free(u.x+Math.sin(u.a)*.9,u.z+Math.cos(u.a)*.9)&&this.free(U,A)){this.steer(u,U,A,E.sp,t,p.filter(F=>F!==f)),b=E.off>.6?null:f,m=.12+.06*Math.sin(e*2.1+u.seed);break}E.t=0}if(E.do==="back"){u.v+=nn(-.45-u.v,-t*3,t*3),u.w*=1-Math.min(1,t*4),b=f,m=-.22;break}this.rest(u,t),b=E.do==="mother"?S:E.do==="around"?E.look:E.do==="sniff"?null:f,E.do==="sniff"?(m=1.25+.06*Math.sin(e*3),v=-.3):T&&E.do==="you"?(m=.34+.1*Math.sin(e*1.7+u.seed),v=-.38):m=-.16;break}case"lie":this.rest(u,t),m=u.calf&&Math.sin(u.seed)>0&&u.t>8?.95:-.02+.05*Math.sin(e*.4+u.seed),v=.05*Math.sin(e*6.5+u.seed)*(Math.sin(e*.19+u.seed)>-.3?1:0),u.t<0&&this.think(u,n);break;default:this.rest(u,t),v=.035*Math.sin(e*6.5+u.seed),u.t<0&&this.think(u,n)}let x=u.s,w=u.v;if(Math.abs(w)>.004){let E=u.x+Math.sin(u.a)*w*t,T=u.z+Math.cos(u.a)*w*t,N=["drink","back"].includes(u.task)?_e(E,T)>1.03:this.free(E,T)||!this.free(u.x,u.z)||w>0&&this.free(u.x+Math.sin(u.a)*.2,u.z+Math.cos(u.a)*.2),U=N||u.task!=="go"||w<0?0:[.5,-.5,1,-1,1.5,-1.5].find(A=>this.free(u.x+Math.sin(u.a+A)*.15,u.z+Math.cos(u.a+A)*.15));if(N)u.x=E,u.z=T;else if(U&&u.t>0){let A=Math.min(w,.5)*t,F=u.x+Math.sin(u.a+U)*A,B=u.z+Math.cos(u.a+U)*A;u.x=F,u.z=B,u.v=Math.min(w,.5)}else{u.v=0;let A=u.path[0];u.task==="go"&&(!A||Math.abs(Pn(Math.atan2(A[0]-u.x,A[1]-u.z)-u.a))<.5)&&(u.path=[],this.be(u,"stand",1+ne()*2))}}u.a+=u.w*t,u.spin+=Math.abs(u.w)*t,Math.hypot(u.x-u.sx,u.z-u.sz)>1.2&&(u.sx=u.x,u.sz=u.z,u.spin=0);for(let E of p){if(E===f)continue;let T=u.x-E.x,N=u.z-E.z,U=Math.hypot(T,N)||.01,A=.62*(u.s+E.s);if(U<A&&u.task!=="drink"){let F=(A-U)/U*Math.min(1,t*2)*(u.calf?1:.4),B=u.x+T*F,I=u.z+N*F;this.free(B,I)&&(u.x=B,u.z=I)}}this.pose(u,t,e,m,v,b)}}pose(t,e,i,n,s,a){let o=t.s,l=t.m.userData.u,c=Math.abs(t.v),h=c/Math.sqrt(o),d=h>3.1?2:h>1.75?1:0,f=[Nd,Uv,kv][d],u=[.64,.5,.38][d];for(let H=0;H<4;H++){let Y=f[H]-t.off[H];Y-=Math.round(Y),t.off[H]+=Y*Math.min(1,e*5)}t.beta=(t.beta||.64)+(u-(t.beta||.64))*Math.min(1,e*5);let g=d===2?.62:d?.46:.15+.27*Math.min(1,h/.8),y=Math.abs(t.w)*.42*o;t.amp+=((c>.02?g:y>.02?.12:0)-t.amp)*Math.min(1,e*6);let p=.88*o,m=t.amp>.02?Math.max(c,y)*t.beta/(2*p*Math.sin(Math.max(t.amp,.1))):0;t.ph+=m*e*(t.v<-.02?-1:1),t.lie+=nn((t.task==="lie"&&c<.03?1:0)-t.lie,-e/1.9,e/2.6);let v=Ld(t.lie),b=Math.sin(t.lie*Math.PI);t.buck>0&&(t.buck+=e/.62,t.buck>=1&&(t.buck=0));let M=t.buck>0&&d?Math.sin(t.buck*Math.PI):0,S=[],_=[];for(let H=0;H<4;H++){let Y=((t.ph+t.off[H])%1+1)%1,Q=t.beta,rt=(Y-Q)/(1-Q),ot=Y<Q?t.amp*(1-2*Y/Q):t.amp*(2*Ld(rt)-1),j=Y<Q?0:Math.sin(rt*Math.PI)*(.35+1.5*t.amp),ct=H<2;M&&(ot+=((ct?.45:-1)-ot)*M,j+=((ct?.9:.1)-j)*M),S.push(ot+((ct?.95:1.05)-ot)*v),_.push(j+((ct?2.35:.75)-j)*v)}let x=0,w=0;if(a){let H=nn(Pn(Math.atan2(a.x-t.x,a.z-t.z)-t.a),-1.7,1.7);w=H*.55,x=H*.42}else if(n<.4){let H=Math.sin(i*.31+t.seed)*Math.sin(i*.17+t.seed*2);w=H*.35,x=H*.3}w+=nn(t.w*.5,-.4,.4);let E=Math.min(1,e*(t.calf?4.5:2));t.neck+=(n-t.neck)*E,t.nod+=(s-t.nod)*E,t.yaw+=(w-t.yaw)*E,t.hy+=(x-t.hy)*E,l.uNeck.value.set(t.neck,t.yaw,t.nod,t.hy),l.uSwing.value.set(...S),l.uFlex.value.set(..._);let T=Math.sin(i*.37+t.seed)>.45?1:.25,N=t.task==="nurse"&&!t.in?1.1*Math.sin(i*13):T*Math.sin(i*2.6+t.seed);t.tail+=(N-t.tail)*Math.min(1,e*12),t.up+=((d&&t.calf?1.9:0)-t.up)*Math.min(1,e*4);for(let H of[0,1]){let Y=Math.sin(i*(.9+H*.23)+t.seed*(H+1))>.93?Math.sin(i*26):a?-.35:.15;t.ear[H]+=(Y-t.ear[H])*Math.min(1,e*14)}l.uMisc.value.set(t.tail,t.ear[0],t.ear[1],t.up);let U=this.land,A=Math.sin(t.a),F=Math.cos(t.a),B=(H,Y)=>U.heightAt(t.x+F*H*o+A*Y*o,t.z-A*H*o+F*Y*o),I=(B(.17,.43)+B(-.17,.43))/2,C=(B(.18,-.68)+B(-.18,-.68))/2,k=B(.3,-.1),V=B(-.3,-.1),D=Math.min(1,e*9),O=t.ph*6.2832;t.pitch+=(-Math.atan((I-C)/(1.11*o))-t.pitch)*D,t.roll+=(Math.atan((k-V)/(.6*o))*.55-t.roll)*D;let L=d===2?.13*Math.max(0,Math.sin(O+2.2)):d?.035*(1-Math.cos(O*2))/2:0,G=C+(I-C)*.61-.012;t.m.position.set(t.x,G+(L+M*.2-v*.53-(d?0:t.amp*t.amp*.28))*o,t.z),t.m.rotation.set(t.pitch+(d===2?.13*Math.sin(O+.8):0)+M*.34+b*.13,t.a,t.roll+Math.sin(O)*.018*Math.min(1,t.amp*4)+v*.1*Math.sign(Math.sin(t.seed)),"YXZ")}push(t){for(let e of this.all)if(!(Math.abs(e.x-t.x)>2||Math.abs(e.z-t.z)>2))for(let i of[.55,0,-.6]){let n=t.x-e.x-Math.sin(e.a)*i*e.s,s=t.z-e.z-Math.cos(e.a)*i*e.s,a=Math.hypot(n,s),o=.3+.36*e.s;a<o&&a>.001&&(t.x+=n*(o-a)/a,t.z+=s*(o-a)/a)}}};var Dd=[0,1,2,3,12,13,14],ia=[.02,.02,.022],Lh=[.62,.6,.55],zd={sabia:{n:3,clips:["sabia1","sabia2"],on:"day sunset sunrise",where:[5,6,7],gap:[8,14],bout:[3,5],rest:[130,290],gain:.85,size:1.05,look:{back:[.13,.085,.05],belly:[.46,.15,.035],head:[.13,.09,.055],bib:[.4,.33,.25]}},ticotico:{n:3,clips:["ticotico1"],on:"day sunset sunrise",where:[6,8,9],gap:[9,16],bout:[2,5],rest:[160,360],gain:.8,size:.72,look:{back:[.17,.1,.055],belly:[.42,.37,.3],head:[.3,.29,.27],cap:ia,bib:[.38,.14,.05]}},grimpeiro:{n:3,clips:["grimpeiro1","grimpeiro2"],on:"day sunrise",where:Dd,gap:[9,18],bout:[2,3],rest:[180,400],gain:.65,size:.78,look:{back:[.3,.13,.05],belly:[.36,.25,.15],head:[.2,.12,.07],tail:1.5}},trinca:{n:2,clips:["trinca1"],on:"day sunset sunrise",where:[5,7,9],gap:[7,13],bout:[3,6],rest:[180,400],gain:.75,size:.9,look:{back:[.12,.13,.06],belly:[.34,.27,.18],head:[.16,.16,.14],bib:[.5,.45,.36]}},gralha:{n:3,clips:["gralha1","gralha2"],on:"day sunset sunrise",where:Dd,gap:[14,30],bout:[1,2],rest:[230,500],gain:.75,size:1.6,look:{back:[.02,.075,.3],belly:[.03,.1,.34],head:ia,bib:ia,tail:1.25}},bemtevi:{n:2,clips:["bemtevi1","bemtevi2"],on:"day sunset sunrise",where:[9,7],gap:[9,18],bout:[2,3],rest:[220,430],gain:.7,size:1.05,look:{back:[.17,.12,.06],belly:[.72,.5,.03],head:ia,cap:Lh,bib:Lh}},asabranca:{n:2,clips:["asabranca1"],on:"day sunset sunrise",where:[0,2,4,9],gap:[12,22],bout:[2,3],rest:[220,430],gain:.8,size:1.45,look:{back:[.17,.14,.13],belly:[.26,.17,.16],head:[.24,.16,.15],tail:1.1}},quero:{n:2,clips:["quero1"],on:"day sunset sunrise",where:"ground",gap:[25,50],bout:[1,1],rest:[220,470],gain:.55,size:1.35,wary:24,look:{back:[.24,.21,.17],belly:Lh,head:[.3,.3,.31],bib:ia,legs:7}},coruja:{n:2,clips:["coruja1","coruja2"],on:"night",where:[5,7,9,0],gap:[10,18],bout:[2,3],rest:[150,240],gain:1,size:1,look:{back:[.17,.12,.08],belly:[.36,.28,.2],head:[.2,.14,.09],owl:1}},bacurau:{n:3,clips:["bacurau1","bacurau2"],on:"night sunset",where:"ground",gap:[5,10],bout:[3,5],rest:[140,240],gain:.6,size:1.2,look:{back:[.13,.095,.065],belly:[.2,.14,.09],head:[.15,.11,.075],low:1,tail:1.2}}},Fd=[.05,.045,.04];function Ov(r){let t=r.legs||(r.low?-1.6:2.6),e=r.owl?1.35:1,i=r.tail||1,n=t+(r.low?7.6:9.6)*(r.owl?1.05:1),s=r.owl?2.2:5,a=r.owl?3.5:2.45,o=r.bib||r.belly,l=[[0,t+3.6,-4.2,0,t+6.2,2.6,2.7*e,3*e,2.4,...r.back],[0,t+2.4,-2,0,t+4.4,3.6,2.5*e,2.5*e,2,...r.belly],[0,t+6,4.4,0,t+7.2,4.8,2.5,2.1,1.4,...o],[0,n,s,0,n+.1,s+.4,a,a,1.4,...r.head,5.5],[0,n-.2,s+a*.8,0,n-.5,s+a+(r.owl?.5:2.1),.7,.28,.5,...Fd,5.5],[0,t+3.2,-6,0,t+.8-(r.low?-1:1),-7-7*i,1.25,1.05,1.4,...r.back]];r.cap&&l.push([0,n+1.4,s-1.4,0,n+1.5,s+1.2,1.35,1.2,.5,...r.cap,5.5]);for(let c of[-1,1])l.push([c*a*.74,n+.5,s+a*.5,c*a*.74,n+.5,s+a*.55,r.owl?1:.55,r.owl?1:.55,.15,...r.owl?[.5,.33,.04]:[.012,.012,.012],5.5]),r.owl&&l.push([c*2,n+2.8,s,c*2.7,n+4.7,s-.2,.8,.25,.5,...r.head,5.5]),r.low||l.push([c*1.1,t+2,-.2,c*1.1,.1,.4,.5,.42,.3,.16,.09,.06]);return Xn(l,.62)}function Bv(r){let t=r.tail||1,e=r.owl?1.2:1;return Dh([Xn([[0,0,-4,0,.2,3.4,2.5*e,2.8*e,2,...r.back],[0,-.9,-2.5,0,-.7,3.2,2.2*e,2.3*e,1.6,...r.belly],[0,.7,6,0,.7,6.6,2.3*e,2.1*e,1.4,...r.head],[0,.5,8.6,0,.3,10.4,.6,.25,.4,...Fd],[0,0,-6,0,0,-7-7*t,1.3,1.6,1.4,...r.back]],.8),Js(17,9,2,(i,n)=>r.back.map((s,a)=>i>.6?s*.6:n>.7?s*.8:s+.02),0,-.16)])}var Ai=(r,t)=>r+(t-r)*Math.random(),Nh=r=>r[Math.random()*r.length|0],wl=class{constructor(t){this.zoo=t,this.all=[];let e={};for(let i in zd){let n=zd[i],s=[Ov(n.look),Bv(n.look)],a=(n.look.legs||(n.look.low?-1.6:2.6))+7;for(let o=0;o<n.n;o++){let l=t.mesh(s[0],[a,0,2.6,0]),c=t.mesh(s[1]);l.scale.setScalar(n.size*.0115),c.scale.setScalar(n.size*.0115),l.visible=c.visible=!1,this.all.push({kind:i,K:n,m:l,f:c,st:"away",wait:0,sing:0,head:0,yaw:0,fp:0,id:Math.random()*9})}}}perch(t,e,i,n,s){let a=this.zoo,o=a.land,l=a.forest;if(t.where==="ground"){let c=a.open(e,i,n,s);return c&&{x:c[0],z:c[1],y:o.heightAt(c[0],c[1]),sway:0,ground:1}}for(let c=0;c<14;c++){let h=Math.random()*6.283,d=Ai(n,s),f=e+Math.cos(h)*d,u=i+Math.sin(h)*d,g=[];if(l.near(f,u,20,x=>{t.where.includes(x.sp)&&!this.all.some(w=>w.at&&w.at.tree===x)&&g.push(x)}),!g.length)continue;let y=Nh(g),p=l.geo[y.sp][0].userData.perch;if(!p.length)continue;let m=Nh(p),v=Math.sin(y.a),b=Math.cos(y.a),M=m[1]*y.s,S=Math.min(1,M/18),_=Cd(y.lean,M);return{tree:y,x:y.x+(m[0]*b+m[2]*v)*y.s+_[0],y:y.y+M-.02,z:y.z+(-m[0]*v+m[2]*b)*y.s+_[1],bx:y.x,bz:y.z,sway:S*S*.34}}return null}sit(t,e){t.at=e,t.st="sit",t.left=Math.round(Ai(...t.K.bout)),t.next=Ai(1,6),t.m.visible=!0,t.f.visible=!1,t.yaw=Math.random()*6.28,t.m.userData.u.uPerch.value.set(e.bx||0,e.bz||0,e.sway),this.zoo.put(t.m,e.x,e.y,e.z,t.yaw)}fly(t,e){t.st="fly",t.from=t.at,t.to=e,t.at={tree:e.tree},t.k=0,t.len=Math.max(8,Math.hypot(e.x-t.from.x,e.y-t.from.y,e.z-t.from.z)),t.m.visible=!1,t.f.visible=!0,t.sing=0}voice(t){return()=>(t.f.visible?t.f:t.m).position}update(t,e,i,n){let s=this.zoo,a=s.audio;for(let o of this.all){let l=o.K,c=l.on.includes(i);if(!c&&o.st!=="fly"&&(o.st==="away"||Math.hypot(o.at.x-e.x,o.at.z-e.z)>45)){o.st="away",o.at=null,o.wait=0,o.m.visible=o.f.visible=!1;continue}if(o.st==="away"){if((o.wait-=t)>0)continue;let h=this.perch(l,e.x,e.z,16,120);o.wait=2,h&&(this.sit(o,h),o.next=Ai(2,l.rest[1]*.8));continue}if(o.st==="sit"){let h=Math.hypot(o.at.x-e.x,o.at.y-e.y,o.at.z-e.z);if(h>200){o.st="away",o.at=null,o.wait=Ai(0,3),o.m.visible=!1;continue}if(h<7.5){let u=this.perch(l,o.at.x+(o.at.x-e.x)*5,o.at.z+(o.at.z-e.z)*5,5,45);if(u){this.fly(o,u);continue}}if(l.wary&&h<l.wary&&!o.warned?(o.warned=1,o.next=Ai(.3,2)):h>l.wary*2&&(o.warned=0),o.sing-=t,c&&(o.next-=t)<0){let u=a?.play(Nh(l.clips),this.voice(o),l.gain*Ai(.85,1.1));u?(o.sing=u,o.left--,o.next=u+Ai(...l.gap),o.left<=0&&(o.left=Math.round(Ai(...l.bout)),o.next=u+Ai(...l.rest),o.go=Math.random()<.7?u+Ai(4,25):1e9)):o.next=Ai(2,6)}if(o.go!==void 0&&(o.go-=t)<0){o.go=void 0;let u=this.perch(l,o.at.x,o.at.z,18,65);if(u){this.fly(o,u);continue}}let d=s.t,f=o.sing>0;!f&&Math.sin(d*.9+o.id*7)>.985&&(o.yaw+=Ai(-.5,.5)*t*20),o.head+=((f?-.42+.12*Math.sin(d*17):.1*Math.sin(d*.7+o.id))-o.head)*Math.min(1,t*9),o.m.userData.u.uHead.value.y=o.head,s.put(o.m,o.at.x,o.at.y,o.at.z,o.yaw,f?-.14+.025*Math.sin(d*17):.04*Math.sin(d*.5+o.id))}else{o.k=Math.min(1,o.k+t*9/o.len);let h=o.k,d=h*h*(3-2*h),f=o.from,u=o.to,g=f.x+(u.x-f.x)*d,y=f.z+(u.z-f.z)*d,p=Math.max(s.land.heightAt(g,y)+.3,f.y+(u.y-f.y)*d+Math.sin(3.1416*h)*Math.min(5,o.len*.1));o.fp+=t*38/Math.sqrt(l.size);let m=Math.sin(o.fp*.13)>-.35;if(n(o.f,m?.85:.1,o.fp,.1,0,m?1:.6),s.put(o.f,g,p,y,Math.atan2(u.x-f.x,u.z-f.z),h<.12||h>.9?-.4:0),h>=1){let v=o.f.rotation.y,b=o.next-o.len/9,M=o.left;this.sit(o,u),o.yaw=v,o.left=M,o.next=Math.max(b,Ai(3,12))}}}}};var Hv=(r,t,e)=>{let i=Math.max(e-Math.abs(r-t),0)/e;return Math.min(r,t)-i*i*e*.25};function Xn(r,t,e){let i=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let M of r)for(let S=0;S<3;S++){let _=Math.max(M[6],M[7])*1.25+2*t;i[S]=Math.min(i[S],M[S]-_,M[S+3]-_),n[S]=Math.max(n[S],M[S]+_,M[S+3]+_)}let s=i.map((M,S)=>Math.ceil((n[S]-M)/t)+2),a=(M,S,_)=>M+s[0]*(S+s[1]*_),o=new Float32Array(s[0]*s[1]*s[2]),l=(M,S,_,x)=>{let w=M[3]-M[0],E=M[4]-M[1],T=M[5]-M[2],N=S-M[0],U=_-M[1],A=x-M[2],F=Math.min(1,Math.max(0,(N*w+U*E+A*T)/(w*w+E*E+T*T+1e-9)));return Math.hypot(N-w*F,U-E*F,A-T*F)-(M[6]+(M[7]-M[6])*F)},c=r,h=(M,S,_)=>{let x=1e3;for(let w of c)x=Hv(x,l(w,M,S,_),w[8]);return x},d=(M,S,_)=>M.filter(x=>{let w=Math.max(x[6],x[7])+.5*x[8]+3*t+.02;return _>Math.min(x[S],x[S+3])-w&&_<Math.max(x[S],x[S+3])+w}),f=[];for(let M=0;M<s[2];M++){let S=d(r,2,i[2]+(M-.5)*t);for(let _=0;_<s[1];_++)f.push(d(S,1,i[1]+(_-.5)*t))}for(let M=0;M<s[2];M++)for(let S=0;S<s[1];S++){if(c=f[M*s[1]+S],!c.length){o.fill(1e3,a(0,S,M),a(0,S,M)+s[0]);continue}for(let _=0;_<s[0];_++)o[a(_,S,M)]=h(i[0]+(_-.5)*t,i[1]+(S-.5)*t,i[2]+(M-.5)*t)}let u=new Int32Array(o.length).fill(-1),g=[],y=[],p=[],m=[],v=[];for(let M=0;M<s[2]-1;M++)for(let S=0;S<s[1]-1;S++)for(let _=0;_<s[0]-1;_++){let x=[0,0,0],w=0,E=D=>o[a(_+(D&1),S+(D>>1&1),M+(D>>2))];for(let D=0;D<8;D++)for(let O of[1,2,4]){if(D&O)continue;let L=D|O,G=E(D),H=E(L);if(G<0==H<0)continue;let Y=G/(G-H);for(let Q=0;Q<3;Q++){let rt=1<<Q;x[Q]+=(D&rt?1:0)+(O===rt?Y:0)}w++}if(!w)continue;c=f[M*s[1]+S];let T=i[0]+(_-.5+x[0]/w)*t,N=i[1]+(S-.5+x[1]/w)*t,U=i[2]+(M-.5+x[2]/w)*t;u[a(_,S,M)]=g.length/3,g.push(T,N,U);let A=t*.5,F=[h(T+A,N,U)-h(T-A,N,U),h(T,N+A,U)-h(T,N-A,U),h(T,N,U+A)-h(T,N,U-A)],B=Math.hypot(...F)||1;y.push(F[0]/B,F[1]/B,F[2]/B);let I=0,C=[0,0,0],k=1e9,V=0;for(let D of r){let O=l(D,T,N,U),L=Math.exp(-Math.max(O,0)/(t*.8));I+=L;for(let G=0;G<3;G++)C[G]+=L*D[9+G];O<k&&(k=O,V=D[12]||0)}p.push(C[0]/I,C[1]/I,C[2]/I),m.push(V)}for(let M=1;M<s[2]-1;M++)for(let S=1;S<s[1]-1;S++)for(let _=1;_<s[0]-1;_++){let x=o[a(_,S,M)]<0,w=(E,T,N,U,A)=>{Math.min(E,T,N,U)<0||(A?v.push(E,T,N,E,N,U):v.push(E,N,T,E,U,N))};x!==o[a(_+1,S,M)]<0&&w(u[a(_,S-1,M-1)],u[a(_,S,M-1)],u[a(_,S,M)],u[a(_,S-1,M)],x),x!==o[a(_,S+1,M)]<0&&w(u[a(_-1,S,M-1)],u[a(_-1,S,M)],u[a(_,S,M)],u[a(_,S,M-1)],x),x!==o[a(_,S,M+1)]<0&&w(u[a(_-1,S-1,M)],u[a(_,S-1,M)],u[a(_,S,M)],u[a(_-1,S,M)],x)}let b=new $t;return b.setAttribute("position",new wt(g,3)),b.setAttribute("normal",new wt(y,3)),b.setAttribute("aC",new wt(p,3)),b.setAttribute("aL",new wt(m,1)),b.setIndex(v),b}var Dh=r=>{let t=new $t,e={},i=[],n=0;for(let s of r){for(let a of["position","normal","aC","aL"])(e[a]||=[]).push(...s.attributes[a].array);for(let a of s.index.array)i.push(a+n);n+=s.attributes.position.count}for(let s in e)t.setAttribute(s,new wt(e[s],s==="aL"?1:3));return t.setIndex(i),t};function Js(r,t,e,i,n,s){let a=[],o=[],l=[],c=[],h=[];for(let u of[-1,1]){let g=a.length/3;for(let y=0;y<=14;y++){let p=y/14,m=t*(p<.55?1:1-.45*((p-.55)/.45)**1.5)*(n&&p>.72&&y%2?.62:1),v=e+s*p*p*r-.1*t*Math.sin(p*3.1);for(let b=0;b<3;b++){let M=b/2;a.push(u*p*r,.02*Math.sin(M*3)+(b===2?-.01:0),v-m*M+.3*m),c.push(0,1,0);let S=i(p,M);o.push(...S),l.push(u*(10+p))}}for(let y=0;y<14;y++)for(let p=0;p<2;p++){let m=g+y*3+p;h.push(m,m+3,m+1,m+1,m+3,m+4)}}let f=new $t;return f.setAttribute("position",new wt(a,3)),f.setAttribute("normal",new wt(c,3)),f.setAttribute("aC",new wt(o,3)),f.setAttribute("aL",new wt(l,1)),f.setIndex(h),f}var Ud=r=>Bt+`in vec3 aC; in float aL; uniform vec4 uAnim; uniform vec4 uHead; uniform vec3 uPerch; ${r?"uniform mat4 uVP;":""} out vec3 vW,vN,vC;
void main(){ vec3 p=position,n=normal; float L=abs(aL);
  if(L>=10.){ float t=L-10.,s=sign(aL),a=uAnim.x*(.55+.45*t)+uAnim.y*t; float x=abs(p.x); float ca=cos(a),sa=sin(a); p.x=s*x*ca*uAnim.w; p.y+=x*sa; p.z-=.10*t*abs(sa)*x; n=normalize(vec3(-s*sa,ca,0.)); }
  else if(L>=1.&&L<5.){ float ph=L<2.?0.:(L<3.?3.1416:(L<4.?1.5708:4.7124)); float k=sin(uAnim.z+ph)*uHead.w; float y=max(min(uHead.x,.86)-p.y,0.); p.z+=y*k; p.y+=max(0.,cos(uAnim.z+ph))*uHead.w*.12*step(.001,uHead.w)*y; }
  else { float a=uHead.y*smoothstep(uHead.z-.10*uHead.x,uHead.z+.26*uHead.x,p.z); vec2 q=(p.yz-vec2(uHead.x,uHead.z))*(1.+.17*max(a,0.)*step(.9,uHead.x)); p.yz=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))+vec2(uHead.x,uHead.z); vec2 m=n.yz; n.yz=vec2(m.x*cos(a)-m.y*sin(a),m.x*sin(a)+m.y*cos(a)); }
  vec4 w=modelMatrix*vec4(p,1.); if(uPerch.z>0.) w.xz+=gust(uPerch.xy).xy*uPerch.z; /* sway with the branch */  vN=mat3(modelMatrix)*n; vC=aC; vW=w.xyz; gl_Position=${r?"uVP*w":"projectionMatrix*viewMatrix*w"}; }`,Vv=Bt+`in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(!gl_FrontFacing) n=-n; float vis=sunVis(vW,n); float t=texture(tNoise,vW.xz*.7+vW.y*.4).g; vec3 a=vC*(.8+.4*t);
  vec3 c=a*(uSunCol*vis*sat(dot(n,uSunDir)*.85+.15)+ambient(n)*(.65+.35*n.y)); c+=a*uSunCol*vis*pow(1.-sat(dot(n,v)),3.)*.35*sat(dot(-v,uSunDir)+.4); o=vec4(aerial(c,vW),1.); }`,El=class{constructor(t,e,i,n,s){Object.assign(this,{U:t,land:e,wind:i,forest:n,audio:s}),this.group=new Be,this.shadow=new Fi,this.uVP=n.uVP,this.t=0;let a=[.36,.345,.32],o=[.022,.022,.025],l=[.62,.42,.2],c=[.5,.2,.16],h=[[0,.5,.2,0,.7,.34,.045,.034,.05,...l,5.5],[0,.7,.34,0,.75,.38,.04,.036,.03,.6,.36,.15,5.5],[0,.75,.41,0,.735,.52,.013,.01,.012,...o,5.5],[0,.735,.52,0,.67,.6,.01,.006,.01,...o,5.5]],d=[[0,.47,-.14,0,.49,.12,.1,.095,.08,...a],[0,.47,-.2,0,.45,-.38,.07,.03,.06,...o],[0,.46,.12,0,.51,.2,.085,.05,.06,...l]],f=[[-.05,.4,-.02,-.05,.2,-.05,.018,.011,.02,...c,1.5],[-.05,.2,-.05,-.05,.01,0,.01,.01,.01,...c,1.5],[-.05,.012,0,-.05,.008,.07,.012,.006,.01,...c,1.5],[.05,.4,-.02,.05,.2,-.05,.018,.011,.02,...c,2.5],[.05,.2,-.05,.05,.01,0,.01,.01,.01,...c,2.5],[.05,.012,0,.05,.008,.07,.012,.006,.01,...c,2.5]];this.gIbis=Xn([...d,...h,...f],.016);let u=(g,y,p)=>Dh([Xn(g,y),p]);this.gIbisFly=u([[0,0,-.2,0,.01,.12,.09,.09,.08,...a],[0,0,-.2,0,0,-.42,.06,.035,.05,...o],[0,.01,.14,0,.05,.42,.055,.034,.05,...l],[0,.05,.42,0,.05,.48,.036,.034,.02,.6,.36,.15],[0,.045,.5,0,0,.66,.012,.007,.01,...o]],.022,Js(.68,.27,.02,(g,y)=>g>.62||y>.8?o:y<.45&&g>.12?[.62,.6,.56]:a,0,-.12)),this.gVulture=u([[0,0,-.18,0,0,.14,.09,.085,.07,...o],[0,0,-.2,0,0,-.36,.07,.09,.05,...o],[0,0,.16,0,-.01,.27,.045,.032,.04,.1,.095,.095]],.024,Js(.74,.36,.03,(g,y)=>g>.74?[.13,.125,.12]:o,1,-.02)),this.gHawk=u([[0,0,-.12,0,0,.11,.06,.062,.05,.3,.2,.13],[0,0,-.14,0,0,-.31,.045,.07,.04,.42,.33,.24],[0,.01,.13,0,.01,.17,.042,.036,.03,.24,.18,.14]],.02,Js(.44,.22,.02,(g,y)=>g>.7&&y>.3?[.22,.16,.12]:[.46,.3,.19],1,-.05)),this.gParrot=u([[0,0,-.06,0,0,.07,.038,.038,.03,.045,.15,.03],[0,0,-.08,0,0,-.22,.025,.01,.02,.28,.12,.05],[0,.005,.08,0,.005,.1,.034,.03,.02,.06,.14,.04]],.014,Js(.21,.1,.02,(g,y)=>g>.5?[.03,.07,.13]:[.045,.15,.03],0,-.22)),this.birds=[],this.walkers=[],this.spawn(),this.cattle=new Sl(this,Xn),this.cows=this.cattle.all,this.singers=new wl(this)}mesh(t,e){let i={uAnim:{value:new ee(0,0,0,1)},uHead:{value:new ee(...e||[0,0,0,0])},uPerch:{value:new K},uVP:this.uVP},n=(o,l)=>new qt({glslVersion:te,uniforms:{...this.U,...i},vertexShader:o,fragmentShader:l,side:oe}),s=new Gt(t,n(Ud(!1),Vv));s.renderOrder=1,t.computeBoundingSphere(),t.boundingSphere.radius*=1.6,this.group.add(s);let a=new Gt(t,n(Ud(!0),"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"));return a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,this.shadow.add(a),s.userData={u:i,s:a},s}open(t,e,i,n,s=1){for(let a=0;a<60;a++){let o=Math.random()*6.283,l=i+Math.random()*(n-i),c=t+Math.cos(o)*l,h=e+Math.sin(o)*l;if(Math.hypot(c,h)<520&&this.land.coverAt(c,h)[0]<s&&!this.land.taken(c,h)&&this.land.normalAt(c,h)[1]>.82)return[c,h]}return null}spawn(){let t=this.land;this.lift=[];for(let s=0;s<900;s++){let a=(Math.random()-.5)*3400,o=(Math.random()-.5)*3400,l=t.heightAt(a,o)+90,c=this.wind.at(a,l,o)[1];this.lift.push([c,a,o])}this.lift.sort((s,a)=>a[0]-s[0]);let e=(s,a,o,l,c,h,d,f)=>{let u=this.mesh(s);this.birds.push({m:u,kind:f,x:a,z:o,h:l,r:c,sp:h,bank:d,a:Math.random()*6.28,dir:Math.random()<.5?1:-1,f:Math.random()*9,wob:Math.random()*9})},[,i,n]=this.lift[3];for(let s=0;s<5;s++)e(this.gVulture,i+(Math.random()-.5)*90,n+(Math.random()-.5)*90,110+s*17,38+s*9,9.5,.38,"vulture");for(let s=0;s<3;s++)e(this.gVulture,419.5+s*-7.7,-23.2+s*-46.5,120+s*22,55+s*12,10,.32,"vulture");e(this.gHawk,98.8,6.2,38,30,8,.45,"hawk"),e(this.gHawk,-314.1,36.9,60,45,9,.4,"hawk"),this.flock=[];for(let s=0;s<11;s++){let a=this.mesh(this.gParrot);this.flock.push({m:a,o:[(Math.random()-.5)*13,(Math.random()-.5)*5,(Math.random()-.5)*13],f:Math.random()*6})}this.fl={t:1e9,wait:35},this.travel=[];for(let s=0;s<5;s++){let a=this.mesh(this.gIbisFly);this.travel.push({m:a,o:[(s%2?1:-1)*Math.ceil(s/2)*2.4,s*.3,-Math.ceil(s/2)*2.6],f:s*.7})}this.tr={t:1e9,wait:16};for(let[s,a]of[[27.6,1],[30.7,1.6],[29,-4.2],[-337.4,249.4],[-340.2,249.2]])this.walkers.push(this.ibis(s,a));for(let[s,a]of[[150.8,80.3],[115.7,-262],[257.2,-146.8],[-222.3,-70.7]]){let o=this.open(s,a,0,80);if(o)for(let l=0;l<3;l++){let c=this.open(o[0],o[1],1,7)||o;this.walkers.push(this.ibis(...c))}}}ibis(t,e){let i=this.mesh(this.gIbis,[.5,0,.18,0]),n=this.mesh(this.gIbisFly);return n.visible=!1,{m:i,f:n,x:t,z:e,a:Math.random()*6.28,st:"stand",t:Math.random()*3,call:0,next:8+Math.random()*220,ph:0,head:0,v:0}}put(t,e,i,n,s,a=0,o=0){t.position.set(e,i,n),t.rotation.set(a,s,o,"YXZ")}ground(t,e,i,n){let s=this.land.normalAt(e,i,.6),a=this.land.heightAt(e,i),o=[Math.sin(n),Math.cos(n)],l=-(s[0]*o[0]+s[2]*o[1])/s[1],c=-(s[0]*o[1]-s[2]*o[0])/s[1];this.put(t,e,a,i,n,-Math.atan(l),Math.atan(c)*.8)}update(t,e,i,n){let s=this.land,a=this.t+=t,o=(h,d,f,u,g=0,y=1)=>h.userData.u.uAnim.value.set(u+Math.sin(f)*d,g+Math.sin(f-.9)*d*.5,0,y),l=i<.3;for(let h of this.birds){h.m.visible=l,h.a+=h.dir*h.sp/h.r*t;let d=0,f=h.x+Math.sin(a*.013+h.wob)*60,u=h.z+Math.cos(a*.011+h.wob)*60,g=f+Math.cos(h.a)*h.r,y=u+Math.sin(h.a)*h.r,p=Math.max(s.heightAt(f,u),s.heightAt(g,y))+h.h+Math.sin(a*.05+h.wob)*14,m=Math.atan2(-Math.sin(h.a)*h.dir,Math.cos(h.a)*h.dir);this.put(h.m,g,p,y,m,0,h.dir*h.bank+.06*Math.sin(a*1.3+h.wob));let v=Math.sin(a*.37+h.wob*5)>(h.kind==="hawk"?.86:.955);h.am=(h.am||0)+((v?.5:.02)-(h.am||0))*t*3,h.f+=t*(h.kind==="hawk"?17:14),o(h.m,h.am,h.f,h.kind==="hawk"?.06:.17,.05)}let c=(h,d,f,u,g,y,p,m)=>{if(h.t+=t,h.t>(h.dur||0)){if(h.wait-=t,d.forEach(w=>w.m.visible=!1),h.wait>0||!l)return;let _=Math.random()*6.283,x=(Math.random()-.5)*120;h.d=[Math.cos(_),Math.sin(_)],h.dur=640/f,h.t=0,h.p=[e.x-h.d[0]*320-h.d[1]*x,e.z-h.d[1]*320+h.d[0]*x],h.h=1e9,h.wait=g*(.6+Math.random()),h.c=4+Math.random()*8}let v=h.p[0]+h.d[0]*f*h.t,b=h.p[1]+h.d[1]*f*h.t,M=0;for(let _=0;_<4;_++)M=Math.max(M,s.heightAt(v+h.d[0]*_*28,b+h.d[1]*_*28));M+=u,h.h=h.h>1e8?M:h.h+(M-h.h)*t*.7;let S=Math.atan2(h.d[0],h.d[1]);(h.c-=t)<0&&(h.c=14+Math.random()*16,l&&m(d[0].m));for(let _ of d){_.m.visible=!0;let x=Math.cos(S),w=Math.sin(S),E=_.o[0]*x+_.o[2]*w,T=-_.o[0]*w+_.o[2]*x;_.f+=t*y,this.put(_.m,v+E+Math.sin(a+_.f*.1)*.5,h.h+_.o[1]+Math.sin(_.f)*.05,b+T,S,0,Math.sin(a*.8+_.f*.05)*.12),o(_.m,p,_.f,.08)}};if(c(this.fl,this.flock,15,27,55,34,.8,h=>this.audio?.play(Math.random()<.5?"tiriva1":"tiriva2",()=>h.position,.55)),c(this.tr,this.travel,11,32,80,15,.52,h=>this.audio?.play(Math.random()<.3?"curicaca1":"curicaca3",()=>h.position,.8)),l&&(this.hawkCall=(this.hawkCall??25)-t)<0){let h=this.birds.filter(d=>d.kind==="hawk"&&d.m.position.distanceTo(e)<230);if(this.hawkCall=8,h.length){let d=h[Math.random()*h.length|0];this.audio?.play("gaviao1",()=>d.m.position,.6)&&(this.hawkCall=45+Math.random()*70)}}this.singers.update(t,e,n,o);for(let h of this.walkers)this.step(h,t,e,l,o);this.cattle.update(Math.min(t,.05),a,e,i,this.rings);for(let h of this.group.children){h.updateMatrixWorld();let d=h.userData.s;d.visible=h.visible&&h.position.distanceToSquared(e)<3600,d.matrixWorld.copy(h.matrixWorld)}}step(t,e,i,n,s){let a=this.land,o=t.m.userData.u,l=Math.hypot(i.x-t.x,i.z-t.z);if(t.t-=e,t.st!=="fly"){if(n||(t.m.visible=!0,t.head+=(0-t.head)*e),l<7.5){let d=this.open(t.x+(t.x-i.x)*4,t.z+(t.z-i.z)*4,10,60)||this.open(t.x,t.z,25,110);if(d){t.st="fly",t.from=[t.x,a.heightAt(t.x,t.z),t.z],t.to=[d[0],a.heightAt(...d),d[1]],t.k=0,t.len=Math.hypot(d[0]-t.x,d[1]-t.z),t.m.visible=!1,t.f.visible=!0,t.fp=0,this.put(t.f,t.x,t.from[1]+.3,t.z,t.a),this.audio?.play("curicaca1",()=>(t.f.visible?t.f:t.m).position,.5);return}}if(t.call-=e,n&&(t.next-=e)<0){let d=Math.random(),f=l<200&&this.audio?.play(d<.45?"curicaca1":d<.7?"curicaca2":"curicaca3",()=>(t.f.visible?t.f:t.m).position,.75);t.next=f?150+Math.random()*250:8+Math.random()*10,f&&(t.call=f,t.st="stand",t.t=f+.5)}if(t.t<0){let d=Math.random();t.st=d<.5?"peck":d<.82?"walk":"stand",t.t=t.st==="walk"?2+Math.random()*4:2+Math.random()*5,t.da=(Math.random()-.5)*1.4}let c=-.05,h=0;if(t.st==="peck"&&n&&(c=1.75+.3*Math.sin(this.t*6+t.x)),t.st==="walk"&&n){if(h=.42,c=.15+.08*Math.sin(t.ph*2),t.to!==void 0){let g=Math.atan2(Math.sin(t.to-t.a),Math.cos(t.to-t.a));t.a+=Math.max(-1.6*e,Math.min(1.6*e,g)),Math.abs(g)<.1&&(t.to=void 0)}else t.a+=t.da*e*.5;let d=t.x+Math.sin(t.a)*h*e,f=t.z+Math.cos(t.a)*h*e,u=(g,y)=>a.coverAt(g,y)[0]<1&&_e(g,y)>1.08&&!a.wetAt(g,y);if(u(d,f))t.x=d,t.z=f;else if(t.to===void 0){let g=[.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,3.14].find(y=>[.2,.6,1.2].every(p=>u(t.x+Math.sin(t.a+y)*p,t.z+Math.cos(t.a+y)*p)));g?t.to=t.a+g:t.st="peck"}t.ph+=e*7}t.call>0&&(c=-.42+.09*Math.sin(this.t*13)),t.head+=(c-t.head)*Math.min(1,e*5),o.uHead.value.y=t.head,o.uHead.value.w+=((h?.42:0)-o.uHead.value.w)*Math.min(1,e*6),o.uAnim.value.z=t.ph,this.ground(t.m,t.x,t.z,t.a)}else{t.k+=e*8.5/Math.max(20,t.len);let c=Math.min(1,t.k),h=c*c*(3-2*c),d=t.from[0]+(t.to[0]-t.from[0])*h,f=t.from[2]+(t.to[2]-t.from[2])*h,u=a.heightAt(d,f),g=Math.max(u+.5,t.from[1]+(t.to[1]-t.from[1])*h)+Math.sin(3.1416*c)*Math.min(16,t.len*.16)+.2,y=Math.atan2(t.to[0]-t.from[0],t.to[2]-t.from[2]);t.fp+=e*(c>.8?9:19),s(t.f,c>.7&&c<.9?.08:.62,t.fp,.1),this.put(t.f,d,g,f,y,c<.15?-.5:c>.88?-.45:-.05),c>=1&&(t.st="stand",t.x=t.to[0],t.z=t.to[2],t.a=y,t.t=3,t.m.visible=!0,t.f.visible=!1)}}};var kd=[[.52,.5,.44],[.34,.42,.4],[.5,.39,.2],[.2,.125,.075],[.4,.46,.52]],Tl=[[.25,.095,.05],[.21,.085,.05],[.27,.26,.25]],Qs=[.135,.105,.082],Od=[.29,.29,.285],gs=[.56,.54,.49];function Bd(r,t,e,i){let n=ie(404),s=[],a=[],o=[],l=[],c=[],h=[],d=[],f=[],u=[],g=[],y=(I,C,k,V)=>{let D=Math.cos(k),O=Math.sin(k),L=([j,ct,et])=>[I+j*D+et*O,V+ct,C-j*O+et*D],G=([j,ct,et])=>[j*D+et*O,ct,-j*O+et*D],H=(j,ct,et,yt=0,Pt)=>{let lt=s.length/3,zt=G(ct),gt=n();j.forEach((It,_t)=>{s.push(...L(It)),a.push(...zt),o.push(...et),l.push(yt,gt),c.push(...Pt?Pt[_t]:Math.abs(ct[1])>.5?[It[0],It[2]]:Math.abs(ct[0])>.5?[It[2],It[1]]:[It[0],It[1]])});for(let It=2;It<j.length;It++)h.push(lt,lt+It-1,lt+It)};return{W:L,poly:H,box:(j,ct,et,yt,Pt,lt,zt,gt=0)=>{H([[j,ct,lt],[yt,ct,lt],[yt,Pt,lt],[j,Pt,lt]],[0,0,1],zt,gt),H([[yt,ct,et],[j,ct,et],[j,Pt,et],[yt,Pt,et]],[0,0,-1],zt,gt),H([[yt,ct,lt],[yt,ct,et],[yt,Pt,et],[yt,Pt,lt]],[1,0,0],zt,gt),H([[j,ct,et],[j,ct,lt],[j,Pt,lt],[j,Pt,et]],[-1,0,0],zt,gt),H([[j,Pt,lt],[yt,Pt,lt],[yt,Pt,et],[j,Pt,et]],[0,1,0],zt,gt)},roof:(j,ct,et,yt,Pt,lt=.55)=>{let zt=ct*yt,gt=Math.hypot(1,yt),It=[0,1/gt,yt/gt],_t=et-lt*yt,se=.12;for(let xe of[1,-1]){let ue=xe*(ct+lt);H([[-j-lt,_t,ue],[j+lt,_t,ue],[j+lt,et+zt,0],[-j-lt,et+zt,0]],[0,It[1],xe*It[2]],Pt,1,[[-j,0],[j,0],[j,(ct+lt)*gt],[-j,(ct+lt)*gt]]),H([[-j-lt,_t-se,ue],[j+lt,_t-se,ue],[j+lt,_t,ue],[-j-lt,_t,ue]],[0,0,xe],gs),H([[-j-lt,_t-se,ue],[j+lt,_t-se,ue],[j+lt,et+zt-se,0],[-j-lt,et+zt-se,0]],[0,-1,0],Qs);for(let fe of[1,-1])H([[fe*(j+lt),_t-se,ue],[fe*(j+lt),_t,ue],[fe*(j+lt),et+zt,0],[fe*(j+lt),et+zt-se,0]],[fe,0,0],gs)}return et+zt},gable:(j,ct,et,yt,Pt)=>{for(let lt of[1,-1])H([[lt*j,et,ct],[lt*j,et,-ct],[lt*j,et+ct*yt,0]],[lt,0,0],Pt)},win:(j,ct,et,yt,Pt,lt=.7)=>{let zt=Array.isArray(et),gt=zt?et[0]:et,It=Math.sign(gt),_t=(fe,pe,X)=>zt?[gt+It*X,pe,fe]:[fe,pe,gt+It*X],se=zt?[It,0,0]:[0,0,It],xe=(fe,pe,X,si)=>H([_t(j-yt-fe,ct-fe,pe),_t(j+yt+fe,ct-fe,pe),_t(j+yt+fe,ct+Pt+fe,pe),_t(j-yt-fe,ct+Pt+fe,pe)],se,X,si);xe(.09,.02,gs,0);let ue=n()<lt;xe(0,.04,[.03,.034,.038],ue?2:3),ue&&d.push(L(_t(j,ct+Pt/2,.3)))}}},p=(I,C,k,V,D)=>{let O=-1e9;for(let[L,G]of[[-k,-V],[k,-V],[k,V],[-k,V],[0,0]])O=Math.max(O,t.heightAt(I+L*Math.cos(D)+G*Math.sin(D),C-L*Math.sin(D)+G*Math.cos(D)));return O+.25},m=(I,C,k,V=1,D=n()*5|0)=>{let O=4.4*V,L=3.3*V,G=2.75,H=p(I,C,O,L,k),Y=y(I,C,k,H),Q=kd[D%5],rt=Tl[n()*3|0],ot=.62;Y.box(-O-.1,-4,-L-.1,O+.1,0,L+.1,[.16,.15,.135],4),Y.box(-O,0,-L,O,G,L,Q),Y.gable(O,L,G,ot,Q);let j=Y.roof(O,L,G,ot,rt);for(let zt of[-1,1])Y.win(zt*O*.58,.95,L,.5,1.1,.8),Y.win(zt*O*.5,.95,-L,.45,1,.85),Y.win(0,1,[zt*O],.5,1.05,.6);Y.poly([[-.48,0,L+.03],[.48,0,L+.03],[.48,2.1,L+.03],[-.48,2.1,L+.03]],[0,0,1],[.12,.07,.04]),Y.box(-O*.8,-.9,L,O*.8,-.02,L+2,Qs,4);let ct=L+2.1;Y.poly([[-O*.86,2.25,ct],[O*.86,2.25,ct],[O*.86,G-.08,L],[-O*.86,G-.08,L]],[0,.97,.24],rt,1),Y.poly([[-O*.86,2.15,ct],[O*.86,2.15,ct],[O*.86,2.25,ct],[-O*.86,2.25,ct]],[0,0,1],gs);for(let zt=0;zt<4;zt++){let gt=-O*.78+zt*O*.52;Y.box(gt-.06,0,ct-.22,gt+.06,2.2,ct-.1,gs)}let et=O+3.2,yt=Math.hypot(I,C)>330?L+1:-L-1;Y.box(et-.09,-5,yt-.09,et+.09,7,yt+.09,[.2,.19,.175]),Y.box(et-.9,6.7,yt-.05,et+.1,6.8,yt+.05,[.2,.19,.175]),Y.box(et-1.05,6.52,yt-.12,et-.75,6.68,yt+.12,[.5,.46,.36],2),u.push(Y.W([et-.9,6.45,yt]));let Pt=O*.55,lt=-L*.45;Y.box(Pt-.32,G*.8,lt-.32,Pt+.32,j+.75,lt+.32,[.2,.085,.055],4),Y.box(Pt-.4,j+.75,lt-.4,Pt+.4,j+.9,lt+.4,[.12,.11,.1],4),f.push([...Y.W([Pt,j+1,lt]),n()]),g.push({x:I,z:C,rot:k,w:O+.5,d:L+.5,porch:2.2})},v=(I,C,k,V=1)=>{let D=5.5*V,O=3.4*V,L=3,G=p(I,C,D,O,k),H=y(I,C,k,G);H.box(-D,-4,-O,D,L,O,Qs),H.gable(D,O,L,.5,Qs),H.roof(D,O,L,.5,Od,.45),H.poly([[-1.5,0,O+.03],[1.5,0,O+.03],[1.5,2.6,O+.03],[-1.5,2.6,O+.03]],[0,0,1],[.018,.015,.013]);let Y=O+2.6;H.poly([[-D-.2,2,Y],[D+.2,2,Y],[D+.2,L-.1,O],[-D-.2,L-.1,O]],[0,.94,.34],Od,1);for(let Q=0;Q<4;Q++){let rt=-D+.1+Q*(D*2-.2)/3;H.box(rt-.08,-4,Y-.25,rt+.08,2.05,Y-.1,Qs)}g.push({x:I,z:C,rot:k,w:D+.4,d:O+.4})},b=(I,C,k)=>{let L=p(I,C,5.4,3,k),G=y(I,C,k,L),H=[.62,.6,.55];G.box(-5.4,-4,-3,5.4,3.9,3,H),G.gable(5.4,3,3.9,.95,H),G.roof(5.4,3,3.9,.95,Tl[0],.35),G.box(5.4,-4,-1.25,5.4+2.5,7.6,1.25,H);let Y=[5.4+1.25,11.6,0],Q=[[5.4-.15,7.6,1.4],[5.4+2.65,7.6,1.4],[5.4+2.65,7.6,-1.4],[5.4-.15,7.6,-1.4]];Q.forEach((rt,ot)=>{let j=Q[(ot+1)%4],ct=[(rt[0]+j[0])/2-Y[0],.6,(rt[2]+j[2])/2],et=Math.hypot(...ct);G.poly([rt,j,Y],ct.map(yt=>yt/et),Tl[0],1)}),G.box(Y[0]-.05,11.4,-.05,Y[0]+.05,13,.05,gs),G.box(Y[0]-.05,12.3,-.42,Y[0]+.05,12.42,.42,gs);for(let rt of[-3.2,0,3.2])for(let ot of[-1,1])G.win(rt,1.4,ot*3,.35,1.5,.5);G.win(0,4.8,[5.4+2.5],.35,1.1,1)},M=(I,C,k)=>{let L=di.y+.42,G=y(I,C,k,L),H=[.27,.145,.068],Y=[.13,.075,.042],Q=[.21,.2,.18],rt=1.12;G.box(-4.1+.1,-4,-3+.1,4.1-.1,-.05,3-.1,Q,4),G.box(-4.1,-.05,-3,4.1,2.35,3,H),G.gable(4.1,3,2.35,rt,H);let ot=G.roof(4.1,3,2.35,rt,[.115,.07,.05],.85);for(let lt of[-1,1])G.win(lt*1.95,.28,[4.1],.62,1.72,1);G.win(0,3.15,[4.1],.72,1.25,1),G.poly([[4.1+.03,0,-.62],[4.1+.03,0,.62],[4.1+.03,2.1,.62],[4.1+.03,2.1,-.62]],[1,0,0],Y),G.win(0,.25,[4.1+.04],.42,1.65,1);for(let lt of[-1,1])G.win(1.7,.95,lt*3,.55,1,1),G.win(-1.9,.95,lt*3,.42,.9,.8);G.win(0,3,[-4.1],.5,1,.5);for(let lt of[-1,1])for(let zt of[-4.1-.02,4.1+.02])G.box(zt-.07,-.05,lt*3-.07,zt+.07,2.35,lt*3+.07,Y);let j=2.7,ct=4.1+j/2,et=Math.cos(k),yt=Math.sin(k);t.decks.push({x:I+ct*et,z:C-ct*yt,ux:et,uz:-yt,half:j/2,w:3+.05,a:L,b:L,rot:k+Math.PI/2});for(let[lt,zt]of[[4.1+j-.1,-3],[4.1+j-.1,0],[4.1+j-.1,3],[4.1+.4,3]])G.box(lt-.07,-4.5,zt-.07,lt+.07,.98,zt+.07,Y,5);let Pt=(lt,zt,gt,It)=>{for(let _t of[.32,.62,.94])G.box(Math.min(lt,gt)-.03,_t-.045,Math.min(zt,It)-.03,Math.max(lt,gt)+.03,_t+.045,Math.max(zt,It)+.03,_t>.9?Y:H,5)};Pt(4.1+j-.1,-3,4.1+j-.1,3),Pt(4.1+.05,3,4.1+j-.1,3);for(let lt of[0,1,2])G.box(4.1+.7,-.55-lt*.19,-3-.35-lt*.3,4.1+2.1,-.12-lt*.19,-3-.03-lt*.3,Qs,5);G.box(-.4-.42,-4,3.38-.36,-.4+.42,ot+.35,3.38+.3,Q,4),G.box(-.4-.5,ot+.35,3.38-.44,-.4+.5,ot+.47,3.38+.38,[.12,.11,.1],4),f.push([...G.W([-.4,ot+.6,3.38]),n()]);{let lt=(_t,se,xe,ue,fe,pe)=>G.box(_t,se,xe,ue,fe,pe,[.2,.145,.095],5);for(let _t of[-3.46,-2.22,-.98])for(let se of[-3.6+.02,-3.06-.1])lt(_t-.045,-2.5,se,_t+.045,.06-.1,se+.09);for(let _t of[-3.6+.02,-3.06-.1])lt(-3.54,.06-.1,_t,-.9,.06-.025,_t+.08);for(let _t=-3.54;_t<-.95;_t+=.165)lt(_t,.06-.025,-3.6-.02,_t+.13,.06,-3.06);for(let _t of[-3.51,-.93]){for(let se of[-3.6+.04,-3.06-.1])lt(_t-.035,.06-.025,se,_t+.035,.06+1,se+.06);lt(_t-.03,.06+.9,-3.6+.04,_t+.03,.06+.96,-3.06-.04)}for(let _t=0;_t<6;_t++)for(let se=0;se<15-(_t>4?6:0);se++){let xe=-3.375+se*.157+_t%2*.07,ue=.06+.078+_t*.138,fe=.074+n()*.01,pe=n(),X=pe<.35?8:pe<.7?5:4,si=n()*6.28,be=-3.6-.02-n()*.06,re=.8+n()*.45,pt=Array.from({length:X},(Se,Ut)=>{let Ot=si+Ut/X*6.2832,z=fe*(X===8?1:.9+n()*.25);return[xe+Math.cos(Ot)*z,ue+Math.sin(Ot)*z]});G.poly(pt.map(([Se,Ut])=>[Se,Ut,be]),[0,0,-1],[.4*re,.285*re,.165*re],5),pt.forEach((Se,Ut)=>{let Ot=pt[(Ut+1)%X],z=Math.atan2((Se[1]+Ot[1])/2-ue,(Se[0]+Ot[0])/2-xe),R=X===8||Ut===0?[.115*re,.082*re,.058*re]:[.31*re,.215*re,.125*re];G.poly([[Se[0],Se[1],be],[Ot[0],Ot[1],be],[Ot[0],Ot[1],-3.06],[Se[0],Se[1],-3.06]],[Math.cos(z),Math.sin(z),0],R,5)})}}d.push(G.W([4.1+.5,2.35,0]),G.W([4.1+.5,2,1.95])),g.push({x:I,z:C,rot:k,w:4.1+.3,d:3+.3},{x:I+(4.1+j)*et,z:C-(4.1+j)*yt,rot:k,w:.22,d:3+.1},{x:I+ct*et+3*yt,z:C-ct*yt+3*et,rot:k,w:j/2,d:.2})};for(let[I,[C,k,V,D]]of Qi.entries()){let O=Math.hypot(C,k)>330,L=O&&D!=="shed"?Math.atan2(-C,-k)+Math.sin(I*7)*.45-(D==="chapel"?1.57:0):V;if(D==="chapel"){b(C,k,L);continue}if(D==="chale"){M(C,k,L);continue}D==="shed"?v(C,k,L):m(C,k,L,D==="big"?1.2:1,D==="big"?0:void 0)}let S=[.23,.165,.105],_=[];for(let[I,C,k]of Oi){let V=Math.PI-k/57.29578,D=t.heightAt(I,C),O=y(I,C,V,D);for(let L of[-.62,.62])O.box(L-.045,-.5,-.2,L+.045,.43,-.11,S,5),O.box(L-.045,-.5,.12,L+.045,.43,.21,S,5),O.box(L-.04,.36,-.22,L+.04,.435,.24,S,5),O.poly([[L-.04,.4,-.2],[L+.04,.4,-.2],[L+.04,.9,-.37],[L-.04,.9,-.37]],[0,.3,.95],S,5),O.poly([[L-.04,.4,-.26],[L+.04,.4,-.26],[L+.04,.9,-.43],[L-.04,.9,-.43]],[0,-.3,-.95],S,5);for(let L of[-.2,-.045,.11])O.box(-.85,.435,L,.85,.475,L+.14,S,5);for(let[L,G]of[[.58,-.285],[.76,-.345]]){let H=[[-.85,L-.065,G+.045],[.85,L-.065,G+.045],[.85,L+.065,G],[-.85,L+.065,G]];O.poly(H,[0,.3,.95],S,5),O.poly(H.map(([Y,Q,rt])=>[Y,Q,rt-.035]),[0,-.3,-.95],S,5),O.poly([H[3],H[2],[.85,L+.065,G-.035],[-.85,L+.065,G-.035]],[0,1,0],S,5)}g.push({x:I,z:C,rot:V,w:.95,d:.24}),_.push({x:I+Math.sin(V)*.27,z:C+Math.cos(V)*.27,bx:I,bz:C,y:D,az:k})}for(let I of t.decks){let C=y(I.x,I.z,I.rot,0),k=V=>I.a+(I.b-I.a)*(V/I.half*.5+.5);for(let V of I.w>1?[-1.5,-.6,.6,1.5]:[-.42,.42])for(let[D,O]of[[-I.half,0],[0,I.half]]){let L=k(D),G=k(O);C.poly([[V,L-.2,D],[V,G-.2,O],[V,G-.04,O],[V,L-.04,D]],[Math.sign(V),0,0],S,5)}for(let V=-I.half;V<I.half;V+=.205){let D=k(V)+(n()-.5)*.012,O=(n()-.5)*.08;C.box(-I.w+O,D-.045,V,I.w+O,D,V+.185,S.map(L=>L*(.8+n()*.4)),5)}}for(let[I,C]of i){let k=n()*3.14,V=4+n()*3,D=3+n()*1.5,O=t.heightAt(I,C),L=y(I,C,k,O),G=kd[n()*5|0];L.box(-V,-4,-D,V,3,D,G),L.gable(V,D,3,.55,G),L.roof(V,D,3,.55,Tl[n()*3|0])}let x=new $t,w=(I,C,k)=>x.setAttribute(I,new wt(C,k));w("position",s,3),w("normal",a,3),w("aC",o,3),w("aK",l,2),w("aQ",c,2),x.setIndex(h);let E=new Gt(x,new qt({glslVersion:te,uniforms:r,side:oe,vertexShader:Bt+"in vec3 aC; in vec2 aK,aQ; out vec3 vW,vN,vC; out vec2 vK,vQ; void main(){ vW=position; vN=normal; vC=aC; vK=aK; vQ=aQ; gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-curve(position.xz),position.z,1.); }",fragmentShader:Bt+`
in vec3 vW,vN,vC; in vec2 vK,vQ; uniform float uLamp; layout(location=0) out vec4 o;
float seam(float x,float w){ float f=fwidth(x); float d=abs(fract(x)-.5); return mix(1.,smoothstep(.5-w-f,.5-w,d)*.55+.0,0.)-smoothstep(.5-w-f*.7,.5-w+f*.7,d)*.45*(1.-smoothstep(.15,.6,f)); }
void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.&&vK.x<1.5&&n.y<-.5) n=-n; float t=texture(tNoise,vQ*.21+vK.y).g,u=texture(tNoise,vQ*vec2(1.7,.22)+vK.y*3.).r; vec3 a=vC;
  if(vK.x<.5) a*=(.72+.32*t+.22*u)*seam(vQ.x*5.,.05)*mix(1.,.72,smoothstep(.55,0.,vQ.y)*t*1.4); else if(vK.x<1.5) a*=(.55+.6*t+.35*u)*seam(vQ.x*4.,.10)*seam(vQ.y*2.6,.07); else if(vK.x>4.5) a*=.55+.45*t+.55*texture(tNoise,vW.xz*2.3+vW.y*1.9).r; else if(vK.x>3.5) a*=(.6+.8*t)*seam(vQ.x*3.,.05)*seam(vQ.y*7.,.07);
  bool gl=vK.x>1.5&&vK.x<3.5; vec3 c=a*(uSunCol*sunVis(vW,n)*max(dot(n,uSunDir),0.)+ambient(n)*(n.y<-.5?.35:1.));
  if(gl){ vec3 R=reflect(-v,n); R.y=abs(R.y)+.02; float F=.05+.6*pow(1.-sat(dot(n,v)),4.); c+=skyCol(normalize(R))*F; float bars=smoothstep(.0,.05,abs(fract(vQ.x*1.7)-.5)-.03); if(vK.x<2.5) c+=vec3(1.,.37,.055)*uLamp*.62*(.55+.7*t)*(.55+.45*bars)*step(vK.y,.35+uLamp*4.); }
  o=vec4(aerial(c,vec3(vW.x,vW.y-curve(vW.xz),vW.z)),1.); }`}));E.renderOrder=2;let T=new Gt(x,new qt({glslVersion:te,uniforms:{uVP:e},side:oe,vertexShader:"uniform mat4 uVP; void main(){ gl_Position=uVP*vec4(position,1.); }",fragmentShader:"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"}));T.frustumCulled=!1;let N=34,U=new Ei,A=new Float32Array(f.length*N*4),F=new Float32Array(f.length*N);f.forEach((I,C)=>{for(let k=0;k<N;k++)A.set(I,(C*N+k)*4),F[C*N+k]=k/N}),U.setAttribute("position",new wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),U.setIndex([0,1,2,0,2,3]),U.setAttribute("iS",new Je(A,4)),U.setAttribute("iI",new Je(F,1)),U.instanceCount=F.length;let B=new Gt(U,new qt({glslVersion:te,uniforms:r,transparent:!0,depthWrite:!1,vertexShader:Bt+`in vec4 iS; in float iI; uniform float uSmoke; out vec3 vW; out vec2 vQ; out float vA,vR;
void main(){ float r=fract(iI*17.3+iS.w*7.1),a=fract(uTime*.021+iI+iS.w); vec2 w=normalize(uWind); float s=a*48.; vec3 c=iS.xyz; c.y+=17.*(1.-exp(-a*4.2))+a*5.*r; float dr=s*(.35+.16*length(uWind))*smoothstep(0.,.25,a+.08); c.xz+=w*dr+vec2(-w.y,w.x)*(sin(uTime*.13+iS.w*20.+a*5.)*3.*a+(r-.5)*5.*a); float z=.32+6.2*pow(a,.75);
  vec3 f=normalize(uCam-c),x=normalize(cross(vec3(0,1,0),f)),y=cross(f,x); float an=r*6.28+a*2.; vec2 q=mat2(cos(an),sin(an),-sin(an),cos(an))*position.xy; vQ=position.xy; vR=r; vW=c+(x*q.x+y*q.y*.8)*z; vA=uSmoke*smoothstep(0.,.03,a)*pow(1.-a,1.5)*.42; gl_Position=projectionMatrix*viewMatrix*vec4(vW.x,vW.y-curve(vW.xz),vW.z,1.); if(vA<.003) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:Bt+`in vec3 vW; in vec2 vQ; in float vA,vR; layout(location=0) out vec4 o;
void main(){ float r=dot(vQ,vQ); if(r>1.) discard; float n=texture(tNoise,vQ*.16+vR*5.).r*.6+texture(tNoise,vQ*.42+vR*9.).g*.4; float a=vA*(1.-r)*(1.-r)*smoothstep(.22,.62,n+.25*(1.-r)); vec3 v=normalize(vW-uCam); vec3 c=vec3(.62,.64,.68)*(ambient(vec3(0.,1.,0.))*.9+uSunCol*terrainVis(vW,0.)*(.22+1.1*phaseHG(dot(v,uSunDir),.55))); o=vec4(aerial(c,vW),a); }`}));return B.frustumCulled=!1,B.renderOrder=96,{mesh:E,shadow:T,smoke:B,lamps:d,poles:u,blocks:g,seats:_}}function js(r,t){for(let e of r){let i=t.x-e.x,n=t.z-e.z;if(Math.abs(i)+Math.abs(n)>20)continue;let s=Math.cos(e.rot),a=Math.sin(e.rot),o=i*s-n*a,l=i*a+n*s;Math.abs(o)>=e.w||Math.abs(l)>=e.d||(e.w-Math.abs(o)<e.d-Math.abs(l)?o=Math.sign(o||1)*e.w:l=Math.sign(l||1)*e.d,t.x=e.x+o*s+l*a,t.z=e.z-o*a+l*s)}}var Al=[[.35,.12],[.232,.098],[.07,.122]],Rl=[[.36,-.268],[.228,-.222],[.128,-.322]],Hd=[[0,.14],[0,-.292]],Vd=r=>Bt+`
in vec3 aC; in vec4 aB; // leg, how much it follows it, kind (1 2 ears, 3 tail, 4 eye, 5 jaw, 6 stick, 7 tongue), how far out
uniform vec3 uLeg[4]; uniform vec4 uNeck,uMisc,uTail; uniform float uShake; ${r?"uniform mat4 uVP;":""} out vec3 vW,vN,vC,vO; out float vE;
void turn(inout vec3 p,inout vec3 n,vec2 c,float a){ float s=sin(a),k=cos(a); vec2 q=p.yz-c; p.yz=vec2(q.x*k-q.y*s,q.x*s+q.y*k)+c; n.yz=vec2(n.y*k-n.z*s,n.y*s+n.z*k); }
void yaw(inout vec3 p,inout vec3 n,float z,float a){ float s=sin(a),k=cos(a); vec2 q=vec2(p.x,p.z-z); p.xz=vec2(q.x*k+q.y*s,q.y*k-q.x*s)+vec2(0.,z); n.xz=vec2(n.x*k+n.z*s,n.z*k-n.x*s); }
void roll(inout vec3 p,inout vec3 n,vec2 c,float a){ float s=sin(a),k=cos(a); vec2 q=p.xy-c; p.xy=vec2(q.x*k-q.y*s,q.x*s+q.y*k)+c; n.xy=vec2(n.x*k-n.y*s,n.x*s+n.y*k); }
void main(){ vec3 p=position,n=normal; vO=p; float K=aB.z; vE=(K>3.5&&K<4.5)?1.:0.;
  if(aB.y>0.&&K<.5){ int i=int(aB.x+.5); bool f=i<2; vec2 A=f?vec2(${Al[0]}):vec2(${Rl[0]}),B=f?vec2(${Al[1]}):vec2(${Rl[1]}),C=f?vec2(${Al[2]}):vec2(${Rl[2]}); vec3 a=uLeg[i]; float w=aB.y,y=p.y;
    turn(p,n,C,a.z*w*smoothstep(C.x+.022,C.x-.022,y)); float kz=f?1.:smoothstep(-.02,.05,(y-B.x)*-.8+(B.y-position.z)*.55+.02); turn(p,n,B,a.y*w*(f?smoothstep(B.x+.035,B.x-.035,y):kz)); turn(p,n,A,a.x*w*smoothstep(A.x+.05,A.x-.09,position.y)); }
  if(K>.5&&K<2.5){ float e=K<1.5?uMisc.x:uMisc.y; p.y-=max(e,0.)*.045*aB.w; p.z-=abs(e)*.030*aB.w; p.x*=1.+.10*e*aB.w; }
  else if(K>2.5&&K<3.5){ vec2 b=vec2(.425,-.335); turn(p,n,b,uTail.y*(1.-.3*aB.w)); turn(p,n,vec2(.52,-.42),uTail.z*smoothstep(.2,.6,aB.w)); float a=uTail.x*(.35+.65*aB.w); float s=sin(a),k=cos(a); vec2 q=p.xz-vec2(0.,b.y); p.xz=vec2(q.x*k+q.y*s,q.y*k-q.x*s)+vec2(0.,b.y); }
  else if(K>4.5&&K<5.5) turn(p,n,vec2(.560,.375),uMisc.z*.42);
  else if(K>5.5&&K<6.5) p=mix(vec3(0.,.556,.45),p,uMisc.w);
  else if(K>6.5){ turn(p,n,vec2(.560,.375),uMisc.z*.40); p=mix(vec3(0.,.553,.43),p,smoothstep(.25,.8,uMisc.z)); }
  vec2 N0=vec2(.42,.165),N1=vec2(.585,.315),d=N1-N0; float L=length(d); d/=L; float t=dot(position.yz-N0,d)/L; if(aB.y>.3&&K<.5) t=0.;
  if(t>0.){ float h=smoothstep(.72,1.05,t),w=smoothstep(.0,.75,t); { vec2 q=(p.yz-N1)*mix(1.,1.20,h); p.yz=N1+q-d*.055*w; p.x*=mix(1.+.22*w,1.24,h); } roll(p,n,vec2(0.,.59),uTail.w*h); yaw(p,n,N1.y,uNeck.w*h); turn(p,n,N1,uNeck.z*h); yaw(p,n,N0.y,uNeck.y*w); turn(p,n,N0,uNeck.x*w); }
  if(uShake>0.) roll(p,n,vec2(0.,.40),uShake*.52*sin(uTime*46.+p.z*5.)*(K>2.5&&K<3.5?1.5:1.)*smoothstep(.10,.30,position.y));
  vec4 w=modelMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vC=aC; vW=w.xyz; gl_Position=${r?"uVP*w":"projectionMatrix*viewMatrix*w"}; }`,Gv=Bt+`in vec3 vW,vN,vC,vO; in float vE; uniform float uWet; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(!gl_FrontFacing) n=-n; float nr=1.-smoothstep(3.,14.,distance(uCam,vW));
  float a1=texture(tNoise,vec2(vO.z*2.3+vO.x,vO.y*1.7)).g,h1=texture(tNoise,vec2(vO.z*2.6+vO.y*2.2,vO.y*15.+vO.x*11.-vO.z*3.)).r-.5,h2=texture(tNoise,vec2(vO.z*7.+vO.y*3.,vO.y*31.+vO.x*27.)).g-.5,hair=h1*.65+h2*.6; if(vE<.5) n=normalize(n+vec3(hair,-.4*abs(hair),hair)*.75*nr); vec3 a=vC*(.80+.40*a1)*(1.+hair*1.15*nr*(1.-vE)); a*=mix(1.,.42,uWet*(1.-vE));
  float ao=mix(.5,1.,smoothstep(-.9,.35,n.y))*mix(.72,1.,smoothstep(.10,.42,vO.y)),vis=sunVis(vW,n); vec3 c=a*(uSunCol*vis*sat(dot(n,uSunDir)*.82+.18)+ambient(n)*ao); float rim=pow(1.-sat(dot(n,v)),2.6); c+=(a+.03)*uSunCol*vis*rim*.7*sat(dot(-v,uSunDir)+.45);
  vec3 h=normalize(v+uSunDir); float sp=sat(dot(n,h)); c+=uSunCol*vis*(vE>.5?pow(sp,110.)*2.:mix(pow(sp,12.)*.012,pow(sp,38.)*.16,uWet)); if(vE>.5){ vec3 r=reflect(-v,n); c+=ambient(vec3(0.,1.,0.))*(.015*sat(r.y)+1.3*smoothstep(.965,.985,dot(r,normalize(vec3(uSunDir.x,1.1,uSunDir.z))))); } o=vec4(aerial(c,vW),1.); }`,Gd=(r,t,e,i)=>{let n=r[3]-r[0],s=r[4]-r[1],a=r[5]-r[2],o=t-r[0],l=e-r[1],c=i-r[2],h=Math.min(1,Math.max(0,(o*n+l*s+c*a)/(n*n+s*s+a*a+1e-9)));return Math.hypot(o-n*h,l-s*h,c-a*h)-(r[6]+(r[7]-r[6])*h)};function Wv(r,t){let e=[0,0,0],i=A=>[...A(1,0),...A(-1,1)],n=t?.016:.0105,s=[[0,.392,.125,0,.402,-.06,.108,.1,.06],[0,.355,.1,0,.372,-.06,.085,.078,.06],[0,.408,-.06,0,.418,-.24,.092,.084,.06],[0,.425,-.24,0,.405,-.315,.082,.064,.05],[0,.375,.165,0,.425,.195,.078,.072,.06],...i(A=>[[A*.052,.4,.1,A*.062,.33,.115,.062,.05,.05],[A*.045,.39,-.27,A*.066,.325,-.262,.066,.058,.05]])],a=[[0,.42,.15,0,.555,.29,.092,.07,.05],[0,.39,.19,0,.515,.29,.066,.052,.04]],o=[[0,.6,.325,0,.6,.372,.063,.056,.03],[-.022,.578,.345,.022,.578,.345,.046,.046,.03],[0,.588,.39,0,.572,.485,.037,.0245,.025],[0,.566,.4,0,.562,.478,.028,.019,.015],[0,.6,.375,0,.588,.41,.036,.03,.03]],l=i((A,F)=>[[A*.07,.345,.12,A*.07,.232,.098,.04,.029,.03,0,F],[A*.07,.232,.098,A*.066,.075,.121,.026,.0175,.02,0,F],[A*.066,.075,.121,A*.066,.028,.128,.0175,.018,.012,0,F],[A*.066,.019,.13,A*.066,.017,.158,.0205,.018,.012,0,F],[A*.066,.345,-.262,A*.072,.23,-.226,.058,.034,.035,0,2+F],[A*.072,.23,-.226,A*.07,.13,-.318,.029,.0175,.02,0,2+F],[A*.07,.13,-.32,A*.069,.03,-.3,.0165,.0165,.012,0,2+F],[A*.069,.019,-.298,A*.069,.017,-.27,.02,.018,.012,0,2+F]]),c=[],h=[];for(let A of[...s,...a,...o])c.push([...A.slice(0,9),...e]),h.push(-1);for(let A of l)c.push([...A.slice(0,9),...e]),h.push(A[10]);let d=(A,F)=>{let B=A.attributes.position.array,I=new Float32Array(B.length/3*4);for(let C=0;C<B.length/3;C++)I.set(F(B[C*3],B[C*3+1],B[C*3+2]),C*4);return A.setAttribute("aB",new Pe(I,4)),A},f=(A,F)=>r(A.map(B=>[...B,...e]),t?F*1.4:F),u=d(r(c,n),(A,F,B)=>{if(F>.47||B>.27)return[0,0,0,0];let I=9,C=9,k=0;return c.forEach((V,D)=>{let O=Gd(V,A,F,B);h[D]>=0?O<I&&(I=O,k=h[D]):C=Math.min(C,O)}),[k,Math.min(1,Math.max(0,.5+(C-I)/.05)),0,0]}),g=[u];for(let[A,F]of[[1,1],[-1,2]])g.push(d(f([[A*.04,.632,.322,A*.064,.69,.318,.027,.019,.012],[A*.064,.69,.318,A*.092,.688,.34,.017,.011,.012],[A*.092,.688,.34,A*.102,.662,.352,.011,.005,.01]],.0075),(B,I)=>[0,0,F,Math.min(1,Math.max(0,(I-.63)/.06+(Math.abs(B)-.06)/.04))]));let y=[[.425,-.335,.03],[.47,-.405,.04],[.545,-.445,.048],[.625,-.425,.047],[.668,-.365,.036],[.662,-.312,.014]];g.push(d(f(y.slice(1).map((A,F)=>[0,y[F][0],y[F][1],0,A[0],A[1],y[F][2],A[2],.02]),.011),(A,F,B)=>{let I=0,C=9;for(let k=0;k<5;k++){let V=Gd([0,y[k][0],y[k][1],0,y[k+1][0],y[k+1][1],0,0],A,F,B);if(V<C){C=V;let D=y[k][0],O=y[k][1],L=y[k+1][0]-D,G=y[k+1][1]-O;I=(k+Math.min(1,Math.max(0,((F-D)*L+(B-O)*G)/(L*L+G*G))))/5}}return[0,0,3,I]}));let p=[1,-1].map(A=>{let F=u.attributes.position.array,B=[0,.598,.38],I=Math.hypot(.5,.3,.81),C=[A*.5/I,.3/I,.81/I],k=0,V=0;for(let L=0;L<F.length;L+=3){let G=[F[L],F[L+1]-B[1],F[L+2]-B[2]],H=Math.hypot(...G);if(H>.12)continue;let Y=(G[0]*C[0]+G[1]*C[1]+G[2]*C[2])/H,Q=Math.max(0,Y-.975);k+=H*Q,V+=Q}k=k/(V||1)-.0066;let D=B.map((L,G)=>L+C[G]*k),O=new Ir(.0118,18,14);return O.deleteAttribute("uv"),O.translate(...D),g.push(d(O,()=>[0,0,4,0])),{c:D,f:[A*.42,.1,.9]}});g.push(d(f([[0,.578,.498,0,.572,.508,.0135,.011,.006]],.005),()=>[0,0,4,0])),g.push(d(f([[0,.548,.385,0,.543,.468,.021,.0145,.01]],.0075),()=>[0,0,5,0]),d(f([[0,.556,.43,0,.552,.482,.011,.012,.008],[0,.552,.482,0,.522,.502,.012,.009,.008]],.006),()=>[0,0,7,0])),g.push(d(f([[-.17,.556,.452,.02,.56,.458,.0075,.0085,.002],[.02,.56,.458,.21,.566,.44,.0085,.006,.002],[.09,.562,.452,.15,.59,.49,.005,.003,.002]],.0062),()=>[0,0,6,0]));let m=new $t,v={position:[],normal:[],aB:[]},b=[],M=0;for(let A of g){for(let F in v)for(let B of A.attributes[F].array)v[F].push(B);for(let F of A.index.array)b.push(F+M);M+=A.attributes.position.count}for(let A in v)m.setAttribute(A,new wt(v[A],A==="aB"?4:3));m.setIndex(b);let S=v.position,_=new Float32Array(S.length),x=(A,F,B)=>{let I=Math.min(1,Math.max(0,(B-A)/(F-A)));return I*I*(3-2*I)},w=(A,F,B)=>A.map((I,C)=>I+(F[C]-I)*B),E=[.4,.215,.088],T=[.56,.4,.235],N=[.05,.038,.03],U=[.165,.115,.072];for(let A=0;A<S.length;A+=3){let F=S[A],B=S[A+1],I=S[A+2],C=v.aB[A/3*4+2],k=v.aB[A/3*4+3],V=Math.sin(F*61+I*37)*.5+Math.sin(B*53-I*71+1)*.5,D=Math.abs(F),O=E,L=p[F>0?0:1],G=F-L.c[0],H=B-L.c[1],Y=I-L.c[2],Q=Math.hypot(G,H,Y);if(C===4){let rt=I>.47?9:(G*L.f[0]+H*L.f[1]+Y*L.f[2])/Q;O=rt>2||rt<.55||H/Q>.62?[.012,.009,.008]:rt>.86?[.003,.002,.002]:[.085,.034,.01]}else if(C===7)O=[.5,.135,.13];else if(C===6)O=[.12,.085,.055];else if(C===3){let rt=x(-.02,.035,(I+.4)*-1*(B<.6?1:-.2)+(B-.56)*.35);O=w(w(T,U,.25+.75*x(.35,0,k)),N,.55*rt+.5*x(.86,.97,k))}else if(C===5)O=w(T,N,.45);else if(C===1||C===2)O=w(E,U,.55*(I<.325?1:.15)+.25*k);else if(I>.3&&B>.5)O=w(E,T,.55*x(.6,.565,B)*x(.36,.42,I)),O=w(O,N,.62*x(.445,.49,I)*x(.555,.575,B)+.3*x(.628,.655,B)*x(.36,.325,I)),O=w(O,T,.5*x(.013,.004,Math.hypot(G,H-.021,Y))),O=w(O,N,.85*x(.0215,.0145,Q));else{let rt=x(.325,.385,B-.55*Math.max(0,I-.08)+.018*V+(I<-.28?-.02:0))*x(.255,.17,I)*x(-.4,-.3,I);O=w(O,U,.75*x(.29,.36,B+.015*V)*x(.26,.2,I)),O=w(O,N,rt*(.8+.2*V)),O=w(O,U,.55*x(.4,.47,B)*x(.17,.23,I)*x(.31,.25,I)),O=w(O,T,.6*x(.4,.33,B)*x(.13,.2,I)+.45*x(.12,.03,B))}O=O.map(rt=>rt*(1+.1*V)),_[A]=O[0],_[A+1]=O[1],_[A+2]=O[2]}return m.setAttribute("aC",new Pe(_,3)),m.computeBoundingSphere(),m.boundingSphere.radius*=1.6,m}var tr=r=>Math.atan2(Math.sin(r),Math.cos(r)),ni=(r,t,e)=>Math.max(t,Math.min(e,r)),ii=Math.random,ze=(r,t)=>r+(t-r)*ii(),xs=(r,t)=>[r[0]-t[0],r[1]-t[1]],zh=r=>Math.hypot(r[0],r[1]),na=r=>Math.atan2(r[1],r[0]);function qv([r,t,e],i,n){let s=zh(xs(t,r)),a=zh(xs(e,t)),o=xs(i,r),l=ni(zh(o),Math.abs(s-a)+.004,(s+a)*.9985),c=Math.acos(ni((s*s+l*l-a*a)/(2*s*l),-1,1)),h=na(o)+n*c,d=[r[0]+Math.cos(h)*s,r[1]+Math.sin(h)*s],f=na(o),u=[r[0]+Math.cos(f)*l,r[1]+Math.sin(f)*l],g=tr(h-na(xs(t,r))),y=tr(na(xs(u,d))-na(xs(e,t))-g);return[g,y]}var Fh=1.13,Cl=class{constructor(t,e,i,n,s,a,o,l,c){Object.assign(this,{land:e,forest:i,trails:s,blocks:a.blocks,sound:o,cattle:l});let h=()=>({value:new ee}),d=Wv(n,c),f=this.u={uLeg:{value:[0,1,2,3].map(()=>new K)},uNeck:h(),uMisc:h(),uTail:h(),uShake:{value:0},uWet:{value:0},uVP:i.uVP},u=(M,S)=>new qt({glslVersion:te,uniforms:{...t,...f},vertexShader:M,fragmentShader:S,side:oe}),g=this.m=new Gt(d,u(Vd(!1),Gv));g.scale.setScalar(Fh),g.renderOrder=1;let y=this.s=new Gt(d,u(Vd(!0),"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"));y.frustumCulled=!1,y.matrixAutoUpdate=y.matrixWorldAutoUpdate=!1,i.shadow.add(y);let p=new $t,m=[],v=ie(5);for(let M=0;M<170;M++)m.push(v(),v(),v());p.setAttribute("position",new wt(m,3)),this.du={uAt:{value:new ee},uT:{value:9},uPx:{value:1}};let b=this.drops=new Tn(p,new qt({glslVersion:te,transparent:!0,depthWrite:!1,uniforms:{...t,...this.du},vertexShader:Bt+"uniform vec4 uAt; uniform float uT; out float vA; void main(){ vec3 r=position; float born=r.x*1.25,t=uT-born; float a=r.y*6.283+uT*3.,v=1.1+1.5*r.z; vec2 f=vec2(sin(uAt.w),cos(uAt.w)),s=vec2(f.y,-f.x); vec3 p=uAt.xyz+vec3(f.x,0.,f.y)*(r.z-.5)*.6; p+=vec3(s.x,0.,s.y)*cos(a)*(.12+v*t)+vec3(f.x,0.,f.y)*(r.y-.5)*t+vec3(0.,.1+abs(sin(a))*v*1.1*t-4.9*t*t,0.); vA=step(0.,t)*step(t,.75)*step(groundH(p.xz),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(11./distance(p,uCam),1.4,7.); if(vA<.5) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:Bt+"in float vA; layout(location=0) out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard; o=vec4((uAmbSky*.9+uSunCol*.35)*1.1,.75*(1.-r)); }"}));b.frustumCulled=!1,b.renderOrder=97,b.visible=!1,this.group=new Be,this.group.add(g,b),Object.assign(this,{x:0,z:0,y:0,a:0,v:0,w:0,ph:0,pitch:0,roll:0,neck:0,yaw:0,nod:0,hy:0,sit:0,lie:0,bow:0,swim:0,wet:0,stick:0,jaw:0,puff:0,shake:0,wag:0,tail:0,ear:[0,0],st:"wait",t:6,go:null,look:null,cdSwim:40,cdTwig:ze(25,60),stuck:0,feet:Hd.concat().flatMap(M=>[M,M]).map(()=>0),hx:0,hz:1,f:[.62,1.6,.05],off:[0,.5,.75,.25],pv:0,rel:0})}put(t,e,i){this.x=t,this.z=e,this.a=i,this.v=this.w=0,this.y=this.ground(t,e),this.swim=0,this.play?.st==="mouth"&&this.play.dropped(t,e,i),this.stick=0,this.st="wait",this.t=5,this.go=null}ground(t,e){return this.land.deckAt(t,e)??this.land.heightAt(t,e)}dry(t,e){return _e(t,e)>1.03}near_(t,e){return!["pet","swim","shake","toWater","chase","grab","bring","drop"].includes(this.st)&&Math.hypot(this.x-t.x,this.z-t.z)<e}pet(){this.st="pet",this.t=6,this.go=null,this.stick=0}is(t,e,i,n){this.st=t,this.t=e,this.go=i||null,this.sp=n||2,this.look=null,this.k=0,this.best=1e9,this.stuck=0}think(t,e,i){let n=Math.hypot(t.x-this.x,t.z-this.z),s=ii();this.stick&&ii()<.4&&(this.stick=0);let a=ki(t.x,t.z),o=Math.hypot(a.x-t.x,a.z-t.z);if(this.cdSwim<0&&o<27&&ii()<.45){let l=Math.atan2(this.z-a.z,this.x-a.x)+ze(-.5,.5),c=this.shore(a,l,1.16);return this.cdSwim=150+ii()*170,this.pool=a,this.is("toWater",14,c,5)}if(n>17)return this.is("back",14,null,6.2);if(e>.7){if(this.cdTwig<0&&s<.3){this.cdTwig=170+ii()*200;let l=this.near(t,3,7,!0);if(l)return this.is("toTwig",9,l,3.4)}if(s<.42){let l=ze(8,15),c=this.trails.ahead(t.x,t.z,this.hx,this.hz,l)||{x:t.x+this.hx*l,z:t.z+this.hz*l};if(this.open(c.x,c.z))return this.is("lead",12,{x:c.x+ze(-.6,.6),z:c.z+ze(-.6,.6)},ze(4.2,6.2))}if(s<.66)return this.side=ii()<.5?1:-1,this.fw=ze(-.6,1.9),this.is("heel",ze(6,15));if(s<.88){let l=this.near(t,3,9,!1,-1);if(l)return this.is("toSniff",9,l,3)}return this.is("back",9,null,4)}if(i&&n>2.6)return this.is("join",10,this.beside(t),2.2);if(s<.34&&n<7)return this.is(ii()<(i?.55:.2)?"lie":"sit",ze(9,26));if(this.cdTwig<0&&s<.5){this.cdTwig=170+ii()*200;let l=this.near(t,3,8,!0);if(l)return this.is("toTwig",9,l,2.6)}if(s<.8){let l=this.near(t,2.5,11);if(l)return this.is("toSniff",11,l,ze(1.2,2.6))}return n>3.4?this.is("join",9,this.beside(t),1.7):this.is("stand",ze(3,8))}open(t,e){let i=this.dry(t,e)&&!this.land.wetAt(t,e)&&Math.hypot(t,e)<520&&this.land.normalAt(t,e)[1]>.72;i&&this.forest.near(t,e,3,(n,s)=>{s<.9&&n.sp!==11&&(i=!1)});for(let n of this.blocks)Math.hypot(n.x-t,n.z-e)<Math.hypot(n.w,n.d)+.5&&(i=!1);return i}near(t,e,i,n,s=0){let a=null;for(let o=0;o<24;o++){let l=ii()*6.283,c=ze(e,i),h=t.x+Math.cos(l)*c,d=t.z+Math.sin(l)*c;if(!this.open(h,d)||s&&(Math.cos(l)*this.hx+Math.sin(l)*this.hz)*s<-.35||(a||={x:h,z:d},!n&&this.land.coverAt(h,d)[0]<1&&ii()<.5))continue;let f=0;if(this.forest.near(h,d,4,(u,g)=>{g<2.6&&(f=1)}),f)return{x:h,z:d}}return a}beside(t){let e=t.seat?-t.seat.az/57.29578:t.yaw,i=[-Math.sin(e),-Math.cos(e)];for(let n of[1,-1]){let s={x:t.x+i[1]*-n*1.35+i[0]*.55,z:t.z+i[0]*n*1.35+i[1]*.55};if(this.open(s.x,s.z))return s}return{x:t.x+i[0]*1.8,z:t.z+i[1]*1.8}}shore(t,e,i){let n=.3,s=Math.cos(e),a=Math.sin(e);for(;_e(t.x+s*n*10,t.z+a*n*10)<i&&n<3;)n+=.02;return{x:t.x+s*n*10,z:t.z+a*n*10}}steer(t,e,i,n,s){let a=t-this.x,o=e-this.z,l=Math.hypot(a,o)||.001;a/=l,o/=l;let c=(u,g,y)=>{let p=this.x-u,m=this.z-g,v=Math.hypot(p,m)||.1;if(v>y)return;let b=1-v/y,M=p*o-m*a>0?1:-1;-(p*a+m*o)/v<-.35||(a+=p/v*b*1.2+o*M*b*1.5,o+=m/v*b*1.2-a*M*b*1.5)};this.forest.near(this.x,this.z,3,(u,g)=>{u.sp!==11&&u.sp!==10&&Math.hypot(u.x-t,u.z-e)>.5&&c(u.x,u.z,1.5+.12*this.v)});for(let u of this.cattle.all)Math.abs(u.x-this.x)<5&&Math.abs(u.z-this.z)<5&&c(u.x,u.z,3.4);for(let u of this.blocks)u.w<1.6&&Math.abs(u.x-this.x)<4&&Math.abs(u.z-this.z)<4&&c(u.x,u.z,Math.hypot(u.w,u.d)+.9);if(!s){let u=ki(this.x,this.z),g=_e(this.x,this.z);g<1.5&&c(u.x,u.z,Math.hypot(this.x-u.x,this.z-u.z)*1.5/g)}let h=tr(Math.atan2(a,o)-this.a),d=2.6+(i>7?1.6:1.1)*this.v;this.w+=(ni(h*5,-d,d)-this.w)*Math.min(1,n*9);let f=i*Math.max(Math.abs(h)>1.4?.18:.35,Math.cos(h))*ni(l/(i*.45)+.08,.12,1);return this.v+=ni(f-this.v,-n*9,n*7),l}still(t,e){this.v+=ni(-this.v,-t*8,t*8);let i=0;if(e!==void 0){let n=tr(e-this.a);i=Math.abs(n)>.5||this.turning?ni(n*3,-2.2,2.2):0,this.turning=Math.abs(n)>.12}this.w+=(i-this.w)*Math.min(1,t*8)}update(t,e,i,n){let s=i.uTime.value,a=(e.x-(this.px??e.x))/Math.max(t,.001),o=(e.z-(this.pz??e.z))/Math.max(t,.001),l=Math.hypot(a,o);this.px=e.x,this.pz=e.z;let c=this.mv=(this.mv||0)+(Math.min(l,9)-(this.mv||0))*Math.min(1,t*2.5);l>.5&&l<12&&(this.hx+=(a/l-this.hx)*Math.min(1,t*2),this.hz+=(o/l-this.hz)*Math.min(1,t*2));let h=Math.hypot(e.x-this.x,e.z-this.z);if(h>75||l>60){let I=e.yaw,C=[-Math.sin(I),-Math.cos(I)];for(let[k,V]of[[4.5,2.2],[4.5,-2.2],[6,0],[-3,2],[-3,-2],[-6,0]]){let D=e.x+C[0]*k-C[1]*V,O=e.z+C[1]*k+C[0]*V;if(this.open(D,O)){this.put(D,O,Math.atan2(e.x-D,e.z-O));break}}h=Math.hypot(e.x-this.x,e.z-this.z),h>75&&this.put(e.x+C[0]*2,e.z+C[1]*2,I)}this.t-=t,this.cdSwim-=t,this.cdTwig-=t,this.wet=Math.max(0,this.wet-t/95);let d=Math.atan2(e.x-this.x,e.z-this.z),f=!!e.seat,u=this.play,g=0,y=0;u&&!["pet","swim","shake","toWater","chase","grab","bring","drop"].includes(this.st)&&(u.st==="hand"&&this.st!=="eager"?(this.stick=0,this.is("eager",99)):u.fresh&&(u.fresh=!1,this.stick=0,this.is("chase",22),this.k=.22));let p=0,m=0,v=null,b=0,M=0,S=0,_=.35,x=0,w=0;if(h<1.1&&c>1&&!["pet","swim","shake"].includes(this.st)){let I=Math.sin(tr(Math.atan2(this.hx,this.hz)-d))>0?1:-1;this.w+=I*t*8}switch(this.held=e.gaze?(this.held||0)+t:Math.max(0,(this.held||0)-t*.5),e.gaze&&this.held<14&&c<.7&&!["pet","greet","swim","shake","toWater","twig","chew","sit","lie","eager","chase","grab","bring","drop","offer"].includes(this.st)&&this.is("greet",1.5),this.st){case"eager":{if(u.st!=="hand"){this.think(e,c,f);break}let I=[-Math.sin(e.yaw),-Math.cos(e.yaw)],C=e.x+I[0]*2.3+this.hx*c*.5,k=e.z+I[1]*2.3+this.hz*c*.5,V=Math.hypot(C-this.x,k-this.z);if(_=1.9,v=e,this.puff=Math.max(this.puff,.5),V>(this.dance?1.9:.8))this.dance=0,this.steer(C,k,ni(V*2.2,2,8),t);else{this.dance=1,this.still(t,d+.22*Math.sin(s*2.1));let D=s%4.6;D<2.2?g=Math.abs(Math.sin(D/2.2*Math.PI*4)):D>2.7&&D<4&&(y=Math.min(1,(D-2.7)*5,(4-D)*5))}p=-.12;break}case"chase":{_=1.1,this.k-=t;let I=u.st==="air"?u.land:u.p,C=Math.hypot(I.x-this.x,I.z-this.z),k=_e(I.x,I.z)<1.1||!this.dry(this.x,this.z);if(u.st!=="air"&&u.st!=="down"||this.t<0){this.think(e,c,f);break}if(this.k>0){this.still(t,Math.atan2(I.x-this.x,I.z-this.z));break}C>.62||u.st==="air"?(C>.8||u.st==="down"?this.steer(I.x,I.z,this.swim>.5?1.6:ni(C*2.2,2.2,9.2),t,k):this.still(t),this.swim>.5?(S=1,p=-.32,m=.28):C<2.5&&(p=.5)):this.is("grab",this.swim>.5?.35:.62);break}case"grab":{if(this.still(t),_=1.4,S=this.swim>.5?1:0,p=S?.2:1.34,m=-.35,this.t<.2&&!this.stick)if(u.bitten())this.stick=1,this.noise("twig");else{this.think(e,c,f);break}this.t<0&&this.is("bring",40);break}case"bring":{let I=[-Math.sin(e.yaw),-Math.cos(e.yaw)],C=e.x+I[0]*1.35,k=e.z+I[1]*1.35,V=Math.hypot(C-this.x,k-this.z),D=this.swim>.5;this.stick=1,_=1.6,v=h<9?e:null,p=D?-.32:-.12,D&&(S=1,m=.28),V<.55||h<1.75&&c<1?c<1.4?this.is("drop",1.05):this.steer(C+this.hx,k+this.hz,c+.4,t):this.steer(C,k,D?1.5:Math.max(ni(V*1.5,1.6,6.2),c+1),t,!this.dry(this.x,this.z)),this.t<0&&this.is("drop",1.05);break}case"drop":{this.still(t,d),_=1.5,p=this.t>.25?1.15:.2,m=-.3,this.t<.42&&this.stick&&(this.stick=0,u.dropped(this.x+Math.sin(this.a)*.62,this.z+Math.cos(this.a)*.62,this.a+1.45)),this.t<0&&this.is("offer",ze(13,20));break}case"offer":{let I=u.p,C=Math.hypot(I.x-this.x,I.z-this.z),k=(this.t%5+5)%5;if(u.st!=="down"||this.t<0||c>1.2&&h>4||h>7){this.t>0||this.wet<.5?this.think(e,c,f):this.is("shake",2.7);break}if(this.wet>.55&&this.t<11){this.is("shake",2.7);break}C<.95?(this.still(t),this.v=Math.max(this.v-t*3,-.55)):this.still(t,d),_=1.7,v=k<1.3?{x:I.x,z:I.z}:e,k<1.3?p=.55:k>3.4&&k<4.6?y=Math.min(1,(k-3.4)*5,(4.6-k)*5):b=this.t<8?1:0;break}case"greet":{this.still(t,d),v=e,_=1.2,e.gaze&&this.held<14&&(this.t=1.2),(this.t<0||c>.9)&&this.think(e,c,f);break}case"wait":{this.still(t,h<14?d:void 0),v=Math.sin(s*.5)>.75?null:e,b=this.k>.5?1:0,_=h<6?1:.4,(h<2.7||this.t<0||h>20)&&this.think(e,c,f);break}case"lead":{this.steer(this.go.x,this.go.z,this.sp,t)<.9?(this.is("wait",ze(9,20)),this.k=ii()<.35?1:0):(this.t<0||h>24)&&this.think(e,c,f);break}case"heel":{let I=this.side*1.25,C=e.x+this.hx*this.fw+this.hz*I,k=e.z+this.hz*this.fw-this.hx*I,V=Math.hypot(C-this.x,k-this.z);if(c<.3){this.is("stand",ze(1,3));break}this.steer(C+this.hx*1.4,k+this.hz*1.4,ni(c+(V-.6)*.9*Math.sign((C-this.x)*this.hx+(k-this.z)*this.hz+.4),.5,7.6),t),v=Math.sin(s*.7)>.55?e:null,_=.8,this.t<0&&this.think(e,c,f);break}case"back":case"join":{let I=this.st==="join"&&this.go||{x:e.x+this.hx*1.3+this.hz*1.1,z:e.z+this.hz*1.3-this.hx*1.1},C=this.steer(I.x,I.z,Math.max(this.sp,c+1.2),t);v=e,_=1,(C<1||this.t<0)&&(this.st==="join"&&f?this.is(ii()<.5?"lie":"sit",ze(14,40)):c<.7?(this.is("stand",ze(2,5)),this.look=e):(this.side=ii()<.5?1:-1,this.fw=ze(0,1.6),this.is("heel",ze(2,7))));break}case"toSniff":case"toTwig":{let I=this.steer(this.go.x,this.go.z,this.sp,t);p=I<3?.45:.1,(I<.55||this.t<0)&&(I>2?this.think(e,c,f):this.is(this.st==="toTwig"?"twig":"sniff",this.st==="toTwig"?3.4:ze(3,8)));break}case"sniff":{this.still(t),Math.sin(s*.9)>.2&&(this.v=.22,this.w+=(.7*Math.sin(s*.6)-this.w)*t*4),p=1.22+.1*Math.sin(s*2.3),m=-.42+.09*Math.sin(s*9),this.sn=(this.sn||0)-t,this.sn<0&&(this.sn=ze(.25,.5)+(ii()<.2?1:0),this.noise("sniff")),(this.t<0||h>15)&&this.think(e,c,f);break}case"twig":{if(this.still(t),this.t>2.1)p=1.32,m=-.35;else{this.stick||(this.stick=1,this.noise("twig")),p=-.1;let I=this.t>.8?1:0;this.hs=I*.5*Math.sin(s*24),_=1.2}this.t<0&&(c<.7&&ii()<.45?this.is("chew",ze(8,18)):this.is("back",9,null,5));break}case"chew":{this.still(t),M=1,p=.75+.05*Math.sin(s*7),m=.05+.06*Math.sin(s*9),this.stick=1,(this.t<0||h>9||c>1.5)&&(this.stick=ii()<.5?1:0,this.think(e,c,f));break}case"toWater":{let I=this.steer(this.go.x,this.go.z,this.sp,t,!0),C=this.pool;if(_=1,I<1){let k=Math.atan2(this.z-C.z,this.x-C.x),V=ii()<.5?1:-1;this.is("swim",40),this.way=[[k+Math.PI*.9*V,.15],[k+2.2*V,.55],[k+ze(1,2.8)*V,.5],[k+ze(.5,2.2)*V,1.32]].map(([D,O])=>this.shore(C,D,O)),this.noise("splash")}else this.t<0&&this.think(e,c,f);break}case"swim":{let I=this.way[0];if(!I){this.is("shake",2.7);break}let C=this.steer(I.x,I.z,this.swim>.5?1.15:1.9,t,!0);if(S=1,p=-.32,m=.28,v=Math.sin(s*.4)>.5?e:null,(C<1||this.t<0)&&(this.way.shift(),this.t<0)){let k=this.shore(this.pool,Math.atan2(this.z-this.pool.z,this.x-this.pool.x),1.3);this.way=[k],this.t=12}break}case"shake":{this.still(t),this.t<2.2&&this.t>.75&&(this.shaking||(this.shaking=1,this.du.uT.value=0,this.du.uAt.value.set(this.x,this.y+.45,this.z,this.a),this.noise("shake")),x=Math.min(1,(2.2-this.t)*3,(this.t-.75)*3)),p=.15,this.t<0&&(this.shaking=0,this.wet=Math.min(this.wet,.75),this.is("back",12,null,6));break}case"pet":{h>1.12&&this.t>3.2?this.steer(e.x,e.z,1.1,t):this.still(t,d),b=h<1.35||this.t<3.2?1:0,v=e,m=.16+.05*Math.sin(s*3),this.hs=.16*Math.sin(s*1.3),_=1.4,(this.t<0||h>3)&&this.think(e,c,f);break}case"sit":case"lie":{this.still(t),this.st==="sit"?b=1:M=1,v=Math.sin(s*.23)>.3?e:Math.sin(s*.31+2)>.4?this.far(s):null,_=.25,(this.t<0||c>.9&&h>2.6||h>9)&&this.think(e,c,f);break}default:this.still(t),v=this.look||(Math.sin(s*.4)>.1?this.far(s):e),(this.t<0||c>1&&this.t<2)&&this.think(e,c,f)}(this.go||["back","heel","swim","chase","bring"].includes(this.st))&&(this.stuck=this.v>.4&&Math.hypot(this.x-(this.ox??1e9),this.z-(this.oz??1e9))<.5?this.stuck+t:0,this.stuck||(this.ox=this.x,this.oz=this.z),this.stuck>(this.play&&/chase|bring/.test(this.st)?1.1:2.5)&&(this.stuck=0,this.a+=ze(1.5,4),/chase|bring/.test(this.st)||this.think(e,c,f))),this.a+=this.w*t;let E=this.x+Math.sin(this.a)*this.v*t,T=this.z+Math.cos(this.a)*this.v*t;S||this.st==="toWater"||this.st==="chase"&&_e(this.play.p.x,this.play.p.z)<1.1||this.dry(E,T)||!this.dry(this.x,this.z)?(this.x=E,this.z=T):this.a+=t*3;{let I={x:this.x,z:this.z};js(this.blocks,I),this.forest.near(I.x,I.z,2,(C,k)=>{if(C.sp===10||C.sp===11)return;let V=.16+tn[C.sp].h*C.s*.014;k<V&&(I.x+=(I.x-C.x)*(V/Math.max(k,.01)-1),I.z+=(I.z-C.z)*(V/Math.max(k,.01)-1))}),this.x=I.x,this.z=I.z}let N=ki(this.x,this.z),U=this.ground(this.x,this.z),A=_e(this.x,this.z)<1.1,F=A?N.y-U:0,B=ni((F-.26*Fh)/.16,0,1);if(this.swim+=(B-this.swim)*Math.min(1,t*6),F>.08){this.wet=Math.min(1,this.wet+t*1.2);let I=this.rings?.(N),C=I&&I[2];C&&(C.x=this.x+Math.sin(this.a)*.1,C.y=this.z+Math.cos(this.a)*.1,C.z=Math.min(1.25,C.z+t*3)),(this.pd=(this.pd||0)-t)<0&&(this.pd=this.swim>.5?ze(.5,.8):.24,this.noise("paddle"))}this.puff=ni(this.puff+t*(this.v>3?.1:this.v>1.6?.02:-.028),0,1),this.puff>.22&&!this.stick&&h<11&&!S&&!["sniff","twig","shake"].includes(this.st)&&(this.pn=(this.pn||0)-t)<0&&(this.pi=!this.pi,this.pn=this.pi?.15:.21,this.noise(this.pi?"in":"out")),this.pose(t,s,{neck:p,nod:m,look:v,sit:b,lie:M,wag:_,shake:x,night:n,P:N,deep:F,hop:g,bow:y})}far(t){let e=Math.floor(t/7)*2.4;return this.fl||={x:0,z:0},this.fl.x=this.x+Math.sin(e)*20,this.fl.z=this.z+Math.cos(e)*20,this.fl}noise(t){this.sound.dog?.(t,()=>({x:this.x,y:this.y+.4,z:this.z}))}pose(t,e,i){let n=this.u,s=Fh,a=this.v,o=gt=>Math.min(1,t*gt),l=Math.abs(a),c=l>4.1?2:l>1.55?1:0,h=[[.25,.75,0,.5],[0,.5,.5,0],[.42,.56,0,.1]][c],d=this.f,f=[[.64,.9+.85*l,.045],[.47,1.45+.34*l,.075],[.3,2.05+.1*l,.1]][c];for(let gt=0;gt<4;gt++){let It=h[gt]-this.off[gt];It-=Math.round(It),this.off[gt]+=It*o(7)}for(let gt=0;gt<3;gt++)d[gt]+=(f[gt]-d[gt])*o(8);let u=Math.abs(this.w)*.16,g=ni((l+u)/.25,0,1);this.am=(this.am||0)+(g-(this.am||0))*o(9);let y=this.ph;this.ph+=t*(this.swim>.5?1.75:d[1]*(l+u>.05?1:0)),(c<2?Math.floor(this.ph*2)!==Math.floor(y*2):Math.floor(this.ph*2+.3)!==Math.floor(y*2+.3))&&l>.5&&this.swim<.2&&this.noise("paw"),this.sit+=(i.sit-this.sit)*o(4),this.lie+=(i.lie-this.lie)*o(3);let p=this.land,m=Math.sin(this.a),v=Math.cos(this.a),b=(gt,It)=>this.ground(this.x+(v*gt+m*It)*s,this.z+(-m*gt+v*It)*s),M=(b(.066,.14)+b(-.066,.14))/2,S=(b(.07,-.29)+b(-.07,-.29))/2,_=c===2?this.am:0,x=this.ph*6.2832,w=Math.atan2(M-S,.43*s),E=c===2?.045*Math.sin(x+1.2):c===1?.014*Math.cos(x*2):.004*Math.cos(x*2),T=_*.1*Math.sin(x+.1),N=this.sit,U=this.lie,A=this.swim;this.bow+=(i.bow-this.bow)*o(9),this.hp=(this.hp||0)+(i.hop-(this.hp||0))*o(22);let F=this.hp*.13*(1-A),B=-.012*this.am*(1+c)+E*this.am-.125*N-.215*U-.055*this.bow,I=w*(1-A)+T+.6*N+A*.16-.4*this.bow;this.pitch+=(I-this.pitch)*o(12),this.y0=this.y0===void 0?S+(M-S)*.68:this.y0;let C=S+(M-S)*.68,k=i.P.y-.455*s,V=C+B*s;A>0&&(V+=(Math.max(V,k+.015*Math.sin(e*4))-V)*A),V+=F*s,this.y+=(V-this.y)*(Math.abs(V-this.y)>1.5?1:o(16+20*this.hp));let D=b(.12,-.05),O=b(-.12,-.05);this.roll+=(Math.atan((D-O)/(.24*s))*.5*(1-A)-ni(this.w*a*.035,-.25,.25)-this.roll)*o(8);let L=this.m,G=[.36,0],H=Math.cos(-this.pitch),Y=Math.sin(-this.pitch);L.rotation.set(-this.pitch,this.a,this.roll,"YXZ");let Q=G[0]-G[0]*H,rt=-G[0]*Y;L.position.set(this.x+m*rt*s,this.y+Q*s,this.z+v*rt*s);let ot=Math.min(.3,(l+u)*d[0]/(2*d[1])/s);for(let gt=0;gt<4;gt++){let It=gt<2,_t=Hd[It?0:1],se=((this.ph+this.off[gt])%1+1)%1,xe=d[0],ue=_t[1],fe=0,pe;se<xe?ue+=ot*(1-2*se/xe)*this.am:(pe=(se-xe)/(1-xe),ue+=ot*(-1+2*pe*pe*(3-2*pe))*this.am,fe=Math.sin(pe*Math.PI)*(d[2]+.02)*this.am);let X=(gt%2?-1:1)*.068,be=(b(X,ue)-this.y)/s+fe+F*(It?1.15:.85)+(c===2&&pe!==void 0?.03:0),re=ue;if(N>.01&&(It?re+=.012*N:re+=.13*N),U>.01&&(re+=(It?.115:.11)*U),A>.01){let nt=x*1+gt*1.571+(It?0:.8),st=(It?.16:.15)+.055*Math.sin(nt),xt=_t[1]+(It?.07:-.02)+.085*Math.cos(nt);be+=(st-be)*A,re+=(xt-re)*A}let pt=be-Q,Se=re-rt,Ut=[pt*H+Se*Y,-pt*Y+Se*H],Ot=It?Al:Rl,z=(It?(pe===void 0?0:-.9*Math.sin(pe*Math.PI))*this.am*(1-A)-U*1.35:(pe===void 0?.28*(se/xe-.5)*2*this.am:-.55*Math.sin(pe*Math.PI)*this.am)-N*.95-U*1.15)+this.pitch*1*(1-A),R=xs([0,_t[1]],Ot[2]),Z=Math.cos(z),ht=Math.sin(z),at=[Ut[0]-(R[0]*Z-R[1]*ht),Ut[1]-(R[0]*ht+R[1]*Z)],[mt,vt]=qv(Ot,at,It?1:-1);n.uLeg.value[gt].set(mt,vt,z-mt-vt)}let j=0,ct=0,et=0;if(i.look){let gt=i.look.x-this.x,It=i.look.z-this.z,_t=ni(tr(Math.atan2(gt,It)-this.a),-1.4,1.4);j=_t*.5,ct=_t*.5,i.look.eye&&(et=Math.atan2(i.look.y+1.55-this.y-.6,Math.hypot(gt,It)))}else if(i.neck<.5){let gt=Math.sin(e*.47)*Math.sin(e*.29+1);j=gt*.3,ct=gt*.35}j+=ni(this.w*.16,-.4,.4);let yt=i.neck+(i.neck<.5&&!this.sit?.26:0)+this.sit*.1+this.lie*-.05+(c===2?.32:c===1?.12:0)*this.am*(i.neck<.5?1:0)+(c===0?.04*Math.sin(x*2)*this.am:0),Pt=ni(et,0,.9);this.neck+=(yt-this.neck)*o(6),this.nod+=(i.nod-(i.neck<.5?.16:0)+this.pitch*.75*(i.neck>.5?0:1)+this.sit*.22-Pt*.5+(c===2?-.22*this.am:0)-this.nod)*o(7),this.yaw+=(j-this.yaw)*o(5),this.hy+=(ct-this.hy)*o(7),n.uNeck.value.set(this.neck,this.yaw,this.nod,this.hy),this.hs=(this.hs||0)*(1-o(9));let lt=this.puff>.18&&!this.stick?.55+.25*Math.sin(e*17):0;this.jaw+=((this.stick?.22:i.neck>1?0:lt)-this.jaw)*o(12);for(let gt of[0,1]){let It=(Math.sin(e*(.7+gt*.2)+gt*4)>.95?Math.sin(e*22)*.5:0)+(c===2?1:this.st==="pet"?.9:i.look?-.35:.1);this.ear[gt]+=(It-this.ear[gt])*o(9)}n.uMisc.value.set(this.ear[0],this.ear[1],this.jaw,this.stick),this.wag+=(i.wag-this.wag)*o(3);let zt=(c===2?-.75:0)*this.am+this.sit*-1.25+this.lie*-1.2+A*-1.1-(i.neck>1?.1:0);this.tail+=(zt-this.tail)*o(5),n.uTail.value.set(Math.sin(e*(7+5*Math.min(1,this.wag)))*.55*this.wag,-this.tail,this.tail*-.35,this.hs),n.uShake.value=i.shake,n.uWet.value=this.wet,this.du.uT.value+=t,this.drops.visible=this.du.uT.value<2.2,L.updateMatrixWorld(),this.s.matrixWorld.copy(L.matrixWorld),this.s.visible=!0}};var Pl=class{constructor(t,e=["road","yard","track"]){this.land=t;let i=this.n=[],n=[],s=(a,o)=>{let l=Math.hypot(a.x-o.x,a.z-o.z);a===o||a.to.some(c=>c.n===o)||(a.to.push({n:o,d:l}),o.to.push({n:a,d:l}))};for(let a in t.paths){if(e.includes(a))continue;let o=null,l=0,c=t.paths[a],h=[];c.forEach(([f,u],g)=>{let y=c[g+1];if(!y)return;let p=Math.hypot(y[0]-f,y[1]-u);for(;l<p;l+=2){let m={x:f+(y[0]-f)*l/p,z:u+(y[1]-u)*l/p,to:[],k:a,i:i.length};i.push(m),h.push(m),o&&s(o,m),o=m}l-=p});let d={x:c.at(-1)[0],z:c.at(-1)[1],to:[],k:a,i:i.length};i.push(d),s(o,d),n.push(h[0],d)}for(let a of n){let o=null,l=5;for(let c of i){if(c.k===a.k)continue;let h=Math.hypot(c.x-a.x,c.z-a.z);h<l&&(l=h,o=c)}o&&s(a,o)}}nearest(t,e,i=1e9){let n=null,s=i;for(let a of this.n){let o=Math.abs(a.x-t)+Math.abs(a.z-e)<s*1.5?Math.hypot(a.x-t,a.z-e):1e9;o<s&&(s=o,n=a)}return n}ahead(t,e,i,n,s,a=7){let o=this.nearest(t,e,a),l=null;if(!o)return null;for(;s>0;){let c=null,h=-.2;for(let{n:f}of o.to){if(f===l)continue;let u=Math.hypot(f.x-o.x,f.z-o.z)||1,g=((f.x-o.x)*i+(f.z-o.z)*n)/u;g>h&&(h=g,c=f)}if(!c)break;let d=Math.hypot(c.x-o.x,c.z-o.z)||1;i=(c.x-o.x)/d,n=(c.z-o.z)/d,l=o,o=c,s-=d}return o}route(t,e){let i=new Map([[t,0]]),n=new Map,s=[t],a=new Set;for(;s.length;){let o=0;for(let c=1;c<s.length;c++)i.get(s[c])<i.get(s[o])&&(o=c);let l=s.splice(o,1)[0];if(!a.has(l)){if(a.add(l),l===e){let c=[];for(let h=e;h;h=n.get(h))c.unshift(h);return c}for(let{n:c,d:h}of l.to){let d=i.get(l)+h;d<(i.get(c)??1e9)&&(i.set(c,d),n.set(c,l),s.push(c))}}}return null}};function Wd(r,t){let e=ie(77),i=[],n=[],s=[],a=(h,d)=>{for(let f=0;f<d;f++){let u=[e(),e(),e()],g=[e(),e(),e(),h];for(let y of h===2?[[0,0],[1,.9],[1,-.9],[0,0],[-1,.9],[-1,-.9]]:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...u),n.push(...g),s.push(...y)}},o=t.grass<.6?.5:1;a(0,420*o|0),a(1,130*o|0),a(2,26*o|0);let l=new $t;l.setAttribute("position",new wt(i,3)),l.setAttribute("aK",new wt(n,4)),l.setAttribute("aQ",new wt(s,2));let c=new Gt(l,new qt({glslVersion:te,uniforms:r,transparent:!0,depthWrite:!1,side:oe,vertexShader:Bt+`in vec4 aK; in vec2 aQ; out vec2 vQ; out vec4 vC; out float vK;
  void main(){ vQ=aQ; vK=aK.w; vec4 a=aK; vec3 w,e; vC=vec4(0.); gl_Position=vec4(2.,2.,2.,1.); vec3 rt=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x),up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    if(a.w<.5){ if(uNight>.6) return; float B=26.; vec2 b=position.xz*B+uDrift*.10+vec2(sin(uTime*(.5+a.x)+a.y*40.)+.4*sin(uTime*(2.1+a.z)+a.x*30.),cos(uTime*(.4+a.y)+a.z*40.)+.4*cos(uTime*(1.9+a.x)+a.y*30.))*.5; b+=floor((uCam.xz-b)/B+.5)*B; w=vec3(b.x,groundH(b)+.25+position.y*position.y*5.+.25*sin(uTime*(.7+a.x)+a.z*20.),b.y); float d=distance(w,uCam); vec3 v=(w-uCam)/d; float gl=pow(sat(dot(v,uSunDir)),5.); vC=vec4(uSunCol*(.10+1.5*gl)*sunVis(w,vec3(0.,1.,0.)),(.10+.75*gl)*smoothstep(.7,1.8,d)*smoothstep(13.,8.,d)*(1.-uNight)*mix(.35,1.,uLowSun)); w+=(rt*aQ.x+up*aQ.y)*(.0035+.005*a.z+.0006*d); }
    else if(a.w<1.5){ float B=34.,T=uTime*(.35+.25*a.x),ph=fract(position.y+T*.085),h=(1.-ph)*9.; vec2 b=position.xz*B+uWind*ph*2.2*(.6+a.y)+vec2(sin(T*4.+a.z*30.),cos(T*3.1+a.y*30.))*.35; b+=floor((uCam.xz-b)/B+.5)*B; float c=cover(b).r; float n=fract(floor(position.y+T*.085)*.618+a.z); if(c<3.||h>c*1.1||n>.55) return; w=vec3(b.x,groundH(b)+h,b.y); float d=distance(w,uCam),t=T*7.+a.x*40.; vec3 X=vec3(cos(t),.5*sin(t*1.3),sin(t)),Y=normalize(cross(X,vec3(sin(t*.7),1.,cos(t*.9)))); w+=(X*aQ.x*.6+Y*aQ.y)*(.022+.016*a.y); vec3 k=mix(vec3(.30,.19,.035),vec3(.17,.075,.03),a.z); vC=vec4(k*(uSunCol*sunVis(w,vec3(0.,1.,0.))*.75+ambient(vec3(0.,1.,0.))),smoothstep(.5,1.2,d)*smoothstep(17.,13.,d)*smoothstep(0.,.06,ph)*smoothstep(0.,.04,1.-ph)); }
    else { if(uNight>.1||uCum.w>.6) return; float B=60.,T=uTime*.22+a.x*50.; vec2 q=vec2(sin(T*1.3+a.y*9.)+.6*sin(T*3.7),cos(T*1.1+a.z*9.)+.6*cos(T*3.1)); vec2 dq=vec2(cos(T*1.3+a.y*9.)*1.3+2.2*cos(T*3.7),-sin(T*1.1+a.z*9.)*1.1-1.86*sin(T*3.1)); vec2 b=position.xz*B+q*2.4; b+=floor((uCam.xz-b)/B+.5)*B; if(cover(b).r>4.) return; w=vec3(b.x,groundH(b)+.45+.35*sin(T*5.+a.x*9.)+.12*sin(uTime*9.+a.y*9.)+a.z*.5,b.y); float d=distance(w,uCam); vec2 f=normalize(dq); vec3 F=vec3(f.x,0.,f.y),S=vec3(-f.y,0.,f.x); float fl=1.15*sin(uTime*(17.+5.*a.y)+a.x*50.)+.25; w+=(S*aQ.x*cos(fl)+vec3(0.,abs(aQ.x)*sin(fl),0.))*.030+F*aQ.y*.026; vec3 k=a.z<.4?vec3(.62,.58,.42):a.z<.75?vec3(.70,.36,.03):vec3(.09,.22,.55); vC=vec4(k*(uSunCol*sunVis(w,vec3(0.,1.,0.))*.8+ambient(vec3(0.,1.,0.))),smoothstep(.6,1.4,d)*smoothstep(29.,24.,d)); }
    if(vC.a<.01) return; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"precision highp float; in vec2 vQ; in vec4 vC; in float vK; layout(location=0) out vec4 o; void main(){ float a=vC.a; if(vK<.5){ float r=dot(vQ,vQ); if(r>1.) discard; a*=(1.-r); } else if(vK<1.5){ if(vQ.x*vQ.x+vQ.y*vQ.y*(.8+.5*vQ.x)>.9) discard; } else a*=1.; o=vec4(vC.rgb,a); }"}));return c.frustumCulled=!1,c.renderOrder=96,c}function qd(r,t,e){let i=ie(77),n=[],s=[],a=[],o=[],l=[],c=(p,m,v,b,M,S)=>{let _=n.length/3;for(let x of[p,m,v,b])n.push(...x),s.push(...M),a.push(...S);o.push(_,_+1,_+2,_,_+2,_+3)},h=Object.entries(t.paths).filter(([p])=>p!=="road").flatMap(([p,m])=>m.slice(1).map((v,b)=>[...m[b],...v,p==="track"||p==="drive"?2.35:1.3])),d=(p,m)=>h.some(([v,b,M,S,_])=>{if(Math.abs(p-v)>25||Math.abs(m-b)>25)return!1;let x=Math.min(1,Math.max(0,((p-v)*(M-v)+(m-b)*(S-b))/((M-v)**2+(S-b)**2)));return Math.hypot(p-v-(M-v)*x,m-b-(S-b)*x)<_}),f=(p,m)=>{let v=0,b=null;for(let M=1;M<p.length;M++){let[S,_]=p[M-1],[x,w]=p[M],E=Math.hypot(x-S,w-_),T=(x-S)/E,N=(w-_)/E;for(let U=-v;U<E;U+=3.4){if(U<0)continue;let A=S+T*U-N*m+(i()-.5)*.25,F=_+N*U+T*m+(i()-.5)*.25;if(Math.max(Math.abs(A),Math.abs(F))>900||d(A,F)){b=null;continue}let B=t.heightAt(A,F),I=1.25+i()*.2,C=(i()-.5)*.22,k=(i()-.5)*.22,V=.065+i()*.03,D=[A+C,B+I,F+k],O=.7+i()*.6,L=[.21*O,.185*O,.16*O],G=[0,1,2,3,4,5].map(Y=>[Math.cos(Y*1.0472)*V,Math.sin(Y*1.0472)*V]);for(let Y=0;Y<6;Y++){let Q=G[Y],rt=G[(Y+1)%6],ot=[(Q[0]+rt[0])/2/V,0,(Q[1]+rt[1])/2/V];c([A+Q[0],B-.3,F+Q[1]],[A+rt[0],B-.3,F+rt[1]],[D[0]+rt[0],D[1],D[2]+rt[1]],[D[0]+Q[0],D[1],D[2]+Q[1]],ot,L),c(D,[D[0]+rt[0],D[1],D[2]+rt[1]],[D[0]+Q[0],D[1],D[2]+Q[1]],D,[0,1,0],L)}let H={b:[A,B,F],t:D};if(b)for(let Y of[.42,.68,.93]){let Q=ct=>[0,1,2].map(et=>ct.b[et]+(ct.t[et]-ct.b[et])*Y),rt=Q(b),ot=Q(H),j=rt.map((ct,et)=>(ct+ot[et])/2);j[1]-=.035;for(let[ct,et]of[[rt,j],[j,ot]])c([ct[0],ct[1]-.0035,ct[2]],[et[0],et[1]-.0035,et[2]],[et[0],et[1]+.0035,et[2]],[ct[0],ct[1]+.0035,ct[2]],[0,.7,.7],[.13,.12,.115])}b=H,l.push([A,F])}v=(E+v)%3.4}};f(t.paths.road,5.2),f(t.paths.road.slice(0,40),-5.4),f(t.paths.drive.slice(43,51),3.1);{let p=[];for(let m=3;m<130;m+=5)p.push(wh(m,-1*(gl(m,-1)-.7)));f(p,0)}let u=new $t;u.setAttribute("position",new wt(n,3)),u.setAttribute("normal",new wt(s,3)),u.setAttribute("aC",new wt(a,3)),u.setIndex(o);let g=new Gt(u,new qt({glslVersion:te,uniforms:r,side:oe,vertexShader:Bt+"in vec3 aC; out vec3 vW,vN,vC; void main(){ vW=position; vN=normal; vC=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Bt+"in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN); float t=texture(tNoise,vec2(vW.x+vW.z,vW.y*.25)).g; vec3 a=vC*(.6+.8*t); o=vec4(aerial(a*(uSunCol*sunVis(vW,n)*max(dot(n,uSunDir),0.)+ambient(n)),vW),1.); }"}));g.renderOrder=2;let y=new Gt(u,new qt({glslVersion:te,uniforms:{uVP:e},side:oe,vertexShader:"uniform mat4 uVP; void main(){ gl_Position=uVP*vec4(position,1.); }",fragmentShader:"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"}));return y.frustumCulled=!1,{mesh:g,shadow:y,posts:l}}var Xv="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",pi=class{constructor(t,e,i={}){this.u=e;let n=new $t;n.setAttribute("position",new Pe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Gt(n,new qt({glslVersion:te,uniforms:e,vertexShader:Xv,fragmentShader:t,depthTest:!1,depthWrite:!1,...i})),this.m.frustumCulled=!1,this.s=new Fi,this.s.add(this.m),this.c=new ls}render(t,e){t.setRenderTarget(e||null),t.render(this.s,this.c)}},vs="precision highp float; in vec2 vUv; layout(location=0) out vec4 o; uniform sampler2D t; ",Il=class{constructor(t,e){this.r=t,this.q=e;let i=a=>({value:a}),n=()=>new Ie(4,4,{type:Xe,depthBuffer:!1});this.scene=new Ie(4,4,{type:Xe,samples:e.samples}),this.scene.depthTexture=new Ii(4,4,bi),this.mips=Array.from({length:6},n),this.g1=n(),this.g2=n(),this.old=new Ie(4,4,{depthBuffer:!1}),this.down=new pi(vs+"uniform vec2 px; uniform float first; void main(){ vec3 a=texture(t,vUv).rgb*4.; a+=texture(t,vUv+px).rgb+texture(t,vUv-px).rgb+texture(t,vUv+px*vec2(1,-1)).rgb+texture(t,vUv+px*vec2(-1,1)).rgb; a/=8.; if(first>.5){ a=min(a,vec3(60.)); if(any(isnan(a))||any(isinf(a))) a=vec3(0.); } o=vec4(a,1.); }",{t:i(null),px:i(new Vt),first:i(0)}),this.up=new pi(vs+"uniform vec2 px; void main(){ vec3 a=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) a+=texture(t,vUv+px*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.); o=vec4(a/16.*.78,1.); }",{t:i(null),px:i(new Vt)},{blending:vo,blendSrc:zr,blendDst:zr,transparent:!0}),this.mask=new pi(vs+"uniform sampler2D d; uniform vec3 sun; uniform float asp; void main(){ float z=texture(d,vUv).r; vec2 q=(vUv-sun.xy)*vec2(asp,1.); o=vec4(z>=.99999?min(texture(t,vUv).rgb,vec3(14.))*exp(-dot(q,q)*5.):vec3(0.),1.); }",{t:i(null),d:i(null),sun:i(new K),asp:i(1)}),this.rays=new pi(vs+"uniform vec3 sun; uniform float len; void main(){ vec2 s=(sun.xy-vUv)*len/16.,p=vUv; vec3 a=vec3(0.); float w=0.; for(int i=0;i<16;i++){ float k=1.-float(i)*.03; a+=texture(t,p).rgb*k; w+=k; p+=s; } o=vec4(a/w,1.); }",{t:i(null),sun:i(new K),len:i(1)});let s="float lin(float d){ return .12*60000./(60000.-d*(60000.-.12)); } ";this.dof=new pi(vs+s+`uniform sampler2D d; uniform float ap,foc; uniform vec2 px; float coc(float z){ return min(ap*abs(1.-foc/max(z,.12)),22.); }
      void main(){ float z=lin(texture(d,vUv).r),c=coc(z); vec3 a=min(texture(t,vUv).rgb,vec3(40.)); float w=1.,r=.8,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<110;i++){ float an=float(i)*2.39996+j*6.2832; r=sqrt((float(i)+.2+.8*j)/110.)*22.; vec2 q=vUv+vec2(cos(an),sin(an))*r*px; float zs=lin(texture(d,q).r),cs=coc(zs); if(zs>z) cs=min(cs,c*1.6); float k=smoothstep(r-1.2,r+1.2,cs); a+=min(texture(t,q).rgb,vec3(40.))*k; w+=k; } o=vec4(a/w,1.); }`,{t:i(null),d:i(null),ap:i(0),foc:i(10),px:i(new Vt)}),this.soft=n(),this.probe=new pi(vs+s+"uniform vec2 at; void main(){ float k=clamp(log2(lin(texture(t,at).r)/.1)/20.,0.,.9999)*255.; o=vec4(floor(k)/255.,fract(k),0.,1.); }",{t:i(null),at:i(new Vt)}),this.p1=new Ie(1,1,{depthBuffer:!1}),this.final=new pi(vs+`uniform sampler2D bl,ry,old; uniform float vig,exposure,bloom,ray,mixOld,time,fade,night,satur; uniform vec3 lift; uniform vec2 res;
      vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=M*v; v=clamp(log2(max(v,1e-10)),-12.47393,4.026069); v=(v+12.47393)/16.5; vec3 a=v*v,b=a*a; v=15.5*b*a-40.14*b*v+31.96*b-6.868*a*v+.4298*a+.1191*v-.00232; 
        float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.22)); l=dot(v,vec3(.2126,.7152,.0722)); v=l+(v-l)*satur; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*v,0.,1.); }
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec3 c=texture(t,vUv).rgb; if(any(isnan(c))) c=vec3(0.); c=mix(c,texture(bl,vUv).rgb*.29,bloom)+texture(ry,vUv).rgb*ray; vec2 q=vUv-.5; c*=1.-dot(q,q)*.42*vig; c=agx(c*exposure*mix(vec3(1.),vec3(.80,.97,1.30),night)); c=c+lift*(1.-c)*(1.-c); 
        c+=(h(gl_FragCoord.xy+fract(time)*91.)-.5)*(1.6+2.2*night)/255.; if(mixOld>0.) c=mix(c,texture(old,vUv).rgb,mixOld); o=vec4(c*fade,1.); }`,{vig:i(1),t:i(null),bl:i(null),ry:i(null),old:i(null),exposure:i(1),bloom:i(.07),ray:i(0),mixOld:i(0),time:i(0),fade:i(1),night:i(0),satur:i(1.25),lift:i(new K),res:i(new Vt)})}size(t,e){this.w=t,this.h=e,this.scene.setSize(t,e);let i=t,n=e;for(let s of this.mips)i=Math.max(2,i>>1),n=Math.max(2,n>>1),s.setSize(i,n);this.g1.setSize(t>>2,e>>2),this.g2.setSize(t>>2,e>>2),this.old.setSize(t,e)}snapshot(){this.final.u.mixOld.value=0,this.output(this.old),this.final.u.old.value=this.old.texture,this.final.u.mixOld.value=1}distance(t,e){let i=new Uint8Array(4);return this.probe.u.t.value=this.scene.depthTexture,this.probe.u.at.value.set(t,e),this.probe.render(this.r,this.p1),this.r.readRenderTargetPixels(this.p1,0,0,1,1,i),this.r.setRenderTarget(null),.1*2**((i[0]+i[1]/255)/255*20)}run(t,e,i){let n=this.r,s=this.scene.texture,a=this.w,o=this.h;if(i&&i.blur>.01){(this.soft.width!==a||this.soft.height!==o)&&this.soft.setSize(a,o);let f=this.dof.u,u=o/900;f.t.value=s,f.d.value=this.scene.depthTexture,f.ap.value=i.blur*16,f.foc.value=i.focus,f.px.value.set(u/a,u/o),this.dof.render(n,this.soft),s=this.soft.texture}let c=s;this.mips.forEach((f,u)=>{this.down.u.t.value=s,this.down.u.px.value.set(1/a,1/o),this.down.u.first.value=u?0:1,this.down.render(n,f),s=f.texture,a=f.width,o=f.height});let h=n.autoClear;n.autoClear=!1;for(let f=this.mips.length-1;f>0;f--)this.up.u.t.value=this.mips[f].texture,this.up.u.px.value.set(1/this.mips[f].width,1/this.mips[f].height),this.up.render(n,this.mips[f-1]);n.autoClear=h;let d=this.final.u;if(d.ray.value=e,d.t.value=c,d.bl.value=this.mips[0].texture,d.ry.value=this.g1.texture,e>.001){let f=this.mask.u,u=this.rays.u;f.t.value=this.mips[1].texture,f.d.value=this.scene.depthTexture,f.sun.value.copy(t),f.asp.value=this.w/this.h,this.mask.render(n,this.g1),u.sun.value.copy(t),u.t.value=this.g1.texture,u.len.value=.62,this.rays.render(n,this.g2),u.t.value=this.g2.texture,u.len.value=.04,this.rays.render(n,this.g1)}this.output(null)}output(t){this.final.render(this.r,t)}};var Yv=`precision highp float; in vec2 vUv; layout(location=0) out vec4 o; uniform float uZ;
uvec3 h3(ivec3 v){ uvec3 x=uvec3(v+4096)*uvec3(1664525u,1013904223u,2654435761u); x+=x.yzx*uvec3(2246822519u); x^=x>>16; x*=2654435769u; x+=x.zxy*3266489917u; x^=x>>15; x*=668265263u; x^=x>>16; return x; }
vec3 r3(ivec3 c,int P){ return vec3(h3(ivec3((c.x%P+P)%P,(c.y%P+P)%P,(c.z%P+P)%P)+P*57)&0xffffu)/65535.; }
float worley(vec3 p,int P){ p*=float(P); ivec3 i=ivec3(floor(p)); vec3 f=fract(p); float m=9.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec3 g=ivec3(x,y,z); vec3 q=vec3(g)+r3(i+g,P)-f; m=min(m,dot(q,q)); } return 1.-min(1.,sqrt(m)); }
float perlin(vec3 p,int P){ p*=float(P); ivec3 i=ivec3(floor(p)); vec3 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); float c[8]; for(int k=0;k<8;k++){ ivec3 g=ivec3(k&1,(k>>1)&1,(k>>2)&1); vec3 r=normalize(r3(i+g,P)*2.-1.+1e-4); c[k]=dot(r,f-vec3(g)); } return mix(mix(mix(c[0],c[1],u.x),mix(c[2],c[3],u.x),u.y),mix(mix(c[4],c[5],u.x),mix(c[6],c[7],u.x),u.y),u.z); }
void main(){ vec3 p=vec3(vUv,uZ); float a=0.,A=1.,w=0.; int P=4; for(int k=0;k<5;k++){ a+=perlin(p,P)*A; w+=A; A*=.55; P*=2; } a=clamp(a/w*1.9+.5,0.,1.);
  float w1=worley(p,4)*.62+worley(p,8)*.26+worley(p,16)*.12,w2=worley(p,8)*.6+worley(p,16)*.28+worley(p,32)*.12,w3=worley(p,6)*.55+worley(p,13)*.30+worley(p,27)*.15;
  o=vec4(clamp((a-(1.-w1))/w1*.55+w1*.62,0.,1.),w1,w2,w3); }`,Kv=Bt+`in vec2 vUv; layout(location=0) out vec4 o; uniform highp sampler3D tVol; uniform sampler2D tOld; uniform float uTurn,uKeep; uniform vec3 uShift;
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
}`,Ll=class{constructor(t,e,i,n){let a=this.vol=new yr(128,128,128,{depthBuffer:!1});Object.assign(a.texture,{minFilter:Re,magFilter:Re,wrapS:Zi,wrapT:Zi,wrapR:Zi,generateMipmaps:!1});let o=new pi(Yv,{uZ:{value:0}});for(let l=0;l<128;l++)o.u.uZ.value=(l+.5)/128,t.setRenderTarget(a,l),t.render(o.s,o.c);t.setRenderTarget(null),this.r=t,this.U=e,this.su=i,this.W=n?2048:4096,this.H=n?384:1024,this.n=64,this.i=0,this.turn=0,this.maps=[0,1,2].map(()=>new Ie(this.W,this.H,{type:Xe,depthBuffer:!1,wrapS:Zi})),this.pass=new pi(Kv,{...e,tVol:{value:a.texture},tOld:{value:null},uTurn:{value:0},uKeep:{value:0},uShift:{value:new K}}),this.at=[0,1,2].map(()=>new K),this.here=new K,this.show()}show(){let[t,e]=this.maps,i=this.su;i.tDomeA.value=t.texture,i.tDome.value=e.texture,i.uDomeK.value=this.i/this.n;let n=this.U,s=n.uCam.value,a=n.uCloudDrift.value,o=(l,c)=>l.set(s.x+a.x*5-c.x,s.z+a.y*5-c.z);o(i.uDomeB.value,this.at[1]),o(i.uDomeA.value,this.at[0])}strips(t){let e=this.maps[2],i=this.r,n=this.pass,s=this.U;this.i===0&&(this.turn=(this.turn+1)%1024,n.u.uTurn.value=this.turn,this.cam=s.uCam.value.clone(),this.dr=s.uCloudDrift.value.clone(),this.here.set(this.cam.x+this.dr.x*5,this.cam.y,this.cam.z+this.dr.y*5));let a=s.uCam.value.clone(),o=s.uCloudDrift.value.clone();s.uCam.value.copy(this.cam),s.uCloudDrift.value.copy(this.dr),n.u.tOld.value=this.maps[1].texture,n.u.uKeep.value=this.fresh?0:.5,n.u.uShift.value.copy(this.here).sub(this.at[1]);let l=this.W/this.n;e.scissorTest=!0,e.scissor.set(this.i*l,0,l*t,this.H);let c=i.autoClear;i.autoClear=!1,n.render(i,e),i.autoClear=c,e.scissorTest=!1,s.uCam.value.copy(a),s.uCloudDrift.value.copy(o),this.i+=t,this.i>=this.n&&(this.i=0,this.fresh=!1,this.at[2].copy(this.here),this.maps.push(this.maps.shift()),this.at.push(this.at.shift()))}all(){this.i=0,this.fresh=!0,this.strips(this.n);for(let t=0;t<3;t++)this.strips(this.n);this.show()}update(t){this.U.uCum.value.x>1.17&&!this.any||(this.any=this.U.uCum.value.x<=1.17||this.i>0,this.strips(Math.min(t?8:1,this.n-this.i)),this.show())}};var vn=Math.PI/180,Zv=(r,t)=>new K(Math.sin(r*vn)*Math.cos(t*vn),Math.sin(t*vn),-Math.cos(r*vn)*Math.cos(t*vn)),kh={day:{az:520.6,el:40,E:20,mie:1,base:[0,0,0],sun:1,sky:[.66,.76,.92],gnd:[.24,.22,.13],glow:[.12,.11,.09],haze:1.35,fog:[1,.955,1.03],mist:[16e-6,-20,60,.02],lamp:0,smoke:.12,cloudSun:[5.2,5.1,4.9],cloudAmb:[1,1.25,1.62],cloud:[.43,.5,0,.82],disc:[900,860,780],exposure:.62,bloom:.06,ray:.05,satur:1.24,lift:[.004,.006,.01],wind:3.4,night:0},sunset:{az:471.6,el:3.7,E:22,mie:1.7,base:[.004,.004,.008],sun:1.45,sky:[.34,.4,.66],gnd:[.12,.085,.05],glow:[.62,.33,.13],haze:1.25,fog:[1,1,1],mist:[16e-5,-10,38,.35],lamp:.35,smoke:1,cloudSun:[5.6,1.75,.42],cloudAmb:[.2,.22,.34],cloud:[.5,.54,0,.52],disc:[95,40,11],exposure:.86,bloom:.09,ray:.11,satur:1.42,lift:[.012,.006,.012],wind:2.4,night:0},night:{az:266.6,el:44,E:.11,mie:.8,base:[.001,.0016,.0036],sun:2.6,sky:[.007,.0105,.019],gnd:[.0018,.0023,.0032],glow:[.001,.002,.003],haze:1.1,fog:[1,1,1],mist:[4e-4,-14,34,.1],lamp:.8,smoke:.4,cloudSun:[.05,.06,.082],cloudAmb:[.006,.009,.017],cloud:[.2,.2,0,.8],disc:[2.6,2.5,2.25],exposure:8.8,bloom:.1,ray:0,satur:.62,lift:[.003,.008,.022],wind:1.6,night:1}};kh.sunrise={...kh.sunset,az:324.6,el:4.6,E:20,mie:1.3,sun:1.4,sky:[.36,.45,.74],gnd:[.1,.085,.06],glow:[.52,.32,.2],haze:1.15,mist:[52e-5,-18,30,.42],cloudSun:[5.2,2,.92],cloudAmb:[.24,.28,.46],cloud:[.4,.5,0,.56],disc:[95,48,18],exposure:.9,satur:1.3,lift:[.012,.009,.018],wind:1.7,lamp:.25,smoke:1};var Xd=(r,t,e)=>r>0&&t>0?r*(t/r)**e:r+(t-r)*e,Qd=(r,t,e)=>{let i={};for(let n in r)i[n]=Array.isArray(r[n])?r[n].map((s,a)=>Xd(s,t[n][a],e)):Xd(r[n],t[n],e);return i},{day:Dl,sunset:Hh,night:jd,sunrise:$v}=kh,Yd=Qd(Dl,Hh,.35),Oh={...Hh,base:[.003,.004,.009],sky:[.085,.11,.22],gnd:[.022,.02,.02],glow:[.2,.085,.05],haze:1.2,mist:[2e-4,-10,38,.2],cloudSun:[1.5,.42,.25],cloudAmb:[.05,.06,.11],cloud:[.42,.46,0,.6],exposure:1.9,ray:.04,satur:1.25,lift:[.008,.006,.016],wind:2.1,night:.12,lamp:.8},Bh={...Oh,base:[.0014,.0021,.0048],sky:[.016,.023,.046],gnd:[.004,.0048,.0062],glow:[.012,.007,.008],mist:[3e-4,-12,36,.1],cloudSun:[.03,.03,.04],cloudAmb:[.009,.012,.022],cloud:[.3,.3,0,.7],exposure:7.6,ray:0,satur:.85,lift:[.004,.008,.02],wind:1.7,night:.7,lamp:1,smoke:.7},Kd={...Bh,E:.03,mie:.8,sun:2.6,disc:jd.disc},Jv={lat:-28.127,lon:-49.478},ys=[[0,0,520.6,40,Dl],[.62,0,490.6,18,Yd],[1,0,471.6,3.7,Hh],[1.28,0,467.6,-4,Oh],[1.5,0,462.6,-10.5,Bh],[1.5,1,302.6,.5,Kd],[2,1,266.6,44,jd],[2.32,1,163.6,1,Kd],[2.32,2,332.6,-10.5,Bh],[2.5,2,328.6,-3,{...Oh,glow:[.2,.095,.085],mist:[5e-4,-16,32,.25]}],[2.6,2,324.6,4.6,$v],[2.72,2,308.6,22,Yd],[2.87,2,250.6,58,Dl],[3,2,160.6,40,Dl]],Zd=(r,t)=>{let e=ys[r-1],i=ys[r+1],n=ys[r],s=e&&e[1]===n[1]?e:n,a=i&&i[1]===n[1]?i:n;return(a[t]-s[t])/(a[0]-s[0])};function Qv(r){r=(r%3+3)%3;let t=0;for(;t<ys.length-2&&ys[t+1][0]<=r;)t++;let e=ys[t],i=ys[t+1],n=i[0]-e[0],s=n?(r-e[0])/n:0,a=s*s,o=a*s,l=Qd(e[4],i[4],s),c=h=>(2*o-3*a+1)*e[h]+(o-2*a+s)*n*Zd(t,h)+(3*a-2*o)*i[h]+(o-a)*n*Zd(t+1,h);return l.az=c(2),l.el=c(3),l.moon=e[1]===1?1:0,l.f=r,l.mode=r<.6?"day":r<1.4?"sunset":r<2.47?"night":r<2.68?"sunrise":"day",l}var $d={clear:{alto:-.32,cirr:-.24,cum:0,deck:0,shade:.3,sun:1.03,amb:1,glow:1,grey:0,haze:.82,mist:1,ray:1.1,disc:1,satur:1.02,expo:1,wind:.9},some:{alto:-.13,cirr:-.1,cum:.415,deck:0,shade:.62,sun:1,amb:1.03,glow:1,grey:0,haze:1,mist:1,ray:1,disc:1,satur:1,expo:1,wind:1},overcast:{alto:0,cirr:0,cum:.52,deck:1,shade:.25,sun:.1,amb:1.12,glow:.3,grey:.9,haze:1.9,mist:2.2,ray:0,disc:0,satur:.86,expo:1.22,wind:1.25}},zl=["clear","some","overcast"],Uh=r=>{let t=Math.min(1,Math.floor(r)),e=$d[zl[t]],i=$d[zl[t+1]],n={};for(let s in e)n[s]=e[s]+(i[s]-e[s])*(r-t);return n},Vh={exposure:1,bloom:1,rays:1,colour:1,haze:1,mist:1,sun:1,shade:1,clouds:1,wind:1,smoke:1,lamps:1},Yn={day:0,sunset:1,night:2,sunrise:2.6},Nl=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},Jd=r=>Bt+`in vec2 vUv; layout(location=0) out vec4 o; float can(vec2 p){ float e=edge(p); float c=e<1500.?cover(p).r:texture(tSatMid,p/(2.*MID_H)+.5).a*31.9; return c>1.5?c*.98:0.; }
void main(){ vec2 p=(vUv*2.-1.)*${r}.; vec2 d=normalize(uSunDir.xz); float tn=max(uSunDir.y,.02)/length(uSunDir.xz); float a=-900.,b=-900.; float t=${r<2e3?"5.":"20."}; for(int i=0;i<${r<2e3?58:44};i++){ vec2 q=p+d*t; float h=groundH(q)-t*tn; a=max(a,h); b=max(b,h+can(q)); t*=1.145; } o=vec4(max(a,-900.),max(b,-900.),0.,1.); }`,Fl=class{constructor(t,e,i){this.r=t,this.U=e,this.tune={...Vh},this.level=1,this.lv=0,this.wx=Uh(1),this.weather="some";let n=o=>({value:o});this.lut=new Ie(128,256,{type:Xe,depthBuffer:!1}),e.tSky.value=this.lut.texture,this.lutPass=new pi(hd,{uSunDir:e.uSunDir,uSunE:n(new K),uMie:n(1),uBase:n(new K),uGrey:n(0)});let s=o=>new Ie(o,o,{type:Xe,depthBuffer:!1});this.shN=s(1024),this.shM=s(1024),this.quick=[s(512),s(512)],this.pN=new pi(Jd(1536),e),this.pM=new pi(Jd(8192),e),this.su={uCloudSun:n(new K),uCloudAmb:n(new K),uCloud:n(new ee),uDisc:n(new K),uStarM:n(new Qt),uMoon:n(0),tDomeA:n(null),tDome:n(null),uDomeK:n(0),uDomeA:n(new Vt),uDomeB:n(new Vt)},this.clouds=new Ll(t,e,this.su,i);let a=new $t;a.setAttribute("position",new Pe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.sky=new Gt(a,new qt({glslVersion:te,uniforms:{...e,...this.su,uInv:n(new Ce)},vertexShader:"uniform mat4 uInv; out vec3 vDir; void main(){ vec4 a=uInv*vec4(position.xy,1.,1.); vDir=a.xyz/a.w; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:ud,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=90,this.turnStars(0),this.stars=this.brightStars()}turnStars(t){let e=Jv.lat*vn,i=(21.3+t)*15*vn,n=Math.cos,s=Math.sin,a=[-s(i),n(i),0],o=[n(e)*n(i),n(e)*s(i),s(e)],l=[s(e)*n(i),s(e)*s(i),-n(e)],c=d=>-.767*a[d]+.641*l[d],h=d=>-.641*a[d]-.767*l[d];this.su.uStarM.value.set(c(0),o[0],h(0),c(1),o[1],h(1),c(2),o[2],h(2))}brightStars(){let t="6.75 -16.7 -1.46 .2,6.4 -52.7 -.74 .3,14.66 -60.8 -.27 .5,14.06 -60.4 .61 0,12.44 -63.1 .77 0,12.79 -59.7 1.25 0,12.52 -57.1 1.63 .95,12.25 -58.7 2.8 0,12.36 -60.4 3.6 .8,16.49 -26.4 1.06 1,17.56 -37.1 1.62 0,17.62 -43 1.86 .3,16.84 -34.3 2.29 .7,16.0 -22.6 2.32 0,16.09 -19.8 2.6 0,15.98 -26.1 2.9 0,17.71 -39 2.4 0,17.51 -37.3 2.7 0,16.6 -28.2 2.8 0,16.35 -25.6 2.9 0,16.87 -38 3 0,17.2 -43.2 3.3 .3,16.9 -42.3 3.6 .5,17.79 -40.1 3 .3,18.4 -34.4 1.85 .2,18.92 -26.3 2.05 0,19.04 -29.9 2.6 .3,18.35 -29.8 2.7 .8,18.47 -25.4 2.8 .7,18.1 -30.4 3 .7,18.76 -27 3.2 .1,19.12 -27.7 3.3 .7,18.29 -36.8 3.1 .9,19.85 8.9 .76 .3,19.77 10.6 2.7 .9,18.62 38.8 .03 .1,20.69 45.3 1.25 .1,22.96 -29.6 1.16 .2,22.14 -47 1.74 0,22.71 -46.9 2.1 .9,20.43 -56.7 1.94 0,1.63 -57.2 .46 0,.44 -42.3 2.4 .7,.73 -18 2 .7,16.81 -69 1.92 .8,17.42 -55.5 2.85 .8,17.42 -56.4 3.3 0,17.53 -49.9 2.9 0,15.25 -68.7 2.9 .1,14.7 -65 3.2 .2,14.11 -36.4 2.06 .7,13.66 -53.5 2.3 0,14.59 -42.2 2.3 0,13.93 -47.3 2.5 0,12.69 -49 2.2 .1,13.42 -11.2 .97 0,14.26 19.2 -.05 .8,14.85 -16 2.75 .2,15.28 -9.4 2.6 0,17.17 -15.7 2.4 .1,17.58 12.6 2.07 .2,16.62 -10.6 2.6 0,21.53 -5.6 2.9 .7,22.1 -.3 2.95 .7,21.78 -16.1 2.85 .3,20.35 -14.8 3.1 .6,1.93 -61.6 2.9 .3,.43 -77.3 2.8 .5,3.79 -74.2 3.2 .9,21.44 -65.4 4.2 .3,5.6 -34.1 2.6 0,2.97 -40.3 2.9 .1".split(",").map(a=>a.trim().split(" ").map(Number)),e=[],i=[];for(let[a,o,l,c]of t){let h=a*15*vn,d=o*vn;e.push(Math.cos(d)*Math.cos(h),Math.cos(d)*Math.sin(h),Math.sin(d)),i.push(l,c)}let n=new $t;n.setAttribute("position",new wt(e,3)),n.setAttribute("aM",new wt(i,2));let s=new Tn(n,new qt({glslVersion:te,transparent:!0,depthWrite:!1,blending:hs,uniforms:{...this.U,uStarM:this.su.uStarM,uCum:this.U.uCum,uPx:{value:1}},vertexShader:Bt+"in vec2 aM; uniform mat3 uStarM; uniform float uPx; out vec3 vC; void main(){ vec3 d=transpose(uStarM)*position; gl_Position=projectionMatrix*viewMatrix*vec4(uCam+d*30000.,1.); gl_Position.z=gl_Position.w*.99999; float f=pow(10.,-.4*aM.x); float s=clamp(1.5+1.5*pow(f,.32),1.7,4.6); gl_PointSize=s*2.4*uPx; float tw=.86+.14*sin(uTime*(3.+4.*fract(position.x*37.))+position.y*90.); vC=mix(vec3(.72,.84,1.),vec3(1.,.72,.45),aM.y)*pow(f,.55)*1.5*tw*smoothstep(-.01,.22,d.y)*uNight*(1.-uCum.w); }",fragmentShader:"precision highp float; in vec3 vC; layout(location=0) out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); o=vec4(vC*exp(-r*7.)*max(0.,1.-r),1.); }"}));return s.frustumCulled=!1,s.renderOrder=91,s}setWeather(t,e){this.weather=t;let i=zl.indexOf(t);if(this.push=this.lv=0,!e){this.wx=Uh(this.level=i),this.gone=null;return}this.gone={from:this.level,to:i,t:0,s:e}}nudge(t){this.push=t,t&&(this.gone=null,this.weather="")}get restless(){return!!(this.gone||this.push||this.lv)}blow(t){let e=this.gone;if(e){e.t=Math.min(1,e.t+t/e.s);let i=e.t*e.t*(3-2*e.t);this.level=e.from+(e.to-e.from)*i,e.t>=1&&(this.gone=null)}else if(this.push||this.lv){if(this.lv+=((this.push||0)*.34-this.lv)*(1-Math.exp(-t*5)),this.level=Math.min(2,Math.max(0,this.level+this.lv*t)),!this.push&&Math.abs(this.lv)<.01){this.lv=0;let i=Math.round(this.level);this.weather=Math.abs(i-this.level)<.08?zl[i]:""}}else return!1;return this.wx=Uh(this.level),!0}set(t,e,i,n){let s=this.time=Qv(t),a=this.tune;s.exposure*=a.exposure,s.bloom*=a.bloom,s.ray*=a.rays,s.satur*=a.colour,s.haze*=a.haze,s.mist[0]*=a.mist,s.sun*=a.sun,s.wind*=a.wind,s.smoke*=a.smoke,s.lamp*=a.lamps;for(let _ of["sky","gnd","glow"])s[_]=s[_].map(x=>x*a.shade);for(let _ of[0,1])s.cloud[_]+=(a.clouds-1)*.22;let o=this.wx,l=_=>_[0]*.25+_[1]*.55+_[2]*.2,c=(_,x)=>{let w=l(_);return _.map(E=>(E+(w-E)*o.grey)*x)};s.cloud[0]+=o.alto,s.cloud[1]+=o.cirr,s.sun*=o.sun,s.sky=c(s.sky,o.amb),s.gnd=c(s.gnd,1-.12*o.grey),s.glow=c(s.glow,o.glow),s.cloudSun=c(s.cloudSun,1-.9*o.deck),s.cloudAmb=c(s.cloudAmb,1-.35*o.deck),s.haze*=o.haze,s.mist[0]*=o.mist,s.mist[3]*=1-o.deck,s.ray*=o.ray,s.disc=s.disc.map(_=>_*o.disc),s.satur*=o.satur,s.exposure*=o.expo,s.wind*=o.wind;let h=o.cum+(a.clouds-1)*.22;this.U.uCum.value.set(1.2-h*(1-.18*s.night),o.shade*Nl(.14,.3,h)*(1-.4*Nl(9,26,26-s.el+9)),1150,Math.min(1,o.deck*(.4+.6*a.clouds)));let d=this.U,f=this.su,u=e.final.u,g=Math.max(s.el,-1);d.uSunDir.value.copy(Zv(s.az,s.el));let y=1/(Math.sin(g*vn)+.15*(g+3.885)**-1.253),p=[.0408,.0961,.236].map((_,x)=>Math.exp(-(_+[.0075,.021,.001][x]+.006*s.mie)*y));d.uSunCol.value.set(...p).multiplyScalar(s.E/Math.PI*s.sun*Nl(-.6,3.2,s.el)),d.uAmbSky.value.set(...s.sky),d.uAmbGnd.value.set(...s.gnd),d.uAmbGlow.value.set(...s.glow),d.uFogTint.value.set(...s.fog),d.uMist.value.set(...s.mist),d.uHaze.value=s.haze,d.uNight.value=s.night;let m=d.uLowSun.value=1-Nl(9,26,s.el);d.uSunR.value=55e-5+55e-5*m,f.uCloudSun.value.set(...s.cloudSun),f.uCloudAmb.value.set(...s.cloudAmb),f.uCloud.value.set(...s.cloud),f.uDisc.value.set(...s.disc),f.uMoon.value=s.moon,u.bloom.value=s.bloom,u.night.value=s.night,u.satur.value=s.satur,u.lift.value.set(...s.lift),d.uSmoke.value=s.smoke,d.uLamp.value=s.lamp*1.9/s.exposure,i.set(s.wind),d.uWind.value.set(i.dir[0]*s.wind,i.dir[1]*s.wind),this.turnStars((s.f<.5?s.f+1:s.f-2)*7);let v=this.lutPass.u;v.uSunE.value.setScalar(s.E),v.uMie.value=s.mie,v.uBase.value.set(...s.base),v.uGrey.value=o.grey,this.lutPass.render(this.r,this.lut);let b=n?this.quick[0]:this.shN,M=n?this.quick[1]:this.shM;this.turn=!this.turn;let S=n&&!this.was;this.was=n,d.tShN.value=d.tShM.value=null,(s.el>-1||!n)&&((!n||S||this.turn)&&this.pN.render(this.r,b),(!n||S||!this.turn)&&this.pM.render(this.r,M)),d.tShN.value=b.texture,d.tShM.value=M.texture,n||(this.jump=!0),this.r.setRenderTarget(null)}paint(t){this.jump?(this.jump=!1,this.clouds.all()):this.clouds.update(t)}update(t){this.sky.material.uniforms.uInv.value.copy(t.matrixWorld).setPosition(0,0,0).multiply(t.projectionMatrixInverse),this.stars.visible=this.U.uNight.value>.02}};var tp=500,ep=1.68,Ul=class{constructor(t,e,i,n,s){Object.assign(this,{cam:t,el:e,land:i,forest:n,blocks:s}),this.p=new K(9.8,0,2),this.v=new Vt,this.yaw=0,this.pitch=0,this.ty=0,this.tp=0,this.keys={},this.on=!1,this.bob=0,this.y=0,this.touch={x:0,y:0},this.held={},this.onstep=null,this.moved=0,this.sens=1,this.seat=null,this.eye=ep,this.look(90.6,-2.5),this.p.y=i.heightAt(this.p.x,this.p.z),addEventListener("keydown",c=>{!this.on||c.metaKey||c.ctrlKey||c.altKey||(this.keys[c.code]=1,/^(Arrow|Space)/.test(c.code)&&c.preventDefault())}),addEventListener("keyup",c=>{this.keys[c.code]=0}),addEventListener("blur",()=>{this.keys={}}),addEventListener("mousemove",c=>{if(!this.on||!(document.pointerLockElement===e)&&!this.drag)return;let d=.0021*this.sens,f=u=>Math.max(-140,Math.min(140,u));this.turned=performance.now(),this.ty-=f(c.movementX)*d,this.tp=Math.max(-1.35,Math.min(1.35,this.tp-f(c.movementY)*d))}),e.addEventListener("mousedown",()=>{this.drag=this.on}),addEventListener("mouseup",()=>{this.drag=!1});let a={},o=()=>{let c=Object.values(a);this.held={move:c.some(h=>h.move),look:c.some(h=>!h.move)}};e.addEventListener("touchstart",c=>{if(c.preventDefault(),!!this.on){for(let h of c.changedTouches)a[h.identifier]={x:h.clientX,y:h.clientY,sx:h.clientX,sy:h.clientY,move:h.clientX<innerWidth*.42};o()}},{passive:!1}),e.addEventListener("touchmove",c=>{c.preventDefault();for(let h of c.changedTouches){let d=a[h.identifier];d&&(d.move?(this.touch.x=Math.max(-1,Math.min(1,(h.clientX-d.sx)/55)),this.touch.y=Math.max(-1,Math.min(1,(h.clientY-d.sy)/55))):(this.turned=performance.now(),this.ty-=(h.clientX-d.x)*.005,this.tp=Math.max(-1.3,Math.min(1.3,this.tp-(h.clientY-d.y)*.005))),d.x=h.clientX,d.y=h.clientY)}},{passive:!1});let l=c=>{for(let h of c.changedTouches)a[h.identifier]?.move&&(this.touch.x=this.touch.y=0),delete a[h.identifier];o()};e.addEventListener("touchend",l),e.addEventListener("touchcancel",l)}look(t,e){this.yaw=this.ty=-t*Math.PI/180,this.pitch=this.tp=e*Math.PI/180}bench(){return this.seats?.find(t=>Math.hypot(t.bx-this.p.x,t.bz-this.p.z)<2.7)}sit(t=this.bench()){if(this.seat||!t){this.seat=null;return}this.seat=t,this.keys={},this.v.set(0,0);let e=-t.az*Math.PI/180;this.ty=e+Math.round((this.yaw-e)/6.28318)*6.28318,this.tp=-.03,this.soft=1}update(t){let e=this.keys,i=this.land,n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)-this.touch.y,s=(e.KeyD?1:0)-(e.KeyA?1:0)+this.touch.x;e.ArrowLeft&&(this.ty+=t*1.3),e.ArrowRight&&(this.ty-=t*1.3),this.on||(n=s=0),this.seat&&(Math.abs(n)>.3||Math.abs(s)>.3)&&(this.seat=null),this.seat&&(n=s=0),this.soft=Math.max(0,(this.soft||0)-t/1.4),this.dip=Math.max(0,(this.dip||0)-t);{let x=this.petting;if(x)if(x.t-=t,x.t<0||Math.abs(n)>.3||Math.abs(s)>.3)this.petting=null;else{n=s=0;let w=x.dog,E=w.x+Math.sin(w.a)*.3-this.p.x,T=w.z+Math.cos(w.a)*.3-this.p.z,N=Math.max(.5,Math.hypot(E,T));performance.now()-(this.turned||0)>900&&(this.ty=this.yaw+Math.atan2(Math.sin(Math.atan2(-E,-T)-this.yaw),Math.cos(Math.atan2(-E,-T)-this.yaw)),this.tp=Math.max(-1.1,Math.atan2(w.y+.52-this.y-this.eye,N)),this.soft=Math.max(this.soft,.1))}}let a=1-Math.exp(-t*(this.soft?3.5:16));this.eye+=((this.seat?1.16+(this.seat.up||0):this.petting?1.02:this.dip>0?.75:ep)-this.eye)*(1-Math.exp(-t*3.6)),this.yaw+=(this.ty-this.yaw)*a,this.pitch+=(this.tp-this.pitch)*a;let o=Math.hypot(n,s),l=e.ShiftLeft||e.ShiftRight,c=l?7.5:3.1;o>1&&(n/=o,s/=o);let h=Math.sin(this.yaw),d=Math.cos(this.yaw),f=-h*n+d*s,u=-d*n-h*s;{let x=this.auto;if(x&&!this.seat&&this.on){let w=x.x-this.p.x,E=x.z-this.p.z,T=Math.hypot(w,E)||1;f=w/T,u=E/T,c=x.sp}}let g=i.deckAt(this.p.x,this.p.z),y=g===void 0?i.normalAt(this.p.x,this.p.z,1):[0,1,0],p=-(y[0]*f+y[2]*u)/y[1];c*=p>0?1/(1+p*1.5):1-Math.min(.25,-p*.3),p>1.1&&(c*=.15);{let x=g===void 0&&i.wetAt(this.p.x,this.p.z);x&&this.p.y<x.y&&(c*=.6)}let m=Math.hypot(this.p.x,this.p.z);if(m>tp-30){let x=(f*this.p.x+u*this.p.z)/m;if(x>0){let w=Math.min(1,Math.max(0,(m-tp+30)/30));f-=this.p.x/m*x*w,u-=this.p.z/m*x*w}}let v=1-Math.exp(-t*7);if(this.v.x+=(f*c-this.v.x)*v,this.v.y+=(u*c-this.v.y)*v,this.p.x+=this.v.x*t,this.p.z+=this.v.y*t,this.seat){let x=1-Math.exp(-t*4);this.p.x+=(this.seat.x-this.p.x)*x,this.p.z+=(this.seat.z-this.p.z)*x}this.forest.near(this.p.x,this.p.z,8,(x,w)=>{if(x.sp===10||x.sp===11)return;let E=.32+tn[x.sp].h*x.s*.017;if(w<E){let T=(E-w)/Math.max(w,.01);this.p.x+=(this.p.x-x.x)*T,this.p.z+=(this.p.z-x.z)*T}}),this.seat||(js(this.blocks,this.p),this.herd?.push(this.p));{let x=_e(this.p.x,this.p.z);if(x<.97&&x>.01){let w=ki(this.p.x,this.p.z);this.p.x=w.x+(this.p.x-w.x)*.97/x,this.p.z=w.z+(this.p.z-w.z)*.97/x}}let b=i.deckAt(this.p.x,this.p.z)??i.heightAt(this.p.x,this.p.z);this.p.y=b,this.y+=(b-this.y)*(Math.abs(b-this.y)>3?1:1-Math.exp(-t*14));let M=this.v.length();this.moved+=M*t;let S=this.bob;this.bob+=M*t*(l?1.55:2.15),Math.floor(this.bob/Math.PI)!==Math.floor(S/Math.PI)&&M>.5&&this.onstep?.(M);let _=Math.min(1,M/3)*.026;this.cam.position.set(this.p.x+Math.cos(this.bob)*_*.5*d,this.y+this.eye+Math.abs(Math.sin(this.bob))*_*1.3-_,this.p.z-Math.cos(this.bob)*_*.5*h),this.cam.rotation.set(this.pitch,this.yaw,0,"YXZ")}};function ip(r){let t=r.createBuffer(2,r.sampleRate*2.6,r.sampleRate);for(let e=0;e<2;e++){let i=t.getChannelData(e),n=0;for(let s=0;s<i.length;s++){let a=s/r.sampleRate;n+=(Math.random()*2-1-n)*(.5*Math.exp(-a*1.6)+.05),i[s]=n*Math.exp(-a*2.7)*(a<.035?.15:1)}}return t}function np(r){let t=r.createBuffer(2,r.sampleRate*9,r.sampleRate);for(let e=0;e<2;e++){let i=t.getChannelData(e),n=0,s=0,a=0;for(let c=0;c<i.length;c++){let h=Math.random()*2-1;n=.997*n+h*.029,s=.985*s+h*.032,a=.95*a+h*.048,i[c]=(n+s+a+h*.02)*.55}let o=r.sampleRate*.5|0,l=i.length;for(let c=0;c<o;c++){let h=c/o;i[c]=i[c]*Math.sqrt(h)+i[l-o+c]*Math.sqrt(1-h)}}return t}function sp(r){let t=r.createBuffer(1,r.sampleRate*7,r.sampleRate),e=t.getChannelData(0),i=e.length,n=r.sampleRate;for(let a=0;a<900;a++){let o=Math.random()*i|0,l=380+1900*Math.random()**2.2,c=1+Math.random()*.5,h=9+l*.035,d=(.03+.16*Math.random()**4)*Math.sqrt(500/l),f=Math.min(i,n*5/h|0),u=0;for(let g=0;g<f;g++){let y=g/n;u+=6.2832*l*(1+(c-1)*y*h*.4)/n,e[(o+g)%i]+=Math.sin(u)*d*Math.exp(-y*h)*Math.min(1,g/60)}}let s=0;for(let a=0;a<i;a++){let o=Math.random()*2-1;s+=(o-s)*.22,e[a]+=s*.035}return t}var rp=["curicaca1","curicaca2","curicaca3","sabia1","sabia2","bemtevi1","bemtevi2","ticotico1","gralha1","gralha2","tiriva1","tiriva2","grimpeiro1","grimpeiro2","quero1","gaviao1","asabranca1","trinca1","bacurau1","bacurau2","coruja1","coruja2","ras","grilos"],jv={day:{wind:.55,grilos:.05,ras:0},sunset:{wind:.38,grilos:.38,ras:.3},night:{wind:.24,grilos:.75,ras:.85},sunrise:{wind:.26,grilos:.22,ras:.35}},kl=24,ap=(r,t)=>{let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ol=class{constructor(t,e,i){this.base=t,this.forest=e,this.wind=i,this.buf={},this.raw={},this.vol=1,this.live=[],this.mix={birds:1,insects:1,wind:1,water:1,steps:1},this.fx=0,this.fz=-1}prefetch(){return Promise.all(rp.map(async t=>{try{this.raw[t]=await(await fetch(this.base+t+".mp3")).arrayBuffer()}catch{}}))}start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t,i=e.currentTime;this.master=e.createGain(),this.master.gain.value=0;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,this.master.connect(n).connect(e.destination);let s=ip(e);this.rev=e.createConvolver(),this.rev.buffer=s;let a=e.createGain();a.gain.value=.9,this.rev.connect(a).connect(this.master);let o=np(e);this.noise=o;let l=(d,f,u,g)=>{let y=e.createBufferSource();y.buffer=o,y.loop=!0,y.loopEnd=8.5;let p=e.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=u;let m=e.createGain();return m.gain.value=g,y.connect(p).connect(m).connect(this.master),y.start(i,Math.random()*4),{f:p,v:m}};this.low=l("lowpass",260,.3,0),this.leaves=l("bandpass",2600,.35,0),this.leaves.v.disconnect();let c=this.leafPan=this.panner(8,.9);this.leaves.v.connect(c).connect(this.master),this.ear=l("bandpass",620,.5,0);let h=sp(e);this.brook=[0,7,-7].map((d,f)=>{let u=e.createBufferSource(),g=e.createGain(),y=this.panner(3.2,1.25);return u.buffer=h,u.loop=!0,u.playbackRate.value=[1,.86,1.13][f],g.gain.value=0,u.connect(g).connect(y).connect(this.master),u.start(i,f*2.2),{off:d,v:g,p:y}}),this.windPan=this.panner(12,0),this.windV=e.createGain();for(let d of[this.low,this.ear])d.v.disconnect(),d.v.connect(this.windPan);this.windPan.connect(this.windV).connect(this.master);for(let d of rp)this.raw[d]&&e.decodeAudioData(this.raw[d]).then(f=>{this.buf[d]=f,this.raw[d]=null,(d==="ras"||d==="grilos")&&this.beds(d,f)}).catch(()=>{})}fade(t,e=2){if(!this.ctx)return;let i=this.master.gain,n=this.ctx.currentTime;i.cancelScheduledValues(n),i.setTargetAtTime(t*this.vol*1.5,n,e/3)}facing(t,e){let i=t-this.x,n=e-this.z,s=Math.hypot(i,n);return s<.5?.85:.75+.25*(i*this.fx+n*this.fz)/s}panner(t,e,i="HRTF"){let n=this.ctx.createPanner();return n.panningModel=i,n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=e,n}move(t,e,i,n){if(t.positionX){let s=this.ctx.currentTime;t.positionX.setTargetAtTime(e,s,.03),t.positionY.setTargetAtTime(i,s,.03),t.positionZ.setTargetAtTime(n,s,.03)}else t.setPosition(e,i,n)}play(t,e,i=1){let n=this.buf[t],s=this.ctx;if(!n||!s||s.state!=="running")return 0;let a=t.replace(/\d+$/,""),o=this.rest||={},l=e(),c=Math.hypot(l.x-this.x,l.y-this.y,l.z-this.z);if(s.currentTime<(o[a]||0)||c>260||this.live.length>3)return 0;o[a]=s.currentTime+n.duration+(a==="curicaca"?9:2.5);let h=s.createBufferSource(),d=s.createGain(),f=s.createBiquadFilter(),u=s.createGain(),g=this.panner(20,1);h.buffer=n;let y=h.playbackRate.value=.97+Math.random()*.06;g.positionX?(g.positionX.value=l.x,g.positionY.value=l.y,g.positionZ.value=l.z):g.setPosition(l.x,l.y,l.z),f.type="lowpass",f.frequency.value=14e3*Math.exp(-c/190)+1500,d.gain.value=i*this.mix.birds*this.facing(l.x,l.z),u.gain.value=.07+.1*Math.min(1,c/150)*20/(20+c),h.connect(f).connect(d),d.connect(g).connect(this.master),d.connect(u).connect(this.rev),h.start();let p={n:t,where:e,p:g,v:d,g:i,t:0,dur:n.duration/y};return this.live.push(p),h.onended=()=>{this.live.splice(this.live.indexOf(p),1)},(this.log||=[]).push(t),this.log.length>60&&this.log.shift(),p.dur}beds(t,e){let i=this.ctx,n=t==="ras",s=this[t]=[];for(let a=0;a<(n?2:4);a++){let o=i.createBufferSource(),l=i.createGain(),c=n?this.panner(16,1.1):this.panner(4,1.5);o.buffer=e,o.loop=!0,o.loopStart=.06,o.loopEnd=e.duration-.06,o.playbackRate.value=n?1-a*.1:.84+a*.05,l.gain.value=0,o.connect(l).connect(c).connect(this.master),o.start(0,Math.random()*e.duration),s.push({v:l,p:c,at:null})}}hollows(){let t=this.forest.land,e=[];for(let n=-480;n<=480;n+=24)for(let s=-480;s<=480;s+=24){if(Math.hypot(n,s)>500)continue;let a=0;for(let o=0;o<8;o++)a+=t.heightAt(n+Math.cos(o*.785)*55,s+Math.sin(o*.785)*55)/8;e.push([a-t.heightAt(n,s),n,s])}e.sort((n,s)=>s[0]-n[0]);let i=Si.map(n=>({x:n.x-8.7,z:n.z-2.3,y:n.y+.1}));for(let[,n,s]of e)i.length<8&&i.every(a=>Math.hypot(a.x-n,a.z-s)>150)&&i.push({x:n,z:s,y:t.heightAt(n,s)+.1});return i}creek(t){let e=null,i,n=1e9;for(let s of this.forest.land.creeks)for(let a=0;a<s.length;a+=2){let o=s[a],l=(o.x-this.x)**2+(o.z-this.z)**2;l<n&&(n=l,e=a,i=s)}for(let s of this.brook){let a=i[Math.max(0,Math.min(i.length-1,e+s.off))];s.at=a,this.move(s.p,a.x,a.y,a.z),s.v.gain.setTargetAtTime((.2+.55*Math.min(1,a.fall*6))*(s.off?.6:1)*this.mix.water*this.facing(a.x,a.z),t,.15)}}crickets(){let t=this.forest.land,e=Math.floor(this.x/kl),i=Math.floor(this.z/kl),n=[];for(let s=i-3;s<=i+3;s++)for(let a=e-3;a<=e+3;a++){let o=(a+ap(a,s))*kl,l=(s+ap(s+57,a))*kl;t.coverAt(o,l)[0]<1&&!t.onPath(o,l)&&!t.taken(o,l)&&n.push({x:o,z:l,y:t.heightAt(o,l)+.1})}return n}lend(t,e,i){if(!t)return;let n=this.ctx.currentTime,s=l=>Math.hypot(l.x-this.x,l.y-this.y,l.z-this.z),a=e.sort((l,c)=>s(l)-s(c)).slice(0,t.length),o=(l,c)=>l&&c&&l.x===c.x&&l.z===c.z;for(let l of t){if(l.at&&a.some(h=>o(h,l.at))){l.v.gain.setTargetAtTime(s(l.at)<2.6&&t.length>2?0:i*this.facing(l.at.x,l.at.z),n,.12);continue}if(l.at){l.v.gain.setTargetAtTime(0,n,.25),l.at=null,l.free=n+1.2;continue}if(n<(l.free||0))continue;let c=a.find(h=>!t.some(d=>o(d.at,h)));c&&(l.at=c,l.p.positionX?(l.p.positionX.value=c.x,l.p.positionY.value=c.y,l.p.positionZ.value=c.z):l.p.setPosition(c.x,c.y,c.z))}}step(t,e){let i=this.ctx;if(!i||i.state!=="running")return;let n=i.createBufferSource(),s=i.createBiquadFilter(),a=i.createGain(),o=i.currentTime,l=Math.min(1,t/6),c=this.mix.steps+1e-4;n.buffer=this.noise,n.playbackRate.value=1.2+Math.random()*.5;let h=e===2,d=e===3;s.type="bandpass",s.frequency.value=e>.4?900+Math.random()*500:1900+Math.random()*1300,h&&(s.frequency.value=240+Math.random()*90),d&&(s.frequency.value=1100+Math.random()*900),s.Q.value=h?2.2:.5,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime((.055+.05*l)*(h?2.6:d?1.7:1)*c,o+.03),a.gain.exponentialRampToValueAtTime(6e-4,o+.21+Math.random()*.07),n.connect(s).connect(a).connect(this.master),n.start(o,Math.random()*7,.35)}dog(t,e,i=1){let n=this.ctx;if(!n||n.state!=="running")return;let s=e();if(Math.hypot(s.x-this.x,s.y-this.y,s.z-this.z)>45)return;let o=n.currentTime+.005,l=this.panner(2.6,1.15),c=this.mix.steps*i+1e-4;this.move(l,s.x,s.y,s.z),l.positionX&&(l.positionX.value=s.x,l.positionY.value=s.y,l.positionZ.value=s.z),l.connect(this.master);let h=(u,g,y,p,m,v,b,M=.2)=>{let S=n.createBufferSource(),_=n.createBiquadFilter(),x=n.createGain();return S.buffer=this.noise,S.playbackRate.value=1.1+Math.random()*.4,_.type=y,_.Q.value=v,_.frequency.setValueAtTime(p,o+u),_.frequency.exponentialRampToValueAtTime(m,o+u+g),x.gain.setValueAtTime(0,o+u),x.gain.linearRampToValueAtTime(b*c,o+u+g*M),x.gain.exponentialRampToValueAtTime(4e-4,o+u+g),S.connect(_).connect(x).connect(l),S.start(o+u,Math.random()*6,g+.05),S},d=Math.random,f;if(t==="paw")f=h(0,.07,"bandpass",700+d()*500,500,.7,.07);else if(t==="in")f=h(0,.12,"bandpass",1500,2100,1.4,.075,.5);else if(t==="out")f=h(0,.17,"bandpass",1300,800,1.1,.11,.3);else if(t==="sniff")for(let u=0;u<3;u++)f=h(u*.13,.09,"bandpass",2300+d()*500,3300,1.6,.11,.6);else if(t==="twig")for(let u of[0,.07+d()*.05,.3+d()*.2])f=h(u,.035,"highpass",1500,900,.7,.35,.04);else if(t==="whoosh")h(0,.24,"bandpass",420,1250,1.1,.5,.55),f=h(.12,.3,"bandpass",1200,500,1.1,.3,.3);else if(t==="thud")h(0,.06,"highpass",1300,900,.6,.16,.05),f=h(0,.13,"lowpass",520,160,.8,.55,.05);else if(t==="knock")f=h(0,.07,"bandpass",720,420,3.5,1.2,.04);else if(t==="paddle")f=h(0,.22+d()*.12,"bandpass",500+d()*300,1100,.9,.13,.25);else if(t==="splash")h(0,.5,"lowpass",1100,350,.5,.65,.05),h(.05,.9,"bandpass",2600,1100,.5,.28,.1),f=h(.3,1.1,"bandpass",1500,700,.6,.12,.2);else if(t==="shake"){for(let u=0;u<17;u++){let g=Math.sin(Math.PI*(u+.7)/18);f=h(u*.084,.075,"bandpass",u%2?900:650,420,.8,.26*g,.2)}f=h(.2,1.4,"highpass",2600,3200,.5,.05,.35)}f&&(f.onended=()=>l.disconnect())}update(t,e,i){this.x=e.position.x,this.y=e.position.y,this.z=e.position.z;let n=this.ctx;if(!n||n.state!=="running")return;let s=n.listener,a=e.matrixWorld.elements,o=n.currentTime;{let f=Math.hypot(a[8],a[10])||1;this.fx=-a[8]/f,this.fz=-a[10]/f}s.positionX?(s.positionX.value=this.x,s.positionY.value=this.y,s.positionZ.value=this.z,s.forwardX.value=-a[8],s.forwardY.value=-a[9],s.forwardZ.value=-a[10],s.upX.value=a[4],s.upY.value=a[5],s.upZ.value=a[6]):(s.setPosition(this.x,this.y,this.z),s.setOrientation(-a[8],-a[9],-a[10],a[4],a[5],a[6]));let l=jv[i],c=this.wind.time;if((this.tk=(this.tk||0)-t)<0){this.tk=.1;let f=this.forest.land.heightAt(this.x,this.z),u=Math.max(0,this.y-f),g=this.wind.at(this.x,Math.min(this.y,f+3),this.z),y=1/(1+Math.max(0,u-4)/28),p=Math.hypot(...g),m=.5+.5*Math.sin(c*.23)*Math.sin(c*.11+1)+.22*Math.sin(c*.71),v=0,b=0,M=0,S=0;this.forest.near(this.x,this.z,26,(x,w)=>{if(x.sp<10){let E=1/(6+w);v+=E,b+=x.x*E,M+=x.z*E,S+=(x.y+7)*E}}),v&&(this.leafAt=[b/v,S/v,M/v]),v=Math.min(1,v*.45);let _=l.wind*(.35+.75*m)*Math.min(1.6,p/2.6)*this.mix.wind;this.low.v.gain.setTargetAtTime(_*.42*y*(1-.35*v),o,.9),this.low.f.frequency.setTargetAtTime(170+260*m,o,1),this.leaves.v.gain.setTargetAtTime(_*.55*v,o,.8),this.leaves.f.frequency.setTargetAtTime(2100+1300*m,o,1),this.ear.v.gain.setTargetAtTime(_*.12*y*(1-v),o,.7),this.creek(o),this.lend(this.ras,this.wet||=this.hollows(),l.ras*this.mix.insects),this.lend(this.grilos,this.crickets(),l.grilos*this.mix.insects)}for(let f of this.live){let u=f.where();f.t+=t,this.move(f.p,u.x,u.y,u.z),f.v.gain.setTargetAtTime(f.g*this.mix.birds*this.facing(u.x,u.z),o,.08)}let h=this.wind.dir,d=this.facing(this.x-h[0],this.z-h[1]);this.move(this.windPan,this.x-h[0]*10,this.y+1,this.z-h[1]*10),this.windV.gain.setTargetAtTime(d,o,.1),this.leafAt&&this.move(this.leafPan,...this.leafAt)}};function op(r,t,e,i){let n=ie(12),s=[],a=[];for(let c=0;c<150;c++)s.push(n()*70,n(),n()*70),a.push(0,n(),n());for(let[c,h]of Sh)i.push([c,h]),s.push(c,t.heightAt(c,h)+3+n()*3,h),a.push(1,n(),n());for(let c of e.lamps||[])s.push(...c),a.push(2,n(),n());for(let c of e.poles||[])s.push(...c),a.push(3,1,1);let o=new $t;o.setAttribute("position",new wt(s,3)),o.setAttribute("aK",new wt(a,3));let l=new Tn(o,new qt({glslVersion:te,uniforms:{...r,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:hs,vertexShader:Bt+`in vec3 aK; uniform float uPx; out vec3 vC;
    void main(){ vec3 w=position; float px; if(aK.x<.5){ vec2 b=position.xz+vec2(sin(uTime*.21+aK.y*40.),cos(uTime*.17+aK.z*40.))*2.5; b+=floor((uCam.xz-b)/70.+.5)*70.; float c=cover(b).r; w=vec3(b.x,groundH(b)+.35+position.y*2.2+.35*sin(uTime*.6+aK.y*20.),b.y); float t=fract(uTime*(.16+.10*aK.z)+aK.y*7.),f=smoothstep(0.,.06,t)*smoothstep(.34,.10,t); float d=distance(w,uCam); vC=vec3(.55,1.,.16)*f*3.2*(1.-smoothstep(24.,34.,d))*smoothstep(.8,2.,d)*(c<9.?1.:.4); px=clamp(58./d,2.6,11.); }
      else { w.y-=curve(w.xz); float d=distance(w,uCam); vC=mix(vec3(1.,.62,.26),vec3(1.,.82,.58),aK.y)*(.10+.22*aK.z)*exp(-d*.00009)*(.9+.1*sin(uTime*3.+aK.y*60.)); px=2.6+2.*aK.z; if(aK.x>1.5){ vC*=vec3(1.,.50,.20)*(1.3+1.6*smoothstep(3500.,700.,d))*(aK.x>2.5?1.6:smoothstep(25.,220.,d)); px=aK.x>2.5?clamp(3200./d,6.,60.):clamp(1400./d,3.6,9.); } }
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vC*=smoothstep(.1,.8,uNight); gl_PointSize=px*uPx*1.4; }`,fragmentShader:"precision highp float; in vec3 vC; layout(location=0) out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); o=vec4(vC*(exp(-r*16.)+.12*exp(-r*3.))*max(0.,1.-r),1.); }"}));return l.frustumCulled=!1,l.renderOrder=95,l}function lp(r,t,e){let i=ie(515),n=[],s=[],a=[],o=[],l=(m,v,b,M,S,_,x,w,E=.3)=>{let T=Array.from({length:7},()=>{let D=i()*6.28,O=i()*1.5-.5,L=Math.hypot(1,O);return[Math.cos(D)/L,O/L,Math.sin(D)/L,.62+i()*.22]}),N=new An(1,b>.7?5:2).attributes.position.array,U=t.heightAt(m,v)+M*E,A=i()*50,F=Math.cos(_),B=Math.sin(_),I=w===void 0?1e9:t.heightAt(m,v)+w,C=[];for(let D=0;D<N.length;D+=3){let O=N[D],L=N[D+1],G=N[D+2];for(let[ot,j,ct,et]of T){let yt=O*ot+L*j+G*ct-et;yt>0&&(O-=ot*yt*.86,L-=j*yt*.86,G-=ct*yt*.86)}O*=1.18,L*=1.18,G*=1.18;let H=1+.26*ve(O*1.5+A,G*1.5+L*1.2+A)+.1*ve(O*4+A,G*4-L*3)+.035*ve(O*11+A,G*11+L*9),Y=O*b*H,Q=G*S*H,rt=U+L*M*H;rt>I&&(rt=I+(rt-I)*.1+.02*ve(Y*4+A,Q*4)),C.push(m+Y*F+Q*B,rt,v-Y*B+Q*F)}let k=D=>Math.round(C[D]*500)+","+Math.round(C[D+1]*500)+","+Math.round(C[D+2]*500),V=new Map;for(let D=0;D<C.length;D+=9){let O=[C[D+3]-C[D],C[D+4]-C[D+1],C[D+5]-C[D+2]],L=[C[D+6]-C[D],C[D+7]-C[D+1],C[D+8]-C[D+2]],G=[O[1]*L[2]-O[2]*L[1],O[2]*L[0]-O[0]*L[2],O[0]*L[1]-O[1]*L[0]];for(let H of[0,3,6]){let Y=k(D+H),Q=V.get(Y);if(Q)for(let rt=0;rt<3;rt++)Q[rt]+=G[rt];else V.set(Y,[...G])}}for(let D=0;D<C.length;D+=9){let O=[C[D+3]-C[D],C[D+4]-C[D+1],C[D+5]-C[D+2]],L=[C[D+6]-C[D],C[D+7]-C[D+1],C[D+8]-C[D+2]],G=[O[1]*L[2]-O[2]*L[1],O[2]*L[0]-O[0]*L[2],O[0]*L[1]-O[1]*L[0]],H=Math.hypot(...G)||1;for(let Y=0;Y<3;Y++){let Q=V.get(k(D+Y*3)),rt=Math.hypot(...Q)||1;n.push(C[D+Y*3],C[D+Y*3+1],C[D+Y*3+2]),s.push(...[0,1,2].map(ot=>Q[ot]/rt*.8+G[ot]/H*.2)),a.push(x,1,0)}}b>.5&&o.push({x:m,z:v,rot:_,w:b*.86,d:S*.86})},c=ji,h=(m,v)=>[c.x+.041*v+.996*m,c.z-.996*v+.041*m];l(c.x,c.z,1.15,.95,.95,2.79,1.25,c.h,.1),l(...h(-.4,3.1),.72,1,.66,-2.79,.72,void 0,.5),l(...h(-1.6,1.7),1.2,.9,1,-1.79,.95,void 0,.3),l(...h(-1.4,-1.9),.95,.7,.8,2.49,1.05,void 0,.3),l(...h(1.5,1.9),.6,.42,.5,3.09,1.15,void 0,.25),l(...h(.9,-2.2),.5,.34,.42,-1.99,.9,void 0,.25);for(let m=0;m<16;m++){let v=i()*6.28,b=2.4+i()*5,M=.1+i()**2*.34;l(c.x+Math.cos(v)*b,c.z+Math.sin(v)*b,M*1.2,M*.7,M,i()*6,.75+i()*.5)}for(let m=0;m<9;m++){let v=14+i()*60,b=(i()-.5)*v*.4,M=.14+i()**2*.38,[S,_]=h(v,b);t.onPath(S,_)||l(S,_,M*1.3,M*.7,M,i()*6,.8+i()*.5)}let d=(m,v,b,M,S,_)=>{for(let x of[m,v,b,m,b,M])n.push(...x),s.push(...S),a.push(_,0,0)},f=(m,v,b,M,S)=>{let _=[v[0]-m[0],v[1]-m[1],v[2]-m[2]],x=Math.hypot(..._),w=_.map(B=>B/x),E=Math.abs(w[1])>.9?[1,0,0]:[0,1,0],T=[w[1]*E[2]-w[2]*E[1],w[2]*E[0]-w[0]*E[2],w[0]*E[1]-w[1]*E[0]],N=Math.hypot(...T),U=T.map(B=>B/N),A=[U[1]*w[2]-U[2]*w[1],U[2]*w[0]-U[0]*w[2],U[0]*w[1]-U[1]*w[0]],F=(B,I,C)=>B.map((k,V)=>k+U[V]*I*b+A[V]*C*M);for(let[B,I,C,k,V]of[[-1,1,1,1,A],[1,-1,-1,-1,A.map(D=>-D)],[1,1,1,-1,U],[-1,-1,-1,1,U.map(D=>-D)]])d(F(m,B,I),F(m,C,k),F(v,C,k),F(v,B,I),V,S);for(let[B,I]of[[m,w.map(C=>-C)],[v,w]])d(F(B,-1,-1),F(B,1,-1),F(B,1,1),F(B,-1,1),I,S*1.2)};{let b=t.heightAt(-227.4,263.8),M=-1.39,S=Math.cos(M),_=Math.sin(M),x=(w,E,T)=>[-227.4+S*w-_*E,b+T,263.8+_*w+S*E];for(let w of[-.8,.8])for(let E of[-.18,.18])f(x(w,E,-.4),x(w,E*.6,.42),.05,.05,.8);f(x(-1.25,0,.42),x(1.25,0,.42),.22,.025,.9);for(let w of[-1,1])f(x(-1.25,w*.22,.55),x(1.25,w*.26,.55),.022,.13,1);for(let w of[-1.22,1.22])f(x(w,-.22,.54),x(w,.22,.54),.022,.12,.9);o.push({x:-227.4,z:263.8,rot:-M,w:1.3,d:.35})}{let m=t.paths.drive,v=m.length-2,[b,M]=m[v],[S,_]=m[v+1],x=Math.hypot(S-b,_-M),w=.718,E=(S-b)/x,T=(_-M)/x,N=b+(S-b)*w,U=M+(_-M)*w,A=O=>[N-T*O,U+E*O],F=t.gate={x:N,z:U};for(let O of[-2.15,2.15]){let[L,G]=A(O),H=t.heightAt(L,G);f([L,H-.5,G],[L+.02,H+1.65,G],.11,.11,.95),o.push({x:L,z:G,rot:0,w:.2,d:.2})}let[B,I]=A(-2),C=t.heightAt(B,I),k=-E*.97+T*.24,V=-T*.97-E*.24,D=(O,L)=>[B+k*O,C+L+O*.012,I+V*O];for(let O of[.3,.55,.8,1.05,1.3])f(D(.12,O),D(3.75,O),.016,.055,1.05+.2*i());for(let O of[.16,1.9,3.7])f(D(O,.22),D(O,1.38),.028,.045,.9);f(D(.2,.32),D(3.65,1.28),.02,.045,.95)}let u=new $t;for(let[m,v]of[["position",n],["normal",s],["aC",a]])u.setAttribute(m,new wt(v,3));let g=new Gt(u,new qt({glslVersion:te,uniforms:r,side:oe,vertexShader:Bt+"in vec3 aC; out vec3 vW,vN,vC; void main(){ vW=position; vN=normal; vC=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Bt+`in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW),a; if(!gl_FrontFacing) n=-n; vec3 q3=abs(n); vec2 tp=q3.y>.6?vW.xz:(q3.x>q3.z?vW.zy:vW.xy); float t=texture(tNoise,tp*.55).g,u=texture(tNoise,tp*2.3).r,w=texture(tNoise,tp*.31+.4).r;
  if(vC.y>.5){ n=normalize(n+(vec3(t,u,t*u)-.35)*.5); a=vec3(.215,.205,.185)*vC.x*(.45+.6*t+.35*u); a=mix(a,vec3(.33,.335,.295)*(.7+.5*u),smoothstep(.50,.72,w)*.45); a=mix(a,vec3(.22,.12,.05),smoothstep(.60,.72,t*u*2.2)*.35); a=mix(a,vec3(.060,.080,.024)*(.6+.8*u),smoothstep(.35,.9,n.y+(t-.5))*smoothstep(.56,.40,w)*.75); }
  else a=vec3(.215,.185,.155)*vC.x*(.45+.6*texture(tNoise,vec2(vW.x+vW.z,vW.y*3.)*.9).g+.4*u);
  o=vec4(aerial(a*(uSunCol*sunVis(vW,n)*max(dot(n,uSunDir),0.)+ambient(n)*(.75+.25*n.y)),vW),1.); }`}));g.renderOrder=2;let y=new Gt(u,new qt({glslVersion:te,uniforms:{uVP:e},side:oe,vertexShader:"uniform mat4 uVP; void main(){ gl_Position=uVP*vec4(position,1.); }",fragmentShader:"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"}));y.frustumCulled=!1;let p={x:c.x,z:c.z,bx:c.x,bz:c.z,az:c.az,y:t.heightAt(c.x,c.z),up:c.h-.4,rock:!0};return{mesh:g,shadow:y,blocks:o,seat:p}}var jt=(r,t,e)=>new K(r,t,e),Kn=jt(0,1,0),er=12,mi=class{constructor(){this.p=[],this.n=[],this.c=[],this.ix=[]}v(t,e,i){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(...i),this.p.length/3-1}tube(t,e,i,n){let s=null;t.forEach((a,o)=>{let l=(t[o+1]||a).clone().sub(t[o+1]?a:t[o-1]).normalize(),c=jt(.2,1,.13).cross(l).normalize(),h=l.clone().cross(c),d=[];for(let f=0;f<i;f++){let u=f/i*6.2832,g=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(h,Math.sin(u));d.push(this.v(a.clone().addScaledVector(g,e[o]),g,typeof n=="function"?n(o,f):n))}if(s)for(let f=0;f<i;f++){let u=(f+1)%i;this.ix.push(s[f],d[f],s[u],s[u],d[f],d[u])}s=d})}geo(){let t=new $t;return t.setAttribute("position",new wt(this.p,3)),t.setAttribute("normal",new wt(this.n,3)),t.setAttribute("aC",new wt(this.c,3)),t.setIndex(this.ix),t}};function Yh(r,t,e,i,n){let s=Math.max(7,i/.035|0),a=5,o=l=>[.175*l,.088*l,.04*l];r.tube(Array.from({length:a+1},(l,c)=>e(c/a)),Array.from({length:a+1},(l,c)=>n*.3*(1-.6*c/a)),3,o(.6));for(let l=0;l<s;l++)for(let c=0;c<3;c++){let h=(l+t()*.6)/s,d=e(h),f=e(Math.min(1,h+.05)).sub(e(Math.max(0,h-.05))).normalize(),u=l*1.1+c*2.094,g=jt(.2,1,.13).cross(f).normalize(),y=f.clone().cross(g),p=g.multiplyScalar(Math.cos(u)).addScaledVector(y,Math.sin(u)),m=n*(1.1-.55*h)*(.8+.4*t()),v=f.clone().cross(p).multiplyScalar(m*.26),b=d.clone().addScaledVector(p,m).addScaledVector(f,m*1.15),M=p.clone().addScaledVector(f,-.5).normalize(),S=.75+.6*t(),_=r.v(d.clone().add(v),M,o(S*.8)),x=r.v(d.clone().sub(v),M,o(S*.8)),w=r.v(b,M,o(S*1.35));r.ix.push(_,x,w)}}function ty(r){let t=ie(r),e=new mi,i=.42+t()*.35,n=(t()-.5)*.5,s=.03+t()*.05,a=o=>jt(n*i*o*o,.022+s*Math.sin(o*2.6),i*(o-.5));Yh(e,t,a,i,.026);for(let o=0;o<r%3;o++){let l=.2+t()*.4,c=a(l),h=(t()<.5?-1:1)*(.5+t()*.5),d=i*(.35+t()*.3);Yh(e,t,f=>jt(c.x+Math.sin(h)*d*f,c.y+.03*Math.sin(f*3),c.z+Math.cos(h)*d*f),d,.022)}return e.geo()}function Gh(r,t,e,i){let n=ie(r),s=new mi,a=(n()-.5)*.3,o=(n()-.5)*.16,l=(d,f)=>{let u=.75+.5*ve(d*1.7+r,f*1.3);return d===0?[.24,.15,.085]:[.13*u,.108*u,.09*u]},c=d=>jt(t*(a*d*d+o*Math.sin(d*5)),e*.7+t*.035*Math.sin(d*3.1),t*(d-.5));s.tube(Array.from({length:10},(d,f)=>c(f/9)),Array.from({length:10},(d,f)=>e*(1-.62*f/9)*(1+.12*Math.sin(f*2.2+r))),7,l);{let d=s.v(c(0).add(jt(0,0,e*.3)),jt(0,0,-1),[.3,.19,.1]);for(let f=0;f<7;f++)s.ix.push(d,(f+1)%7,f)}let h=i?6:4;for(let d=0;d<h;d++){let f=.35+.6*d/h+n()*.08,u=c(f),g=d%2?1:-1,y=t*(.1+.16*n())*(i?1:.7),p=n()*.5,m=v=>jt(u.x+g*y*.8*v,Math.max(.02,u.y+(p*y-.02)*v-.1*y*v*v),u.z+y*.7*v);if(s.tube([m(0),m(.5),m(1)],[e*.34,e*.25,e*.13],4,l),i)for(let v=0;v<3;v++){let b=g*(.4+v*.45),M=m(1),S=.26+n()*.2;Yh(s,n,_=>jt(M.x+Math.sin(b)*S*_,Math.max(.02,M.y+.05*Math.sin(_*3)-M.y*.6*_),M.z+Math.cos(b)*S*_),S,.026)}}return s.geo()}function ey(r){let t=ie(r),e=new mi,i=18,n=[[0,.034],[.3,.037],[.42,.03],[.55,.031],[.72,.022],[.84,.021],[1,-.012]],s=n.map(([o,l],c)=>Array.from({length:i},(h,d)=>{let f=d/i*6.2832,u=1+.16*Math.sin(f*2+r)+.09*Math.sin(f*5+r*2.3+c*.5);return jt(Math.cos(f)*o*u*.5,l*(1+.22*Math.sin(f*3+c*2+r)),Math.sin(f)*o*u*.46)})),a=e.p.length/3;s.forEach((o,l)=>o.forEach((c,h)=>{let d=s[Math.min(6,l+1)][h].clone().sub(s[Math.max(0,l-1)][h]),f=o[(h+1)%i].clone().sub(o[(h+i-1)%i]),u=l?f.cross(d).normalize():jt(0,1,0);u.y<0&&u.negate();let g=(l===2||l===4?.72:1)*(.9+.2*t());e.v(c,u,[.078*g,.066*g,.036*g])}));for(let o=0;o<6;o++)for(let l=0;l<i;l++){let c=a+o*i+l,h=a+o*i+(l+1)%i;e.ix.push(c,h,c+i,h,h+i,c+i)}return e.geo()}function iy(r){let t=new An(1,2),e=new mi,i=t.attributes.position.array;for(let n=0;n<i.length;n+=3){let s=jt(i[n],i[n+1],i[n+2]),a=1+.34*ve(s.x*1.6+r*9,s.z*1.6+s.y*1.2),o=.8+.5*ve(s.x*3+r,s.y*3+s.z*2);e.v(jt(s.x*a,s.y*a*.62+.12,s.z*a*.8),jt(s.x,s.y*1.5,s.z).normalize(),[.105*o,.1*o,.085*o]),e.ix.push(n/3)}return e.geo()}var Kh=(r,t,e)=>{let i=.72+.55*ve(r*.9+e,t*1.7+e);return[.36*i,.32*i,.27*i]};function ny(r){let t=ie(r),e=new mi,i=11,n=.26+t()*.26,s=.15+t()*.08,a=h=>1+.22*ve(h*1.1+r,3)+.1*ve(h*2.9,r),o=[];for(let[h,d,f]of[[-.12,1.75,.8],[.05,1.28,.85],[n*.5,1.02,1],[n,.96,1.05]])o.push(Array.from({length:i},(u,g)=>{let y=g/i*6.2832,p=s*d*a(g);return e.v(jt(Math.cos(y)*p,h+(h===n?.05*ve(g*1.7,r+9)+.04*Math.cos(y+r):0),Math.sin(y)*p),jt(Math.cos(y),.25,Math.sin(y)).normalize(),Kh(g,h*5,r).map(m=>m*f*.9))}));for(let h=0;h<3;h++)for(let d=0;d<i;d++){let f=(d+1)%i;e.ix.push(o[h][d],o[h+1][d],o[h][f],o[h][f],o[h+1][d],o[h+1][f])}let l=e.v(jt(0,n-.035,0),Kn,[.17,.125,.085]),c=o[3].map(h=>e.v(jt(e.p[h*3],e.p[h*3+1],e.p[h*3+2]),Kn,[.34,.285,.215]));for(let h=0;h<i;h++)e.ix.push(l,c[(h+1)%i],c[h]);return e.geo()}function Wh(r,t,e){let i=ie(r),n=new mi,s=(i()-.5)*.1,a=o=>jt(s*t*Math.sin(o*3),e*.82,t*(o-.5));n.tube(Array.from({length:9},(o,l)=>a(l/8)),Array.from({length:9},(o,l)=>e*(1-.28*l/8)*(1+.1*ve(l*1.3+r,2))),9,(o,l)=>Kh(o,l,r));for(let[o,l,c]of[[0,1,-1],[1,.72,1]]){let h=n.v(a(o).add(jt(0,0,c*.015)),jt(0,0,c),[.3,.24,.17]),d=Array.from({length:9},(f,u)=>{let g=u/9*6.2832;return n.v(a(o).add(jt(Math.cos(g)*e*l,Math.sin(g)*e*l,0)),jt(0,0,c),[.24,.185,.13])});for(let f=0;f<9;f++)n.ix.push(h,d[f],d[(f+1)%9])}return i()<.7&&n.tube([a(.6),a(.6).add(jt(e*2.2,e*1.6,.1))],[e*.3,e*.2],5,(o,l)=>Kh(o,l,r+3)),n.geo()}function sy(r){let t=new mi,e=14,i=[];for(let n=0;n<=6;n++){let s=n/6,a=Math.cos(s*1.65),o=Math.sin(s*1.65)**.8;i.push(Array.from({length:e},(l,c)=>{let h=c/e*6.2832,d=1+.2*ve(Math.cos(h)*1.4+r*3,Math.sin(h)*1.4+s*2)+.08*ve(h*3,s*7+r),f=.8+.4*ve(c*1.1,n+r);return t.v(jt(Math.cos(h)*o*d*.5,a*d*.62,Math.sin(h)*o*d*.5),jt(Math.cos(h)*o,a+.25,Math.sin(h)*o).normalize(),[.175*f,.098*f,.06*f])}))}for(let n=0;n<6;n++)for(let s=0;s<e;s++){let a=(s+1)%e;t.ix.push(i[n][s],i[n][a],i[n+1][s],i[n+1][s],i[n][a],i[n+1][a])}return t.geo()}function qh(r,t){let e=ie(r),i=new mi,n=7+e()*4|0;for(let s=0;s<n;s++){let a=s*2.4+e()*.6,o=Math.cos(a),l=Math.sin(a),c=.55+e()*.35,h=.75+e()*.5,d=t||e()<.1,f=.75+e()*.55,u=d?[.2*f,.092*f,.034*f]:[.07*f,.135*f,.03*f],g=y=>jt(o*c*y*(1-.12*y),c*h*(y-.78*y*y),l*c*y*(1-.12*y));for(let y=1;y<12;y++){let p=y/12,m=g(p),v=g(p+.06),b=c*.27*Math.sin(Math.PI*Math.min(1,p*.78+.17)),M=jt(-l,0,o);for(let S of[-1,1]){let _=jt(-o*.2,.9,-l*.2).addScaledVector(M,S*.3).normalize(),x=u.map(N=>N*(.7+.6*p)),w=i.v(m,_,x),E=i.v(v,_,x),T=i.v(m.clone().lerp(v,1.1).addScaledVector(M,S*b).add(jt(0,-b*.22,0)),_,x.map(N=>N*1.25));i.ix.push(w,E,T)}}i.tube([g(0),g(.4),g(.95)],[.006,.004,.001],3,d?[.12,.06,.03]:[.09,.11,.03])}return i.geo()}function ry(r){let t=ie(r),e=new mi;for(let i=0;i<44;i++){let n=t()*6.2832,s=.42*Math.sqrt(t()),a=Math.cos(n)*s,o=Math.sin(n)*s,l=.025+t()*.09*(1.2-s),c=t()*6.2832,h=.028+t()*.042,d=h*(.42+t()*.2),f=(t()-.4)*.9,u=.7+t()*.7,g=[.058*u,.118*u,.026*u],y=Math.cos(c),p=Math.sin(c),m=jt(-y*f,1,-p*f).normalize(),v=(x,w,E=1)=>e.v(jt(a+y*x-p*w,l+x*f,o+p*x+y*w),m,g.map(T=>T*E)),b=v(-h*.6,0,.8),M=v(0,d),S=v(h*.8,0,1.25),_=v(0,-d);e.ix.push(b,M,S,b,S,_)}return e.geo()}function ay(r){let t=ie(r),e=new mi,i=2+t()*3|0;for(let n=0;n<i;n++){let s=(t()-.5)*.9,a=1.1+t()*1.1,o=t()*6,l=.024+t()*.022;e.tube(Array.from({length:9},(c,h)=>{let d=h/8;return jt(s+.16*Math.sin(d*5+o)+.3*s*d,l*.25+.022*Math.sin(d*7+o)-.06*Math.abs(d-.5)**2*4,a*(d-.5))}),Array.from({length:9},(c,h)=>l*(1-.5*h/8)),6,(c,h)=>{let d=.8+.4*ve(c+r,h);return[.135*d,.098*d,.072*d]})}return e.geo()}function oy(r){let t=ie(r),e=new mi,i=r%3===0;for(let n=0;n<6;n++){let s=t()*6.28,a=t()*.16,o=Math.cos(s)*a,l=Math.sin(s)*a,c=.03+t()*.05,h=.014+t()*.022,d=i?[.42,.1,.035]:[.42,.32,.19];e.tube([jt(o,-.01,l),jt(o+.004,c,l)],[.005,.004],5,[.46,.41,.32]);let f=e.v(jt(o+.004,c+h*.55,l),Kn,d),u=Array.from({length:9},(g,y)=>{let p=y/9*6.2832;return e.v(jt(o+.004+Math.cos(p)*h,c,l+Math.sin(p)*h),jt(Math.cos(p),.8,Math.sin(p)).normalize(),d.map(m=>m*.8))});for(let g=0;g<9;g++)e.ix.push(f,u[(g+1)%9],u[g])}return e.geo()}function ly(r){let t=ie(r),e=new mi,i=[[.2,.125,.062],[.15,.09,.05],[.29,.2,.095],[.115,.072,.048],[.21,.105,.048]];for(let n=0;n<64;n++){let s=t()*6.2832,a=.72*t()**.7,o=Math.cos(s)*a,l=Math.sin(s)*a,c=.013+t()*.021,h=c*(.4+t()*.22),d=t()*6.2832,f=Math.cos(d),u=Math.sin(d),g=.004+t()*.012,y=t()*.55,p=i[t()*5|0].map(E=>E*(.7+t()*.6)),m=jt((t()-.5)*.7,1,(t()-.5)*.7).normalize(),v=(E,T,N,U)=>e.v(jt(o+f*E-u*T,g+N,l+u*E+f*T),m,p.map(A=>A*U)),b=v(-c,0,c*y*.6,.8),M=v(-c*.35,h,c*y*.5,1),S=v(c*.35,h*.8,c*y*.6,1.05),_=v(c,0,c*y,1.15),x=v(-c*.35,-h,c*y*.3,.9),w=v(c*.35,-h*.8,c*y*.4,.95);e.ix.push(b,M,S,b,S,_,b,_,w,b,w,x)}return e.geo()}function cy(r){let t=ie(r),e=new mi;for(let i=0;i<30;i++){let n=(t()-.5)*.5,s=(t()-.5)*1.1,a=(t()-.5)*1.3+(t()<.2?1.5:0),o=.07+t()*.15,l=.0018+t()*.0022,c=Math.sin(a),h=Math.cos(a),d=.006+t()*.02,f=.75+t()*.5,u=[.4*f,.31*f,.15*f],g=(v,b,M)=>e.v(jt(n+c*v+h*b,d+M,s+h*v-c*b),Kn,u),y=g(-o,l,0),p=g(-o,-l,0),m=g(o,0,.012*t());e.ix.push(y,p,m)}return e.geo()}var hy=r=>{let t=ie(r),e=new mi,i=.5+t()*.7,n=(t()-.5)*.3;return e.tube([0,.3,.65,1].map(s=>jt(n*i*Math.sin(s*4)*.4,.015+.02*Math.sin(s*3),i*(s-.5))),[.013,.011,.009,.005],5,[.1,.08,.062]),e.tube([jt(0,.02,0),jt(.09*i+.05,.04,.16*i)],[.007,.003],4,[.1,.08,.062]),e.geo()},Xh={grimpa:{g:()=>[3,4,5,8].map(ty),R:38,cap:1100},limb:{g:()=>[Gh(1,3.1,.065,1),Gh(2,2.2,.05,0),Gh(3,4.1,.085,1)],R:75,cap:90,sh:1},stick:{g:()=>[1,2,3].map(hy),R:26,cap:500},stone:{g:()=>[1,2,3].map(iy),R:55,cap:160,sh:1},pat:{g:()=>[1,2,3].map(ey),R:20,cap:60},leafs:{g:()=>[1,2,3,4].map(ly),R:24,cap:900},straw:{g:()=>[1,2,3].map(cy),R:24,cap:260},stump:{g:()=>[1,2,3].map(ny),R:85,cap:60,sh:1},trunk:{g:()=>[Wh(1,2.6,.115),Wh(2,3.3,.095),Wh(3,1.7,.135)],R:110,cap:40,sh:1},mound:{g:()=>[1,2].map(sy),R:90,cap:40,sh:1},fern:{g:()=>[qh(1),qh(2),qh(3,1)],R:44,cap:260},herb:{g:()=>[1,2,3].map(ry),R:24,cap:520},roots:{g:()=>[1,2,3].map(ay),R:26,cap:50},caps:{g:()=>[1,2,3].map(oy),R:14,cap:30}},uy=new Set(["limb","trunk","roots","herb","leafs","straw"]),Bl=r=>Bt+`in vec3 aC; in vec4 iA,iQ; in float iT; uniform float uR; ${r?"uniform mat4 uVP;":""} out vec3 vW,vN,vC; vec3 rot(vec3 v){ return v+2.*cross(iQ.xyz,cross(iQ.xyz,v)+iQ.w*v); } void main(){ float k=1.-smoothstep(uR*.78,uR,distance(iA.xyz,uCam)); vec3 p=rot(position*iA.w*k)+iA.xyz; vN=rot(normal); vC=aC*iT; vW=p; gl_Position=${r?"uVP":"projectionMatrix*viewMatrix"}*vec4(p,1.); }`,cp=Bt+"in vec3 vW,vN,vC; layout(location=0) out vec4 o; void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; float t=texture(tNoise,vW.xz*1.7+vW.y).g; vec3 a=vC*(.65+.7*t); a*=mix(1.,.62,smoothstep(1.5,6.,textureLod(tCover,vW.xz/(2.*NEAR_H)+.5,1.6).r*31.9)); o=vec4(aerial(a*(uSunCol*sunVis(vW,n)*max(dot(n,uSunDir),0.)+ambient(n)*1.1+uSunCol*sunVis(vW+vec3(0.,.3,0.),vec3(0.,1.,0.))*.10*sat(uSunDir.y)),vW),1.); }",Hl=class{constructor(t,e,i,n,s){this.land=e,this.forest=i,this.herds=n,this.k=s.grass<.6?.4:1,this.cells=new Map,this.group=new Be,this.last=jt(1e9,0,0),this.sets={};for(let a in Xh){let o=Xh[a];this.sets[a]=o.g().map(l=>{let c=new Ei;for(let m in l.attributes)c.setAttribute(m,l.attributes[m]);c.setIndex(l.index);let h=(m,v)=>{let b=new Je(new Float32Array(o.cap*v),v);return b.setUsage(ds),c.setAttribute(m,b),b},d=h("iA",4),f=h("iQ",4),u=h("iT",1);c.instanceCount=0;let g=(m,v)=>new qt({glslVersion:te,side:oe,uniforms:{...t,uR:{value:o.R},uVP:i.uVP},vertexShader:m,fragmentShader:v}),y=new Gt(c,g(Bl(!1),cp));y.frustumCulled=!1,y.renderOrder=2,this.group.add(y);let p;return o.sh&&(p=new Gt(c,g(Bl(!0),"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }")),p.frustumCulled=!1,i.shadow.add(p)),{g:c,A:d,Q:f,T:u,m:y,s:p,n:0}})}this.placed=this.logs()}lay(t,e,i,n,s,a,o,l=0,c){let h=this.land,d=this.sets[e];if(h.onPath(i,n)&&!["pat","grimpa","roots","leafs","straw"].includes(e)||h.taken(i,n)&&!(e==="pat"&&_e(i,n)>1.12&&_e(i,n)<1.7))return;let f=h.normalAt(i,n,uy.has(e)?1.1:.5),u=new ri().setFromUnitVectors(Kn,jt(...f)).multiply(new ri().setFromAxisAngle(Kn,c??a()*6.2832));t.push({n:e,i:a()*d.length|0,x:i,y:h.heightAt(i,n)-l*s,z:n,s,q:u,t:o})}solo(){let t=this.sets.stick.map(({g:e,m:i})=>{let n=new Ei;for(let f of["position","normal","aC"])n.setAttribute(f,e.attributes[f]);n.setIndex(e.index);let s=(f,u)=>{let g=new Je(new Float32Array(u),u);return g.setUsage(ds),n.setAttribute(f,g),g},a=s("iA",4),o=s("iQ",4),l=s("iT",1);n.instanceCount=1;let c=(f,u)=>new qt({glslVersion:te,side:oe,uniforms:{...i.material.uniforms,uR:{value:500}},vertexShader:f,fragmentShader:u}),h=new Gt(n,c(Bl(!1),cp)),d=new Gt(n,c(Bl(!0),"precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }"));return h.frustumCulled=d.frustumCulled=h.visible=d.visible=!1,h.renderOrder=2,this.group.add(h),this.forest.shadow.add(d),{a:h,b:d,A:a,Q:o,T:l}});return{set:(e,i,n,s,a)=>t.forEach((o,l)=>{o.a.visible=o.b.visible=l===e,l===e&&(o.A.set([i.x,i.y,i.z,n]),o.Q.set([s.x,s.y,s.z,s.w]),o.T.set([a]),o.A.needsUpdate=o.Q.needsUpdate=o.T.needsUpdate=!0)})}}sticks(t,e){let i=[],n=Math.floor(t/er),s=Math.floor(e/er),a=o=>{o.n==="stick"&&!o.gone&&Math.hypot(o.x-t,o.z-e)<3&&i.push(o)};for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)this.cell(n+l,s+o).forEach(a);return this.placed.forEach(a),this.forest.near(t,e,10,o=>o.drop?.forEach(a)),i}leave(t,e,i,n,s){this.placed.push({n:"stick",i:t,x:e.x,y:e.y,z:e.z,s:i,q:n.clone(),t:s}),this.last.x=1e9}logs(){let t=[],e=ie(808);for(let[c,h,d]of[[-265.6,246.1,7],[-286.6,242,5],[-244.6,260.9,4],[-219.1,262.5,3],[-292.8,228.8,3]])for(let f=0;f<d;f++){this.lay(t,"trunk",c+(e()-.5)*2.6,h+(e()-.5)*2.2,.75+e()*.5,e,.85+e()*.45,0,2.89+(e()-.5)*1.5);let u=t.at(-1);u&&f>d*.5&&(u.y+=.17)}let i=this.land,n=Object.values(i.paths).flat(),s=(c,h)=>t.push({n:"stick",i:e()*3|0,x:c,y:i.heightAt(c,h)+.012,z:h,s:.8+e()*.25,q:new ri().setFromUnitVectors(Kn,jt(...i.normalAt(c,h,.5))).multiply(new ri().setFromAxisAngle(Kn,e()*6.28)),t:1.5}),a=(c,h,d)=>t.every(f=>f.n!=="stick"||Math.hypot(f.x-c,f.z-h)>d),o=null,l=1e9;for(let[c,h]of n){let d=Math.abs(Math.hypot(c-9.8,h-2)-5);d<l&&i.onPath(c,h)&&!i.taken(c,h)&&(l=d,o=[c,h])}o&&s(...o);for(let[c,h]of n)Math.hypot(c,h)<500&&i.onPath(c,h)&&!i.taken(c,h)&&e()<.55&&a(c,h,26)&&s(c+e()-.5,h+e()-.5);return t}tree(t){let e=ie(Math.floor(t.x*91)^Math.floor(t.z*57)*131),i=[],n=t.sp===3,s=(n?2.6:6.6)*t.s,a=l=>{let c=e()*6.2832,h=s*l*Math.sqrt(e())+.35;return[t.x+Math.cos(c)*h,t.z+Math.sin(c)*h]},o=(n?10:34+e()*34)*this.k|0;for(let l=0;l<o;l++)this.lay(i,"grimpa",...a(1.05),.8+e()*.55,e,.75+e()*.7);if(!n){let l=e(),c=l<.1?2:l<.42?1:0;for(let h=0;h<c;h++){let d=e()*6.2832,f=1.3+e()*3.6;this.lay(i,"limb",t.x+Math.cos(d)*f,t.z+Math.sin(d)*f,.7+e()*.5,e,.8+e()*.5)}}for(let l=0;l<2*!n;l++)this.lay(i,"stick",...a(1.1),.75+e()*.4,e,1+e()*.6);return i}cell(t,e){let i=t+","+e,n=this.cells.get(i);if(n)return n;this.cells.set(i,n=[]);let s=ie(t*7919^e*104729),a=this.land,o=()=>[(t+s())*er,(e+s())*er];for(let h=0;h<9;h++){let[d,f]=o();a.coverAt(d,f)[0]>2&&s()<.75*this.k+.1&&this.lay(n,"stick",d,f,.7+s()*.8,s,.7+s()*.7)}for(let h=0;h<2;h++){let[d,f]=o(),u=s(),g=ve(d/40+7,f/40);u<.1+.25*Math.max(0,g)&&this.lay(n,"stone",d,f,.05+s()**3*.26,s,.8+s()*.5,.3)}for(let h=0;h<3;h++){let[d,f]=o(),u=s(),g=a.coverAt(d,f);if(g[0]>1||g[1]>.4)continue;let y=0;for(let p of this.herds)y=Math.max(y,1-Math.hypot(d-p.x,f-p.z)/(p.R*1.5));u<.08+.42*y&&this.lay(n,"pat",d,f,.24+s()*.13,s,s()<.35?1.9+s()*.5:.8+s()*.5)}let l=(h,d)=>[[2.2,0],[-2.2,0],[0,2.2],[0,-2.2],[1.4,1.4],[-1.4,-1.4]].some(([f,u])=>a.onPath(h+f,d+u)),c=this.k;for(let h=0;h<30*c;h++){let[d,f]=o(),u=a.coverAt(d,f)[0],g=l(d,f),y=ve(d/17+3,f/17),p=s(),m=s();u>2&&p<.3+.45*y+(g?.3:0)&&this.lay(n,"herb",d,f,.8+m*.7,s,.75+m*.5)}for(let h=0;h<110*c;h++){let[d,f]=o(),u=a.onPath(d,f);if(!u&&!l(d,f))continue;let g=Math.max(a.coverAt(d,f)[0],a.coverAt(d+5,f)[0],a.coverAt(d-5,f)[0],a.coverAt(d,f+5)[0],a.coverAt(d,f-5)[0]),y=s(),p=s();g>2?y<(u?.62:.5)?this.lay(n,"leafs",d,f,.7+p*.7,s,.7+s()*.6):!u&&y<.85?this.lay(n,"herb",d,f,.8+p*.9,s,.7+s()*.6):u||this.lay(n,"fern",d,f,.5+p*.55,s,.8+s()*.5):y<.42&&this.lay(n,"straw",d,f,.8+p*.6,s,.8+s()*.4)}for(let h=0;h<34*c;h++){let[d,f]=o(),u=s();a.coverAt(d,f)[0]>3&&u<.8&&this.lay(n,"leafs",d,f,.9+s()*.7,s,.6+s()*.5)}for(let h=0;h<7*c;h++){let[d,f]=o(),u=a.coverAt(d,f)[0],g=ve(d/26+60,f/26),y=s();u>2&&y<.28+.6*g&&this.lay(n,"fern",d,f,.75+s()*.7,s,.8+s()*.5)}for(let h=0;h<5;h++){let[d,f]=o(),u=a.coverAt(d,f)[0],g=s(),y=s();a.onPath(d,f)&&g<.8?(a.coverAt(d+4,f)[0]>2||a.coverAt(d-4,f)[0]>2)&&this.lay(n,"roots",d,f,.7+y*.4,s,.8+y*.4,.04):u>2&&g<.1?this.lay(n,"caps",d,f,.9+y*.6,s,1):u>2&&g<.13?this.lay(n,"stump",d,f,.8+y*.5,s,.55):u>2&&g<.16&&this.lay(n,"trunk",d,f,.9+y*.7,s,.5,.2)}for(let h=0;h<5;h++){let[d,f]=o(),u=Jr(d,f),g=a.coverAt(d,f),y=s(),p=s();u.in&&u.s>8?y<.55?this.lay(n,"stump",d,f,.7+p*.6,s,.85+p*.4):y<.75&&Math.abs(u.d)>u.w-4&&this.lay(n,"fern",d,f,.8+p*.5,s,1.1):g[0]<1&&g[1]<.3&&y<.028&&Math.hypot(d-9.8,f-2)>30&&this.lay(n,"mound",d,f,.5+p*.7,s,.8+s()*.5,.02)}return n}update(t){if(t.distanceToSquared(this.last)<5)return;this.last.copy(t);for(let s in this.sets)for(let a of this.sets[s])a.n=0;let e=s=>{if(s.gone)return;let a=Xh[s.n];if(Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z)>a.R+3)return;let o=this.sets[s.n][s.i],l=o.n;if(l>=a.cap)return;o.n++;let c=o.A.array,h=o.Q.array;c[l*4]=s.x,c[l*4+1]=s.y,c[l*4+2]=s.z,c[l*4+3]=s.s,h[l*4]=s.q.x,h[l*4+1]=s.q.y,h[l*4+2]=s.q.z,h[l*4+3]=s.q.w,o.T.array[l]=s.t};this.forest.near(t.x,t.z,82,(s,a)=>{a<84&&Ed.includes(s.sp)&&(s.drop||=this.tree(s)).forEach(e)}),this.placed.forEach(e);let i=Math.floor(t.x/er),n=Math.floor(t.z/er);for(let s=-7;s<=7;s++)for(let a=-7;a<=7;a++)this.cell(i+a,n+s).forEach(e);for(let s in this.sets)for(let a of this.sets[s])a.g.instanceCount=a.n,a.m.visible=a.n>0,a.s&&(a.s.visible=a.n>0),a.A.needsUpdate=a.Q.needsUpdate=a.T.needsUpdate=!0}};var hp=new K(0,1,0),_s=(r=0,t=0,e=0)=>new K(r,t,e),Vl=()=>new ri,fy=2.1,Gl=class{constructor(t){this.w=t,this.st="",this.p=_s(),this.q=Vl(),this.v=_s(),this.toy=t.litter.solo(),this.t=0}reach(){let t=this.w,e=t.player;if(this.st==="hand"||this.st==="air"||this.st==="mouth"||t.free||e.petting||e.seat)return null;let i=null,n=this.a||=_s(),s=(a,o,l,c)=>{if(Math.hypot(a-e.p.x,l-e.p.z)>fy||Math.abs(o-e.p.y)>1.6)return;n.set(a,o+.05,l).project(t.cam);let d=Math.hypot(n.x*.8,n.y);n.z>1||d>.85||(!i||d<i.m)&&(i={...c,m:d})};this.st==="down"&&(s(this.p.x,this.p.y,this.p.z,{toy:1}),i&&this.w.dog.st==="offer"&&(i.m-=.4));for(let a of t.litter.sticks(e.p.x,e.p.z))s(a.x,a.y,a.z,{o:a});return i}take(t=this.reach()){if(!t)return!1;let e=this.w.litter;return t.o&&(this.st==="down"&&e.leave(this.i,this.p,this.s,this.q,this.tint),t.o.gone=!0,e.last.x=1e9,this.i=t.o.i,this.s=Math.min(1,Math.max(.72,t.o.s)),this.tint=t.o.t,this.p.set(t.o.x,t.o.y,t.o.z),this.q.copy(t.o.q)),this.from={p:this.p.clone(),q:this.q.clone()},this.st="hand",this.t=0,this.w.player.dip=.42,this.say("twig",.35),!0}throw(){if(this.st!=="hand"||this.t<.45)return!1;let t=this.w.player,e=t.yaw,i=Math.min(1.05,Math.max(-.1,t.pitch+.42)),n=12.4;this.v.set(-Math.sin(e)*Math.cos(i)*n+t.v.x*.6,Math.sin(i)*n,-Math.cos(e)*Math.cos(i)*n+t.v.y*.6),this.p.set(t.p.x-Math.sin(e)*.5+Math.cos(e)*.25,t.y+t.eye+.1,t.p.z-Math.cos(e)*.5-Math.sin(e)*.25),this.axis=_s(Math.cos(e),.25,-Math.sin(e)).normalize(),this.spin=11,this.hits=0;let s=[this.p.clone(),this.v.clone(),this.q.clone(),this.spin];this.st="air";for(let a=0;a<1400&&this.st==="air";a++)this.fall(1/120,!0);return this.land=this.p.clone(),[this.p,this.v,this.q,this.spin]=s,this.hits=0,this.st="air",this.t=0,this.rest=0,this.fresh=!0,this.say("whoosh",.5),!0}fall(t,e){let i=this.p,n=this.v,s=this.w,a=s.land;if(n.y-=9.8*t,n.multiplyScalar(1-.1*t),i.addScaledVector(n,t),this.q.premultiply(Vl().setFromAxisAngle(this.axis,-this.spin*t)),s.forest.near(i.x,i.z,1.2,(f,u)=>{if(f.sp===10||f.sp===11)return;let g=i.y-f.y,y=tn[f.sp].h*f.s,p=.06+y*.012;if(u<p&&g<y*.8){let m=(i.x-f.x)/(u||1),v=(i.z-f.z)/(u||1),b=n.x*m+n.z*v;b<0&&(n.x-=1.4*b*m,n.z-=1.4*b*v,n.multiplyScalar(.6),e||this.say("knock",1)),i.x=f.x+m*p,i.z=f.z+v*p}}),i.y-a.heightAt(i.x,i.z)<4){let f=i.x,u=i.z;js(s.farms.blocks,i),Math.abs(i.x-f)+Math.abs(i.z-u)>.001&&(n.x*=-.25,n.z*=-.25)}let o=ki(i.x,i.z),l=_e(i.x,i.z)<1.02&&a.heightAt(i.x,i.z)<o.y,c=l?o.y:(a.deckAt(i.x,i.z)??a.heightAt(i.x,i.z))+.02;if(i.y>c)return;if(i.y=c,l){if(!e){this.say("splash",1);let f=s.dog.rings?.(o)?.[2];f&&(f.x=i.x,f.y=i.z,f.z=1)}return this.settle(!0)}!e&&n.y<-1.5&&this.say("thud",Math.min(1,-n.y/7));let h=a.normalAt(i.x,i.z,.5),d=n.x*h[0]+n.y*h[1]+n.z*h[2];d<0&&(n.x-=1.32*d*h[0],n.y-=1.32*d*h[1],n.z-=1.32*d*h[2]),n.multiplyScalar(.58),this.spin*=-.55,(++this.hits>7||n.length()<1.1)&&this.settle(!1)}settle(t){this.st="down",this.wet=t,this.lie(this.p.x,this.p.z,Math.atan2(...(e=>[e.x,e.z])(_s(0,0,1).applyQuaternion(this.q))),t&&this.p.y)}lie(t,e,i,n){let s=this.w.land,a=n?[0,1,0]:s.normalAt(t,e,.4);this.p.set(t,n||(s.deckAt(t,e)??s.heightAt(t,e))+.012,e),this.q.setFromUnitVectors(hp,_s(...a)).multiply(Vl().setFromAxisAngle(hp,i))}bitten(){return this.st!=="down"?!1:(this.st="mouth",!0)}dropped(t,e,i){let n=ki(t,e);this.st="down",this.wet=_e(t,e)<1.02&&this.w.land.heightAt(t,e)<n.y,this.lie(t,e,i,this.wet&&n.y),this.say("thud",.25)}say(t,e){let i=this.p.clone();this.w.sound.dog(t,()=>i,e)}update(t){if(this.t+=t,this.st==="air"){let e=t;for(;e>0&&this.st==="air";)this.fall(Math.min(1/120,e)),e-=1/120}this.st==="down"&&this.wet&&(this.p.y=ki(this.p.x,this.p.z).y+.008*Math.sin(this.w.U.uTime.value*1.7)),this.st==="down"&&Math.hypot(this.p.x-this.w.player.p.x,this.p.z-this.w.player.p.z)>60&&this.w.dog.st!=="chase"&&(this.st="",this.wet||this.w.litter.leave(this.i,this.p,this.s,this.q,this.tint))}show(){if(!(this.st==="hand"||this.st==="air"||this.st==="down")||this.st==="hand"&&this.w.free)return this.toy.set(null);if(this.st==="hand"){let e=this.w.cam,i=this.w.player,n=Math.min(1,this.t/.45),s=n*n*(3-2*n),a=Math.sin(i.bob)*.012,o=_s(.36,-.36+Math.abs(a),-.8+a).applyQuaternion(e.quaternion).add(e.position),l=e.quaternion.clone().multiply(Vl().setFromEuler(new fn(1,.42,.1)));this.p.lerpVectors(this.from.p,o,s),this.q.slerpQuaternions(this.from.q,l,s)}this.toy.set(this.i,this.p,this.s,this.q,this.tint)}};var Ms=()=>new Promise(r=>setTimeout(r)),dy={high:{samples:4,tile:256,trees:1,grass:1,shadow:2048,px:1.5},low:{samples:0,tile:128,trees:.45,grass:.3,shadow:1024,px:1}},Wl=class{constructor(t,e,i){this.base=e,this.q=dy[i],this.canvas=t;let n=this.r=new ll({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(n.outputColorSpace=as,n.info.autoReset=!1,!n.extensions.has("EXT_color_buffer_float")&&!n.extensions.has("EXT_color_buffer_half_float"))throw new Error("no float targets");this.cam=new _i(58,1,.12,6e4),this.scene=new Fi,this.scale=1,this.ft=16,this.frame=0;let s=o=>({value:o}),a=()=>s(new K);this.z=0,this.U={tNear:s(null),tMid:s(null),tFar:s(null),tNorN:s(null),tNorM:s(null),tNorF:s(null),tCover:s(null),tSatMid:s(null),tSatFar:s(null),tNoise:s(null),tPath:s(null),tSky:s(null),tShN:s(null),tShM:s(null),tSun:s(null),uSunVP:s(new Ce),uCam:a(),uSunDir:a(),uSunCol:a(),uAmbSky:a(),uAmbGnd:a(),uAmbGlow:a(),uFogTint:a(),uMist:s(new ee),uTime:s(0),uHaze:s(1),uSmoke:s(0),uLamp:s(0),uSunR:s(6e-4),uNight:s(0),uCum:s(new ee(2,0,1150,0)),uLowSun:s(0),uWind:s(new Vt(1,0)),uDrift:s(new Vt),uCloudDrift:s(new Vt(1800,-2900))}}async load(t){let e=0,i=m=>t(Math.min(1,e+=m)),n=this.U,s=this.land=new xl;await s.load(this.base+"data/",m=>i(m*.7));for(let m in s.tex)n[m].value=s.tex[m];await Ms(),n.tNoise.value=_d(),i(.05),await Ms(),this.wind=new vl(s),this.forest=new bl(n,s,this.q),this.sound=new Ol(this.base+"snd/",this.forest,this.wind);let a=this.sound.prefetch();this.post=new Il(this.r,this.q),this.atmo=new Fl(this.r,n,this.q.grass<.6);let o=this.q.shadow;this.sun=new Ie(o,o),this.sun.depthTexture=new Ii(o,o,bi),this.sun.depthTexture.compareFunction=qr,this.sun.depthTexture.magFilter=this.sun.depthTexture.minFilter=Re,this.r.setRenderTarget(this.sun),this.r.clear(),this.r.setRenderTarget(null),n.tSun.value=this.sun.depthTexture,this.forest.place(),i(.05),await Ms(),this.forest.bake(this.r),i(.08),await Ms(),this.forest.build(),await Ms(),this.terrain=wd(n),this.grass=Pd(n,this.q),this.animals=new El(n,s,this.wind,this.forest,this.sound);let l=qd(n,s,this.forest.uVP);this.forest.shadow.add(l.shadow),this.litter=new Hl(n,s,this.forest,[...new Set(this.animals.cattle.all.map(m=>m.herd)),{x:-236.3,z:243,R:17}],this.q),this.scene.add(this.litter.group);let[c,h]=Si.map((m,v)=>dd(n,this.atmo.su,s,m,v));this.pond=c,this.pond2=h,this.animals.rings=c.rings;let d=[];this.farms=null;let f=m=>op(n,s,m,d);f([]);let u=this.farms=Bd(n,s,this.forest.uVP,d.splice(0));this.lights=f(u),this.forest.shadow.add(u.shadow);let g=lp(n,s,this.forest.uVP);this.forest.shadow.add(g.shadow),this.scene.add(g.mesh),u.blocks.push(...g.blocks),u.seats.push(g.seat);let y=this.creeks=gd(n,this.atmo.su,s,this.forest.uVP);this.forest.shadow.add(y.shadow),this.scene.add(Wd(n,this.q),y.group,c,h,u.mesh,u.smoke,this.lights,this.terrain,this.forest.group,this.grass,this.animals.group,l.mesh,this.atmo.sky,this.atmo.stars),await Ms(),this.player=new Ul(this.cam,this.canvas,s,this.forest,this.farms.blocks),this.player.seats=u.seats,this.player.herd=this.animals.cattle,this.player.onstep=m=>{let{x:v,z:b}=this.player.p,M=s.wetAt(v,b),S=s.deckAt(v,b)!==void 0;this.sound.step(m,S?2:M&&s.heightAt(v,b)<M.y?3:s.onPath(v,b)?1:0)},this.trails=new Pl(s);let p=this.dog=new Cl(n,s,this.forest,Xn,this.trails,u,this.sound,this.animals.cattle,this.q.grass<.6);this.scene.add(p.group),p.rings=m=>m===Si[0]?c.rings:h.rings;{let m=this.player.p,v=this.player.yaw;p.put(m.x-Math.sin(v)*4.2+Math.cos(v)*1.5,m.z-Math.cos(v)*4.2-Math.sin(v)*1.5,v),p.k=1,p.t=8}this.fetch=p.play=new Gl(this),this.me={x:0,y:0,z:0,yaw:0,seat:null,eye:1},this.setTime("sunset"),this.resize(),this.player.update(0),this.cam.updateMatrixWorld(),n.uCam.value.copy(this.cam.position),this.forest.update(this.cam.position),this.litter.update(this.cam.position),this.terrain.update(this.cam.position),await this.r.compileAsync(this.scene,this.cam),i(.07),this.step(.016),await Ms(),await a,t(1)}setTime(t,e,i){let n=Yn[t];if(this.time=t,this.pull=this.tv=0,e==="pass"){let s=this.phase,a=i?-1:1,o=((n-s)*a%3+3)%3||3,l=o*a,c=Object.values(Yn).filter(h=>{let d=((h-s)*a%3+3)%3;return d>.02&&d<=o+.001}).length;this.trip={from:s,d:l,t:0,dur:2+1.8*c};return}e==="fade"&&(this.post.snapshot(),this.mix=1),this.trip=null,this.phase=n,this.atmo.set(n,this.post,this.wind),this.dirty=!0}setWeather(t,e=7){this.atmo.setWeather(t,e),e||(this.atmo.set(this.phase,this.post,this.wind),this.dirty=!0)}scrub(t){this.pull=t,t&&(this.trip=null,this.time="")}passTime(t){let e=this.atmo,i=e.blow(t),n=l=>{e.set(this.phase,this.post,this.wind,l),this.dirty=!0},s=this.trip;if(this.pull||this.tv){this.held=this.pull?(this.held||0)+t:0;let l=this.tv||0,c=(this.pull||0)*(.13+.15*Math.min(1,this.held/3));if(this.tv=l+(c-l)*(1-Math.exp(-t*(this.pull?3:6))),!this.pull&&Math.abs(this.tv)<.004){this.tv=0;for(let h in Yn)Math.abs(this.phase-Yn[h])<.035&&(this.time=h)}return this.phase=((this.phase+this.tv*t)%3+3)%3,n(this.tv!==0||e.restless),this.tv?1+this.tv*95:1}if(!s)return i&&n(e.restless),i?3:1;s.t=Math.min(1,s.t+t*(this.hurry||1)/s.dur);let a=s.t*s.t*(3-2*s.t);this.phase=((s.from+s.d*a)%3+3)%3;let o=s.t>=1;return o&&(this.phase=Yn[this.time],this.trip=null),n(!o||e.restless),1+104*s.t*(1-s.t)*Math.sign(s.d)}petable(){let t=this.dog,e=this.player,i=this.canPet,n=this.pv||=new K;if(this.free||!t.near_(e.p,i?2.9:2.5))return this.canPet=!1;if(this.fetch?.st==="hand")return this.canPet=!1;n.set(t.x,t.y+.42,t.z).project(this.cam);let s=i?1.25:1;return this.petM=Math.hypot(n.x*.8,n.y),this.canPet=n.z<1&&Math.abs(n.x)<.8*s&&Math.abs(n.y)<1.1*s}pet(){this.canPet=!1,this.dog.pet(),this.player.petting={dog:this.dog,t:5.6}}resize(t,e,i){let n=t>0?t:innerWidth,s=e>0?e:innerHeight,a=i?1:Math.min(devicePixelRatio||1,this.q.px)*this.scale;this.r.setPixelRatio(1),this.r.setSize(Math.max(2,n*a|0),Math.max(2,s*a|0),!1),this.post.size(Math.max(2,n*a|0),Math.max(2,s*a|0)),this.cam.aspect=n/s,this.fov0=(this.fov||58)+(n<s?14:0),this.cam.fov=this.fov0*(1-.48*this.z),this.cam.updateProjectionMatrix(),this.atmo.stars.material.uniforms.uPx.value=this.lights.material.uniforms.uPx.value=s*a/1e3}sunPass(){let t=this.q.shadow,e=56,i=this.U,n=this.cam.position,s=i.uSunDir.value,a=this.lc||=new Hn(-e,e,e,-e,1,420);a.position.set(0,0,0).addScaledVector(s,1),a.up.set(0,1,0),a.lookAt(0,0,0),a.updateMatrixWorld();let o=a.matrixWorld.clone().invert(),l=n.clone().applyMatrix4(o),c=2*e/t;l.x=Math.round(l.x/c)*c,l.y=Math.round(l.y/c)*c,a.position.copy(l.applyMatrix4(a.matrixWorld)).addScaledVector(s,210),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),this.forest.uVP.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let h=i.tSun.value;i.tSun.value=null,this.r.setRenderTarget(this.sun),this.r.clear();let d=this.r.autoClear;this.r.autoClear=!1,this.r.render(this.forest.shadow,a),this.r.render(this.animals.shadow,a),this.r.autoClear=d,i.tSun.value=h,i.uSunVP.value.copy(this.forest.uVP.value)}step(t){let e=this.U,i=this.r,n=this.still?0:t;i.info.reset(),this.frame++,this.wind.update(n),e.uTime.value+=n;let s=this.passTime(t);e.uDrift.value.addScaledVector(e.uWind.value,n),e.uCloudDrift.value.addScaledVector(e.uWind.value,this.still?Math.abs(s)>3?t*s:0:n*s),this.free||this.player.update(n),this.fly?.(t),this.onCamera?.(n);let a=this.cam;{let u=this.z+((this.zoomed?1:this.lean||0)-this.z)*(1-Math.exp(-t*(this.slowZoom&&!this.zoomed?.55:8)));Math.abs(u-this.z)>1e-5&&(this.z=u,a.fov=this.fov0*(1-.48*u),a.updateProjectionMatrix(),this.player.sens=1-.5*u)}a.updateMatrixWorld(),e.uCam.value.copy(a.position);let o=this.forest.update(a.position);this.litter.update(a.position),this.terrain.update(a.position),this.animals.update(n,a.position,e.uNight.value,this.atmo.time.mode);{let u=this.player,g=this.me;g.x=u.p.x,g.y=u.p.y,g.z=u.p.z,g.yaw=u.yaw,g.seat=u.seat,g.gaze=this.petable();for(let y of this.pond2.rings)y.z*=1-Math.min(1,n*1.5);this.fetch.update(Math.min(n,.05)),this.dog.update(Math.min(n,.05),g,e,e.uNight.value),this.fetch.show()}this.sound.update(n,a,this.atmo.time.mode),this.atmo.update(a),this.lights.visible=e.uNight.value>.02,(this.frame%2||o||this.dirty)&&(e.uSunDir.value.y>.012&&this.sunPass(),this.dirty=!1),this.atmo.paint(!!this.trip||!!this.tv||this.atmo.restless),i.setRenderTarget(this.post.scene),i.render(this.scene,a);let l=e.uSunDir.value.clone().multiplyScalar(1e3).add(a.position).project(a),c=e.uSunDir.value.dot(a.getWorldDirection(new K)),h=this.atmo.time,d=Math.max(0,Math.min(1,(c-.15)*2.2))*Math.max(0,1-Math.max(Math.abs(l.x),Math.abs(l.y))*.45);l.x=l.x*.5+.5,l.y=l.y*.5+.5;{let u=0;for(let y=0;y<9;y++)u+=Math.min(1,this.land.coverAt(a.position.x+(y%3-1)*7,a.position.z+((y/3|0)-1)*7)[0]/7)/9;let g=1+u*(1.05-.6*h.night);this.eye=(this.eye||g)+(g-(this.eye||g))*Math.min(1,n*.9),this.post.final.u.exposure.value=h.exposure*this.eye*(this.bias||1)}this.mix>0&&(this.mix=Math.max(0,this.mix-t/2.6));let f=this.mix||0;this.post.final.u.mixOld.value=f*f*(3-2*f),this.post.final.u.time.value=e.uTime.value%10,this.post.run(l,h.ray*d*(h.moon?0:1),this.lens)}adapt(t){this.ft+=(Math.min(t,60)-this.ft)*.04,this.ac=(this.ac||0)+1,!(this.ac<90)&&(this.ft>21&&this.scale>.5?(this.scale=Math.max(.5,this.scale*.86),this.ac=0,this.ft=16,this.resize(),this.slow=(this.slow||0)+1):this.ft<11&&this.scale<1&&this.ac>900&&this.slow<3&&(this.scale=Math.min(1,this.scale*1.12),this.ac=0,this.resize()))}};import{t as Zn,put as sa}from"./lang.js";var ir={sabia:"#ff9a5c",ticotico:"#e8c9a0",grimpeiro:"#d98e4a",trinca:"#c9d36a",gralha:"#6fa8ff",bemtevi:"#ffe14d",asabranca:"#d9b3c0",quero:"#ffffff",coruja:"#c79bff",bacurau:"#b98a6a",curicaca:"#ffb347",cow:"#b5482e",soar:"#9aa4b2",flock:"#66e08a"},up={sabia:"sabi\xE1",ticotico:"tico-tico",trinca:"trinca-ferro",gralha:"gralha-azul",bemtevi:"bem-te-vi",asabranca:"asa-branca",quero:"quero-quero",gaviao:"gavi\xE3o",tiriva:"tiriba"},fp=360,py=[120,260,560,1150],my=r=>r.replace(/\d+$/,""),dp=[[0,15],[1,18.4],[1.5,19.8],[2,23],[2.32,28.2],[2.6,30.2],[2.87,35.5],[3,39]],pp=(r,t,e,i)=>{let n=0;for(;n<r.length-2&&t>r[n+1][e];)n++;let s=r[n],a=r[n+1];return s[i]+(a[i]-s[i])*(t-s[e])/(a[e]-s[e])},ra=r=>pp(dp,r,0,1)%24,gy=r=>pp(dp,r<15?r+24:r,1,0)%3,ql=class{constructor(t,e){Object.assign(this,{w:t,api:e}),this.on=!1,this.free=!1,this.zoom=2,this.speed=14,this.k={},this.fps=60,this.pulses=[];let i=this.c=document.createElement("canvas"),n=Math.min(2,devicePixelRatio||1);i.id="serra-map",i.width=i.height=fp*n,this.x=i.getContext("2d"),this.x.scale(n,n),this.box=document.createElement("div"),this.box.id="serra-dev",this.t=document.createElement("pre"),this.box.append(i,this.t),this.box.hidden=!0,document.body.append(this.box,this.sliders()),i.addEventListener("click",s=>{let a=i.getBoundingClientRect(),o=this.span*2/a.width,l=this.eye;this.go(l.x+(s.clientX-a.left-a.width/2)*o,l.z+(s.clientY-a.top-a.height/2)*o)}),addEventListener("keydown",s=>this.key(s)),addEventListener("keyup",s=>{this.k[s.code]=0}),addEventListener("blur",()=>{this.k={}}),addEventListener("mousemove",s=>{!this.free||!document.pointerLockElement||(this.yaw-=s.movementX*.0021*this.w.player.sens,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch-s.movementY*.0021*this.w.player.sens)))}),addEventListener("wheel",s=>{this.free&&(this.speed=Math.max(1,Math.min(400,this.speed*Math.exp(-s.deltaY*.002))))},{passive:!0})}sliders(){let t=this.w,e=t.atmo,i=t.sound.mix,n=this.panel=document.createElement("div"),s=[];n.id="serra-tune",n.hidden=!0;let a=()=>{t.trip||(e.set(t.phase,t.post,t.wind),t.dirty=!0)},o=f=>{let u=document.createElement("b");sa(u,f),n.append(u)},l=(f,u,g,y,p,m)=>{let v=document.createElement("label"),b=document.createElement("span"),M=document.createElement("input"),S=document.createElement("output");sa(b,f),Object.assign(M,{type:"range",min:u,max:g,step:"any",value:y()});let _=()=>{let w=+y();S.textContent=f==="hour"?`${w|0}:${String(w%1*60|0).padStart(2,"0")}`:w.toFixed(g>20?0:2)};M.oninput=()=>{p(+M.value),_()},M.onchange=()=>M.blur(),b.ondblclick=()=>{p(m),x()};let x=()=>{M.value=y(),_()};_(),v.append(b,M,S),n.append(v),s.push({name:f,get:y,set:p,def:m,sync:x})},c=(f,u,g=3)=>l(f,0,g,()=>e.tune[u],y=>{e.tune[u]=y,a()},1),h=(f,u)=>l(f,0,3,()=>i[u],g=>{i[u]=g},1);o("time"),l("hour",0,24,()=>ra(t.phase),f=>{t.trip=null,t.time="",t.tv=t.pull=0,t.phase=gy(f),e.set(t.phase,t.post,t.wind),t.dirty=!0},18.4),this.hour=s.pop(),l("passing speed",.2,4,()=>t.hurry||1,f=>{t.hurry=f},1),o("camera"),l("field of view",25,100,()=>t.fov||58,f=>{t.fov=f,t.resize()},58),c("exposure","exposure"),c("bloom","bloom",6),c("light shafts","rays",5),c("colour","colour",2),l("vignette",0,3,()=>t.post.final.u.vig.value,f=>{t.post.final.u.vig.value=f},1),o("air and light"),c("haze","haze",6),c("valley fog","mist",8),c("clouds","clouds",2.5),c("sunlight","sun"),c("shade light","shade"),c("wind strength","wind"),c("chimney smoke","smoke",2.5),c("house lamps","lamps",4),o("sound"),h("birds","birds"),h("crickets, frogs","insects"),h("creeks","water"),h("wind sound","wind"),h("footsteps","steps");let d=(f,u)=>{let g=document.createElement("button");g.type="button",sa(g,f),g.onclick=()=>{u(g),g.blur()},n.append(g)};return d("copy settings",f=>{let u={};for(let y of s)Math.abs(y.get()-y.def)>.005&&(u[y.name]=+(+y.get()).toFixed(2));let g=JSON.stringify({hour:+ra(t.phase).toFixed(1),...u});navigator.clipboard?.writeText(g).then(()=>{sa(f,"copied"),setTimeout(()=>{sa(f,"copy settings")},1200)},()=>prompt(Zn("settings"),g))}),d("reset",()=>{Object.assign(e.tune,Vh);for(let f of s)f.set(f.def),f.sync();a()}),n}get span(){return py[this.zoom]}get eye(){return this.free?this.w.cam.position:this.w.player.p}key(t){if(!(!this.api.active()||t.metaKey||t.altKey||t.ctrlKey&&!this.free)){if(t.key===";"){t.preventDefault(),t.repeat||this.toggle();return}!this.on&&!this.free&&t.code!=="KeyF"||(this.free&&/^(Space|Control|Arrow)/.test(t.code)&&t.preventDefault(),this.k[t.code]=1,!t.repeat&&(t.code==="KeyF"?this.setFree(!this.free):t.code==="Minus"?this.zoom=Math.min(3,this.zoom+1):t.code==="Equal"&&(this.zoom=Math.max(0,this.zoom-1))))}}toggle(t=!this.on){this.on=t,this.box.hidden=this.panel.hidden=!t,t&&(this.base||=this.paint())}setFree(t){if(t===this.free)return;let e=this.w,i=e.player;if(this.free=e.free=t,this.api.free?.(t),e.fly=t?s=>this.fly(s):null,i.on=!t&&this.api.active(),i.keys={},i.drag=!1,i.v.set(0,0),this.k={},t){this.yaw=i.yaw,this.pitch=i.pitch;return}let n=e.cam.position;e.post.snapshot(),e.mix=.8,i.seat=i.petting=null,i.look(-this.yaw*57.29578,Math.max(-.6,Math.min(.5,this.pitch))*57.29578),this.go(n.x,n.z)}go(t,e){let i=Math.hypot(t,e),n=i>490?490/i:1,s=this.w.player;if(s.p.x=t*n,s.p.z=e*n,s.p.y=s.y=this.w.land.heightAt(s.p.x,s.p.z),s.v.set(0,0),this.free){let a=this.w.cam.position;a.x=s.p.x,a.z=s.p.z}}fly(t){let e=this.k,i=this.w.cam,n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),s=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),a=(e.Space||e.KeyE?1:0)-(e.ControlLeft||e.ControlRight||e.KeyC||e.KeyQ?1:0),o=this.speed*(e.ShiftLeft||e.ShiftRight?5:1)*t,l=Math.cos(this.pitch),c=i.position;c.x+=(-Math.sin(this.yaw)*l*n+Math.cos(this.yaw)*s)*o,c.z+=(-Math.cos(this.yaw)*l*n-Math.sin(this.yaw)*s)*o,c.y+=(Math.sin(this.pitch)*n+a)*o;let h=7e3;c.x=Math.max(-h,Math.min(h,c.x)),c.z=Math.max(-h,Math.min(h,c.z)),c.y=Math.min(3e3,Math.max(this.w.land.heightAt(c.x,c.z)+.4,c.y)),i.rotation.set(this.pitch,this.yaw,0,"YXZ")}paint(){let t=this.w.land,e=1024,i=ke*2/e,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),a=s.createImageData(e,e),o=a.data,l=new Float32Array(e*e);for(let c=0;c<e;c++)for(let h=0;h<e;h++)l[c*e+h]=t.heightAt((h+.5)*i-ke,(c+.5)*i-ke);for(let c=0,h=0;c<e;c++)for(let d=0;d<e;d++,h++){let f=(d+.5)*i-ke,u=(c+.5)*i-ke,[g,y]=t.coverAt(f,u),p=l[h],m=l[Math.min(e*e-1,h+1)]-l[Math.max(0,h-1)],v=l[Math.min(e*e-1,h+e)]-l[Math.max(0,h-e)],b=Math.max(.45,Math.min(1.5,1+(m+v)*.055)),M=Math.min(1,g/9),S=Math.floor(p/10)!==Math.floor((l[h+1]??p)/10)||Math.floor(p/10)!==Math.floor((l[h+e]??p)/10)?.8:1,_=_e(f,u)<1.05?[70,120,160]:g>1?[58-26*M,92-34*M,50-18*M]:[134+40*y,150-10*y,84];for(let x=0;x<3;x++)o[h*4+x]=_[x]*b*S;o[h*4+3]=255}return s.putImageData(a,0,0),n}update(t){if(!this.on)return;t>0&&(this.fps+=(1/t-this.fps)*.05);let e=this.w,i=this.x,n=fp,s=this.eye,a=this.span,o=n/2/a,l=p=>n/2+(p-s.x)*o,c=p=>n/2+(p-s.z)*o,h=e.animals,d=e.sound;i.save(),i.beginPath(),i.rect(0,0,n,n),i.clip(),i.fillStyle="#20262c",i.fillRect(0,0,n,n),i.drawImage(this.base,l(-ke),c(-ke),ke*2*o,ke*2*o),i.lineCap=i.lineJoin="round";for(let p in e.land.paths)i.strokeStyle="#d9b38c",i.lineWidth=Math.max(1,(p==="road"||p==="track"||p==="drive"?3.4:1.2)*o),i.beginPath(),e.land.paths[p].forEach(([m,v],b)=>b?i.lineTo(l(m),c(v)):i.moveTo(l(m),c(v))),i.stroke();i.strokeStyle="#6fb4e8";for(let p of e.land.creeks){i.lineWidth=Math.max(1.2,2.6*o),i.beginPath();for(let m=0;m<p.length;m+=3)i.lineTo(l(p[m].x),c(p[m].z));i.stroke()}i.strokeStyle="#ffffff90",i.lineWidth=1,i.setLineDash([5,5]),i.beginPath(),i.arc(l(0),c(0),500*o,0,7),i.stroke(),i.setLineDash([]),i.fillStyle="#e8e2d0",i.strokeStyle="#000";for(let[p,m]of Qi){let v=Math.max(4,8*o);i.fillRect(l(p)-v/2,c(m)-v/2,v,v),i.strokeRect(l(p)-v/2,c(m)-v/2,v,v)}i.fillStyle="#ffb35c";for(let[p,m]of Oi)i.fillRect(l(p)-3,c(m)-1.5,6,3),i.strokeRect(l(p)-3,c(m)-1.5,6,3);let f=(p,m,v=2.6)=>{i.fillStyle=m,i.strokeStyle="#0009",i.lineWidth=1,i.beginPath(),i.arc(l(p.x),c(p.z),v,0,7),i.fill(),i.stroke()};for(let p of[d.ras,d.grilos])for(let m of p||[])m.at&&m.v.gain.value>.03&&(i.strokeStyle=p===d.ras?"#7fe3ff":"#c6ff8a",i.beginPath(),i.arc(l(m.at.x),c(m.at.z),p===d.ras?7:4,0,7),i.stroke());e.dog&&f(e.dog.m.position,"#ffb35c",3.4);for(let p of h.cows)f(p.m.position,ir.cow);for(let p of h.walkers)f((p.f.visible?p.f:p.m).position,ir.curicaca);for(let p of h.birds)p.m.visible&&f(p.m.position,ir.soar);for(let p of[h.flock,h.travel])for(let m of p)m.m.visible&&f(m.m.position,p===h.flock?ir.flock:ir.curicaca,1.8);for(let p of h.singers.all)p.st!=="away"&&f((p.f.visible?p.f:p.m).position,ir[p.kind]);i.font="11px monaco,Consolas,monospace";let u=[];for(let p of d.live){let m=p.where(),v=p.t*1.1%1;i.strokeStyle=`rgba(255,255,255,${1-v})`,i.lineWidth=2,i.beginPath(),i.arc(l(m.x),c(m.z),4+v*20,0,7),i.stroke();let b=my(p.n);i.fillStyle="#fff",i.fillText(up[b]||b,l(m.x)+7,c(m.z)-6),u.push(`\u266A ${up[b]||b} ${Math.hypot(m.x-e.cam.position.x,m.y-e.cam.position.y,m.z-e.cam.position.z).toFixed(0)} m`)}let g=(p,m,v)=>{i.save(),i.translate(l(p.x),c(p.z)),i.rotate(-m),i.fillStyle=v+"30",i.beginPath(),i.moveTo(0,0),i.arc(0,0,60,-1.5708-.62,-1.5708+.62),i.fill(),i.fillStyle=v,i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3.5),i.lineTo(-6,7),i.closePath(),i.stroke(),i.fill(),i.restore()};g(e.player.p,e.player.yaw,"#ffde59"),this.free&&g(e.cam.position,this.yaw,"#5ce1ff");let y=[20,50,100,200][this.zoom];if(i.strokeStyle=i.fillStyle="#fff",i.lineWidth=2,i.beginPath(),i.moveTo(10,n-10),i.lineTo(10+y*o,n-10),i.stroke(),i.fillText(y+" m",12,n-16),i.fillText("N",n/2-3,13),i.restore(),(this.tt=(this.tt||0)-t)<0){this.tt=.15,this.hour.sync();let p=e.cam.position,m=e.land.heightAt(p.x,p.z),v=e.r.info.render;this.t.textContent=`${Zn(this.free?"free camera":"walking")}   x ${p.x.toFixed(1)}  z ${p.z.toFixed(1)}  alt ${(p.y+Th).toFixed(0)} m  (+${(p.y-m).toFixed(1)})
${Zn({day:"afternoon"}[e.atmo.time.mode]||e.atmo.time.mode)}  ${Zn("sun/moon")} ${e.atmo.time.el.toFixed(0)}\xB0   ${this.fps.toFixed(0)} fps  ${(v.triangles/1e6).toFixed(1)}M tris  res ${e.scale.toFixed(2)}
${u.join("   ")||"\u266A \u2013"}

F ${Zn(this.free?"land here":"free camera")}${this.free?` \xB7 ${Zn("space up, C down")} \xB7 ${Zn("wheel")} ${this.speed.toFixed(0)} m/s`:""}
\u2212 / = ${Zn("zoom \xB7 esc, then click the map to jump or use the sliders")}`}}};var xy=[{near:[-21,6.5],seat:[-25.3,-8.3]},{near:[-246.6,225.4],seat:[-249.9,239.7]},{near:[-342.5,230],seat:[-350.7,230.5]},{near:[6.4,247.7],seat:[-2.7,242.8]},{near:[202.6,136],seat:[192.8,139.4]},{near:[310.4,167.6],seat:[306.7,158.9]},{near:[143.4,40.2],az:248.6,short:1},{near:[39.2,8.1],seat:[41.3,-6]}],Hi=57.29578,Xl=r=>Math.atan2(Math.sin(r),Math.cos(r)),In=(r,t)=>r+(t-r)*Math.random(),vy=r=>r*r*(3-2*r),Yl=class{constructor(t){this.w=t,this.on=!1,this.pace=1.65}start(){let t=this.w,e=t.player;if(this.on)return;this.on=!0,this.list=xy.map(o=>({...o,node:t.trails.nearest(...o.near),bench:o.seat&&e.seats.find(l=>Math.hypot(l.bx-o.seat[0],l.bz-o.seat[1])<2)}));let i=t.trails.nearest(e.p.x,e.p.z),n=0,s=1e9;this.list.forEach((o,l)=>{let c=t.trails.route(i,o.node),h=c?c.length:1e9;h<s&&(s=h,n=l)}),this.i=n,this.sway=Math.random()*99,this.t=0,e.keys={};let a=e.seat&&this.list.findIndex(o=>o.bench===e.seat);e.seat&&a>=0?(this.i=a,this.arrive()):(e.seat=null,this.go())}stop(){this.on&&(this.on=!1,this.w.player.auto=null,this.w.lean=0,setTimeout(()=>{this.on||(this.w.slowZoom=!1)},2500))}go(){let t=this.w,e=t.player,i=this.list[this.i],n=t.trails.nearest(e.p.x,e.p.z);this.path=t.trails.route(n,i.node)||[i.node],this.k=0,this.st="walk",this.lost=0,t.lean=0,t.slowZoom=!0}arrive(){let t=this.w,e=t.player,i=this.list[this.i];e.auto=null,i.bench&&!e.seat&&e.sit(i.bench),this.st="stay",this.t=0;let n=i.bench?i.bench.az:i.az;this.shots=this.plan(n,i.short?In(35,55):In(80,150)),this.next(n)}plan(t,e){let i=this.w,n=i.player.p,s=[],a=(d,f,u,g,y)=>{let p=Math.hypot(d-n.x,f-n.z),m=Math.atan2(d-n.x,-(f-n.z))*Hi,v=Xl((m-t)/Hi)*Hi;if(p<9||p>1100||Math.abs(v)>75)return;let b=n.y+1.2;for(let M=1;M<24;M++){let S=M/24,_=n.x+(d-n.x)*S,x=n.z+(f-n.z)*S;if(i.land.heightAt(_,x)+(p>60&&S>.12&&S<.93?i.land.coverAt(_,x)[0]*.75:0)>b+(u-b)*S)return}s.push({az:m,el:Math.atan2(u-b,p)*Hi,z:y??Math.min(1,.45+p/500),kind:g})};for(let d of Si)a(d.x,d.z,d.y+.5,"pond",.5);a(di.x,di.z,di.y+3,"house"),a(ji.x,ji.z,i.land.heightAt(ji.x,ji.z)+1,"rocks");for(let[d,f]of Qi)a(d,f,i.land.heightAt(d,f)+3,"house");for(let d of i.animals.cattle.all)a(d.x,d.z,d.y!==void 0?d.y+1:i.land.heightAt(d.x,d.z)+1,"cow",.75);{let d=0;i.forest.near(n.x,n.z,90,(f,u)=>{f.sp<=3&&u>24&&d++<60&&Math.random()<.2&&a(f.x,f.z,f.y+13*f.s,"tree",.6)})}let o=[],l=0,c=Math.random()<.5?1:-1,h="";for(;l<e;){let d=In(22,40),f=In(18,28);o.push({az:t+c*d,el:In(-3,2),z:0,t:f}),l+=f,c=-c;let u=s.filter(g=>g.kind!==h);if(u.length&&l<e){let g=u[Math.random()*u.length|0];h=g.kind,o.push({...g,t:In(7,10)},{...g,az:g.az+In(-2.5,2.5),t:In(7,13)}),l+=o.at(-1).t+o.at(-2).t}else l<e&&Math.random()<.5&&(o.push({az:t+c*12,el:In(12,20),z:.15,t:14}),l+=14)}return o.push({az:t,el:-2,z:0,t:6}),o}next(t){let e=this.w.player;this.shot=this.shots.shift(),this.s0={az:-e.ty*Hi,el:e.tp*Hi},this.st_=0,this.shot&&(this.w.lean=this.shot.z)}get resting(){return this.on&&this.st!=="walk"}skip(){return this.resting?(this.w.player.seat=null,this.w.lean=0,this.i=(this.i+1)%this.list.length,this.go(),!0):!1}update(t){if(!this.on)return;let e=this.w,i=e.player,n=performance.now()-(i.turned||-1e9)>3500;i.soft=Math.max(i.soft||0,.2),this.t+=t;let s=(_,x,w)=>{if(!n)return;let E=1-Math.exp(-t*w);i.ty+=Xl(_-i.ty)*E,i.tp+=(x-i.tp)*E};if(this.st==="stay"){let _=this.shot;if(!_){i.seat=null,this.i=(this.i+1)%this.list.length,this.go();return}if(this.st_+=t,!n){this.s0={az:-i.ty*Hi,el:i.tp*Hi},e.lean=0,this.st_=Math.min(this.st_,.01);return}let x=vy(Math.min(1,this.st_/_.t)),w=this.s0.az+Xl((_.az-this.s0.az)/Hi)*Hi*x;e.lean=_.z,i.ty=-w/Hi,i.tp=(this.s0.el+(_.el-this.s0.el)*x)/Hi,this.st_>=_.t&&this.next();return}let a=this.path,o=this.list[this.i],l=i.p,c;if(this.st==="walk"){for(;this.k<a.length-1&&Math.hypot(a[this.k].x-l.x,a[this.k].z-l.z)<2.6;)this.k++;if(c=a[this.k],this.k>=a.length-1&&Math.hypot(c.x-l.x,c.z-l.z)<1.6){if(!o.bench)return this.arrive();this.st="reach"}}if(this.st==="reach"&&(c={x:o.bench.x,z:o.bench.z},Math.hypot(o.bench.bx-l.x,o.bench.bz-l.z)<1.9))return this.arrive();let h=c.x-l.x,d=c.z-l.z,f=Math.hypot(h,d)||1;h/=f,d/=f;for(let _ of e.animals.cattle.all){let x=l.x-_.x,w=l.z-_.z,E=Math.hypot(x,w);if(E<4.5&&x*h+w*d<.5){let T=x*d-w*h>0?1:-1,N=(1-E/4.5)*2.4;h+=d*T*N,d-=h*T*N}}if(i.v.length()<.3&&this.t>2?this.lost+=t:this.lost=Math.max(0,this.lost-t*.4),this.lost>1.2){let _=Math.floor(this.lost/2)%2?1:-1;[h,d]=[h*.3+d*_,d*.3-h*_]}if(this.lost>9){if(this.lost=0,this.st==="reach")return this.arrive();this.k=Math.min(a.length-1,this.k+3)}let u=i.keys.ShiftLeft||i.keys.ShiftRight,g=(u?4.6:this.pace)*(.93+.07*Math.sin(this.t*.3));i.auto={x:l.x+h*3,z:l.z+d*3,sp:g};let y=a[Math.min(a.length-1,this.k+4)],p=this.st==="reach"?c:y,m=this.t+this.sway,v=Math.atan2(-(p.x-l.x),-(p.z-l.z))+.2*Math.sin(m*.19)+.11*Math.sin(m*.43+1),b=e.land.heightAt(l.x+h*9,l.z+d*9)-l.y,M=Math.atan2(b,9)*.75-.05+.05*Math.sin(m*.27+2),S=e.dog;if(S){let _=Math.atan2(-(S.x-l.x),-(S.z-l.z)),x=Math.hypot(S.x-l.x,S.z-l.z);Math.sin(m*.17)>.72&&x<16&&x>2&&Math.abs(Xl(_-v))<1.1&&(v=_,M=Math.atan2(S.y+.5-l.y-1.6,x))}s(v,M,u?1.5:.85)}};import{t as Kl,put as Zh}from"./lang.js";var Zl=[["screen",0],["3:2",1.5],["4:5",.8],["1:1",1],["16:9",16/9],["wide",2.39],["2:3",2/3],["9:16",9/16]],nr=57.29578,$n=(r,t,e)=>Math.max(t,Math.min(e,r)),yy=r=>12/Math.tan(r/2/nr),_y=r=>2*Math.atan(12/r)*nr,$l=class{constructor(t,e,i){Object.assign(this,{w:t,api:i}),this.on=!1,this.k={};let n=t.canvas;this.focusAt=null;let s=(h,d,f,u,g,y)=>{let p=e("input",{type:"range",min:d,max:f,step:"any","aria-label":h}),m=e("output"),v=()=>{p.value=u(),m.textContent=y()};return p.addEventListener("input",()=>{g(+p.value),v()}),p.addEventListener("change",()=>p.blur()),(this.sync||=[]).push(v),e("label",{},e("span",{},h),m,p)},a=(h,d,f)=>e("button",{type:"button",...f?{id:f}:{},onclick:u=>{u.stopPropagation(),d(),u.currentTarget.blur()}},h);this.format=a("",()=>this.next()),this.saveB=a("save picture",()=>this.save(),"serra-save"),this.note=e("p"),this.frame=e("div",{id:"serra-frame"}),this.ring=e("div",{id:"serra-focus"}),this.box=e("div",{id:"serra-pic"},e("div",{},s("lens",0,1,()=>Math.log(this.mm/16)/Math.log(300/16),h=>{this.mm=16*(300/16)**h,this.lens()},()=>Math.round(this.mm)+" mm"),s("tilt",-30,30,()=>this.roll,h=>{this.roll=Math.abs(h)<.7?0:h},()=>Math.round(this.roll)+"\xB0"),s("light",-2,2,()=>this.ev,h=>{this.ev=Math.abs(h)<.06?0:h,t.bias=2**this.ev},()=>(this.ev>0?"+":"")+this.ev.toFixed(1)),s("soft focus",0,1,()=>this.blur,h=>{this.blur=h<.02?0:h,this.lensOn()},()=>this.blur?this.far():Kl("off"))),e("div",{},this.format,e("span",{class:"pair"},i.holder("\u2039","time",-1,"earlier",""),"hour",i.holder("\u203A","time",1,"later","")),e("span",{class:"pair"},i.holder("\u2039","sky",-1,"clear up",""),"weather",i.holder("\u203A","sky",1,"cloud over","")),a("hide [H]",()=>this.hide()),this.saveB,a("done [P]",()=>this.toggle(!1))),this.note),document.body.append(this.frame,this.ring,this.box);let o=new Map,l=0;n.addEventListener("pointerdown",h=>{if(this.on){o.set(h.pointerId,[h.clientX,h.clientY]),l=0;try{n.setPointerCapture(h.pointerId)}catch{}}}),n.addEventListener("pointermove",h=>{let d=o.get(h.pointerId);if(!this.on||!d)return;let f=h.clientX-d[0],u=h.clientY-d[1],g=t.cam.fov/innerHeight/nr;if(o.size>1){let y=[...o.entries()].find(([v])=>v!==h.pointerId)[1],p=Math.hypot(d[0]-y[0],d[1]-y[1]),m=Math.hypot(h.clientX-y[0],h.clientY-y[1]);this.mm=$n(this.mm*m/Math.max(20,p),16,300),this.lens(),this.show()}else this.yaw+=f*g,this.pitch=$n(this.pitch+u*g,-1.5,1.5);l+=Math.abs(f)+Math.abs(u),d[0]=h.clientX,d[1]=h.clientY});let c=h=>{!o.delete(h.pointerId)||!this.on||o.size||h.type==="pointerup"&&l<6&&(this.hidden?this.hide():this.focusOn(h.clientX,h.clientY))};n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c),addEventListener("wheel",h=>{this.on&&(this.mm=$n(this.mm*Math.exp(-$n(h.deltaY,-120,120)*.0016),16,300),this.lens(),this.show())},{passive:!0}),addEventListener("keyup",h=>{this.k[h.code]=0}),addEventListener("blur",()=>{this.k={}}),addEventListener("resize",()=>{this.on&&(this.lens(),this.cut())})}far(){let t=this.focus;return t>900?Kl("far"):t<10?t.toFixed(1)+" m":Math.round(t)+" m"}show(){for(let t of this.sync)t();this.format.textContent=Kl("format")+" "+Kl(Zl[this.f][0])}toggle(t=!this.on){if(t===this.on)return;let e=this.w,i=e.cam;if(this.on=t,this.k={},document.documentElement.classList.toggle("serra-picture",t),t){let n=e.cam.fov;Object.assign(this,{mm:$n(yy(n),16,300),roll:0,ev:0,blur:0,focus:12,f:0,hidden:!1,before:{free:e.free,fly:e.fly,on:e.player.on},yaw:i.rotation.y,pitch:i.rotation.x}),i.rotation.reorder("YXZ"),this.yaw=i.rotation.y,this.pitch=i.rotation.x,this.home=i.position.clone(),e.zoomed=!1,e.still=e.free=!0,e.player.on=!1,e.player.keys={},e.fly=s=>this.move(s),Zh(this.note,this.touch?"drag to look \xB7 pinch for the lens \xB7 tap to focus":"drag to look \xB7 W A S D, space and C to move \xB7 Q E tilt \xB7 wheel for the lens \xB7 click to focus \xB7 Enter saves"),this.box.hidden=!1,this.lens(),this.cut(),this.show()}else e.still=!1,e.bias=1,e.lens=null,e.free=this.before.free,e.fly=this.before.fly,e.player.on=this.before.on,e.picFov=0,e.z=0,e.resize(),e.free&&this.api.aim(this.yaw,this.pitch),this.frame.className="",this.ring.className="";this.api.change(t)}lens(){let t=this.w;t.z=0,t.cam.fov=_y(this.mm),t.cam.updateProjectionMatrix(),t.picFov=t.cam.fov}lensOn(){this.w.lens=this.blur?{blur:this.blur*Math.sqrt(this.mm/35),focus:this.focus}:null}focusOn(t,e){this.focus=$n(this.w.post.distance(t/innerWidth,1-e/innerHeight),.3,5e3),this.blur||(this.blur=.45),this.lensOn(),this.show(),this.ring.style.cssText=`left:${t}px;top:${e}px`,this.ring.className="",this.ring.offsetWidth,this.ring.className="show"}cut(){let t=Zl[this.f][1],e=innerWidth,i=innerHeight,n=e/i,s=t&&t<n?i*t:e,a=t?t<n?i:e/t:i;this.size=[s,a],this.frame.style.cssText=`width:${s}px;height:${a}px`,this.frame.className=t?"show":""}next(t=1){this.f=(this.f+t+Zl.length)%Zl.length,this.cut(),this.show()}hide(){this.hidden=!this.hidden,this.box.hidden=this.hidden}move(t){let e=this.k,i=this.w.cam,n=this.w.land,s=i.position,a=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),o=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),l=(e.Space?1:0)-(e.KeyC||e.ControlLeft||e.ControlRight?1:0),c=this.v||=[0,0,0],h=e.ShiftLeft||e.ShiftRight?14:2.6,d=Math.cos(this.yaw),f=Math.sin(this.yaw),u=1-Math.exp(-t*7);[(-f*a+d*o)*h,l*h*.7+Math.sin(this.pitch)*a*h,(-d*a-f*o)*h].forEach((v,b)=>{c[b]+=(v-c[b])*u}),s.x+=c[0]*t,s.y+=c[1]*t,s.z+=c[2]*t;let y=this.home,p=Math.hypot(s.x-y.x,s.z-y.z);p>120&&(s.x=y.x+(s.x-y.x)*120/p,s.z=y.z+(s.z-y.z)*120/p),s.y=$n(s.y,n.heightAt(s.x,s.z)+.18,n.heightAt(s.x,s.z)+90);let m=(e.KeyE?1:0)-(e.KeyQ?1:0);m&&(this.roll=$n(this.roll+m*t*14,-30,30),this.show()),i.rotation.set(this.pitch,this.yaw,-this.roll/nr,"YXZ"),i.fov!==this.w.picFov&&(i.fov=this.w.picFov,i.updateProjectionMatrix())}key(t){if(!this.on)return!1;if(/^(Space|Arrow|Control)/.test(t.code)&&t.preventDefault(),t.metaKey||t.altKey||t.ctrlKey&&!/^(Control|Space|Arrow|Shift|Key[WASDQE]$)/.test(t.code)||(t.ctrlKey&&t.preventDefault(),this.k[t.code]=1,t.repeat))return!0;if(t.code==="KeyP"||t.code==="Escape")this.toggle(!1);else if(t.code==="KeyH")this.hide();else if(t.code==="Enter")t.preventDefault(),this.save();else if(t.code==="KeyR")this.next(t.shiftKey?-1:1);else return/^(Key|Arrow|Space|Shift|Control)/.test(t.code)&&t.code!=="KeyM";return!0}async save(){if(this.busy)return;this.busy=!0;let t=this.w,[e,i]=this.size,n=t.r.getContext(),s=Math.min(t.q.samples?3200:2048,n.getParameter(n.MAX_RENDERBUFFER_SIZE)),a=s/Math.max(e,i),o=Math.round(e*a),l=Math.round(i*a),c=t.picFov,h=null;try{t.resize(o,l,!0),t.picFov=t.cam.fov=2*Math.atan(Math.tan(c/2/nr)*i/innerHeight)*nr,t.cam.updateProjectionMatrix(),t.step(0),t.step(0),h=await new Promise(d=>t.canvas.toBlob(d,"image/jpeg",.95))}catch(d){console.info("serra: could not save",d)}if(t.resize(),t.picFov=c,this.lens(),t.step(0),h){let d=URL.createObjectURL(h),f=document.createElement("a");f.href=d,f.download=`serra-${t.time||"picture"}-${new Date().toISOString().slice(0,19).replace(/[T:]/g,"-")}.jpg`,document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(d),2e4)}Zh(this.saveB,h?"saved":"could not save"),setTimeout(()=>{Zh(this.saveB,"save picture")},1800),this.busy=!1,this.last=[o,l,h?.size]}};import{put as My,lang as by,flags as Sy,apply as wy}from"./lang.js";var Ey=[["Walking",["W A S D","walk (arrow keys too)"],["mouse","look around"],["shift","hurry"],["right button","hold to look closer"],["E","interact"],["M","sound on and off"],["esc","free the mouse, this menu"]],["Time and weather",["1 / 2","tap: earlier or later. Hold: the hours run until you let go"],["3 / 4","tap: change the weather. Hold: slowly clear up or cloud over"]],["Auto walk",["G","start and stop. Any step takes over"],["space","continue to next view"],["shift","hold to walk faster"]],["Free camera",["F","start, and land right below"],["W A S D","fly where you look"],["space","up"],["C or ctrl","down"],["shift","faster"],["wheel","set the speed"]],["Picture mode",["P","start and stop. Time stands still"],["drag","look"],["W A S D","move"],["space","up"],["C or ctrl","down"],["Q / E","tilt"],["wheel","lens"],["click","focus there"],["R","format"],["H","hide the controls"],["enter","save the picture"]],["Behind the scenes",[";","map and sliders"]]],Ty=[["Walking",["left thumb","walk"],["right thumb","look around"],["the button that appears","sit down, pet Urso, pick up and throw a stick"]],["Time and weather",["\u2039 and \u203A","tap for the next, hold to let it run"]],["Modes",["auto walk","move the left thumb to take over"],["picture","time stands still. Drag to look, pinch for the lens, tap to focus"]]];function Ay(r,t,e){let i=(u,g,y,p)=>r("button",{type:"button","aria-label":g,class:p,onclick:m=>{m.stopPropagation(),y()}},u),n=r("img",{alt:""}),s=r("output"),a=t.length,o=u=>{e=(e+u+a)%a,n.src=t[e].href,n.alt=t[e].firstElementChild.alt,s.textContent=`${e+1} / ${a}`;for(let g of[1,-1])new Image().src=t[(e+g+a)%a].href},l=()=>{removeEventListener("keydown",c,!0),f.remove(),t[e].focus({preventScroll:!0})},c=u=>{if(!(u.metaKey||u.altKey||u.ctrlKey)){if(u.key==="Tab"){u.preventDefault();let g=[...f.querySelectorAll("button")];g[(g.indexOf(document.activeElement)+(u.shiftKey?-1:1)+g.length)%g.length].focus()}else u.key==="ArrowRight"?o(1):u.key==="ArrowLeft"?o(-1):u.key==="Escape"&&(u.preventDefault(),l());u.stopImmediatePropagation()}},h=null,d=!1,f=r("div",{id:"serra-gallery",role:"dialog","aria-modal":"true","aria-label":"pictures",onclick:u=>{d?d=!1:u.target===n?o(1):l()},onpointerdown:u=>{h=u.clientX,d=!1},onpointerup:u=>{let g=h===null?0:u.clientX-h;h=null,Math.abs(g)>45&&(d=!0,o(g<0?1:-1))}},n,i("\u2039","previous picture",()=>o(-1),"prev"),i("\u203A","next picture",()=>o(1),"next"),i("\xD7","close",l,"close"),s);n.draggable=!1,addEventListener("keydown",c,!0),document.body.append(f),o(0),f.querySelector(".next").focus({preventScroll:!0})}var Jl=class{constructor(t,e,i,n){Object.assign(this,{el:t,api:n,page:"",open:!1});let s=(o,l)=>t("a",{href:l},o),a=(o,l)=>t("button",{type:"button",onclick:c=>{c.stopPropagation(),l()}},o);this.text={about:()=>{let o=document.getElementById("about")?.content.cloneNode(!0);return o?wy(o):""},controls:()=>t("div",{},...(i?Ty:Ey).map(([o,...l])=>t("section",{},t("h3",{},o),t("dl",{},...l.flatMap(([c,h])=>[t("dt",{},c),t("dd",{},h)]))))),credits:()=>{let o=t("pre",{},"one moment\u2026"),l=by()==="pt"?"CREDITS.pt.txt":"CREDITS.txt",c=this.cr||={};return(c[l]||=fetch(e+l).then(h=>h.ok?h.text():Promise.reject())).then(h=>o.replaceChildren(...h.split(/(https?:\/\/\S+)/).map((d,f)=>f%2?t("a",{href:d,target:"_blank",rel:"noopener"},d):d)),()=>{c[l]=null,o.replaceChildren(t("a",{href:e+l},"credits"))}),o}},this.items=t("nav",{},this.first=a(i?"keep walking":"[esc] keep walking",()=>n.resume()),...["about","controls","credits"].map(o=>{let l=a(o,()=>this.go(o));return l.dataset.k=o,l}),s("sounds for sleeping",e+"sleep/"),Sy(t("span"))),this.body=t("div",{class:"body",tabindex:"-1"}),this.back=a("\u2039 back",()=>this.go("")),this.box=t("div",{id:"serra-menu",role:"dialog","aria-label":"menu",hidden:""},this.items,t("div",{class:"page"},this.back,this.title=t("h2"),this.body)),document.body.append(this.box)}go(t){let e=this.page;if(this.page=t,this.box.classList.toggle("reading",!!t),this.api.page?.(t),t){My(this.title,t),this.body.replaceChildren(this.text[t]());let i=[...this.body.querySelectorAll(".pics a")];i.forEach((n,s)=>n.addEventListener("click",a=>{a.metaKey||a.ctrlKey||a.shiftKey||(a.preventDefault(),Ay(this.el,i,s))})),this.body.scrollTop=0,this.body.focus({preventScroll:!0})}else([...this.items.children].find(i=>i.dataset.k&&i.dataset.k===e)||this.first).focus({preventScroll:!0})}show(t){t!==this.open&&(this.open=t,this.box.hidden=!t,t?(this.page="",this.go("")):this.box.contains(document.activeElement)&&document.activeElement.blur())}up(){return this.page?(this.go(""),!0):!1}};import{t as Ry,word as la,put as _p,label as Cy,lang as Py,apply as Iy}from"./lang.js";var Mp=new URL(".",import.meta.url).href,Ly=/serra-debug/.test(location.hash),Ny=`#serra{position:fixed;inset:0;width:100%;height:100%;opacity:0;visibility:hidden;transition:opacity 2.6s ease,visibility 0s 2.6s;z-index:10;background:var(--bg);cursor:grab;touch-action:none}
.serra-on #serra{opacity:1;visibility:visible;transition:opacity 2.6s ease}.serra-on{overflow:hidden}#content{transition:opacity 1.2s}.serra-on #content{opacity:0;pointer-events:none}
#serra-ui{position:fixed;inset:0;z-index:11;pointer-events:none;opacity:0;visibility:hidden;font:400 14px/1.5 var(--font);color:var(--ink);transition:opacity 1.2s}.serra-on #serra-ui{visibility:visible}#serra-ui.show{opacity:1}
#serra-ui .bar{position:absolute;left:0;right:0;bottom:0;padding:70px 24px 26px;text-align:center;background:linear-gradient(transparent,rgba(8,10,14,.55))}#serra-ui .modes{position:absolute;right:0;top:0;padding:18px 18px 60px 90px;text-align:right;background:radial-gradient(ellipse at top right,rgba(8,10,14,.5),transparent 70%)}#serra-ui.show :is(.bar,.modes){pointer-events:auto}#serra-opening{position:fixed;z-index:11;left:0;right:0;top:17%;padding:0 20px;text-align:center;text-wrap:balance;pointer-events:none;font:400 var(--text)/1.6 var(--font);color:var(--ink);text-shadow:0 0 3px rgba(8,10,14,.55),0 1px 18px rgba(8,10,14,.8);opacity:0;transition:opacity 1.3s}#serra-opening.show{opacity:1}#serra-opening p{margin:0}#serra-opening p+p{font-size:14px;opacity:.8}#serra-ui button{font:inherit;color:var(--ink);background:none;border:0;border-bottom:1px solid transparent;padding:6px 4px;margin:0 clamp(5px,1.6vw,13px);cursor:pointer;opacity:.72}#serra-ui button:hover,#serra-ui button:focus-visible{opacity:1}#serra-ui button[aria-pressed=true]{opacity:1;border-color:var(--ink)}.serra-auto #serra{cursor:none}
#serra-tip{position:fixed;z-index:11;left:50%;top:62%;transform:translateX(-50%);font:400 14px/1.5 var(--font);color:var(--ink);background:var(--panel);border:0;border-radius:4px;padding:6px 12px;opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s;cursor:pointer}.serra-on #serra-tip.show{opacity:1;visibility:visible;transition:opacity .4s}#serra-menu{position:fixed;z-index:12;left:50%;top:44%;transform:translate(-50%,-50%);width:min(620px,calc(100vw - 28px));box-sizing:border-box;padding:20px 26px;background:var(--panel);border-radius:4px;color:var(--ink);font:400 14px/1.5 var(--font)}#serra-menu[hidden],html:not(.serra-on) #serra-menu{display:none}#serra-menu:not(.reading){width:auto;min-width:250px}#serra-menu nav{display:grid;justify-items:center}#serra-menu .page{display:none}#serra-menu.reading{top:50%}#serra-menu.reading nav{display:none}#serra-menu.reading .page{display:block}#serra-menu button,#serra-menu nav a{margin:0;font:inherit;color:var(--ink);background:none;border:0;padding:7px 12px;cursor:pointer;opacity:.78;text-decoration:none}#serra-menu button:hover,#serra-menu button:focus-visible,#serra-menu nav a:hover,#serra-menu nav a:focus-visible{opacity:1;color:var(--ink);background:none;outline:0;text-decoration:underline;text-underline-offset:5px}#serra-menu .page>button{padding:0;float:right}#serra-menu h2{font:inherit;font-weight:700;margin:0 0 12px}#serra-menu h3{font:inherit;opacity:.6;margin:16px 0 4px}#serra-menu .body{max-height:min(68vh,620px);overflow:auto;outline:0;scrollbar-width:thin;scrollbar-color:#fff5 transparent}#serra-menu .body p{margin:0 0 14px}#serra-menu dl{display:grid;grid-template-columns:minmax(90px,170px) 1fr;gap:3px 16px;margin:0}#serra-menu dd{margin:0;opacity:.82}#serra-menu pre{font:inherit;font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}#serra-menu .pics{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:4px 0 6px}#serra-menu .pics a{display:block;padding:0;background:none;border-radius:4px;overflow:hidden}#serra-menu .pics a:focus-visible{outline:2px solid var(--go);outline-offset:2px}#serra-menu .pics img{display:block;width:100%;height:auto;transition:opacity .2s;opacity:.9}#serra-menu .pics a:hover img{opacity:1}@media (max-width:520px){#serra-menu .pics{grid-template-columns:repeat(3,1fr)}}#serra-gallery{position:fixed;inset:0;z-index:20;display:grid;place-items:center;background:rgba(6,8,11,.93);color:var(--ink);font:400 14px/1.5 var(--font);touch-action:none;user-select:none;-webkit-user-select:none}#serra-gallery img{max-width:calc(100vw - 120px);max-height:calc(100vh - 72px);max-height:calc(100dvh - 72px);cursor:pointer}#serra-gallery button{position:absolute;font:inherit;font-size:30px;line-height:1;color:var(--ink);background:none;border:0;opacity:.7;cursor:pointer;padding:22px 20px}#serra-gallery button:hover,#serra-gallery button:focus-visible{opacity:1}#serra-gallery .prev{left:0;top:50%;transform:translateY(-50%)}#serra-gallery .next{right:0;top:50%;transform:translateY(-50%)}#serra-gallery .close{right:0;top:0;padding:14px 20px}#serra-gallery output{pointer-events:none;position:absolute;bottom:8px;left:0;right:0;text-align:center;opacity:.7}@media (max-width:640px){#serra-gallery img{max-width:100vw;max-height:calc(100dvh - 150px)}#serra-gallery .prev,#serra-gallery .next{top:auto;bottom:0;transform:none}#serra-gallery output{bottom:24px}}#serra-ui .key{opacity:.5;margin:0 2px;touch-action:none;user-select:none;-webkit-user-select:none}@media (max-width:520px){#serra-ui button{margin:0 2px}#serra-menu dl{grid-template-columns:120px 1fr}}#serra-pic,#serra-frame,#serra-focus{display:none;font:400 14px/1.5 var(--font);color:var(--ink)}.serra-picture #serra{cursor:crosshair}.serra-picture #serra-pic:not([hidden]){display:block;position:fixed;z-index:13;left:50%;bottom:16px;transform:translateX(-50%);width:min(860px,calc(100vw - 24px));box-sizing:border-box;padding:12px 16px;background:var(--panel);border-radius:4px;text-align:center}#serra-pic>div:first-child{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:4px 22px}#serra-pic label{display:grid;grid-template-columns:auto 1fr;text-align:left;column-gap:8px}#serra-pic output{text-align:right;opacity:.75}#serra-pic input{grid-column:1/-1;width:100%;margin:2px 0 6px;accent-color:var(--go)}#serra-pic button{font:inherit;color:var(--ink);background:none;border:0;padding:6px 9px;cursor:pointer;opacity:.8}#serra-pic button:hover,#serra-pic button:focus-visible{opacity:1}#serra-pic #serra-save{background:var(--key);opacity:1}@media (hover:hover){:is(#serra-pic #serra-save,#serra-tune button):hover{color:var(--bg);background:var(--go)}}#serra-pic p{margin:6px 0 0;opacity:.6;font-size:12px}.serra-picture #serra-frame.show{display:block;position:fixed;z-index:12;left:50%;top:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 200vmax rgba(6,8,11,.78);pointer-events:none}.serra-picture #serra-focus.show{display:block;position:fixed;z-index:12;width:44px;height:44px;margin:-23px 0 0 -23px;border:1px solid var(--ink);border-radius:50%;pointer-events:none;opacity:0;animation:serra-focus 1.1s}@keyframes serra-focus{0%{opacity:0;transform:scale(1.7)}25%{opacity:.9;transform:scale(1)}70%{opacity:.9}100%{opacity:0}}#serra-dev{position:fixed;z-index:12;top:58px;right:14px;width:360px;font:12px/1.45 var(--font);color:var(--ink)}#serra-tune{position:fixed;z-index:12;top:14px;left:14px;width:310px;max-height:calc(100vh - 28px);overflow:auto;box-sizing:border-box;padding:10px 12px;background:var(--panel);border-radius:4px;font:12px/1.45 var(--font);color:var(--ink)}#serra-tune label{display:grid;white-space:nowrap;grid-template-columns:112px 1fr 38px;gap:8px;align-items:center;height:21px}#serra-tune input{width:100%;margin:0;accent-color:var(--go)}#serra-tune output{text-align:right;opacity:.75}#serra-tune b{display:block;margin:8px 0 2px;font-weight:400;opacity:.6}#serra-tune button{font:inherit;color:var(--ink);background:var(--key);border:0;padding:4px 9px;margin:10px 8px 0 0;cursor:pointer}#serra-dev[hidden],#serra-tune[hidden],html:not(.serra-on) :is(#serra-dev,#serra-tune){display:none}#serra-map{display:block;width:360px;height:360px;border:1px solid #fff6;border-radius:4px;cursor:crosshair}#serra-dev pre{font:inherit;margin:6px 0 0;padding:8px 10px;background:var(--panel);border-radius:4px;white-space:pre-wrap}@media (pointer:coarse){#serra-ui.show :is(.bar,.modes){pointer-events:none}#serra-ui.show :is(.bar,.modes) button{pointer-events:auto}}#serra-ui .thumb{position:absolute;bottom:22px;width:104px;white-space:nowrap;text-align:center;font-size:12px;text-shadow:0 0 3px rgba(8,10,14,.8);opacity:.75;transition:opacity .8s 1.5s}#serra-ui .thumb.off{opacity:0;transition:opacity .25s}#serra-ui .thumb.move{left:10px}#serra-ui .thumb.look{right:10px}#serra-ui .thumb i{display:block;position:relative;width:76px;height:76px;margin:0 auto 5px;box-sizing:border-box;border:1px solid var(--ink);border-radius:50%;background:rgba(8,10,14,.28)}#serra-ui .thumb i::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;background:var(--ink);opacity:.8;animation:serra-push 3.6s ease-in-out infinite}#serra-ui .thumb.look i::after{animation-name:serra-turn}@keyframes serra-push{0%,25%,100%{transform:none}50%,75%{transform:translateY(-15px)}}@keyframes serra-turn{0%,100%{transform:none}30%{transform:translateX(-15px)}70%{transform:translateX(15px)}}@media (max-width:700px){#serra-ui .thumb{bottom:128px}#serra-ui .bar{padding-left:6px;padding-right:6px}}@media (max-width:374px){#serra-ui .bar button{padding:6px 2px;margin:0 1px}#serra-ui .bar .key{margin:0}}@media (prefers-reduced-motion:reduce){#serra-ui .thumb i::after{animation:none}#serra,.serra-on #serra{transition-duration:.01s}}`,Ve=(r,t={},...e)=>{let i=document.createElement(r);for(let n in t)n.startsWith("on")?i.addEventListener(n.slice(2),t[n]):n==="aria-label"?Cy(i,t[n]):i.setAttribute(n,t[n]);return i.append(...e.map(la)),i},Te=matchMedia("(pointer: coarse)").matches,au=matchMedia("(prefers-reduced-motion: reduce)").matches,bp=document.documentElement,Rt,sn,Ne,Ye,wi,gi=!1,tu=0,jl=0,Ge=0,ou=!1,eu=0;function mp(){document.head.append(Ve("style",{},Ny));let r=document.getElementById("start")||document.body,t=Ve("p",{id:"serra-hint","aria-live":"polite"});if(r.replaceChildren(t),navigator.connection?.saveData){t.append(Ve("button",{type:"button",class:"key",onclick:()=>gp(t)},"load the walk (4 MB)"));return}gp(t)}async function gp(r){let t=document.createTextNode("");r.replaceChildren(t);let e=Ve("canvas",{id:"serra","aria-label":"A walk through the hills of Serra Catarinense, Brazil"});document.body.append(e);let i=-1;try{Rt=new Wl(e,Mp,/[?&]low\b/.test(location.search)||Te?"low":"high"),await Rt.load(n=>{let s=Math.floor(n*100);s!==i&&(t.data=Ry("the fog is lifting\u2026 ")+(i=s)+"%")})}catch(n){console.info("serra: not available here \u2013",n),e.remove(),_p(r,Ap);return}ou=!0,Ne=new Yl(Rt),r.replaceChildren(Te?"":la("press "),Ve("button",{type:"button",class:"key",onclick:ru},Te?"take a walk":"space"),Te?"":la(" to start walking")),Uy(),Te||(sn=new ql(Rt,{active:()=>gi&&!Ge&&!Ye?.on&&!wi?.open,free:n=>{!Ye.on&&gi&&xi(n?9:4)}})),Ly&&(window.__serra={world:Rt,dev:sn,enter:ru,auto:Ne,pic:Ye,menu:wi,hold:lu,release:oa})}var Sp=[],iu,Jn,nu,su,tc,aa,rr="",xp=0,Dy={up:"stand up",sit:"sit down",pet:"pet Urso",take:"pick up the stick",throw:"throw it",next:"continue to next view",look:"click to look around"};function zy(r){let t=Rt.player,e=Rt.fetch,i="";if(gi&&!Ge&&!Rt.free&&!Ye.on&&!wi.open){if(Ne.on)i=Ne.st==="stay"?"next":"";else if(e.st==="hand")i="throw";else if(!t.petting){let n=e.reach();i=Rt.canPet&&t.v.length()<1.2&&!(n&&n.m<Rt.petM)?"pet":n?"take":t.seat?"up":t.bench()?"sit":""}!i&&!Te&&!Ne.on&&!document.pointerLockElement&&(i="look")}i!==rr&&(rr=i,xp=r,i&&aa.replaceChildren(la(Te?"":i==="throw"&&document.pointerLockElement?"[click] ":i==="next"?"[space] ":i==="look"?"":"[E] "),la(Dy[i]))),aa.className=i&&(Te||!["up","next","look"].includes(i)||r-xp<3500)?"show":""}var vp=()=>{if(rr==="look")return or();let r=Rt.player,t=Rt.fetch;if(Ne.on){rr==="next"&&Ne.skip();return}if(t.st==="hand")t.throw();else if(rr==="pet"&&Rt.canPet)Rt.pet();else{if(rr==="take"&&t.take())return;r.petting||r.sit()}},ar=[["clear","clear"],["some","some clouds"],["overcast","overcast"]];function wp(r){Ge||r===Rt.atmo.weather||(Rt.setWeather(r,au?2:7),!Ye.on&&(document.pointerLockElement||Te)&&xi(Te&&!Ne.on?1e6:4))}var $h=null;function sr(r=!Ne.on){if(!(Ge||r===Ne.on)){if(r)Ne.start(),xi(6),navigator.wakeLock?.request("screen").then(t=>{Ne.on?$h=t:t.release()}).catch(()=>{});else if(Ne.stop(),$h?.release(),$h=null,gi){let t=!Te&&!document.pointerLockElement;xi(Te||t?1e6:4)}tc.setAttribute("aria-pressed",Ne.on),bp.classList.toggle("serra-auto",Ne.on)}}var Ri=null,ca={time:{tap:r=>ky(r),run:r=>Rt.scrub(r)},sky:{tap:r=>Oy(r),run:r=>Rt.atmo.nudge(r)}};function lu(r,t){if(Ge||!gi)return;oa();let e=Ri={axis:r,d:t,on:!1};e.t=setTimeout(()=>{e.on=!0,ca[r].run(t),!Ye.on&&!wi.open&&xi(1e6)},260)}function oa(){let r=Ri;if(r){if(Ri=null,clearTimeout(r.t),!r.on)return ca[r.axis].tap(r.d);ca[r.axis].run(0),Ye.on||xi(document.pointerLockElement?3:1e6)}}var Jh=(r,t,e,i,n="key")=>Ve("button",{type:"button",class:n,"aria-label":i,onpointerdown:s=>{s.button||(s.stopPropagation(),lu(t,e))},oncontextmenu:s=>s.preventDefault(),onclick:s=>{s.stopPropagation(),s.detail?s.currentTarget.blur():ca[t].tap(e)}},r),yp="";function Fy(){let r=Rt.time+"|"+Rt.atmo.weather;r!==yp&&(yp=r,nu.forEach((e,i)=>e.setAttribute("aria-pressed",bs[i][0]===Rt.time)),su.forEach((e,i)=>e.setAttribute("aria-pressed",ar[i][0]===Rt.atmo.weather)));let t=Ri?.on&&Ri.axis==="time"||Rt.tv;if(t||iu.textContent){let e=ra(Rt.phase);iu.textContent=t?`${e|0}:${String(e%1*60|0).padStart(2,"0")}`:""}}var bs=[["sunrise","sunrise"],["day","3 pm"],["sunset","sunset"],["night","night"]];function Uy(){nu=bs.map(([i,n],s)=>Ve("button",{type:"button","aria-pressed":i===Rt.time,onclick:a=>{a.stopPropagation(),Ep(i)}},n)),su=ar.map(([i,n],s)=>Ve("button",{type:"button","aria-pressed":i===Rt.atmo.weather,onclick:a=>{a.stopPropagation(),wp(i)}},n));let r=(i,n,s,a,o,l="")=>Ve("div",{},Jh(Te?"\u2039":i[0],n,-1,a),...s,Jh(Te?"\u203A":i[1],n,1,o),l);Ye=new $l(Rt,Ve,{holder:Jh,aim:(i,n)=>{sn&&(sn.yaw=i,sn.pitch=n)},change:i=>{Jn.classList.remove("show"),i?document.exitPointerLock?.():gi&&(Te||or(),xi(Te?1e6:4))}}),Ye.touch=Te,tc=Ve("button",{type:"button","aria-pressed":!1,onclick:i=>{i.stopPropagation(),sr(),tc.blur()}},Te?"auto walk":"[G] auto walk");let t=Te?"":Ve("button",{type:"button",onclick:i=>{i.stopPropagation(),i.currentTarget.blur(),Ge||(Ne.on&&sr(!1),sn.setFree(!sn.free))}},"[F] free camera"),e=Ve("button",{type:"button",onclick:i=>{i.stopPropagation(),i.currentTarget.blur(),Ge||Ye.toggle(!0)}},Te?"picture":"[P] picture");Jn=Ve("div",{id:"serra-ui"},Ve("div",{class:"bar"},r(["[1]","[2]"],"time",nu,"earlier","later",iu=Ve("output")),r(["[3]","[4]"],"sky",su,"clear up","cloud over")),Ve("div",{class:"modes"},tc,t,e,Ve("button",{type:"button",onclick:i=>{i.stopPropagation(),Ge||(document.exitPointerLock?.(),jh())}},Te?"menu":"[esc] menu"))),Te&&Jn.append(...Sp=[["move","walk"],["look","look around"]].map(([i,n])=>{let s=Ve("div",{class:"thumb "+i},Ve("i"),n);return s.k=i,s})),wi=new Jl(Ve,Mp,Te,{resume:()=>{Ql(),Te||or()},page:i=>Jn.classList.toggle("show",!i)}),document.body.append(Jn),addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey&&!Ye.on||i.altKey)){if(!gi){i.code==="Space"&&!/^(A|INPUT|TEXTAREA|BUTTON)$/.test(i.target.tagName)&&(i.preventDefault(),ru());return}if(!Ye.key(i)&&!(Ge&&(/^(Space|Arrow|Digit)/.test(i.code)&&i.preventDefault(),i.code!=="KeyM"&&i.code!=="Escape")))if(/^Digit[1-4]$/.test(i.code)){if(!i.repeat){let n=i.code.slice(5)-1;lu(n<2?"time":"sky",n%2?1:-1),Ri&&(Ri.key=i.code)}}else if(wi.open)i.code==="Escape"&&performance.now()-Qh>400&&!wi.up()?Ql():/^Key[PGF]$/.test(i.code)&&!i.repeat&&(Ql(),i.code==="KeyP"?Ye.toggle(!0):(or(),i.code==="KeyG"?sr(!0):sn?.setFree(!0)));else if(Ne.on&&i.code==="Space")i.preventDefault(),i.repeat||Ne.skip();else if(i.code==="KeyP"&&!i.repeat)Ye.toggle(!0);else if(i.code==="KeyG"&&!i.repeat)sn?.free&&sn.setFree(!1),sr();else if(Ne.on&&/^(Key[WASDEF]|Arrow)/.test(i.code)){if(sr(!1),i.code==="KeyE"){let n=Rt.fetch;n.st==="hand"?n.throw():n.take()||Rt.player.sit()}}else if(i.code==="KeyE"&&!Rt.free&&!i.repeat)vp();else if(i.code==="KeyM"){let n=Rt.sound;n.vol=n.vol?0:1,n.fade(1,.6),Ge||xi(3)}else i.code==="Escape"&&!document.pointerLockElement&&performance.now()-Qh>400&&jh()}}),addEventListener("keyup",i=>{Ri&&Ri.key===i.code&&oa()});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{Ri&&!Ri.key&&oa()});addEventListener("blur",()=>{Ri&&(Ri.on||=ca[Ri.axis].run(0)||!0,oa())}),document.addEventListener("pointerlockchange",()=>{if(!gi||Ye.on)return;let i=!!document.pointerLockElement;if(i||(Qh=performance.now()),Ge){ec||=i;return}if(Ne.on&&!(i&&wi.open)){ec||=i,i||(Rt.player.keys={},xi(6));return}i?(ec=!0,Ql(),xi(7)):(Rt.player.keys={},jh())}),aa=Ve("button",{type:"button",id:"serra-tip",onclick:i=>{i.stopPropagation(),vp(),aa.blur()}}),document.body.append(aa),Rt.canvas.addEventListener("touchstart",()=>{Ne.on&&xi(5)},{passive:!0}),Rt.canvas.addEventListener("touchmove",()=>{let i=Rt.player.touch;Ne.on&&Math.hypot(i.x,i.y)>.3&&sr(!1)},{passive:!0}),Rt.canvas.addEventListener("contextmenu",i=>i.preventDefault()),Rt.canvas.addEventListener("mousedown",i=>{i.button===2?Rt.zoomed=gi&&!Ge&&!Ye.on:i.button===0&&!Te&&gi&&!Ne.on&&!Ye.on&&document.pointerLockElement&&Rt.fetch.throw()}),addEventListener("mouseup",i=>{i.button===2&&(Rt.zoomed=!1)}),addEventListener("blur",()=>{Rt.zoomed=!1}),addEventListener("mousemove",()=>{Ne?.on&&!document.pointerLockElement&&!Jn.classList.contains("show")&&xi(4)}),Rt.canvas.addEventListener("click",()=>{gi&&!Te&&!Ye.on&&!document.pointerLockElement&&or()}),addEventListener("resize",()=>{ou&&Rt.resize()}),document.addEventListener("visibilitychange",()=>{gi&&Rt.sound.fade(document.hidden?0:1,.5)})}var ec=!1,Qh=-1e9;function jh(){!gi||Ge||Ye.on||wi.open||(Rt.player.on=!1,Rt.player.keys={},Rt.player.touch.x=Rt.player.touch.y=0,Rt.zoomed=!1,xi(1e6),wi.show(!0))}function Ql(){wi.open&&(wi.show(!1),gi&&(Rt.player.on=!Rt.free,Rt.player.keys={},xi(Te?1e6:6)))}var or=()=>{try{Rt.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}};function xi(r){Jn.classList.add("show"),jl=performance.now()+r*1e3}var ky=r=>{let t=bs.findIndex(i=>i[0]===Rt.time),e;if(t>=0)e=bs[(t+r+bs.length)%bs.length][0];else{let i=9;for(let[n]of bs){let s=((Yn[n]-Rt.phase)*r%3+3)%3;s>.01&&s<i&&(i=s,e=n)}}Ep(e,r<0)},Oy=r=>{let t=Rt.atmo.level,e=ar.findIndex(n=>n[0]===Rt.atmo.weather),i=e>=0?e+r:r>0?Math.ceil(t):Math.floor(t);wp(ar[(i+ar.length)%ar.length][0])};function Ep(r,t){r===Rt.time||Ge||(Rt.setTime(r,au?"fade":"pass",t),!Ye.on&&(document.pointerLockElement||Te)&&xi(Te&&!Ne.on?1e6:4))}function By(){let r=document.getElementById("opening")?.content.cloneNode(!0);r&&Iy(r);let t=()=>{!Ye.on&&!wi.open&&!Ne.on&&xi(Te||ec&&!document.pointerLockElement?1e6:10)};if(!r)return setTimeout(t,4500);let e=ra(Rt.phase)+.008,i=r.querySelector("time");if(i){let s=String(e%1*60|0).padStart(2,"0");i.textContent=Py()==="pt"?`${e|0}h${s}`:`${(e+11|0)%12+1}:${s} ${e<12?"am":"pm"}`}let n=Ve("div",{id:"serra-opening"},r);document.body.append(n),setTimeout(()=>n.classList.add("show"),1300),setTimeout(()=>n.classList.remove("show"),6200),setTimeout(()=>{n.remove(),t()},7500)}function ru(){gi||!ou||(gi=!0,Rt.sound.start(),Rt.sound.fade(1,5),Te||or(),bp.classList.add("serra-on"),document.activeElement?.blur?.(),Rt.player.keys={},Ge=au?0:1,By(),Rt.player.on=!Ge,Rt.mix=0,tu=performance.now(),Rt.onCamera=r=>{if(Ge<=0)return;Ge=Math.max(0,Ge-r/4.5),Ge||(Rt.player.on=!0);let t=Ge*Ge,e=Rt.cam,i=Rt.player.yaw;e.position.x+=Math.sin(i)*t*2.4,e.position.z+=Math.cos(i)*t*2.4,e.position.y=Math.max(e.position.y+t*.35,Rt.land.heightAt(e.position.x,e.position.z)+1.6)},cancelAnimationFrame(eu),eu=requestAnimationFrame(Tp))}function Tp(r){eu=requestAnimationFrame(Tp);let t=r-tu;if(tu=r,!(t<=0)){!Ge&&!Rt.free&&!wi.open&&Ne.update(Math.min(.05,t/1e3)),Rt.step(Math.min(.05,t/1e3)),sn?.update(t/1e3),zy(r),Fy();for(let e of Sp)e.classList.toggle("off",wi.open||!!Rt.player.held[e.k]);t<200&&Rt.adapt(t),jl&&r>jl&&(jl=0,Jn.classList.remove("show"))}}var Ap="This browser cannot draw the landscape: it needs WebGL 2. A recent Chrome, Firefox, Edge or Safari can.";if(window.WebGL2RenderingContext&&window.DecompressionStream)document.readyState==="complete"?mp():addEventListener("load",mp);else{let r=document.getElementById("start");r&&_p(r,Ap)}
