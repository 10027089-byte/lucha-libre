(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Lc="180",Uh=0,Tl=1,Nh=2,od=1,sd=2,ui=3,zi=0,yn=1,cn=2,Di=0,Or=1,Al=2,Rl=3,Cl=4,Fh=5,rr=100,Oh=101,zh=102,Bh=103,kh=104,Hh=200,Vh=201,Gh=202,Wh=203,Ia=204,Ua=205,qh=206,Xh=207,Yh=208,$h=209,Kh=210,Zh=211,jh=212,Jh=213,Qh=214,Na=0,Fa=1,Oa=2,Hr=3,za=4,Ba=5,ka=6,Ha=7,ad=0,ef=1,tf=2,Ii=0,nf=1,rf=2,of=3,sf=4,af=5,cf=6,lf=7,cd=300,Vr=301,Gr=302,Va=303,Ga=304,Ps=306,Wa=1e3,ar=1001,qa=1002,Gn=1003,uf=1004,Uo=1005,Qn=1006,Xs=1007,cr=1008,ni=1009,ld=1010,ud=1011,vo=1012,Dc=1013,lr=1014,hi=1015,Ro=1016,Ic=1017,Uc=1018,Mo=1020,dd=35902,hd=35899,fd=1021,pd=1022,Hn=1023,yo=1026,So=1027,md=1028,Nc=1029,gd=1030,Fc=1031,Oc=1033,as=33776,cs=33777,ls=33778,us=33779,Xa=35840,Ya=35841,$a=35842,Ka=35843,Za=36196,ja=37492,Ja=37496,Qa=37808,ec=37809,tc=37810,nc=37811,ic=37812,rc=37813,oc=37814,sc=37815,ac=37816,cc=37817,lc=37818,uc=37819,dc=37820,hc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,xc=36285,vc=36286,df=3200,hf=3201,_d=0,ff=1,Ci="",vn="srgb",Wr="srgb-linear",xs="linear",vt="srgb",gr=7680,Pl=519,pf=512,mf=513,gf=514,xd=515,_f=516,xf=517,vf=518,Mf=519,Ll=35044,Dl="300 es",ei=2e3,vs=2001;class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const po=Math.PI/180,Eo=180/Math.PI;function $r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function zc(n,e){return(n%e+e)%e}function yf(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Sf(n,e,t){return n!==e?(t-n)/(e-n):0}function mo(n,e,t){return(1-t)*n+t*e}function Ef(n,e,t,i){return mo(n,e,1-Math.exp(-t*i))}function bf(n,e=1){return e-Math.abs(zc(n,e*2)-e)}function wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Tf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Af(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rf(n,e){return n+Math.random()*(e-n)}function Cf(n){return n*(.5-Math.random())}function Pf(n){n!==void 0&&(Il=n);let e=Il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lf(n){return n*po}function Df(n){return n*Eo}function If(n){return(n&n-1)===0&&n!==0}function Uf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ff(n,e,t,i,r){const o=Math.cos,s=Math.sin,a=o(t/2),l=s(t/2),c=o((e+i)/2),u=s((e+i)/2),d=o((e-i)/2),f=s((e-i)/2),p=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xt={DEG2RAD:po,RAD2DEG:Eo,generateUUID:$r,clamp:rt,euclideanModulo:zc,mapLinear:yf,inverseLerp:Sf,lerp:mo,damp:Ef,pingpong:bf,smoothstep:wf,smootherstep:Tf,randInt:Af,randFloat:Rf,randFloatSpread:Cf,seededRandom:Pf,degToRad:Lf,radToDeg:Df,isPowerOfTwo:If,ceilPowerOfTwo:Uf,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:Ff,normalize:un,denormalize:Ir};class ut{constructor(e=0,t=0){ut.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=o[s+0],p=o[s+1],g=o[s+2],_=o[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==p||u!==g){let m=1-a;const h=l*f+c*p+u*g+d*_,w=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,h*w);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const y=a*w;if(l=l*m+f*y,c=c*m+p*y,u=u*m+g*y,d=d*m+_*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,s){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=o[s],f=o[s+1],p=o[s+2],g=o[s+3];return e[t]=a*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-a*p,e[t+2]=c*g+u*p+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(o/2),f=l(i/2),p=l(r/2),g=l(o/2);switch(s){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(o-c)*p,this._z=(s-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(s-r)/p,this._x=(o+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+r*c-o*l,this._y=r*u+s*l+o*a-i*c,this._z=o*u+s*c+i*l-r*a,this._w=s*u-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),u=2*(a*t-o*r),d=2*(o*i-s*t);return this.x=t+l*c+s*d-a*u,this.y=i+l*u+a*c-o*d,this.z=r+l*d+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ys.copy(this).projectOnVector(e),this.sub(Ys)}reflect(e){return this.sub(Ys.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ys=new I,Ul=new Kr;class Ze{constructor(e,t,i,r,o,s,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],w=r[1],b=r[4],y=r[7],R=r[2],E=r[5],T=r[8];return o[0]=s*_+a*w+l*R,o[3]=s*m+a*b+l*E,o[6]=s*h+a*y+l*T,o[1]=c*_+u*w+d*R,o[4]=c*m+u*b+d*E,o[7]=c*h+u*y+d*T,o[2]=f*_+p*w+g*R,o[5]=f*m+p*b+g*E,o[8]=f*h+p*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*o*u+i*a*l+r*o*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,f=a*l-u*o,p=c*o-s*l,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*s)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*o-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(s*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($s.makeScale(e,t)),this}rotate(e){return this.premultiply($s.makeRotation(-e)),this}translate(e,t){return this.premultiply($s.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $s=new Ze;function vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ms(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){const n=Ms("canvas");return n.style.display="block",n}const Nl={};function bo(n){n in Nl||(Nl[n]=!0,console.warn(n))}function zf(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Fl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){const n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===vt&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ci?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:xs,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const ft=Bf();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let _r;class kf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Ms("canvas")),_r.width=e.width,_r.height=e.height;const r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=fi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fi(t[i]/255)*255):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hf=0;class Bc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Ks(r[s].image)):o.push(Ks(r[s]))}else o=Ks(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function Ks(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;const Zs=new I;class hn extends Yr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=ar,r=ar,o=Qn,s=cr,a=Hn,l=ni,c=hn.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=$r(),this.name="",this.source=new Bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=cd;hn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,i=0,r=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(p+1)/2,R=(h+1)/2,E=(u+f)/4,T=(d+_)/4,F=(g+m)/4;return b>y&&b>R?b<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(b),r=E/i,o=T/i):y>R?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=E/r,o=F/r):R<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(R),i=T/o,r=F/o),this.set(i,r,o,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(f-u)/w,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends Yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new hn(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ur extends Gf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Md extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wf extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Co{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Fn):Fn.fromBufferAttribute(o,s),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Fo.subVectors(this.max,io),xr.subVectors(e.a,io),vr.subVectors(e.b,io),Mr.subVectors(e.c,io),yi.subVectors(vr,xr),Si.subVectors(Mr,vr),Ki.subVectors(xr,Mr);let t=[0,-yi.z,yi.y,0,-Si.z,Si.y,0,-Ki.z,Ki.y,yi.z,0,-yi.x,Si.z,0,-Si.x,Ki.z,0,-Ki.x,-yi.y,yi.x,0,-Si.y,Si.x,0,-Ki.y,Ki.x,0];return!js(t,xr,vr,Mr,Fo)||(t=[1,0,0,0,1,0,0,0,1],!js(t,xr,vr,Mr,Fo))?!1:(Oo.crossVectors(yi,Si),t=[Oo.x,Oo.y,Oo.z],js(t,xr,vr,Mr,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new I,new I,new I,new I,new I,new I,new I,new I],Fn=new I,No=new Co,xr=new I,vr=new I,Mr=new I,yi=new I,Si=new I,Ki=new I,io=new I,Fo=new I,Oo=new I,Zi=new I;function js(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Zi.fromArray(n,o);const a=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const qf=new Co,ro=new I,Js=new I;class Ls{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qf.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);const t=ro.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Js)),this.expandByPoint(ro.copy(e.center).sub(Js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const si=new I,Qs=new I,zo=new I,Ei=new I,ea=new I,Bo=new I,ta=new I;class Ds{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Qs.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Qs);const o=e.distanceTo(t)*.5,s=-this.direction.dot(zo),a=Ei.dot(this.direction),l=-Ei.dot(zo),c=Ei.lengthSq(),u=Math.abs(1-s*s);let d,f,p,g;if(u>0)if(d=s*l-a,f=s*a-l,g=o*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,p=d*(d+s*f+2*a)+f*(s*d+f+2*l)+c}else f=o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-s*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(d=Math.max(0,-(s*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c);else f=s>0?-o:o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Qs).addScaledVector(zo,f),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,o){ea.subVectors(t,e),Bo.subVectors(i,e),ta.crossVectors(ea,Bo);let s=this.direction.dot(ta),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ei.subVectors(this.origin,e);const l=a*this.direction.dot(Bo.crossVectors(Ei,Bo));if(l<0)return null;const c=a*this.direction.dot(ea.cross(Ei));if(c<0||l+c>s)return null;const u=-a*Ei.dot(ta);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,r,o,s,a,l,c,u,d,f,p,g,_,m){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,u,d,f,p,g,_,m)}set(e,t,i,r,o,s,a,l,c,u,d,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=o,h[5]=s,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),o=1/yr.setFromMatrixColumn(e,1).length(),s=1/yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const f=s*u,p=s*d,g=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,_=c*d;t[0]=f+_*a,t[4]=g*a-p,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,_=c*d;t[0]=f-_*a,t[4]=-s*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*u,t[9]=_-f*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,p=s*d,g=a*u,_=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,p=s*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=s*l,p=s*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=s*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,Yf)}lookAt(e,t,i){const r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),bi.crossVectors(i,bn),bi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),bi.crossVectors(i,bn)),bi.normalize(),ko.crossVectors(bn,bi),r[0]=bi.x,r[4]=ko.x,r[8]=bn.x,r[1]=bi.y,r[5]=ko.y,r[9]=bn.y,r[2]=bi.z,r[6]=ko.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],w=i[3],b=i[7],y=i[11],R=i[15],E=r[0],T=r[4],F=r[8],S=r[12],v=r[1],P=r[5],B=r[9],H=r[13],X=r[2],K=r[6],q=r[10],oe=r[14],W=r[3],N=r[7],ie=r[11],pe=r[15];return o[0]=s*E+a*v+l*X+c*W,o[4]=s*T+a*P+l*K+c*N,o[8]=s*F+a*B+l*q+c*ie,o[12]=s*S+a*H+l*oe+c*pe,o[1]=u*E+d*v+f*X+p*W,o[5]=u*T+d*P+f*K+p*N,o[9]=u*F+d*B+f*q+p*ie,o[13]=u*S+d*H+f*oe+p*pe,o[2]=g*E+_*v+m*X+h*W,o[6]=g*T+_*P+m*K+h*N,o[10]=g*F+_*B+m*q+h*ie,o[14]=g*S+_*H+m*oe+h*pe,o[3]=w*E+b*v+y*X+R*W,o[7]=w*T+b*P+y*K+R*N,o[11]=w*F+b*B+y*q+R*ie,o[15]=w*S+b*H+y*oe+R*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+o*l*d-r*c*d-o*a*f+i*c*f+r*a*p-i*l*p)+_*(+t*l*p-t*c*f+o*s*f-r*s*p+r*c*u-o*l*u)+m*(+t*c*d-t*a*p-o*s*d+i*s*p+o*a*u-i*c*u)+h*(-r*a*u-t*l*d+t*a*f+r*s*d-i*s*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],w=d*m*c-_*f*c+_*l*p-a*m*p-d*l*h+a*f*h,b=g*f*c-u*m*c-g*l*p+s*m*p+u*l*h-s*f*h,y=u*_*c-g*d*c+g*a*p-s*_*p-u*a*h+s*d*h,R=g*d*l-u*_*l-g*a*f+s*_*f+u*a*m-s*d*m,E=t*w+i*b+r*y+o*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=w*T,e[1]=(_*f*o-d*m*o-_*r*p+i*m*p+d*r*h-i*f*h)*T,e[2]=(a*m*o-_*l*o+_*r*c-i*m*c-a*r*h+i*l*h)*T,e[3]=(d*l*o-a*f*o-d*r*c+i*f*c+a*r*p-i*l*p)*T,e[4]=b*T,e[5]=(u*m*o-g*f*o+g*r*p-t*m*p-u*r*h+t*f*h)*T,e[6]=(g*l*o-s*m*o-g*r*c+t*m*c+s*r*h-t*l*h)*T,e[7]=(s*f*o-u*l*o+u*r*c-t*f*c-s*r*p+t*l*p)*T,e[8]=y*T,e[9]=(g*d*o-u*_*o-g*i*p+t*_*p+u*i*h-t*d*h)*T,e[10]=(s*_*o-g*a*o+g*i*c-t*_*c-s*i*h+t*a*h)*T,e[11]=(u*a*o-s*d*o-u*i*c+t*d*c+s*i*p-t*a*p)*T,e[12]=R*T,e[13]=(u*_*r-g*d*r+g*i*f-t*_*f-u*i*m+t*d*m)*T,e[14]=(g*a*r-s*_*r-g*i*l+t*_*l+s*i*m-t*a*m)*T,e[15]=(s*d*r-u*a*r+u*i*l-t*d*l-s*i*f+t*a*f)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*s,0,c*l-r*a,u*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,u=s+s,d=a+a,f=o*c,p=o*u,g=o*d,_=s*u,m=s*d,h=a*d,w=l*c,b=l*u,y=l*d,R=i.x,E=i.y,T=i.z;return r[0]=(1-(_+h))*R,r[1]=(p+y)*R,r[2]=(g-b)*R,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(f+h))*E,r[6]=(m+w)*E,r[7]=0,r[8]=(g+b)*T,r[9]=(m-w)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=yr.set(r[0],r[1],r[2]).length();const s=yr.set(r[4],r[5],r[6]).length(),a=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],On.copy(this);const c=1/o,u=1/s,d=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,t.setFromRotationMatrix(On),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=ei,l=!1){const c=this.elements,u=2*o/(t-e),d=2*o/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(l)g=o/(s-o),_=s*o/(s-o);else if(a===ei)g=-(s+o)/(s-o),_=-2*s*o/(s-o);else if(a===vs)g=-s/(s-o),_=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=ei,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(l)g=1/(s-o),_=s/(s-o);else if(a===ei)g=-2/(s-o),_=-(s+o)/(s-o);else if(a===vs)g=-1/(s-o),_=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const yr=new I,On=new It,Xf=new I(0,0,0),Yf=new I(1,1,1),bi=new I,ko=new I,bn=new I,zl=new It,Bl=new Kr;class Rn{constructor(e=0,t=0,i=0,r=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $f=0;const kl=new I,Sr=new Kr,ai=new It,Ho=new I,oo=new I,Kf=new I,Zf=new Kr,Hl=new I(1,0,0),Vl=new I(0,1,0),Gl=new I(0,0,1),Wl={type:"added"},jf={type:"removed"},Er={type:"childadded",child:null},na={type:"childremoved",child:null};class Qt extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new I,t=new Rn,i=new Kr,r=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new Ze}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Hl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ho.copy(e):Ho.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(oo,Ho,this.up):ai.lookAt(Ho,oo,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(ai),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jf),na.child=e,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new I,ci=new I,ia=new I,li=new I,br=new I,wr=new I,ql=new I,ra=new I,oa=new I,sa=new I,aa=new zt,ca=new zt,la=new zt;class Bn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),zn.subVectors(e,t),r.cross(zn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){zn.subVectors(r,t),ci.subVectors(i,t),ia.subVectors(e,t);const s=zn.dot(zn),a=zn.dot(ci),l=zn.dot(ia),c=ci.dot(ci),u=ci.dot(ia),d=s*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,p=(c*l-a*u)*f,g=(s*u-a*l)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,li.x),l.addScaledVector(s,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return aa.setScalar(0),ca.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,i),la.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(aa,o.x),s.addScaledVector(ca,o.y),s.addScaledVector(la,o.z),s}static isFrontFacing(e,t,i,r){return zn.subVectors(i,t),ci.subVectors(e,t),zn.cross(ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),zn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return Bn.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let s,a;br.subVectors(r,i),wr.subVectors(o,i),ra.subVectors(e,i);const l=br.dot(ra),c=wr.dot(ra);if(l<=0&&c<=0)return t.copy(i);oa.subVectors(e,r);const u=br.dot(oa),d=wr.dot(oa);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(br,s);sa.subVectors(e,o);const p=br.dot(sa),g=wr.dot(sa);if(g>=0&&p<=g)return t.copy(o);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(wr,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return ql.subVectors(o,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(ql,a);const h=1/(m+_+f);return s=_*h,a=f*h,t.copy(i).addScaledVector(br,s).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=zc(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=ua(s,o,e+1/3),this.g=ua(s,o,e),this.b=ua(s,o,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ft.workingToColorSpace(an.copy(this),e),Math.round(rt(an.r*255,0,255))*65536+Math.round(rt(an.g*255,0,255))*256+Math.round(rt(an.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(an.copy(this),t);const i=an.r,r=an.g,o=an.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case i:l=(r-o)/d+(r<o?6:0);break;case r:l=(o-i)/d+2;break;case o:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=vn){ft.workingToColorSpace(an.copy(this),e);const t=an.r,i=an.g,r=an.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Vo);const i=mo(wi.h,Vo.h,t),r=mo(wi.s,Vo.s,t),o=mo(wi.l,Vo.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new et;et.NAMES=yd;let Jf=0;class Zr extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Or,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Ua&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(t){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ut extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new I,Go=new ut;let Qf=0;class Wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ll,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ir(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array),o=un(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}}class Sd extends Wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ed extends Wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends Wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let e0=0;const Ln=new It,da=new Qt,Tr=new I,wn=new Co,so=new Co,jt=new I;class rn extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Ed:Sd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ze().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){const a=t[o];so.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(wn.min,so.min),wn.expandByPoint(jt),jt.addVectors(wn.max,so.max),wn.expandByPoint(jt)):(wn.expandByPoint(so.min),wn.expandByPoint(so.max))}wn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)jt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let o=0,s=t.length;o<s;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),jt.add(Tr)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new I,l[F]=new I;const c=new I,u=new I,d=new I,f=new ut,p=new ut,g=new ut,_=new I,m=new I;function h(F,S,v){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,v),f.fromBufferAttribute(o,F),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),u.sub(c),d.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[F].add(_),a[S].add(_),a[v].add(_),l[F].add(m),l[S].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,S=w.length;F<S;++F){const v=w[F],P=v.start,B=v.count;for(let H=P,X=P+B;H<X;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new I,y=new I,R=new I,E=new I;function T(F){R.fromBufferAttribute(r,F),E.copy(R);const S=a[F];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const P=y.dot(l[F])<0?-1:1;s.setXYZW(F,b.x,b.y,b.z,P)}for(let F=0,S=w.length;F<S;++F){const v=w[F],P=v.start,B=v.count;for(let H=P,X=P+B;H<X;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,o=new I,s=new I,a=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new Wn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const o=e.morphAttributes;for(const c in o){const u=[],d=o[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new It,ji=new Ds,Wo=new Ls,Yl=new I,qo=new I,Xo=new I,Yo=new I,ha=new I,$o=new I,$l=new I,Ko=new I;class ae extends Qt{constructor(e=new rn,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){$o.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],d=o[l];u!==0&&(ha.fromBufferAttribute(d,e),s?$o.addScaledVector(ha,u):$o.addScaledVector(ha.sub(t),u))}t.add($o)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(o),ji.copy(e.ray).recast(e.near),!(Wo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Wo,Yl)===null||ji.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(Xl.copy(o).invert(),ji.copy(e.ray).applyMatrix4(Xl),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=s[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=b;y<R;y+=3){const E=a.getX(y),T=a.getX(y+1),F=a.getX(y+2);r=Zo(this,h,e,i,c,u,d,E,T,F),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=Zo(this,s,e,i,c,u,d,w,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=s[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=b;y<R;y+=3){const E=y,T=y+1,F=y+2;r=Zo(this,h,e,i,c,u,d,E,T,F),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const w=m,b=m+1,y=m+2;r=Zo(this,s,e,i,c,u,d,w,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function t0(n,e,t,i,r,o,s,a){let l;if(e.side===yn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===zi,a),l===null)return null;Ko.copy(a),Ko.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:n}}function Zo(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,qo),n.getVertexPosition(l,Xo),n.getVertexPosition(c,Yo);const u=t0(n,e,t,i,qo,Xo,Yo,$l);if(u){const d=new I;Bn.getBarycoord($l,qo,Xo,Yo,d),r&&(u.uv=Bn.getInterpolatedAttribute(r,a,l,c,d,new ut)),o&&(u.uv1=Bn.getInterpolatedAttribute(o,a,l,c,d,new ut)),s&&(u.normal=Bn.getInterpolatedAttribute(s,a,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Bn.getNormal(qo,Xo,Yo,f.normal),u.face=f,u.barycoord=d}return u}class Mt extends rn{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function g(_,m,h,w,b,y,R,E,T,F,S){const v=y/T,P=R/F,B=y/2,H=R/2,X=E/2,K=T+1,q=F+1;let oe=0,W=0;const N=new I;for(let ie=0;ie<q;ie++){const pe=ie*P-H;for(let Oe=0;Oe<K;Oe++){const je=Oe*v-B;N[_]=je*w,N[m]=pe*b,N[h]=X,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[h]=E>0?1:-1,u.push(N.x,N.y,N.z),d.push(Oe/T),d.push(1-ie/F),oe+=1}}for(let ie=0;ie<F;ie++)for(let pe=0;pe<T;pe++){const Oe=f+pe+K*ie,je=f+pe+K*(ie+1),ot=f+(pe+1)+K*(ie+1),dt=f+(pe+1)+K*ie;l.push(Oe,je,dt),l.push(je,ot,dt),W+=6}a.addGroup(p,W,S),p+=W,f+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){const e={};for(let t=0;t<n.length;t++){const i=qr(n[t]);for(const r in i)e[r]=i[r]}return e}function n0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const i0={clone:qr,merge:dn};var r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class wd extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new I,Kl=new ut,Zl=new ut;class Dn extends wd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Zl),t.subVectors(Zl,Kl)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(po*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ar=-90,Rr=1;class s0 extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);const o=new Dn(Ar,Rr,e,t);o.layers=this.layers,this.add(o);const s=new Dn(Ar,Rr,e,t);s.layers=this.layers,this.add(s);const a=new Dn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Ar,Rr,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(const c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Td extends hn{constructor(e=[],t=Vr,i,r,o,s,a,l,c,u){super(e,t,i,r,o,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class a0 extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Td(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mt(5,5,5),o=new Bi({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Di});o.uniforms.tEquirect.value=t;const s=new ae(r,o),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=Qn),new s0(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}}class _e extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const c0={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Hc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new Hc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class l0 extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pa=new I,u0=new I,d0=new Ze;class nr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=pa.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(pa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||d0.getNormalMatrix(e),r=this.coplanarPoint(pa).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Ls,h0=new ut(.5,.5),jo=new I;class Vc{constructor(e=new nr,t=new nr,i=new nr,r=new nr,o=new nr,s=new nr){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],u=o[4],d=o[5],f=o[6],p=o[7],g=o[8],_=o[9],m=o[10],h=o[11],w=o[12],b=o[13],y=o[14],R=o[15];if(r[0].setComponents(c-s,p-u,h-g,R-w).normalize(),r[1].setComponents(c+s,p+u,h+g,R+w).normalize(),r[2].setComponents(c+a,p+d,h+_,R+b).normalize(),r[3].setComponents(c-a,p-d,h-_,R-b).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,p-f,h-m,R-y).normalize();else if(r[4].setComponents(c-l,p-f,h-m,R-y).normalize(),t===ei)r[5].setComponents(c+l,p+f,h+m,R+y).normalize();else if(t===vs)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=h0.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gc extends Zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ys=new I,Ss=new I,jl=new It,ao=new Ds,Jo=new Ls,ma=new I,Jl=new I;class Ad extends Qt{constructor(e=new rn,t=new Gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)ys.fromBufferAttribute(t,r-1),Ss.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ys.distanceTo(Ss);e.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=o,e.ray.intersectsSphere(Jo)===!1)return;jl.copy(r).invert(),ao.copy(e.ray).applyMatrix4(jl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=c){const h=u.getX(_),w=u.getX(_+1),b=Qo(this,e,ao,l,h,w,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),h=Qo(this,e,ao,l,_,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,s.start),g=Math.min(f.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=c){const h=Qo(this,e,ao,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Qo(this,e,ao,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Qo(n,e,t,i,r,o,s){const a=n.geometry.attributes.position;if(ys.fromBufferAttribute(a,r),Ss.fromBufferAttribute(a,o),t.distanceSqToSegment(ys,Ss,ma,Jl)>i)return;ma.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ma);if(!(c<e.near||c>e.far))return{distance:c,point:Jl.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Ql=new I,eu=new I;class f0 extends Ad{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)Ql.fromBufferAttribute(t,r),eu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ql.distanceTo(eu);e.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p0 extends hn{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rd extends hn{constructor(e,t,i=lr,r,o,s,a=Gn,l=Gn,c,u=yo,d=1){if(u!==yo&&u!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,o,s,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cd extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ui extends rn{constructor(e=1,t=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));const s=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,g=i*2+o,_=r+1,m=new I,h=new I;for(let w=0;w<=g;w++){let b=0,y=0,R=0,E=0;if(w<=i){const S=w/i,v=S*Math.PI/2;y=-u-e*Math.cos(v),R=e*Math.sin(v),E=-e*Math.cos(v),b=S*d}else if(w<=i+o){const S=(w-i)/o;y=-u+S*t,R=e,E=0,b=d+S*f}else{const S=(w-i-o)/i,v=S*Math.PI/2;y=u+e*Math.sin(v),R=e*Math.cos(v),E=e*Math.sin(v),b=d+f+S*d}const T=Math.max(0,Math.min(1,b/p));let F=0;w===0?F=.5/r:w===g&&(F=-.5/r);for(let S=0;S<=r;S++){const v=S/r,P=v*Math.PI*2,B=Math.sin(P),H=Math.cos(P);h.x=-R*H,h.y=y,h.z=R*B,a.push(h.x,h.y,h.z),m.set(-R*H,E,R*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+F,T)}if(w>0){const S=(w-1)*_;for(let v=0;v<r;v++){const P=S+v,B=S+v+1,H=w*_+v,X=w*_+v+1;s.push(P,B,H),s.push(B,X,H)}}}this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Is extends rn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],s=[],a=[],l=[],c=new I,u=new ut;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends rn{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],p=[];let g=0;const _=[],m=i/2;let h=0;w(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(p,2));function w(){const y=new I,R=new I;let E=0;const T=(t-e)/i;for(let F=0;F<=o;F++){const S=[],v=F/o,P=v*(t-e)+e;for(let B=0;B<=r;B++){const H=B/r,X=H*l+a,K=Math.sin(X),q=Math.cos(X);R.x=P*K,R.y=-v*i+m,R.z=P*q,d.push(R.x,R.y,R.z),y.set(K,T,q).normalize(),f.push(y.x,y.y,y.z),p.push(H,1-v),S.push(g++)}_.push(S)}for(let F=0;F<r;F++)for(let S=0;S<o;S++){const v=_[S][F],P=_[S+1][F],B=_[S+1][F+1],H=_[S][F+1];(e>0||S!==0)&&(u.push(v,P,H),E+=3),(t>0||S!==o-1)&&(u.push(P,B,H),E+=3)}c.addGroup(h,E,0),h+=E}function b(y){const R=g,E=new ut,T=new I;let F=0;const S=y===!0?e:t,v=y===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;const P=g;for(let B=0;B<=r;B++){const X=B/r*l+a,K=Math.cos(X),q=Math.sin(X);T.x=S*q,T.y=m*v,T.z=S*K,d.push(T.x,T.y,T.z),f.push(0,v,0),E.x=K*.5+.5,E.y=q*.5*v+.5,p.push(E.x,E.y),g++}for(let B=0;B<r;B++){const H=R+B,X=P+B;y===!0?u.push(X,X+1,H):u.push(X+1,X,H),F+=3}c.addGroup(h,F,y===!0?1:2),h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Us extends At{constructor(e=1,t=1,i=32,r=1,o=!1,s=0,a=Math.PI*2){super(0,e,t,i,r,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki extends rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const w=h*f-s;for(let b=0;b<c;b++){const y=b*d-o;g.push(y,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){const b=w+c*h,y=w+c*(h+1),R=w+1+c*(h+1),E=w+1+c*h;p.push(b,y,E),p.push(y,R,E)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wc extends rn{constructor(e=.5,t=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/r,p=new I,g=new ut;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const h=o+m/i*s;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let _=0;_<r;_++){const m=_*(i+1);for(let h=0;h<i;h++){const w=h+m,b=w,y=w+i+1,R=w+i+2,E=w+1;a.push(b,y,E),a.push(y,R,E)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bt extends rn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const u=[],d=new I,f=new I,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const w=[],b=h/i;let y=0;h===0&&s===0?y=.5/t:h===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const E=R/t;d.x=-e*Math.cos(r+E*o)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(r+E*o)*Math.sin(s+b*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-b),w.push(c++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){const b=u[h][w+1],y=u[h][w],R=u[h+1][w],E=u[h+1][w+1];(h!==0||s>0)&&p.push(b,y,E),(h!==i-1||l<Math.PI)&&p.push(y,R,E)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gi extends rn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],l=[],c=[],u=new I,d=new I,f=new I;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*o,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,w=(r+1)*p+g;s.push(_,m,w),s.push(m,h,w)}this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ke extends Zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m0 extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class g0 extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pd extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _0 extends Pd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ga=new It,tu=new I,nu=new I;class x0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ld extends wd{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class v0 extends x0{constructor(){super(new Ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class M0 extends Pd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new v0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class y0 extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class S0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const iu=new It;class E0{constructor(e,t,i=0,r=1/0){this.ray=new Ds(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,i=[]){return Mc(e,this,i,t),i.sort(ru),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)Mc(e[r],this,i,t);return i.sort(ru),i}}function ru(n,e){return n.distance-e.distance}function Mc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)Mc(o[s],e,t,!0)}}function ou(n,e,t,i){const r=b0(i);switch(t){case fd:return n*e;case md:return n*e/r.components*r.byteLength;case Nc:return n*e/r.components*r.byteLength;case gd:return n*e*2/r.components*r.byteLength;case Fc:return n*e*2/r.components*r.byteLength;case pd:return n*e*3/r.components*r.byteLength;case Hn:return n*e*4/r.components*r.byteLength;case Oc:return n*e*4/r.components*r.byteLength;case as:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ls:case us:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ka:return Math.max(n,16)*Math.max(e,8)/4;case Xa:case $a:return Math.max(n,8)*Math.max(e,8)/2;case Za:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(n){switch(n){case ni:case ld:return{byteLength:1,components:1};case vo:case ud:case Ro:return{byteLength:2,components:1};case Ic:case Uc:return{byteLength:2,components:4};case lr:case Dc:case hi:return{byteLength:4,components:1};case dd:case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);function Dd(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function w0(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,K0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,j0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ym=`#define PHONG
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
}`,$m=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Km=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jm=`#define TOON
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
}`,Jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ig=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:I0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:z0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:q0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:$0,common:K0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:j0,displacementmap_pars_vertex:J0,displacementmap_vertex:Q0,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:sp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:xp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:hp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:vp,lights_toon_pars_fragment:Mp,lights_phong_fragment:yp,lights_phong_pars_fragment:Sp,lights_physical_fragment:Ep,lights_physical_pars_fragment:bp,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Ip,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:zp,morphcolor_vertex:Bp,morphnormal_vertex:kp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:qp,normal_pars_vertex:Xp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Jp,opaque_fragment:Qp,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:rm,roughnessmap_fragment:om,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:cm,shadowmap_vertex:lm,shadowmask_pars_fragment:um,skinbase_vertex:dm,skinning_pars_vertex:hm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:Mm,uv_pars_fragment:ym,uv_pars_vertex:Sm,uv_vertex:Em,worldpos_vertex:bm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:Im,distanceRGBA_frag:Um,equirect_vert:Nm,equirect_frag:Fm,linedashed_vert:Om,linedashed_frag:zm,meshbasic_vert:Bm,meshbasic_frag:km,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:qm,meshnormal_frag:Xm,meshphong_vert:Ym,meshphong_frag:$m,meshphysical_vert:Km,meshphysical_frag:Zm,meshtoon_vert:jm,meshtoon_frag:Jm,points_vert:Qm,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:rg},ve={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},jn={basic:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new et(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new et(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:dn([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:dn([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:dn([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:dn([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:dn([ve.lights,ve.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};jn.physical={uniforms:dn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const es={r:0,b:0,g:0},Qi=new Rn,og=new It;function sg(n,e,t,i,r,o,s){const a=new et(0);let l=o===!0?0:1,c,u,d=null,f=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const R=g(b);R===null?h(a,l):R&&R.isColor&&(h(R,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===Ps)?(u===void 0&&(u=new ae(new Mt(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:qr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(Qi)),u.material.toneMapped=ft.getTransfer(R.colorSpace)!==vt,(d!==R||f!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ae(new ki(2,2),new Bi({name:"BackgroundMaterial",uniforms:qr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ft.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,f=R.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(es,bd(n)),i.buffers.color.setClear(es.r,es.g,es.b,y,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:_,addToRenderList:m,dispose:w}}function ag(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,s=!1;function a(v,P,B,H,X){let K=!1;const q=d(H,B,P);o!==q&&(o=q,c(o.object)),K=p(v,H,B,X),K&&g(v,H,B,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,y(v,P,B,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function d(v,P,B){const H=B.wireframe===!0;let X=i[v.id];X===void 0&&(X={},i[v.id]=X);let K=X[P.id];K===void 0&&(K={},X[P.id]=K);let q=K[H];return q===void 0&&(q=f(l()),K[H]=q),q}function f(v){const P=[],B=[],H=[];for(let X=0;X<t;X++)P[X]=0,B[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:H,object:v,attributes:{},index:null}}function p(v,P,B,H){const X=o.attributes,K=P.attributes;let q=0;const oe=B.getAttributes();for(const W in oe)if(oe[W].location>=0){const ie=X[W];let pe=K[W];if(pe===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;q++}return o.attributesNum!==q||o.index!==H}function g(v,P,B,H){const X={},K=P.attributes;let q=0;const oe=B.getAttributes();for(const W in oe)if(oe[W].location>=0){let ie=K[W];ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));const pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),X[W]=pe,q++}o.attributes=X,o.attributesNum=q,o.index=H}function _(){const v=o.newAttributes;for(let P=0,B=v.length;P<B;P++)v[P]=0}function m(v){h(v,0)}function h(v,P){const B=o.newAttributes,H=o.enabledAttributes,X=o.attributeDivisors;B[v]=1,H[v]===0&&(n.enableVertexAttribArray(v),H[v]=1),X[v]!==P&&(n.vertexAttribDivisor(v,P),X[v]=P)}function w(){const v=o.newAttributes,P=o.enabledAttributes;for(let B=0,H=P.length;B<H;B++)P[B]!==v[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function b(v,P,B,H,X,K,q){q===!0?n.vertexAttribIPointer(v,P,B,X,K):n.vertexAttribPointer(v,P,B,H,X,K)}function y(v,P,B,H){_();const X=H.attributes,K=B.getAttributes(),q=P.defaultAttributeValues;for(const oe in K){const W=K[oe];if(W.location>=0){let N=X[oe];if(N===void 0&&(oe==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),oe==="instanceColor"&&v.instanceColor&&(N=v.instanceColor)),N!==void 0){const ie=N.normalized,pe=N.itemSize,Oe=e.get(N);if(Oe===void 0)continue;const je=Oe.buffer,ot=Oe.type,dt=Oe.bytesPerElement,J=ot===n.INT||ot===n.UNSIGNED_INT||N.gpuType===Dc;if(N.isInterleavedBufferAttribute){const ne=N.data,Ae=ne.stride,Ve=N.offset;if(ne.isInstancedInterleavedBuffer){for(let Pe=0;Pe<W.locationSize;Pe++)h(W.location+Pe,ne.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)m(W.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Pe=0;Pe<W.locationSize;Pe++)b(W.location+Pe,pe/W.locationSize,ot,ie,Ae*dt,(Ve+pe/W.locationSize*Pe)*dt,J)}else{if(N.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)h(W.location+ne,N.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,je);for(let ne=0;ne<W.locationSize;ne++)b(W.location+ne,pe/W.locationSize,ot,ie,pe*dt,pe/W.locationSize*ne*dt,J)}}else if(q!==void 0){const ie=q[oe];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(W.location,ie);break;case 3:n.vertexAttrib3fv(W.location,ie);break;case 4:n.vertexAttrib4fv(W.location,ie);break;default:n.vertexAttrib1fv(W.location,ie)}}}}w()}function R(){F();for(const v in i){const P=i[v];for(const B in P){const H=P[B];for(const X in H)u(H[X].object),delete H[X];delete P[B]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const B in P){const H=P[B];for(const X in H)u(H[X].object),delete H[X];delete P[B]}delete i[v.id]}function T(v){for(const P in i){const B=i[P];if(B[v.id]===void 0)continue;const H=B[v.id];for(const X in H)u(H[X].object),delete H[X];delete B[v.id]}}function F(){S(),s=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function cg(n,e,t){let i;function r(c){i=c}function o(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lg(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==Hn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const F=T===Ro&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ni&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hi&&!F)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function ug(n){const e=this;let t=null,i=0,r=!1,o=!1;const s=new nr,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||o&&!m)o?u(null):c();else{const w=o?0:i,b=w*4;let y=h.clippingState||null;l.value=y,y=u(g,f,b,p);for(let R=0;R!==b;++R)y[R]=t[R];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,y=p;b!==_;++b,y+=4)s.copy(d[b]).applyMatrix4(w,a),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function dg(n){let e=new WeakMap;function t(s,a){return a===Va?s.mapping=Vr:a===Ga&&(s.mapping=Gr),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===Va||a===Ga)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new a0(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const Nr=4,su=[.125,.215,.35,.446,.526,.582],or=20,_a=new Ld,au=new et;let xa=null,va=0,Ma=0,ya=!1;const ir=(1+Math.sqrt(5))/2,Cr=1/ir,cu=[new I(-ir,Cr,0),new I(ir,Cr,0),new I(-Cr,0,ir),new I(Cr,0,ir),new I(0,ir,-Cr),new I(0,ir,Cr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],hg=new I;class lu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:s=256,position:a=hg}=o;xa=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xa,va,Ma),this._renderer.xr.enabled=ya,e.scissorTest=!1,ts(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xa=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Ro,format:Hn,colorSpace:Wr,depthBuffer:!1},r=uu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(o)),this._blurMaterial=pg(o,e,t)}return r}_compileMaterial(e){const t=new ae(this._lodPlanes[0],e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,i,r,o){const l=new Dn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(au),d.toneMapping=Ii,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const _=new Ut({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new ae(new Mt,_);let h=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,h=!0):(_.color.copy(au),h=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[b],o.y,o.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[b],o.z)):(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[b]));const R=this._cubeSize;ts(r,y*R,b>2?R:0,R,R),d.setRenderTarget(r),h&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Vr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new ae(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;ts(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,_a)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=cu[(r-o-1)%cu.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ae(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*or-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):or;m>or&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);const h=[];let w=0;for(let T=0;T<or;++T){const F=T/_,S=Math.exp(-F*F/2);h.push(S),T===0?w+=S:T<m&&(w+=2*S)}for(let T=0;T<h.length;T++)h[T]=h[T]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const y=this._sizeLods[r],R=3*y*(r>b-Nr?r-b+Nr:0),E=4*(this._cubeSize-y);ts(t,R,E,3*y,2*y),l.setRenderTarget(t),l.render(d,_a)}}function fg(n){const e=[],t=[],i=[];let r=n;const o=n-Nr+1+su.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);t.push(a);let l=1/a;s>n-Nr?l=su[s-n+Nr-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,w=new Float32Array(_*g*p),b=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,F=E>2?0:-1,S=[T,F,0,T+2/3,F,0,T+2/3,F+1,0,T,F,0,T+2/3,F+1,0,T,F+1,0];w.set(S,_*g*E),b.set(f,m*g*E);const v=[E,E,E,E,E,E];y.set(v,h*g*E)}const R=new rn;R.setAttribute("position",new Wn(w,_)),R.setAttribute("uv",new Wn(b,m)),R.setAttribute("faceIndex",new Wn(y,h)),e.push(R),r>Nr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function uu(n,e,t){const i=new ur(n,e,t);return i.texture.mapping=Ps,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ts(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function pg(n,e,t){const i=new Float32Array(or),r=new I(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function du(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hu(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function qc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function mg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Va||l===Ga,u=l===Vr||l===Gr;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new lu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new lu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function gg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&bo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function _g(n,e,t,i){const r={},o=new WeakMap;function s(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];const p=o.get(f);p&&(e.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let b=0,y=w.length;b<y;b+=3){const R=w[b+0],E=w[b+1],T=w[b+2];f.push(R,E,E,T,T,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){const R=b+0,E=b+1,T=b+2;f.push(R,E,E,T,T,R)}}else return;const m=new(vd(f)?Ed:Sd)(f,1);m.version=_;const h=o.get(d);h&&e.remove(h),o.set(d,m)}function u(d){const f=o.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function xg(n,e,t){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function l(f,p){n.drawElements(i,p,o,f*s),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*s,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function d(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/s,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,_,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w]*_[w];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function vg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Mg(n,e,t){const i=new WeakMap,r=new zt;function o(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*R*4*d),T=new Md(E,y,R,d);T.type=hi,T.needsUpdate=!0;const F=b*4;for(let v=0;v<d;v++){const P=m[v],B=h[v],H=w[v],X=y*R*4*v;for(let K=0;K<P.count;K++){const q=K*F;p===!0&&(r.fromBufferAttribute(P,K),E[X+q+0]=r.x,E[X+q+1]=r.y,E[X+q+2]=r.z,E[X+q+3]=0),g===!0&&(r.fromBufferAttribute(B,K),E[X+q+4]=r.x,E[X+q+5]=r.y,E[X+q+6]=r.z,E[X+q+7]=0),_===!0&&(r.fromBufferAttribute(H,K),E[X+q+8]=r.x,E[X+q+9]=r.y,E[X+q+10]=r.z,E[X+q+11]=H.itemSize===4?r.w:1)}}f={count:d,texture:T,size:new ut(y,R)},i.set(a,f),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function yg(n,e,t,i){let r=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function s(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:s}}const Id=new hn,fu=new Rd(1,1),Ud=new Md,Nd=new Wf,Fd=new Td,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function jr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=pu[r];if(o===void 0&&(o=new Float32Array(r),pu[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ns(n,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;xu.set(i),n.uniformMatrix2fv(this.addr,!1,xu),$t(t,i)}}function Ag(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),$t(t,i)}}function Rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;gu.set(i),n.uniformMatrix4fv(this.addr,!1,gu),$t(t,i)}}function Cg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function Lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function Dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Ig(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function Fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Og(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(fu.compareFunction=xd,o=fu):o=Id,t.setTexture2D(e||o,r)}function zg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Nd,r)}function Bg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Fd,r)}function kg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ud,r)}function Hg(n){switch(n){case 5126:return Sg;case 35664:return Eg;case 35665:return bg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ig;case 36294:return Ug;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(n,e){n.uniform1fv(this.addr,e)}function Gg(n,e){const t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function Wg(n,e){const t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function qg(n,e){const t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function Xg(n,e){const t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yg(n,e){const t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $g(n,e){const t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kg(n,e){n.uniform1iv(this.addr,e)}function Zg(n,e){n.uniform2iv(this.addr,e)}function jg(n,e){n.uniform3iv(this.addr,e)}function Jg(n,e){n.uniform4iv(this.addr,e)}function Qg(n,e){n.uniform1uiv(this.addr,e)}function e_(n,e){n.uniform2uiv(this.addr,e)}function t_(n,e){n.uniform3uiv(this.addr,e)}function n_(n,e){n.uniform4uiv(this.addr,e)}function i_(n,e,t){const i=this.cache,r=e.length,o=Ns(t,r);Yt(i,o)||(n.uniform1iv(this.addr,o),$t(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Id,o[s])}function r_(n,e,t){const i=this.cache,r=e.length,o=Ns(t,r);Yt(i,o)||(n.uniform1iv(this.addr,o),$t(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Nd,o[s])}function o_(n,e,t){const i=this.cache,r=e.length,o=Ns(t,r);Yt(i,o)||(n.uniform1iv(this.addr,o),$t(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Fd,o[s])}function s_(n,e,t){const i=this.cache,r=e.length,o=Ns(t,r);Yt(i,o)||(n.uniform1iv(this.addr,o),$t(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Ud,o[s])}function a_(n){switch(n){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return qg;case 35674:return Xg;case 35675:return Yg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return Zg;case 35668:case 35672:return jg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return s_}}class c_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}}class l_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}}class u_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,t[a.id],i)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function vu(n,e){n.seq.push(e),n.map[e.id]=e}function d_(n,e,t){const i=n.name,r=i.length;for(Sa.lastIndex=0;;){const o=Sa.exec(i),s=Sa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){vu(t,c===void 0?new c_(a,n,e):new l_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new u_(a),vu(t,d)),t=d}}}class ds{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);d_(o,s,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Mu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const h_=37297;let f_=0;function p_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const yu=new Ze;function m_(n){ft._getMatrix(yu,ft.workingColorSpace,n);const e=`mat3( ${yu.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case xs:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Su(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+p_(n.getShaderSource(e),a)}else return o}function g_(n,e){const t=m_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function __(n,e){let t;switch(e){case nf:t="Linear";break;case rf:t="Reinhard";break;case of:t="Cineon";break;case sf:t="ACESFilmic";break;case cf:t="AgX";break;case lf:t="Neutral";break;case af:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ns=new I;function x_(){ft.getLuminanceCoefficients(ns);const n=ns.x.toFixed(4),e=ns.y.toFixed(4),t=ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function M_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),s=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function lo(n){return n!==""}function Eu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(S_,b_)}const E_=new Map;function b_(n,e){let t=Qe[e];if(t===void 0){const i=E_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}const w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(n){return n.replace(w_,T_)}function T_(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Tu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function R_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vr:case Gr:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function P_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ad:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function L_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function D_(n,e,t,i){const r=n.getContext(),o=t.defines;let s=t.vertexShader,a=t.fragmentShader;const l=A_(t),c=R_(t),u=C_(t),d=P_(t),f=L_(t),p=v_(t),g=M_(o),_=r.createProgram();let m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lo).join(`
`),h.length>0&&(h+=`
`)):(m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),h=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ii?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),s=yc(s),s=Eu(s,t),s=bu(s,t),a=yc(a),a=Eu(a,t),a=bu(a,t),s=wu(s),a=wu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=w+m+s,y=w+h+a,R=Mu(r,r.VERTEX_SHADER,b),E=Mu(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(P){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(R)||"",X=r.getShaderInfoLog(E)||"",K=B.trim(),q=H.trim(),oe=X.trim();let W=!0,N=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,E);else{const ie=Su(r,R,"vertex"),pe=Su(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+ie+`
`+pe)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||oe==="")&&(N=!1);N&&(P.diagnostics={runnable:W,programLog:K,vertexShader:{log:q,prefix:m},fragmentShader:{log:oe,prefix:h}})}r.deleteShader(R),r.deleteShader(E),F=new ds(r,_),S=y_(r,_)}let F;this.getUniforms=function(){return F===void 0&&T(this),F};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,h_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let I_=0;class U_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new N_(e),t.set(e,i)),i}}class N_{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}}function F_(n,e,t,i,r,o,s){const a=new kc,l=new U_,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,P,B,H){const X=B.fog,K=H.geometry,q=S.isMeshStandardMaterial?B.environment:null,oe=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=oe&&oe.mapping===Ps?oe.image.height:null,N=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pe=ie!==void 0?ie.length:0;let Oe=0;K.morphAttributes.position!==void 0&&(Oe=1),K.morphAttributes.normal!==void 0&&(Oe=2),K.morphAttributes.color!==void 0&&(Oe=3);let je,ot,dt,J;if(N){const gt=jn[N];je=gt.vertexShader,ot=gt.fragmentShader}else je=S.vertexShader,ot=S.fragmentShader,l.update(S),dt=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);const ne=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,nt=!!S.map,Kt=!!S.matcap,C=!!oe,ce=!!S.aoMap,te=!!S.lightMap,Y=!!S.bumpMap,xe=!!S.normalMap,yt=!!S.displacementMap,De=!!S.emissiveMap,Je=!!S.metalnessMap,Zt=!!S.roughnessMap,Ht=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,Z=S.sheen>0,re=S.transmission>0,$=Ht&&!!S.anisotropyMap,Fe=A&&!!S.clearcoatMap,fe=A&&!!S.clearcoatNormalMap,Ie=A&&!!S.clearcoatRoughnessMap,Ue=k&&!!S.iridescenceMap,de=k&&!!S.iridescenceThicknessMap,be=Z&&!!S.sheenColorMap,Ge=Z&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,Se=!!S.specularColorMap,Ke=!!S.specularIntensityMap,D=re&&!!S.transmissionMap,he=re&&!!S.thicknessMap,ge=!!S.gradientMap,Re=!!S.alphaMap,le=S.alphaTest>0,Q=!!S.alphaHash,Le=!!S.extensions;let $e=Ii;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&($e=n.toneMapping);const Tt={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:je,fragmentShader:ot,defines:S.defines,customVertexShaderID:dt,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Wr,alphaToCoverage:!!S.alphaToCoverage,map:nt,matcap:Kt,envMap:C,envMapMode:C&&oe.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:te,bumpMap:Y,normalMap:xe,displacementMap:f&&yt,emissiveMap:De,normalMapObjectSpace:xe&&S.normalMapType===ff,normalMapTangentSpace:xe&&S.normalMapType===_d,metalnessMap:Je,roughnessMap:Zt,anisotropy:Ht,anisotropyMap:$,clearcoat:A,clearcoatMap:Fe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:k,iridescenceMap:Ue,iridescenceThicknessMap:de,sheen:Z,sheenColorMap:be,sheenRoughnessMap:Ge,specularMap:Ne,specularColorMap:Se,specularIntensityMap:Ke,transmission:re,transmissionMap:D,thicknessMap:he,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Or&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:Q,combine:S.combine,mapUv:nt&&_(S.map.channel),aoMapUv:ce&&_(S.aoMap.channel),lightMapUv:te&&_(S.lightMap.channel),bumpMapUv:Y&&_(S.bumpMap.channel),normalMapUv:xe&&_(S.normalMap.channel),displacementMapUv:yt&&_(S.displacementMap.channel),emissiveMapUv:De&&_(S.emissiveMap.channel),metalnessMapUv:Je&&_(S.metalnessMap.channel),roughnessMapUv:Zt&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:Fe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Ne&&_(S.specularMap.channel),specularColorMapUv:Se&&_(S.specularColorMap.channel),specularIntensityMapUv:Ke&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:Re&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xe||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(nt||Re),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:nt&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:De&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===cn,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function h(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(v,S),b(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const v=g[S.type];let P;if(v){const B=jn[v];P=i0.clone(B.uniforms)}else P=S.uniforms;return P}function R(S,v){let P;for(let B=0,H=u.length;B<H;B++){const X=u[B];if(X.cacheKey===v){P=X,++P.usedTimes;break}}return P===void 0&&(P=new D_(n,v,S,o),u.push(P)),P}function E(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:F}}function O_(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function z_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(d,f,p,g,_,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,f,p,g,_,m){const h=s(d,f,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(d,f,p,g,_,m){const h=s(d,f,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||z_),i.length>1&&i.sort(f||Au),r.length>1&&r.sort(f||Au)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:l,finish:u,sort:c}}function B_(){let n=new WeakMap;function e(i,r){const o=n.get(i);let s;return o===void 0?(s=new Ru,n.set(i,[s])):r>=o.length?(s=new Ru,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function k_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new et};break;case"SpotLight":t={position:new I,direction:new I,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function H_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let V_=0;function G_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W_(n){const e=new k_,t=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const r=new I,o=new It,s=new It;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,w=0,b=0,y=0,R=0,E=0,T=0;c.sort(G_);for(let S=0,v=c.length;S<v;S++){const P=c[S],B=P.color,H=P.intensity,X=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*H,d+=B.g*H,f+=B.b*H;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],H);T++}else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const oe=P.shadow,W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=q,p++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(B).multiplyScalar(H),q.distance=X,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[_]=q;const oe=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,oe.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=oe.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=K,y++}_++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(B).multiplyScalar(H),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const oe=P.shadow,W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,W.shadowCameraNear=oe.camera.near,W.shadowCameraFar=oe.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=q,g++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(H),q.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[h]=q,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const F=i.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==h||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==y||F.numSpotMaps!==R||F.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,F.directionalLength=p,F.pointLength=g,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=h,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=y,F.numSpotMaps=R,F.numLightProbes=T,i.version=V_++)}function l(c,u){let d=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const b=c[h];if(b.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),s.identity(),o.copy(b.matrixWorld),o.premultiply(m),s.extractRotation(o),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Cu(n){const e=new W_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function q_(n){let e=new WeakMap;function t(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Cu(n),e.set(r,[a])):o>=s.length?(a=new Cu(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $_(n,e,t){let i=new Vc;const r=new ut,o=new ut,s=new zt,a=new m0({depthPacking:hf}),l=new g0,c={},u=t.maxTextureSize,d={[zi]:yn,[yn]:zi,[cn]:cn},f=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let h=this.type;this.render=function(E,T,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Di),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=h!==ui&&this.type===ui,X=h===ui&&this.type!==ui;for(let K=0,q=E.length;K<q;K++){const oe=E[K],W=oe.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const N=W.getFrameExtents();if(r.multiply(N),o.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/N.x),r.x=o.x*N.x,W.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/N.y),r.y=o.y*N.y,W.mapSize.y=o.y)),W.map===null||H===!0||X===!0){const pe=this.type!==ui?{minFilter:Gn,magFilter:Gn}:{};W.map!==null&&W.map.dispose(),W.map=new ur(r.x,r.y,pe),W.map.texture.name=oe.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ie=W.getViewportCount();for(let pe=0;pe<ie;pe++){const Oe=W.getViewport(pe);s.set(o.x*Oe.x,o.y*Oe.y,o.x*Oe.z,o.y*Oe.w),B.viewport(s),W.updateMatrices(oe,pe),i=W.getFrustum(),y(T,F,W.camera,oe,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&w(W,F),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(S,v,P)};function w(E,T){const F=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ur(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,F,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,F,p,_,null)}function b(E,T,F,S){let v=null;const P=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=F.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const B=v.uuid,H=T.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let K=X[H];K===void 0&&(K=v.clone(),X[H]=K,T.addEventListener("dispose",R)),v=K}if(v.visible=T.visible,v.wireframe=T.wireframe,S===ui?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const B=n.properties.get(v);B.light=F}return v}function y(E,T,F,S,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===ui)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);const H=e.update(E),X=E.material;if(Array.isArray(X)){const K=H.groups;for(let q=0,oe=K.length;q<oe;q++){const W=K[q],N=X[W.materialIndex];if(N&&N.visible){const ie=b(E,N,S,v);E.onBeforeShadow(n,E,T,F,H,ie,W),n.renderBufferDirect(F,null,H,ie,E,W),E.onAfterShadow(n,E,T,F,H,ie,W)}}}else if(X.visible){const K=b(E,X,S,v);E.onBeforeShadow(n,E,T,F,H,K,null),n.renderBufferDirect(F,null,H,K,E,null),E.onAfterShadow(n,E,T,F,H,K,null)}}const B=E.children;for(let H=0,X=B.length;H<X;H++)y(B[H],T,F,S,v)}function R(E){E.target.removeEventListener("dispose",R);for(const F in c){const S=c[F],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const K_={[Na]:Fa,[Oa]:ka,[za]:Ha,[Hr]:Ba,[Fa]:Na,[ka]:Oa,[Ha]:za,[Ba]:Hr};function Z_(n,e){function t(){let D=!1;const he=new zt;let ge=null;const Re=new zt(0,0,0,0);return{setMask:function(le){ge!==le&&!D&&(n.colorMask(le,le,le,le),ge=le)},setLocked:function(le){D=le},setClear:function(le,Q,Le,$e,Tt){Tt===!0&&(le*=$e,Q*=$e,Le*=$e),he.set(le,Q,Le,$e),Re.equals(he)===!1&&(n.clearColor(le,Q,Le,$e),Re.copy(he))},reset:function(){D=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,ge=null,Re=null,le=null;return{setReversed:function(Q){if(he!==Q){const Le=e.get("EXT_clip_control");Q?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=Q;const $e=le;le=null,this.setClear($e)}},getReversed:function(){return he},setTest:function(Q){Q?ne(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!D&&(n.depthMask(Q),ge=Q)},setFunc:function(Q){if(he&&(Q=K_[Q]),Re!==Q){switch(Q){case Na:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case ka:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Q}},setLocked:function(Q){D=Q},setClear:function(Q){le!==Q&&(he&&(Q=1-Q),n.clearDepth(Q),le=Q)},reset:function(){D=!1,ge=null,Re=null,le=null,he=!1}}}function r(){let D=!1,he=null,ge=null,Re=null,le=null,Q=null,Le=null,$e=null,Tt=null;return{setTest:function(gt){D||(gt?ne(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(gt){he!==gt&&!D&&(n.stencilMask(gt),he=gt)},setFunc:function(gt,ri,$n){(ge!==gt||Re!==ri||le!==$n)&&(n.stencilFunc(gt,ri,$n),ge=gt,Re=ri,le=$n)},setOp:function(gt,ri,$n){(Q!==gt||Le!==ri||$e!==$n)&&(n.stencilOp(gt,ri,$n),Q=gt,Le=ri,$e=$n)},setLocked:function(gt){D=gt},setClear:function(gt){Tt!==gt&&(n.clearStencil(gt),Tt=gt)},reset:function(){D=!1,he=null,ge=null,Re=null,le=null,Q=null,Le=null,$e=null,Tt=null}}}const o=new t,s=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,w=null,b=null,y=null,R=null,E=null,T=new et(0,0,0),F=0,S=!1,v=null,P=null,B=null,H=null,X=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,oe=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=oe>=2);let N=null,ie={};const pe=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),je=new zt().fromArray(pe),ot=new zt().fromArray(Oe);function dt(D,he,ge,Re){const le=new Uint8Array(4),Q=n.createTexture();n.bindTexture(D,Q),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ge;Le++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(he+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return Q}const J={};J[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),s.setFunc(Hr),Y(!1),xe(Tl),ne(n.CULL_FACE),ce(Di);function ne(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ae(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ve(D,he){return d[D]!==he?(n.bindFramebuffer(D,he),d[D]=he,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Pe(D,he){let ge=p,Re=!1;if(D){ge=f.get(he),ge===void 0&&(ge=[],f.set(he,ge));const le=D.textures;if(ge.length!==le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Le=le.length;Q<Le;Q++)ge[Q]=n.COLOR_ATTACHMENT0+Q;ge.length=le.length,Re=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ge)}function nt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Kt={[rr]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[zh]:n.FUNC_REVERSE_SUBTRACT};Kt[Bh]=n.MIN,Kt[kh]=n.MAX;const C={[Hh]:n.ZERO,[Vh]:n.ONE,[Gh]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[Kh]:n.SRC_ALPHA_SATURATE,[Yh]:n.DST_COLOR,[qh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[Ua]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Xh]:n.ONE_MINUS_DST_ALPHA,[Zh]:n.CONSTANT_COLOR,[jh]:n.ONE_MINUS_CONSTANT_COLOR,[Jh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(D,he,ge,Re,le,Q,Le,$e,Tt,gt){if(D===Di){_===!0&&(Ae(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),D!==Fh){if(D!==m||gt!==S){if((h!==rr||y!==rr)&&(n.blendEquation(n.FUNC_ADD),h=rr,y=rr),gt)switch(D){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Al:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Al:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,b=null,R=null,E=null,T.set(0,0,0),F=0,m=D,S=gt}return}le=le||he,Q=Q||ge,Le=Le||Re,(he!==h||le!==y)&&(n.blendEquationSeparate(Kt[he],Kt[le]),h=he,y=le),(ge!==w||Re!==b||Q!==R||Le!==E)&&(n.blendFuncSeparate(C[ge],C[Re],C[Q],C[Le]),w=ge,b=Re,R=Q,E=Le),($e.equals(T)===!1||Tt!==F)&&(n.blendColor($e.r,$e.g,$e.b,Tt),T.copy($e),F=Tt),m=D,S=!1}function te(D,he){D.side===cn?Ae(n.CULL_FACE):ne(n.CULL_FACE);let ge=D.side===yn;he&&(ge=!ge),Y(ge),D.blending===Or&&D.transparent===!1?ce(Di):ce(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),o.setMask(D.colorWrite);const Re=D.stencilWrite;a.setTest(Re),Re&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function xe(D){D!==Uh?(ne(n.CULL_FACE),D!==P&&(D===Tl?n.cullFace(n.BACK):D===Nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),P=D}function yt(D){D!==B&&(q&&n.lineWidth(D),B=D)}function De(D,he,ge){D?(ne(n.POLYGON_OFFSET_FILL),(H!==he||X!==ge)&&(n.polygonOffset(he,ge),H=he,X=ge)):Ae(n.POLYGON_OFFSET_FILL)}function Je(D){D?ne(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=n.TEXTURE0+K-1),N!==D&&(n.activeTexture(D),N=D)}function Ht(D,he,ge){ge===void 0&&(N===null?ge=n.TEXTURE0+K-1:ge=N);let Re=ie[ge];Re===void 0&&(Re={type:void 0,texture:void 0},ie[ge]=Re),(Re.type!==D||Re.texture!==he)&&(N!==ge&&(n.activeTexture(ge),N=ge),n.bindTexture(D,he||J[D]),Re.type=D,Re.texture=he)}function A(){const D=ie[N];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(D){je.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Ge(D){ot.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ot.copy(D))}function Ne(D,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let Re=ge.get(D);Re===void 0&&(Re=n.getUniformBlockIndex(he,D.name),ge.set(D,Re))}function Se(D,he){const Re=c.get(he).get(D);l.get(he)!==Re&&(n.uniformBlockBinding(he,Re,D.__bindingPointIndex),l.set(he,Re))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},N=null,ie={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,w=null,b=null,y=null,R=null,E=null,T=new et(0,0,0),F=0,S=!1,v=null,P=null,B=null,H=null,X=null,je.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ne,disable:Ae,bindFramebuffer:Ve,drawBuffers:Pe,useProgram:nt,setBlending:ce,setMaterial:te,setFlipSided:Y,setCullFace:xe,setLineWidth:yt,setPolygonOffset:De,setScissorTest:Je,activeTexture:Zt,bindTexture:Ht,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ue,texImage3D:de,updateUBOMapping:Ne,uniformBlockBinding:Se,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Fe,scissor:be,viewport:Ge,reset:Ke}}function j_(n,e,t,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):Ms("canvas")}function _(A,x,k){let Z=1;const re=Ht(A);if((re.width>k||re.height>k)&&(Z=k/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Z*re.width),Fe=Math.floor(Z*re.height);d===void 0&&(d=g($,Fe));const fe=x?g($,Fe):d;return fe.width=$,fe.height=Fe,fe.getContext("2d").drawImage(A,0,0,$,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Fe+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function h(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,Z,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Fe=re?xs:ft.getTransfer(Z);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Fe===vt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(A,x){let k;return A?x===null||x===lr||x===Mo?k=n.DEPTH24_STENCIL8:x===hi?k=n.DEPTH32F_STENCIL8:x===vo&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===lr||x===Mo?k=n.DEPTH_COMPONENT24:x===hi?k=n.DEPTH_COMPONENT32F:x===vo&&(k=n.DEPTH_COMPONENT16),k}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gn&&A.minFilter!==Qn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function E(A){const x=A.target;x.removeEventListener("dispose",E),F(x),x.isVideoTexture&&u.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),v(x)}function F(A){const x=i.get(A);if(x.__webglInit===void 0)return;const k=A.source,Z=f.get(k);if(Z){const re=Z[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(A),Object.keys(Z).length===0&&f.delete(k)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const k=A.source,Z=f.get(k);delete Z[x.__cacheKey],s.memory.textures--}function v(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let re=0;re<x.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let Z=0,re=k.length;Z<re;Z++){const $=i.get(k[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(k[Z])}i.remove(A)}let P=0;function B(){P=0}function H(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function K(A,x){const k=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function q(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function oe(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(A,x){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ne(k,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const N={[Wa]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},ie={[Gn]:n.NEAREST,[uf]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Xs]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},pe={[pf]:n.NEVER,[Mf]:n.ALWAYS,[mf]:n.LESS,[xd]:n.LEQUAL,[gf]:n.EQUAL,[vf]:n.GEQUAL,[_f]:n.GREATER,[xf]:n.NOTEQUAL};function Oe(A,x){if(x.type===hi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Qn||x.magFilter===Xs||x.magFilter===Uo||x.magFilter===cr||x.minFilter===Qn||x.minFilter===Xs||x.minFilter===Uo||x.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,N[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,N[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,N[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ie[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Gn||x.minFilter!==Uo&&x.minFilter!==cr||x.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function je(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E));const Z=x.source;let re=f.get(Z);re===void 0&&(re={},f.set(Z,re));const $=X(x);if($!==A.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),re[$].usedTimes++;const Fe=re[A.__cacheKey];Fe!==void 0&&(re[A.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(x)),A.__cacheKey=$,A.__webglTexture=re[$].texture}return k}function ot(A,x,k){return Math.floor(Math.floor(A/k)/x)}function dt(A,x,k,Z){const $=A.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,Z,x.data);else{$.sort((de,be)=>de.start-be.start);let Fe=0;for(let de=1;de<$.length;de++){const be=$[Fe],Ge=$[de],Ne=be.start+be.count,Se=ot(Ge.start,x.width,4),Ke=ot(be.start,x.width,4);Ge.start<=Ne+1&&Se===Ke&&ot(Ge.start+Ge.count-1,x.width,4)===Se?be.count=Math.max(be.count,Ge.start+Ge.count-be.start):(++Fe,$[Fe]=Ge)}$.length=Fe+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let de=0,be=$.length;de<be;de++){const Ge=$[de],Ne=Math.floor(Ge.start/4),Se=Math.ceil(Ge.count/4),Ke=Ne%x.width,D=Math.floor(Ne/x.width),he=Se,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ke,D,he,ge,k,Z,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function J(A,x,k){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);const re=je(A,x),$=x.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+k);const Fe=i.get($);if($.version!==Fe.__version||re===!0){t.activeTexture(n.TEXTURE0+k);const fe=ft.getPrimaries(ft.workingColorSpace),Ie=x.colorSpace===Ci?null:ft.getPrimaries(x.colorSpace),Ue=x.colorSpace===Ci||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let de=_(x.image,!1,r.maxTextureSize);de=Zt(x,de);const be=o.convert(x.format,x.colorSpace),Ge=o.convert(x.type);let Ne=b(x.internalFormat,be,Ge,x.colorSpace,x.isVideoTexture);Oe(Z,x);let Se;const Ke=x.mipmaps,D=x.isVideoTexture!==!0,he=Fe.__version===void 0||re===!0,ge=$.dataReady,Re=R(x,de);if(x.isDepthTexture)Ne=y(x.format===So,x.type),he&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ne,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,Ge,null));else if(x.isDataTexture)if(Ke.length>0){D&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,Ke[0].width,Ke[0].height);for(let le=0,Q=Ke.length;le<Q;le++)Se=Ke[le],D?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Se.width,Se.height,be,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,le,Ne,Se.width,Se.height,0,be,Ge,Se.data);x.generateMipmaps=!1}else D?(he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,de.width,de.height),ge&&dt(x,de,be,Ge)):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,Ge,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ne,Ke[0].width,Ke[0].height,de.depth);for(let le=0,Q=Ke.length;le<Q;le++)if(Se=Ke[le],x.format!==Hn)if(be!==null)if(D){if(ge)if(x.layerUpdates.size>0){const Le=ou(Se.width,Se.height,x.format,x.type);for(const $e of x.layerUpdates){const Tt=Se.data.subarray($e*Le/Se.data.BYTES_PER_ELEMENT,($e+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,Se.width,Se.height,1,be,Tt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,de.depth,be,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Ne,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,de.depth,be,Ge,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Ne,Se.width,Se.height,de.depth,0,be,Ge,Se.data)}else{D&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,Ke[0].width,Ke[0].height);for(let le=0,Q=Ke.length;le<Q;le++)Se=Ke[le],x.format!==Hn?be!==null?D?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Se.width,Se.height,be,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,le,Ne,Se.width,Se.height,0,be,Ge,Se.data)}else if(x.isDataArrayTexture)if(D){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ne,de.width,de.height,de.depth),ge)if(x.layerUpdates.size>0){const le=ou(de.width,de.height,x.format,x.type);for(const Q of x.layerUpdates){const Le=de.data.subarray(Q*le/de.data.BYTES_PER_ELEMENT,(Q+1)*le/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,de.width,de.height,1,be,Ge,Le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,Ge,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,be,Ge,de.data);else if(x.isData3DTexture)D?(he&&t.texStorage3D(n.TEXTURE_3D,Re,Ne,de.width,de.height,de.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,Ge,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,be,Ge,de.data);else if(x.isFramebufferTexture){if(he)if(D)t.texStorage2D(n.TEXTURE_2D,Re,Ne,de.width,de.height);else{let le=de.width,Q=de.height;for(let Le=0;Le<Re;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ne,le,Q,0,be,Ge,null),le>>=1,Q>>=1}}else if(Ke.length>0){if(D&&he){const le=Ht(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ne,le.width,le.height)}for(let le=0,Q=Ke.length;le<Q;le++)Se=Ke[le],D?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be,Ge,Se):t.texImage2D(n.TEXTURE_2D,le,Ne,be,Ge,Se);x.generateMipmaps=!1}else if(D){if(he){const le=Ht(de);t.texStorage2D(n.TEXTURE_2D,Re,Ne,le.width,le.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ge,de)}else t.texImage2D(n.TEXTURE_2D,0,Ne,be,Ge,de);m(x)&&h(Z),Fe.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ne(A,x,k){if(x.image.length!==6)return;const Z=je(A,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const $=i.get(re);if(re.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);const Fe=ft.getPrimaries(ft.workingColorSpace),fe=x.colorSpace===Ci?null:ft.getPrimaries(x.colorSpace),Ie=x.colorSpace===Ci||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ue=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!Ue&&!de?be[Q]=_(x.image[Q],!0,r.maxCubemapSize):be[Q]=de?x.image[Q].image:x.image[Q],be[Q]=Zt(x,be[Q]);const Ge=be[0],Ne=o.convert(x.format,x.colorSpace),Se=o.convert(x.type),Ke=b(x.internalFormat,Ne,Se,x.colorSpace),D=x.isVideoTexture!==!0,he=$.__version===void 0||Z===!0,ge=re.dataReady;let Re=R(x,Ge);Oe(n.TEXTURE_CUBE_MAP,x);let le;if(Ue){D&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ke,Ge.width,Ge.height);for(let Q=0;Q<6;Q++){le=be[Q].mipmaps;for(let Le=0;Le<le.length;Le++){const $e=le[Le];x.format!==Hn?Ne!==null?D?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,$e.width,$e.height,Ne,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,$e.width,$e.height,Ne,Se,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,Ke,$e.width,$e.height,0,Ne,Se,$e.data)}}}else{if(le=x.mipmaps,D&&he){le.length>0&&Re++;const Q=Ht(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(de){D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,Ne,Se,be[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,be[Q].width,be[Q].height,0,Ne,Se,be[Q].data);for(let Le=0;Le<le.length;Le++){const Tt=le[Le].image[Q].image;D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,Tt.width,Tt.height,Ne,Se,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,Ke,Tt.width,Tt.height,0,Ne,Se,Tt.data)}}else{D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Se,be[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,Ne,Se,be[Q]);for(let Le=0;Le<le.length;Le++){const $e=le[Le];D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,Ne,Se,$e.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,Ke,Ne,Se,$e.image[Q])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),$.__version=re.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ae(A,x,k,Z,re,$){const Fe=o.convert(k.format,k.colorSpace),fe=o.convert(k.type),Ie=b(k.internalFormat,Fe,fe,k.colorSpace),Ue=i.get(x),de=i.get(k);if(de.__renderTarget=x,!Ue.__hasExternalTextures){const be=Math.max(1,x.width>>$),Ge=Math.max(1,x.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Ie,be,Ge,x.depth,0,Fe,fe,null):t.texImage2D(re,$,Ie,be,Ge,0,Fe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,re,de.__webglTexture,0,yt(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,re,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const Z=x.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,$=y(x.stencilBuffer,re),Fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=yt(x);De(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,A)}else{const Z=x.textures;for(let re=0;re<Z.length;re++){const $=Z[re],Fe=o.convert($.format,$.colorSpace),fe=o.convert($.type),Ie=b($.internalFormat,Fe,fe,$.colorSpace),Ue=yt(x);k&&De(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ie,x.width,x.height):De(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const re=Z.__webglTexture,$=yt(x);if(x.depthTexture.format===yo)De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===So)De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function nt(A){const x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=Z}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=A.texture.mipmaps;Z&&Z.length>0?Pe(x.__webglFramebuffer[0],A):Pe(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[Z],A,!1);else{const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{const Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,A,!1);else{const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(A,x,k){const Z=i.get(A);x!==void 0&&Ae(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&nt(A)}function C(A){const x=A.texture,k=i.get(A),Z=i.get(x);A.addEventListener("dispose",T);const re=A.textures,$=A.isWebGLCubeRenderTarget===!0,Fe=re.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,s.memory.textures++),$){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)k.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else k.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<x.mipmaps.length;fe++)k.__webglFramebuffer[fe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let fe=0,Ie=re.length;fe<Ie;fe++){const Ue=i.get(re[fe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&De(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ie=re[fe];k.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);const Ue=o.convert(Ie.format,Ie.colorSpace),de=o.convert(Ie.type),be=b(Ie.internalFormat,Ue,de,Ie.colorSpace,A.isXRRenderTarget===!0),Ge=yt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,be,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,x);for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[fe][Ie],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else Ae(k.__webglFramebuffer[fe],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let fe=0,Ie=re.length;fe<Ie;fe++){const Ue=re[fe],de=i.get(Ue);let be=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,de.__webglTexture),Oe(be,Ue),Ae(k.__webglFramebuffer,A,Ue,n.COLOR_ATTACHMENT0+fe,be,0),m(Ue)&&h(be)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Oe(fe,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[Ie],A,x,n.COLOR_ATTACHMENT0,fe,Ie);else Ae(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,fe,0);m(x)&&h(fe),t.unbindTexture()}A.depthBuffer&&nt(A)}function ce(A){const x=A.textures;for(let k=0,Z=x.length;k<Z;k++){const re=x[k];if(m(re)){const $=w(A),Fe=i.get(re).__webglTexture;t.bindTexture($,Fe),h($),t.unbindTexture()}}}const te=[],Y=[];function xe(A){if(A.samples>0){if(De(A)===!1){const x=A.textures,k=A.width,Z=A.height;let re=n.COLOR_BUFFER_BIT;const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(A),fe=x.length>1;if(fe)for(let Ue=0;Ue<x.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ie=A.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<x.length;Ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const de=i.get(x[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,re,n.NEAREST),l===!0&&(te.length=0,Y.length=0,te.push(n.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push($),Y.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ue=0;Ue<x.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const de=i.get(x[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function yt(A){return Math.min(r.maxSamples,A.samples)}function De(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Je(A){const x=s.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Zt(A,x){const k=A.colorSpace,Z=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Wr&&k!==Ci&&(ft.getTransfer(k)===vt?(Z!==Hn||re!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=oe,this.setTextureCube=W,this.rebindTextures=Kt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=De}function J_(n,e){function t(i,r=Ci){let o;const s=ft.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return n.BYTE;if(i===ud)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Dc)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Ro)return n.HALF_FLOAT;if(i===fd)return n.ALPHA;if(i===pd)return n.RGB;if(i===Hn)return n.RGBA;if(i===yo)return n.DEPTH_COMPONENT;if(i===So)return n.DEPTH_STENCIL;if(i===md)return n.RED;if(i===Nc)return n.RED_INTEGER;if(i===gd)return n.RG;if(i===Fc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===as||i===cs||i===ls||i===us)if(s===vt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===as)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ls)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===us)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===as)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ls)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===us)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===Ya||i===$a||i===Ka)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Xa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===ja||i===Ja)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Za||i===ja)return s===vt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ja)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qa||i===ec||i===tc||i===nc||i===ic||i===rc||i===oc||i===sc||i===ac||i===cc||i===lc||i===uc||i===dc||i===hc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Qa)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return s===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===pc||i===mc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===fc)return s===vt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===_c||i===xc||i===vc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===gc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bi({vertexShader:Q_,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nx extends Yr{constructor(e,t){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new tx,h={},w=t.getContextAttributes();let b=null,y=null;const R=[],E=[],T=new ut;let F=null;const S=new Dn;S.viewport=new zt;const v=new Dn;v.viewport=new zt;const P=[S,v],B=new y0;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=R[J];return ne===void 0&&(ne=new fa,R[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=R[J];return ne===void 0&&(ne=new fa,R[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=R[J];return ne===void 0&&(ne=new fa,R[J]=ne),ne.getHandSpace()};function K(J){const ne=E.indexOf(J.inputSource);if(ne===-1)return;const Ae=R[ne];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,c||s),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",oe);for(let J=0;J<R.length;J++){const ne=E[J];ne!==null&&(E[J]=null,R[J].disconnect(ne))}H=null,X=null,m.reset();for(const J in h)delete h[J];e.setRenderTarget(b),p=null,f=null,d=null,r=null,y=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",q),r.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ve=null,Pe=null;w.depth&&(Pe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=w.stencil?So:yo,Ve=w.stencil?Mo:lr);const nt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(nt),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ur(f.textureWidth,f.textureHeight,{format:Hn,type:ni,depthTexture:new Rd(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ur(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),dt.setContext(r),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(J){for(let ne=0;ne<J.removed.length;ne++){const Ae=J.removed[ne],Ve=E.indexOf(Ae);Ve>=0&&(E[Ve]=null,R[Ve].disconnect(Ae))}for(let ne=0;ne<J.added.length;ne++){const Ae=J.added[ne];let Ve=E.indexOf(Ae);if(Ve===-1){for(let nt=0;nt<R.length;nt++)if(nt>=E.length){E.push(Ae),Ve=nt;break}else if(E[nt]===null){E[nt]=Ae,Ve=nt;break}if(Ve===-1)break}const Pe=R[Ve];Pe&&Pe.connect(Ae)}}const W=new I,N=new I;function ie(J,ne,Ae){W.setFromMatrixPosition(ne.matrixWorld),N.setFromMatrixPosition(Ae.matrixWorld);const Ve=W.distanceTo(N),Pe=ne.projectionMatrix.elements,nt=Ae.projectionMatrix.elements,Kt=Pe[14]/(Pe[10]-1),C=Pe[14]/(Pe[10]+1),ce=(Pe[9]+1)/Pe[5],te=(Pe[9]-1)/Pe[5],Y=(Pe[8]-1)/Pe[0],xe=(nt[8]+1)/nt[0],yt=Kt*Y,De=Kt*xe,Je=Ve/(-Y+xe),Zt=Je*-Y;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Zt),J.translateZ(Je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ht=Kt+Je,A=C+Je,x=yt-Zt,k=De+(Ve-Zt),Z=ce*C/A*Ht,re=te*C/A*Ht;J.projectionMatrix.makePerspective(x,k,Z,re,Ht,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pe(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ne=J.near,Ae=J.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),B.near=v.near=S.near=ne,B.far=v.far=S.far=Ae,(H!==B.near||X!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,X=B.far),B.layers.mask=J.layers.mask|6,S.layers.mask=B.layers.mask&3,v.layers.mask=B.layers.mask&5;const Ve=J.parent,Pe=B.cameras;pe(B,Ve);for(let nt=0;nt<Pe.length;nt++)pe(Pe[nt],Ve);Pe.length===2?ie(B,S,v):B.projectionMatrix.copy(S.projectionMatrix),Oe(J,B,Ve)};function Oe(J,ne,Ae){Ae===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return h[J]};let je=null;function ot(J,ne){if(u=ne.getViewerPose(c||s),g=ne,u!==null){const Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ve=!1;Ae.length!==B.cameras.length&&(B.cameras.length=0,Ve=!0);for(let C=0;C<Ae.length;C++){const ce=Ae[C];let te=null;if(p!==null)te=p.getViewport(ce);else{const xe=d.getViewSubImage(f,ce);te=xe.viewport,C===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let Y=P[C];Y===void 0&&(Y=new Dn,Y.layers.enable(C),Y.viewport=new zt,P[C]=Y),Y.matrix.fromArray(ce.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ce.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(te.x,te.y,te.width,te.height),C===0&&(B.matrix.copy(Y.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ve===!0&&B.cameras.push(Y)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const C=d.getDepthInformation(Ae[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<Ae.length;C++){const ce=Ae[C].camera;if(ce){let te=h[ce];te||(te=new Cd,h[ce]=te);const Y=d.getCameraImage(ce);te.sourceTexture=Y}}}}for(let Ae=0;Ae<R.length;Ae++){const Ve=E[Ae],Pe=R[Ae];Ve!==null&&Pe!==void 0&&Pe.update(Ve,ne,c||s)}je&&je(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const dt=new Dd;dt.setAnimationLoop(ot),this.setAnimationLoop=function(J){je=J},this.dispose=function(){}}}const er=new Rn,ix=new It;function rx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,bd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(m,h):h.isMeshToonMaterial?(o(m,h),d(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h)):h.isMeshStandardMaterial?(o(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(o(m,h),g(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),_(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,w,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===yn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===yn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const w=e.get(h),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(er)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,w,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ox(n,e,t,i){let r={},o={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const y=b.program;i.uniformBlockBinding(w,y)}function c(w,b){let y=r[w.id];y===void 0&&(g(w),y=u(w),r[w.id]=y,w.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(w,R);const E=e.render.frame;o[w.id]!==E&&(f(w),o[w.id]=E)}function u(w){const b=d();w.__bindingPointIndex=b;const y=n.createBuffer(),R=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let w=0;w<a;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=r[w.id],y=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,T=y.length;E<T;E++){const F=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,v=F.length;S<v;S++){const P=F[S];if(p(P,E,S,R)===!0){const B=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let K=0;K<H.length;K++){const q=H[K],oe=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+X,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,X),X+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,b,y,R){const E=w.value,T=b+"_"+y;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const F=R[T];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return R[T]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function g(w){const b=w.uniforms;let y=0;const R=16;for(let T=0,F=b.length;T<F;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,P=S.length;v<P;v++){const B=S[v],H=Array.isArray(B.value)?B.value:[B.value];for(let X=0,K=H.length;X<K;X++){const q=H[X],oe=_(q),W=y%R,N=W%oe.boundary,ie=W+N;y+=N,ie!==0&&R-ie<oe.storage&&(y+=R-ie),B.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=oe.storage}}}const E=y%R;return E>0&&(y+=R-E),w.__size=y,w.__cache={},this}function _(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const y=s.indexOf(b.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function h(){for(const w in r)n.deleteBuffer(r[w]);s=[],r={},o={}}return{bind:l,update:c,dispose:h}}class sx{constructor(e={}){const{canvas:t=Of(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=vn;let E=0,T=0,F=null,S=-1,v=null;const P=new zt,B=new zt;let H=null;const X=new et(0);let K=0,q=t.width,oe=t.height,W=1,N=null,ie=null;const pe=new zt(0,0,q,oe),Oe=new zt(0,0,q,oe);let je=!1;const ot=new Vc;let dt=!1,J=!1;const ne=new It,Ae=new I,Ve=new zt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Kt(){return F===null?W:1}let C=i;function ce(M,O){return t.getContext(M,O)}try{const M={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lc}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),C===null){const O="webgl2";if(C=ce(O,M),C===null)throw ce(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let te,Y,xe,yt,De,Je,Zt,Ht,A,x,k,Z,re,$,Fe,fe,Ie,Ue,de,be,Ge,Ne,Se,Ke;function D(){te=new gg(C),te.init(),Ne=new J_(C,te),Y=new lg(C,te,e,Ne),xe=new Z_(C,te),Y.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),yt=new vg(C),De=new O_,Je=new j_(C,te,xe,De,Y,Ne,yt),Zt=new dg(y),Ht=new mg(y),A=new w0(C),Se=new ag(C,A),x=new _g(C,A,yt,Se),k=new yg(C,x,A,yt),de=new Mg(C,Y,Je),fe=new ug(De),Z=new F_(y,Zt,Ht,te,Y,Se,fe),re=new rx(y,De),$=new B_,Fe=new q_(te),Ue=new sg(y,Zt,Ht,xe,k,p,l),Ie=new $_(y,k,Y),Ke=new ox(C,yt,Y,xe),be=new cg(C,te,yt),Ge=new xg(C,te,yt),yt.programs=Z.programs,y.capabilities=Y,y.extensions=te,y.properties=De,y.renderLists=$,y.shadowMap=Ie,y.state=xe,y.info=yt}D();const he=new nx(y,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(q,oe,!1))},this.getSize=function(M){return M.set(q,oe)},this.setSize=function(M,O,V=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=M,oe=O,t.width=Math.floor(M*W),t.height=Math.floor(O*W),V===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(q*W,oe*W).floor()},this.setDrawingBufferSize=function(M,O,V){q=M,oe=O,W=V,t.width=Math.floor(M*V),t.height=Math.floor(O*V),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,O,V,G){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,O,V,G),xe.viewport(P.copy(pe).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,O,V,G){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,O,V,G),xe.scissor(B.copy(Oe).multiplyScalar(W).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){xe.setScissorTest(je=M)},this.setOpaqueSort=function(M){N=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,V=!0){let G=0;if(M){let z=!1;if(F!==null){const ue=F.texture.format;z=ue===Oc||ue===Fc||ue===Nc}if(z){const ue=F.texture.type,Ee=ue===ni||ue===lr||ue===vo||ue===Mo||ue===Ic||ue===Uc,Ce=Ue.getClearColor(),we=Ue.getClearAlpha(),He=Ce.r,We=Ce.g,ze=Ce.b;Ee?(g[0]=He,g[1]=We,g[2]=ze,g[3]=we,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=He,_[1]=We,_[2]=ze,_[3]=we,C.clearBufferiv(C.COLOR,0,_))}else G|=C.COLOR_BUFFER_BIT}O&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ue.dispose(),$.dispose(),Fe.dispose(),De.dispose(),Zt.dispose(),Ht.dispose(),k.dispose(),Se.dispose(),Ke.dispose(),Z.dispose(),he.dispose(),he.removeEventListener("sessionstart",$n),he.removeEventListener("sessionend",Ml),Yi.stop()};function ge(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=yt.autoReset,O=Ie.enabled,V=Ie.autoUpdate,G=Ie.needsUpdate,z=Ie.type;D(),yt.autoReset=M,Ie.enabled=O,Ie.autoUpdate=V,Ie.needsUpdate=G,Ie.type=z}function le(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Q(M){const O=M.target;O.removeEventListener("dispose",Q),Le(O)}function Le(M){$e(M),De.remove(M)}function $e(M){const O=De.get(M).programs;O!==void 0&&(O.forEach(function(V){Z.releaseProgram(V)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,V,G,z,ue){O===null&&(O=Pe);const Ee=z.isMesh&&z.matrixWorld.determinant()<0,Ce=Rh(M,O,V,G,z);xe.setMaterial(G,Ee);let we=V.index,He=1;if(G.wireframe===!0){if(we=x.getWireframeAttribute(V),we===void 0)return;He=2}const We=V.drawRange,ze=V.attributes.position;let it=We.start*He,xt=(We.start+We.count)*He;ue!==null&&(it=Math.max(it,ue.start*He),xt=Math.min(xt,(ue.start+ue.count)*He)),we!==null?(it=Math.max(it,0),xt=Math.min(xt,we.count)):ze!=null&&(it=Math.max(it,0),xt=Math.min(xt,ze.count));const Ft=xt-it;if(Ft<0||Ft===1/0)return;Se.setup(z,G,Ce,V,we);let Rt,St=be;if(we!==null&&(Rt=A.get(we),St=Ge,St.setIndex(Rt)),z.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*Kt()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(z.isLine){let Be=G.linewidth;Be===void 0&&(Be=1),xe.setLineWidth(Be*Kt()),z.isLineSegments?St.setMode(C.LINES):z.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else z.isPoints?St.setMode(C.POINTS):z.isSprite&&St.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Be=z._multiDrawStarts,Lt=z._multiDrawCounts,ht=z._multiDrawCount,Sn=we?A.get(we).bytesPerElement:1,mr=De.get(G).currentProgram.getUniforms();for(let En=0;En<ht;En++)mr.setValue(C,"_gl_DrawID",En),St.render(Be[En]/Sn,Lt[En])}else if(z.isInstancedMesh)St.renderInstances(it,Ft,z.count);else if(V.isInstancedBufferGeometry){const Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,Be);St.renderInstances(it,Ft,Lt)}else St.render(it,Ft)};function Tt(M,O,V){M.transparent===!0&&M.side===cn&&M.forceSinglePass===!1?(M.side=yn,M.needsUpdate=!0,Io(M,O,V),M.side=zi,M.needsUpdate=!0,Io(M,O,V),M.side=cn):Io(M,O,V)}this.compile=function(M,O,V=null){V===null&&(V=M),h=Fe.get(V),h.init(O),b.push(h),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),M!==V&&M.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const G=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){const Ce=ue[Ee];Tt(Ce,V,z),G.add(Ce)}else Tt(ue,V,z),G.add(ue)}),h=b.pop(),G},this.compileAsync=function(M,O,V=null){const G=this.compile(M,O,V);return new Promise(z=>{function ue(){if(G.forEach(function(Ee){De.get(Ee).currentProgram.isReady()&&G.delete(Ee)}),G.size===0){z(M);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gt=null;function ri(M){gt&&gt(M)}function $n(){Yi.stop()}function Ml(){Yi.start()}const Yi=new Dd;Yi.setAnimationLoop(ri),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(M){gt=M,he.setAnimationLoop(M),M===null?Yi.stop():Yi.start()},he.addEventListener("sessionstart",$n),he.addEventListener("sessionend",Ml),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,O,F),h=Fe.get(M,b.length),h.init(O),b.push(h),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ot.setFromProjectionMatrix(ne,ei,O.reversedDepth),J=this.localClippingEnabled,dt=fe.init(this.clippingPlanes,J),m=$.get(M,w.length),m.init(),w.push(m),he.enabled===!0&&he.isPresenting===!0){const ue=y.xr.getDepthSensingMesh();ue!==null&&Ws(ue,O,-1/0,y.sortObjects)}Ws(M,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(N,ie),nt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,nt&&Ue.addToRenderList(m,M),this.info.render.frame++,dt===!0&&fe.beginShadows();const V=h.state.shadowsArray;Ie.render(V,M,O),dt===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,z=m.transmissive;if(h.setupLights(),O.isArrayCamera){const ue=O.cameras;if(z.length>0)for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++){const we=ue[Ee];Sl(G,z,M,we)}nt&&Ue.render(M);for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++){const we=ue[Ee];yl(m,M,we,we.viewport)}}else z.length>0&&Sl(G,z,M,O),nt&&Ue.render(M),yl(m,M,O);F!==null&&T===0&&(Je.updateMultisampleRenderTarget(F),Je.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(y,M,O),Se.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],dt===!0&&fe.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ws(M,O,V,G){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)h.pushLight(M),M.castShadow&&h.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ot.intersectsSprite(M)){G&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ne);const Ee=k.update(M),Ce=M.material;Ce.visible&&m.push(M,Ee,Ce,V,Ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ot.intersectsObject(M))){const Ee=k.update(M),Ce=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){const we=Ee.groups;for(let He=0,We=we.length;He<We;He++){const ze=we[He],it=Ce[ze.materialIndex];it&&it.visible&&m.push(M,Ee,it,V,Ve.z,ze)}}else Ce.visible&&m.push(M,Ee,Ce,V,Ve.z,null)}}const ue=M.children;for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++)Ws(ue[Ee],O,V,G)}function yl(M,O,V,G){const z=M.opaque,ue=M.transmissive,Ee=M.transparent;h.setupLightsView(V),dt===!0&&fe.setGlobalState(y.clippingPlanes,V),G&&xe.viewport(P.copy(G)),z.length>0&&Do(z,O,V),ue.length>0&&Do(ue,O,V),Ee.length>0&&Do(Ee,O,V),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Sl(M,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[G.id]===void 0&&(h.state.transmissionRenderTarget[G.id]=new ur(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ro:ni,minFilter:cr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const ue=h.state.transmissionRenderTarget[G.id],Ee=G.viewport||P;ue.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);const Ce=y.getRenderTarget(),we=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(X),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Ue.render(V);const We=y.toneMapping;y.toneMapping=Ii;const ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),h.setupLightsView(G),dt===!0&&fe.setGlobalState(y.clippingPlanes,G),Do(M,V,G),Je.updateMultisampleRenderTarget(ue),Je.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let xt=0,Ft=O.length;xt<Ft;xt++){const Rt=O[xt],St=Rt.object,Be=Rt.geometry,Lt=Rt.material,ht=Rt.group;if(Lt.side===cn&&St.layers.test(G.layers)){const Sn=Lt.side;Lt.side=yn,Lt.needsUpdate=!0,El(St,V,G,Be,Lt,ht),Lt.side=Sn,Lt.needsUpdate=!0,it=!0}}it===!0&&(Je.updateMultisampleRenderTarget(ue),Je.updateRenderTargetMipmap(ue))}y.setRenderTarget(Ce,we,He),y.setClearColor(X,K),ze!==void 0&&(G.viewport=ze),y.toneMapping=We}function Do(M,O,V){const G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ue=M.length;z<ue;z++){const Ee=M[z],Ce=Ee.object,we=Ee.geometry,He=Ee.group;let We=Ee.material;We.allowOverride===!0&&G!==null&&(We=G),Ce.layers.test(V.layers)&&El(Ce,O,V,we,We,He)}}function El(M,O,V,G,z,ue){M.onBeforeRender(y,O,V,G,z,ue),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(y,O,V,G,M,ue),z.transparent===!0&&z.side===cn&&z.forceSinglePass===!1?(z.side=yn,z.needsUpdate=!0,y.renderBufferDirect(V,O,G,z,M,ue),z.side=zi,z.needsUpdate=!0,y.renderBufferDirect(V,O,G,z,M,ue),z.side=cn):y.renderBufferDirect(V,O,G,z,M,ue),M.onAfterRender(y,O,V,G,z,ue)}function Io(M,O,V){O.isScene!==!0&&(O=Pe);const G=De.get(M),z=h.state.lights,ue=h.state.shadowsArray,Ee=z.state.version,Ce=Z.getParameters(M,z.state,ue,O,V),we=Z.getProgramCacheKey(Ce);let He=G.programs;G.environment=M.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(M.isMeshStandardMaterial?Ht:Zt).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",Q),He=new Map,G.programs=He);let We=He.get(we);if(We!==void 0){if(G.currentProgram===We&&G.lightsStateVersion===Ee)return wl(M,Ce),We}else Ce.uniforms=Z.getUniforms(M),M.onBeforeCompile(Ce,y),We=Z.acquireProgram(Ce,we),He.set(we,We),G.uniforms=Ce.uniforms;const ze=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ze.clippingPlanes=fe.uniform),wl(M,Ce),G.needsLights=Ph(M),G.lightsStateVersion=Ee,G.needsLights&&(ze.ambientLightColor.value=z.state.ambient,ze.lightProbe.value=z.state.probe,ze.directionalLights.value=z.state.directional,ze.directionalLightShadows.value=z.state.directionalShadow,ze.spotLights.value=z.state.spot,ze.spotLightShadows.value=z.state.spotShadow,ze.rectAreaLights.value=z.state.rectArea,ze.ltc_1.value=z.state.rectAreaLTC1,ze.ltc_2.value=z.state.rectAreaLTC2,ze.pointLights.value=z.state.point,ze.pointLightShadows.value=z.state.pointShadow,ze.hemisphereLights.value=z.state.hemi,ze.directionalShadowMap.value=z.state.directionalShadowMap,ze.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ze.spotShadowMap.value=z.state.spotShadowMap,ze.spotLightMatrix.value=z.state.spotLightMatrix,ze.spotLightMap.value=z.state.spotLightMap,ze.pointShadowMap.value=z.state.pointShadowMap,ze.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=We,G.uniformsList=null,We}function bl(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=ds.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function wl(M,O){const V=De.get(M);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Rh(M,O,V,G,z){O.isScene!==!0&&(O=Pe),Je.resetTextureUnits();const ue=O.fog,Ee=G.isMeshStandardMaterial?O.environment:null,Ce=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Wr,we=(G.isMeshStandardMaterial?Ht:Zt).get(G.envMap||Ee),He=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ze=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,xt=!!V.morphAttributes.color;let Ft=Ii;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ft=y.toneMapping);const Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,St=Rt!==void 0?Rt.length:0,Be=De.get(G),Lt=h.state.lights;if(dt===!0&&(J===!0||M!==v)){const ln=M===v&&G.id===S;fe.setState(G,M,ln)}let ht=!1;G.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Lt.state.version||Be.outputColorSpace!==Ce||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==we||G.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==We||Be.morphTargets!==ze||Be.morphNormals!==it||Be.morphColors!==xt||Be.toneMapping!==Ft||Be.morphTargetsCount!==St)&&(ht=!0):(ht=!0,Be.__version=G.version);let Sn=Be.currentProgram;ht===!0&&(Sn=Io(G,O,z));let mr=!1,En=!1,no=!1;const Dt=Sn.getUniforms(),Cn=Be.uniforms;if(xe.useProgram(Sn.program)&&(mr=!0,En=!0,no=!0),G.id!==S&&(S=G.id,En=!0),mr||v!==M){xe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Dt.setValue(C,"projectionMatrix",M.projectionMatrix),Dt.setValue(C,"viewMatrix",M.matrixWorldInverse);const gn=Dt.map.cameraPosition;gn!==void 0&&gn.setValue(C,Ae.setFromMatrixPosition(M.matrixWorld)),Y.logarithmicDepthBuffer&&Dt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Dt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,En=!0,no=!0)}if(z.isSkinnedMesh){Dt.setOptional(C,z,"bindMatrix"),Dt.setOptional(C,z,"bindMatrixInverse");const ln=z.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Dt.setValue(C,"boneTexture",ln.boneTexture,Je))}z.isBatchedMesh&&(Dt.setOptional(C,z,"batchingTexture"),Dt.setValue(C,"batchingTexture",z._matricesTexture,Je),Dt.setOptional(C,z,"batchingIdTexture"),Dt.setValue(C,"batchingIdTexture",z._indirectTexture,Je),Dt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&Dt.setValue(C,"batchingColorTexture",z._colorsTexture,Je));const Pn=V.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&de.update(z,V,Sn),(En||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Dt.setValue(C,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Cn.envMap.value=we,Cn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),En&&(Dt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&Ch(Cn,no),ue&&G.fog===!0&&re.refreshFogUniforms(Cn,ue),re.refreshMaterialUniforms(Cn,G,W,oe,h.state.transmissionRenderTarget[M.id]),ds.upload(C,bl(Be),Cn,Je)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ds.upload(C,bl(Be),Cn,Je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Dt.setValue(C,"center",z.center),Dt.setValue(C,"modelViewMatrix",z.modelViewMatrix),Dt.setValue(C,"normalMatrix",z.normalMatrix),Dt.setValue(C,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ln=G.uniformsGroups;for(let gn=0,qs=ln.length;gn<qs;gn++){const $i=ln[gn];Ke.update($i,Sn),Ke.bind($i,Sn)}}return Sn}function Ch(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Ph(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,O,V){const G=De.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=O,De.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){const V=De.get(M);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const Lh=C.createFramebuffer();this.setRenderTarget=function(M,O=0,V=0){F=M,E=O,T=V;let G=!0,z=null,ue=!1,Ee=!1;if(M){const we=De.get(M);if(we.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(we.__webglFramebuffer===void 0)Je.setupRenderTarget(M);else if(we.__hasExternalTextures)Je.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ze=M.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&De.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(M)}}const He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ee=!0);const We=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(We[O])?z=We[O][V]:z=We[O],ue=!0):M.samples>0&&Je.useMultisampledRTT(M)===!1?z=De.get(M).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[V]:z=We,P.copy(M.viewport),B.copy(M.scissor),H=M.scissorTest}else P.copy(pe).multiplyScalar(W).floor(),B.copy(Oe).multiplyScalar(W).floor(),H=je;if(V!==0&&(z=Lh),xe.bindFramebuffer(C.FRAMEBUFFER,z)&&G&&xe.drawBuffers(M,z),xe.viewport(P),xe.scissor(B),xe.setScissorTest(H),ue){const we=De.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,V)}else if(Ee){const we=O;for(let He=0;He<M.textures.length;He++){const We=De.get(M.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,We.__webglTexture,V,we)}}else if(M!==null&&V!==0){const we=De.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(M,O,V,G,z,ue,Ee,Ce=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){xe.bindFramebuffer(C.FRAMEBUFFER,we);try{const He=M.textures[Ce],We=He.format,ze=He.type;if(!Y.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-G&&V>=0&&V<=M.height-z&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(O,V,G,z,Ne.convert(We),Ne.convert(ze),ue))}finally{const He=F!==null?De.get(F).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,O,V,G,z,ue,Ee,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we)if(O>=0&&O<=M.width-G&&V>=0&&V<=M.height-z){xe.bindFramebuffer(C.FRAMEBUFFER,we);const He=M.textures[Ce],We=He.format,ze=He.type;if(!Y.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(O,V,G,z,Ne.convert(We),Ne.convert(ze),0);const xt=F!==null?De.get(F).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,xt);const Ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await zf(C,Ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(it),C.deleteSync(Ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,V=0){const G=Math.pow(2,-V),z=Math.floor(M.image.width*G),ue=Math.floor(M.image.height*G),Ee=O!==null?O.x:0,Ce=O!==null?O.y:0;Je.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,Ee,Ce,z,ue),xe.unbindTexture()};const Dh=C.createFramebuffer(),Ih=C.createFramebuffer();this.copyTextureToTexture=function(M,O,V=null,G=null,z=0,ue=null){ue===null&&(z!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=z,z=0):ue=0);let Ee,Ce,we,He,We,ze,it,xt,Ft;const Rt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(V!==null)Ee=V.max.x-V.min.x,Ce=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,He=V.min.x,We=V.min.y,ze=V.isBox3?V.min.z:0;else{const Pn=Math.pow(2,-z);Ee=Math.floor(Rt.width*Pn),Ce=Math.floor(Rt.height*Pn),M.isDataArrayTexture?we=Rt.depth:M.isData3DTexture?we=Math.floor(Rt.depth*Pn):we=1,He=0,We=0,ze=0}G!==null?(it=G.x,xt=G.y,Ft=G.z):(it=0,xt=0,Ft=0);const St=Ne.convert(O.format),Be=Ne.convert(O.type);let Lt;O.isData3DTexture?(Je.setTexture3D(O,0),Lt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Je.setTexture2DArray(O,0),Lt=C.TEXTURE_2D_ARRAY):(Je.setTexture2D(O,0),Lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const ht=C.getParameter(C.UNPACK_ROW_LENGTH),Sn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mr=C.getParameter(C.UNPACK_SKIP_PIXELS),En=C.getParameter(C.UNPACK_SKIP_ROWS),no=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const Dt=M.isDataArrayTexture||M.isData3DTexture,Cn=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){const Pn=De.get(M),ln=De.get(O),gn=De.get(Pn.__renderTarget),qs=De.get(ln.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,gn.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let $i=0;$i<we;$i++)Dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(M).__webglTexture,z,ze+$i),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(O).__webglTexture,ue,Ft+$i)),C.blitFramebuffer(He,We,Ee,Ce,it,xt,Ee,Ce,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||De.has(M)){const Pn=De.get(M),ln=De.get(O);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Dh),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ih);for(let gn=0;gn<we;gn++)Dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pn.__webglTexture,z,ze+gn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pn.__webglTexture,z),Cn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ln.__webglTexture,ue,Ft+gn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ln.__webglTexture,ue),z!==0?C.blitFramebuffer(He,We,Ee,Ce,it,xt,Ee,Ce,C.COLOR_BUFFER_BIT,C.NEAREST):Cn?C.copyTexSubImage3D(Lt,ue,it,xt,Ft+gn,He,We,Ee,Ce):C.copyTexSubImage2D(Lt,ue,it,xt,He,We,Ee,Ce);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Cn?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Lt,ue,it,xt,Ft,Ee,Ce,we,St,Be,Rt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,ue,it,xt,Ft,Ee,Ce,we,St,Rt.data):C.texSubImage3D(Lt,ue,it,xt,Ft,Ee,Ce,we,St,Be,Rt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,it,xt,Ee,Ce,St,Be,Rt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,it,xt,Rt.width,Rt.height,St,Rt.data):C.texSubImage2D(C.TEXTURE_2D,ue,it,xt,Ee,Ce,St,Be,Rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Sn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mr),C.pixelStorei(C.UNPACK_SKIP_ROWS,En),C.pixelStorei(C.UNPACK_SKIP_IMAGES,no),ue===0&&O.generateMipmaps&&C.generateMipmap(Lt),xe.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&Je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Je.setTextureCube(M,0):M.isData3DTexture?Je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Je.setTexture2DArray(M,0):Je.setTexture2D(M,0),xe.unbindTexture()},this.resetState=function(){E=0,T=0,F=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}function ax(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),o={},s={},a=n[0].morphTargetsRelative,l=new rn;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in o){const d=Pu(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][f]);const g=Pu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Pu(n){let e,t,i,r=-1,o=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const s=new e(o),a=new Wn(s,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else s.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const Ea=new Map;function U(n){const e=n.join("-");return Ea.has(e)||Ea.set(e,new ke({color:n[0],metalness:n[1],roughness:n[2]})),Ea.get(e)}const pt=[2436149,.92,.3],ct=[1316893,.88,.34],Xe=[8226189,.85,.28],Vn=[9067051,.12,.62],Ni=[5978652,.1,.68],tn=[2764339,.18,.72],Ct=[13211183,.95,.26],ti=[12597803,.4,.5],Lu=[7328767,.6,.15],ba=[15782579,.05,.85],wa=new Map;function fn(n){return wa.has(n)||wa.set(n,new Ut({color:n})),wa.get(n)}function j(n,e,t,i){const r=new ae(new Mt(...e),t);return r.position.set(...i),n.add(r),r}function ye(n,e,t,i,r,o,s="z"){const a=new ae(new At(e,t,i,12),r);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...o),n.add(a),a}function Jr(n,e,t,i,r=1){const o=new ae(new bt(e,10,8),t);return o.position.set(...i),o.scale.z=r,n.add(o),o}function qn(n,e,t){const i=new ae(new bt(.008,6,5),fn(e));return i.position.set(...t),n.add(i),i}function _i(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function hr(n,e){const t=new ae(new bt(.085,8,6),new Ut({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function fr(n,e,t,i){const r=new ae(new Mt(.02,.02,.02),fn(16769658));r.position.set(e,t,i),r.visible=!1,n.add(r),n.userData.eject=r}function cx(n,e,t,i=8191851){const r=j(n,[.014,.024,.018],U(ct),[0,.085,e]);qn(r,i,[0,.013,0]),j(n,[.055,.018,.02],U(ct),[0,.082,t]),qn(n,16733525,[.014,.095,t+.006]),qn(n,16733525,[-.014,.095,t+.006])}function Fs(n,e,t=0,i=.03){const r=j(n,[.05,.19,.075],e,[t,-.115,i]);r.rotation.x=.22,j(n,[.052,.1,.02],U(Ct),[t,-.075,i+.038]).rotation.x=.22,j(n,[.052,.06,.015],U(Ct),[t,-.175,i-.03]).rotation.x=.22,j(n,[.038,.02,.09],U(ct),[t,-.215,i+.005]);for(const o of[-.05,-.02,.01,.04])j(n,[.056,.012,.01],U(ct),[t,-.13+o*.6,i+.005+o*.35]).rotation.x=.22;return j(n,[.014,.045,.016],U(Xe),[t,-.045,i-.055]),j(n,[.02,.065,.008],U(Xe),[t,-.05,i-.085]),j(n,[.02,.026,.03],U(Xe),[t,-.012,i-.075]),r}function lx(){const n=new _e,e=new _e;j(e,[.042,.055,.3],U(tn),[0,-.01,-.02]),j(e,[.036,.02,.34],U(ct),[0,.042,-.03]),Fs(n,U(tn)),fr(e,.03,.055,.05);const t=new _e;j(t,[.05,.055,.36],U(pt),[0,.068,-.04]),ye(t,.016,.016,.05,U(ct),[0,.062,-.24]);const i=ye(t,.011,.011,.04,fn(657930),[0,.062,-.252]);i.rotation.x=0;for(let o=0;o<5;o+=1)j(t,[.056,.04,.006],U(ct),[0,.068,.1+o*.016]);cx(t,-.2,.09),_i(e,"slide",t);const r=new _e;j(r,[.034,.16,.06],U(Xe),[0,-.12,.045]),j(r,[.04,.016,.07],U(Ct),[0,-.205,.05]);for(const o of[.02,-.01,-.04])j(r,[.038,.012,.02],fn(2236962),[0,o,.045]);return _i(n,"magazine",r),n.add(e),hr(n,-.29),n}function ux(){const n=new _e,e=new _e;j(e,[.04,.055,.16],U(pt),[0,.05,-.02]),j(e,[.03,.03,.14],U(Xe),[0,.09,-.01]),ye(e,.018,.018,.34,U(Xe),[0,.075,-.26]),ye(e,.02,.02,.3,U(pt),[0,.098,-.24]),j(e,[.012,.026,.016],U(ct),[0,.128,-.4]),qn(e,16733525,[0,.143,-.4]),j(e,[.045,.014,.03],U(Ct),[0,.02,-.24]),ye(e,.008,.008,.12,U(Xe),[0,.028,-.22]),j(e,[.014,.05,.014],U(Xe),[0,0,0]),fr(e,.028,.06,.03);const t=new _e,i=ye(t,.05,.05,.1,U(ct),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let o=0;o<6;o+=1){const s=o/6*Math.PI*2,a=ye(t,.016,.016,.104,fn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const l=j(t,[.104,.008,.012],U(Ct),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);l.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const r=j(e,[.012,.05,.02],U(Xe),[0,.105,.04]);return r.rotation.x=-.3,Fs(n,U(Ni),0,.05),n.add(e),hr(n,-.46),n}function Du(n=!1){const e=new _e,t=n?-1:1;j(e,[.038,.05,.26],U(tn),[0,-.01,-.02]);const i=new _e;j(i,[.046,.048,.3],U(pt),[0,.055,-.04]),ye(i,.014,.014,.05,U(ct),[0,.05,-.2]);for(let o=0;o<4;o+=1)j(i,[.052,.034,.005],U(ct),[0,.055,.08+o*.014]);j(i,[.012,.02,.014],U(ct),[0,.082,-.17]),qn(i,8191851,[0,.095,-.17]),j(i,[.05,.014,.016],U(ct),[0,.078,.08]),qn(i,16733525,[t*.012,.088,.086]),_i(e,"slide",i),Fs(e,U(tn)),fr(e,t*.026,.045,.04);const r=new _e;return j(r,[.03,.13,.05],U(Xe),[0,-.1,.04]),j(r,[.036,.014,.06],U(Ct),[0,-.17,.042]),_i(e,"magazine",r),hr(e,-.24),e}function dx(){const n=new _e,e=Du(!1);e.position.set(.06,0,0);const t=Du(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function hx(){const n=new _e,e=new _e;j(e,[.05,.075,.42],U(pt),[0,.02,-.08]),j(e,[.054,.02,.2],U(ct),[0,.07,-.04]);for(const p of[-.028,.028])for(const g of[-.22,-.08,.06])Jr(e,.006,U(Xe),[p,.02,g]);const t=j(e,[.056,.012,.06],U(Xe),[0,.045,.04]);t.rotation.z=.15,j(e,[.012,.03,.03],U(Xe),[.028,.045,-.12]),_i(e,"bolt",(()=>{const p=new _e;return j(p,[.058,.018,.1],U(Xe),[0,.075,-.02]),j(p,[.06,.012,.03],U(ct),[0,.075,.045]),p})()),n.add(e);const i=new _e;j(i,[.045,.09,.3],U(Ni),[0,-.005,.32]),j(i,[.05,.1,.03],U(Ct),[0,-.005,.48]),j(i,[.048,.05,.1],U(Ni),[0,.035,.17]),n.add(i);const r=new _e;j(r,[.05,.05,.2],U(Vn),[0,-.005,-.36]),j(r,[.052,.02,.2],U(Vn),[0,.045,-.36]),ye(r,.014,.014,.22,U(pt),[0,.075,-.36]),n.add(r),ye(n,.013,.013,.3,U(ct),[0,.05,-.62]);for(let p=0;p<4;p+=1)ye(n,.0135,.0135,.28,U(Xe),[.009*Math.cos(p*1.57),.05+.006*Math.sin(p*1.57),-.61]);const o=ye(n,.02,.016,.06,U(pt),[0,.05,-.78]);o.rotation.y=.12,j(n,[.05,.02,.012],U(pt),[0,.062,-.74]);const s=new _e;j(s,[.014,.045,.012],U(pt),[0,.1,-.72]),j(s,[.045,.01,.012],U(pt),[0,.115,-.72]),qn(s,16733525,[0,.126,-.716]),j(s,[.014,.03,.012],U(pt),[0,.095,-.72]),n.add(s);const a=j(n,[.036,.014,.03],U(ct),[0,.09,.02]);a.rotation.z=.05;const l=new _e,c=j(l,[.042,.09,.075],U(Ct),[0,-.08,-.1]);c.rotation.x=.12;const u=j(l,[.042,.09,.07],U(Ct),[0,-.155,-.125]);u.rotation.x=.34;const d=j(l,[.042,.07,.062],U(Ct),[0,-.215,-.165]);d.rotation.x=.58;for(let p=0;p<4;p+=1){const g=j(l,[.046,.012,.01],U(ct),[0,-.05-p*.045,-.095-p*.022]);g.rotation.x=.2+p*.12}j(l,[.048,.014,.07],U(Xe),[0,-.25,-.185]).rotation.x=.6,_i(n,"magazine",l);const f=j(n,[.042,.13,.06],U(Vn),[0,-.1,.1]);return f.rotation.x=.3,fr(n,.032,.05,-.02),hr(n,-.84),n}function fx(){const n=new _e,e=new _e;j(e,[.05,.08,.3],U(pt),[0,.015,-.02]),j(e,[.054,.024,.1],U(ct),[0,.06,.02]),j(e,[.03,.024,.14],U(Xe),[.032,.03,-.02]),n.add(e),ye(n,.024,.024,.62,U(ct),[0,.055,-.45]),ye(n,.017,.017,.5,U(Xe),[0,-.005,-.42]),ye(n,.02,.02,.05,U(pt),[0,.055,-.77]),ye(n,.009,.009,.03,fn(592137),[0,.055,-.78]),j(n,[.014,.028,.014],U(pt),[0,.09,-.74]),qn(n,8191851,[0,.107,-.74]);const t=new _e;j(t,[.045,.085,.3],U(Vn),[0,-.01,.26]),j(t,[.05,.095,.025],U(ct),[0,-.01,.42]),j(t,[.048,.04,.14],U(Vn),[0,.03,.13]);for(const s of[-.01,.01])j(t,[.052,.006,.22],U(Ni),[0,-.01+s,.26]);n.add(t);const i=new _e,r=ye(i,.034,.034,.2,U(Ni),[0,-.005,-.34],"y");r.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=ye(i,.036,.036,.014,U(Vn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}j(i,[.06,.02,.04],U(Ni),[0,-.02,-.26]),_i(n,"slide",i);const o=new _e;j(o,[.014,.02,.2],U(ct),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=ye(o,.011,.011,.05,U(ti),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,ye(o,.0115,.0115,.014,U(Ct),[.035,.02,.076-s*.056])}return n.add(o),Fs(n,U(Vn),0,.09),fr(n,.032,.06,0),hr(n,-.8),n}function px(){const n=new _e,e=new _e;j(e,[.045,.07,.4],U(tn),[0,.015,-.04]),j(e,[.05,.018,.28],U(ct),[0,.062,-.04]);for(const c of[-4,-2,0,2,4])j(e,[.014,.01,.024],U(ct),[0,.075,c*.03]);j(e,[.014,.05,.1],U(tn),[0,.05,.1]),_i(e,"bolt",(()=>{const c=new _e;return Jr(c,.016,U(Xe),[.042,.03,.06]),ye(c,.008,.008,.07,U(Xe),[.03,.03,.02],"x"),c})()),n.add(e),ye(n,.017,.019,.72,U(ct),[0,.045,-.58]);for(let c=0;c<4;c+=1){const u=c*1.57;ye(n,.018,.018,.6,U(pt),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}ye(n,.022,.017,.07,U(pt),[0,.045,-.94]),ye(n,.008,.008,.03,fn(592137),[0,.045,-.955]),j(n,[.012,.024,.01],U(pt),[0,.078,-.9]),qn(n,8191851,[0,.093,-.9]);const t=new _e;ye(t,.032,.032,.26,U(ct),[0,.13,-.1],"y"),ye(t,.045,.034,.08,U(pt),[0,.13,-.26],"y"),ye(t,.034,.042,.05,U(pt),[0,.13,.06],"y"),ye(t,.038,.038,.006,U(Lu),[0,.13,.088],"y"),ye(t,.04,.04,.005,U(Lu),[0,.13,-.298],"y"),ye(t,.018,.018,.09,U(ct),[0,.105,-.08],"y"),ye(t,.018,.018,.09,U(ct),[0,.105,-.2],"y"),ye(t,.02,.02,.03,U(Xe),[.034,.13,-.02],"x"),ye(t,.016,.016,.024,U(Xe),[0,.164,-.05],"y"),ye(t,.016,.016,.024,U(Xe),[0,.164,-.13],"y"),ye(t,.016,.016,.024,U(Xe),[.032,.155,-.09],"x"),n.add(t);const i=new _e;j(i,[.042,.08,.34],U(tn),[0,-.01,.3]),j(i,[.048,.09,.025],U(ct),[0,-.01,.48]),j(i,[.03,.05,.12],U(tn),[0,.045,.2]),j(i,[.036,.026,.1],U(ct),[0,.062,.2]);for(const c of[-.02,0,.02])j(i,[.04,.006,.09],U(tn),[0,.072+c,.2]);n.add(i);const r=new _e,o=j(r,[.012,.14,.012],U(ct),[-.03,-.03,-.85]);o.rotation.z=1.35;const s=j(r,[.012,.14,.012],U(ct),[.03,-.03,-.85]);s.rotation.z=-1.35,j(r,[.02,.02,.03],U(Xe),[0,.005,-.85]),n.add(r);const a=new _e;j(a,[.035,.11,.07],U(ct),[0,-.07,-.05]),j(a,[.04,.012,.075],U(Xe),[0,-.13,-.05]);for(const c of[0,-.03,-.06])j(a,[.037,.01,.02],fn(1710618),[0,c-.02,-.05]);_i(n,"magazine",a);const l=j(n,[.038,.12,.055],U(tn),[0,-.09,.09]);return l.rotation.x=.28,fr(n,.03,.055,.02),hr(n,-1),n}function mx(){const n=new _e,e=new _e;j(e,[.14,.17,.5],U(tn),[0,.01,-.05]),j(e,[.15,.03,.3],U(pt),[0,.11,-.05]),j(e,[.16,.02,.22],U(pt),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])j(e,[.16,.014,.024],fn(16742195),[0,.055,a]),j(e,[.16,.014,.024],fn(16742195),[0,-.06,a]);n.add(e);const t=new _e;ye(t,.035,.04,.1,U(Xe),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const l=a/6*Math.PI*2;ye(t,.017,.017,.5,U(ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.58],"y"),ye(t,.019,.019,.03,U(Ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.82],"y")}for(const a of[-.42,-.56,-.7]){const l=ye(t,.075,.075,.02,U(Xe),[0,.01,a],"y");for(let c=0;c<6;c+=1){const u=c/6*Math.PI*2;ye(t,.019,.019,.024,fn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}l.rotation.z=Math.PI/2}const i=ye(t,.085,.085,.025,U(Ct),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const l=ye(n,.008,.008,.03,U(Ct),[.085,-.02-a*.038,-.14+a%2*.01],"z"),c=ye(n,.011,.011,.05,U(Ct),[.085,-.002-a*.038,-.11+a%2*.01],"z");l.visible=!0,c.visible=!0}j(n,[.016,.2,.02],U(Xe),[.1,-.13,-.11]);const r=j(n,[.05,.02,.16],U(pt),[0,.14,.08]);r.rotation.x=-.15;const o=j(n,[.05,.02,.16],U(pt),[0,.08,.24]);o.rotation.x=.5;const s=j(n,[.05,.14,.06],U(tn),[0,-.13,.12]);return s.rotation.x=.3,j(n,[.06,.03,.14],U(Xe),[0,-.04,.2]),j(n,[.05,.05,.05],U(Xe),[0,-.05,-.3]),fr(n,.09,.04,-.02),hr(n,-.88),n}function gx(){const n=new _e,e=j(n,[.22,.24,.36],U(ba),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])j(n,[.245,.045,.385],U(ti),[0,t,-.015]);j(n,[.2,.06,.1],U(ba),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])j(n,[.05,.05,.14],U(ba),[t,.14,.06]).rotation.x=.5;return j(n,[.19,.1,.28],U(ti),[0,-.14,.08]),n}function _x(){const n=new _e;ye(n,.028,.032,.34,U(Ni),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])ye(n,.036,.036,.028,U(tn),[0,-.14+e*.4,.22-e*.36],"z");return ye(n,.032,.05,.1,U(Vn),[0,.02,-.02],"z"),ye(n,.05,.075,.42,U(Vn),[0,.18,-.28],"z"),ye(n,.075,.08,.18,U(Vn),[0,.4,-.56],"z"),ye(n,.08,.06,.05,U(Vn),[0,.5,-.67],"z"),ye(n,.062,.062,.014,U(Ct),[0,.53,-.7],"z"),j(n,[.016,.05,.016],U(Ct),[0,.51,-.7]),n}function xx(){const n=new _e;ye(n,.03,.03,.5,U(Xe),[0,-.1,.16],"z"),ye(n,.034,.034,.06,U(Xe),[0,-.02,-.06],"z");const e=ye(n,.034,.034,.09,U(Xe),[0,.04,-.11],"x");e.rotation.z=.35,ye(n,.034,.034,.24,U(Xe),[0,.14,-.18],"z"),ye(n,.042,.042,.045,U(pt),[0,.23,-.28],"z"),ye(n,.038,.038,.045,U(Xe),[0,-.28,.3],"z");const t=ye(n,.03,.03,.05,U(ti),[.04,0,-.06],"x");t.rotation.z=1.1,Jr(n,.026,U(ti),[.07,.03,-.06]);for(const i of[-.19,-.16])ye(n,.032,.032,.016,U(pt),[0,.14,-.2+i*.4],"z");return ye(n,.036,.036,.02,U(pt),[0,-.3,.31],"z"),n}function vx(){const n=new _e;j(n,[.4,.035,.36],U(Xe),[0,.02,0]);for(const i of[-.1,0,.1])j(n,[.42,.01,.03],U(pt),[0,.045,i]);j(n,[.4,.3,.03],U(Xe),[0,.19,-.18]),j(n,[.36,.02,.035],U(pt),[0,.28,-.18]);for(const i of[-.17,.17])for(const r of[-.15,.15]){const o=j(n,[.03,.34,.03],U(pt),[i,-.15,r]);o.rotation.x=r>0?.08:-.08}const e=j(n,[.37,.02,.02],U(Xe),[0,-.3,0]);e.rotation.z=.18;const t=j(n,[.37,.02,.02],U(Xe),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])j(n,[.34,.02,.02],U(Xe),[0,-.3,i]);j(n,[.02,.02,.4],U(Xe),[-.17,-.3,0]),j(n,[.02,.02,.4],U(Xe),[.17,-.3,0]);for(const i of[-.15,0,.15])Jr(n,.02,U(ti),[i,.36,-.19]);return n}function Mx(){const n=new _e;ye(n,.115,.13,.5,U(ti),[0,.02,-.02],"y"),ye(n,.13,.115,.06,U(ti),[0,-.23,-.02],"y"),ye(n,.06,.11,.05,U(ti),[0,.29,-.02],"y"),j(n,[.02,.02,.02],U(Ct),[0,.02,-.02]);const e=ye(n,.035,.035,.02,U(Ct),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=j(n,[.012,.024,.006],fn(8191851),[.078,.33,-.02]);t.rotation.z=.6,ye(n,.012,.012,.07,U(Xe),[.04,.3,-.02],"x"),j(n,[.11,.016,.05],U(Xe),[0,.36,-.02]),j(n,[.05,.02,.06],U(pt),[0,.37,.045]);const i=ye(n,.007,.007,.08,U(Ct),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,Jr(n,.016,U(ti),[.08,.4,.02]);const r=ye(n,.011,.011,.28,U(tn),[.06,.22,.06],"z");r.rotation.x=-.7,r.rotation.y=.4,ye(n,.013,.013,.07,U(tn),[.09,.16,-.12],"z"),ye(n,.024,.016,.05,U(tn),[.09,.15,-.16],"z");for(const o of[-.1,.02,.14])ye(n,.132,.132,.05,fn(16117990),[0,o,-.02],"y");return n}function yx(){const n=new _e;ye(n,.026,.032,.56,U(Ni),[0,-.06,.14],"z"),ye(n,.033,.033,.05,U(Ct),[0,-.28,.3],"z"),ye(n,.033,.033,.05,U(Ct),[0,.16,0],"z");for(const t of[.04,.12,.2])ye(n,.034,.034,.024,U(tn),[0,-.24+t*.5,.26-t*.32],"z");const e=j(n,[.1,.12,.24],U(Ct),[0,.22,-.05]);return j(e,[.104,.03,.244],U(pt),[0,0,0]),j(e,[.13,.13,.05],U(pt),[0,0,-.11]),Jr(e,.055,U(Ct),[0,0,.11]),j(e,[.12,.012,.02],fn(16773808),[0,.035,-.02]),j(e,[.12,.012,.02],fn(16773808),[0,-.035,-.02]),qn(e,16773808,[0,0,.12]),qn(e,16733525,[0,0,-.14]),n}const Os=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:lx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:ux},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:dx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:hx},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:fx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:px},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:mx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:gx},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:_x},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:xx},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:vx},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:Mx},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:yx}],nn=Object.fromEntries(Os.map(n=>[n.id,n]));function is(n,e){const t=new _e,i=new ae(new Mt(.72,.13,.08),new ke({color:n,metalness:.25,roughness:.5}));t.add(i);const r=new ae(new Mt(.2,.2,.045),new ke({color:e,metalness:.72,roughness:.25}));return t.add(r),t}function Sx(){const n=new _e,e=new ae(new At(.11,.11,.16,14),new ke({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new ae(new gi(.115,.02,8,16),new ke({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function Ex(){const n=new _e,e=new ae(new At(.075,.075,.3,14),new ke({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new ae(new At(.078,.078,.12,14),new ke({color:16769611,roughness:.5}));n.add(t);const i=new ae(new gi(.03,.012,6,10),new ke({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function bx(){const n=new _e,e=new ae(new Mt(.3,.22,.14),new ke({color:15922423,roughness:.5}));n.add(e);const t=new ke({color:14826299,roughness:.4}),i=new ae(new Mt(.06,.16,.02),t);i.position.z=.075,n.add(i);const r=new ae(new Mt(.16,.06,.02),t);return r.position.z=.075,n.add(r),n}function wx(){const n=new _e,e=new ae(new At(.075,.075,.42,12),new ke({color:12859180,roughness:.55}));n.add(e);const t=new ae(new At(.05,.05,.08,10),new ke({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new ae(new At(.016,.016,.16,8),new ke({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const r=new ae(new At(.082,.082,.06,12),new ke({color:15325373,roughness:.6}));return r.position.y=-.05,n.add(r),n}function Tx(){const n=new _e,e=new ae(new bt(.085,14,12),new ke({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const o of[-.03,0,.03]){const s=new ae(new gi(.082,.008,6,18),new ke({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=o,n.add(s)}const t=new ae(new Mt(.03,.09,.02),new ke({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new ae(new gi(.028,.007,6,12),new ke({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const r=new ae(new At(.016,.016,.07,8),new ke({color:7171956,metalness:.6,roughness:.35}));return r.position.y=.11,n.add(r),n}function Ax(){const n=new _e,e=new ae(new At(.06,.075,.24,12),new ke({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new ae(new At(.055,.07,.15,12),new ke({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new ae(new At(.028,.045,.1,10),new ke({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const r=new ae(new bt(.045,8,6),new ke({color:14205584,roughness:.95}));r.position.y=.23,n.add(r);const o=new ae(new Us(.025,.09,8),new Ut({color:16753981}));o.position.set(.01,.31,0),o.rotation.z=.2,n.add(o);for(const s of[-.06,.02]){const a=new ae(new At(.062,.062,.02,12),new ke({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function Rx(){const n=new _e,e=new ae(new Mt(.22,.1,.14),new ke({color:14209981,roughness:.7}));n.add(e);const t=new ae(new Mt(.224,.034,.144),new ke({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new ae(new Mt(.05,.05,.05),new ke({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const r=new ae(new bt(.012,8,6),new Ut({color:16723245}));r.position.set(.08,.1,0),n.add(r);const o=new ae(new At(.004,.004,.1,6),new ke({color:10134187,metalness:.7,roughness:.35}));return o.position.set(-.08,.09,0),o.rotation.z=-.25,n.add(o),n}function Cx(){const n=new _e,e=new ae(new Mt(.36,.4,.12),new ke({color:3955263,roughness:.6}));n.add(e);const t=new ae(new Mt(.22,.07,.13),new ke({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new ae(new Mt(.12,.12,.02),new ke({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Hi=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>is(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>is(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>is(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>is(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:Sx},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:Ex},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:bx},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:Tx},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:wx},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:Ax},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:Rx},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:Cx}],Un=Object.fromEntries(Hi.map(n=>[n.id,n]));let sr=null,Tn=!1,rs=null,Jn=null,go=1,Ri=null,Ur=1;function Xc(n){return(!Jn||Jn.context!==n)&&(Jn=n.createGain(),Jn.gain.value=Tn?0:go,Jn.connect(n.destination)),Jn}function Od(n){const e=Xc(n);return(!Ri||Ri.context!==n)&&(Ri=n.createGain(),Ri.gain.value=Tn?0:Ur,Ri.connect(e)),Ri}function Px(n){return Ur=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Ur)&&(Ur=1),Ri&&(Ri.gain.value=Tn?0:Ur),Ur}function pr(){if(typeof window>"u")return null;if(!sr){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;sr=new n}return sr.state==="suspended"&&sr.resume(),sr}function Yc(n){if(!rs){rs=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=rs.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return rs}function Et({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:r=null,delay:o=0,q:s=1}={}){const a=pr();if(!a||Tn)return;const l=a.currentTime+o,c=a.createBufferSource();c.buffer=Yc(a),c.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,l),r!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,r),l+n);const d=a.createGain();d.gain.setValueAtTime(e,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),c.connect(u).connect(d).connect(Xc(a)),c.start(l),c.stop(l+n+.02)}function mt({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:r=.2,delay:o=0}={}){const s=pr();if(!s||Tn)return;const a=s.currentTime+o,l=s.createOscillator();l.type=n,l.frequency.setValueAtTime(e,a),t!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const c=s.createGain();c.gain.setValueAtTime(r,a),c.gain.exponentialRampToValueAtTime(8e-4,a+i),l.connect(c).connect(Xc(s)),l.start(a),l.stop(a+i+.02)}function Lx(){return Tn=!Tn,Tn||pr(),Jn&&sr&&(Jn.gain.value=Tn?0:go),Tn}function Dx(n){const e=Number(n);return go=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,Jn&&sr&&(Jn.gain.value=Tn?0:go),go}function Ix(n){switch(n){case"pistol":Et({duration:.12,volume:.4,freq:2600,freqEnd:500}),mt({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Et({duration:.2,volume:.5,freq:1900,freqEnd:320}),mt({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Et({duration:.09,volume:.32,freq:2900,freqEnd:700}),mt({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Et({duration:.1,volume:.4,freq:2200,freqEnd:420}),mt({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Et({duration:.32,volume:.55,freq:1500,freqEnd:160}),mt({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Et({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),mt({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Et({duration:.07,volume:.34,freq:2600,freqEnd:600}),mt({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Et({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function Ux(){mt({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Et({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),mt({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Et({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),mt({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function Iu(n){Et({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Et({duration:.12,volume:.3,freq:700,freqEnd:180}),mt({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function Nx(){mt({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Et({duration:.09,volume:.16,freq:900,freqEnd:300})}function Fx(){mt({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function Ox(){Et({duration:.85,volume:.65,freq:900,freqEnd:60}),mt({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Et({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function $c(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])mt({type:"sine",freq:n,duration:1.6,volume:e,delay:t});mt({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Po(){mt({type:"square",freq:640,duration:.08,volume:.14}),mt({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function tr(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;mt({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Et({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function zx(){Et({duration:.05,volume:.18,freq:4400,q:6}),mt({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),Et({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),mt({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let _o=null;function Bx(){const n=pr();if(!n||Tn||_o)return;const e=n.createBufferSource();e.buffer=Yc(n),e.loop=!0;const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(640,n.currentTime),t.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),e.connect(t).connect(i).connect(Od(n)),e.start(),_o={src:e,gain:i}}function Uu(){if(!_o)return;const{src:n,gain:e}=_o;_o=null;const t=pr();if(!t){try{n.stop()}catch{}return}try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),t.currentTime),e.gain.exponentialRampToValueAtTime(8e-4,t.currentTime+.5),n.stop(t.currentTime+.55)}catch{try{n.stop()}catch{}}}function kx(){Et({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),mt({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),Et({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function Hx(){Et({duration:1.2,volume:.7,freq:700,freqEnd:45}),mt({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),Et({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),Et({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),Et({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function Vx(){Et({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),mt({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function Gx(){Et({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),mt({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function Wx(){for(const[n,e]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])mt({type:"sine",freq:n,duration:2.8,volume:e}),mt({type:"triangle",freq:n*2.002,duration:2.4,volume:e*.35,delay:.03});mt({type:"sine",freq:130.81,duration:3,volume:.2}),Et({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}let xo=null;function Kc(){const n=pr();if(!n||Tn||xo)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const r=n.createOscillator();r.type="sine",r.frequency.value=11.5;const o=n.createGain();o.gain.value=.42,r.connect(o).connect(i.gain);const s=n.createBufferSource();s.buffer=Yc(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=n.createGain();l.gain.value=.12;const c=n.createGain();c.gain.setValueAtTime(1e-4,n.currentTime),c.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(c),t.connect(i),s.connect(a).connect(l).connect(c),c.connect(Od(n)),e.start(),t.start(),r.start(),s.start(),xo={thump:e,sub:t,chop:r,airSrc:s,master:c}}function Nu(){if(!xo)return;const{thump:n,sub:e,chop:t,airSrc:i,master:r}=xo;xo=null;const o=pr();if(!o){try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}return}try{r.gain.cancelScheduledValues(o.currentTime),r.gain.setValueAtTime(Math.max(1e-4,r.gain.value),o.currentTime),r.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+.6),n.stop(o.currentTime+.65),e.stop(o.currentTime+.65),t.stop(o.currentTime+.65),i.stop(o.currentTime+.65)}catch{try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}}}function qx(){mt({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),mt({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),mt({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),mt({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}const Xx=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],Zc=Object.fromEntries(Xx.map(n=>[n.id,n])),Yx=3e3,$x=4,jc=1+$x,zd=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],Jc=Object.fromEntries(zd.map(n=>[n.id,n]));function zs(n){return Yx+(Math.max(1,Math.min(jc,n))-1)*1e3}function Kx(n,e){return e>=jc?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const qt={x:.34,y:-.3,z:-.18},Sc=.6;function Fu(n,e,t){return new I(...n).multiplyScalar(e).applyEuler(new Rn(t[0],t[1],t[2]))}const Ou={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Zx=new I(0,0,-1),Ta={x:-.34-.08,y:qt.y-.1,z:qt.z},jx=new Kr().setFromAxisAngle(new I(0,0,1),-.55);function Jx(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new I(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function Qx(n,e){const t=new I(Ta.x,Ta.y,Ta.z),i=e.clone().sub(t),r=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Zx,i.normalize()),n.leftArm.quaternion.multiply(jx);const o=n.leftArm.userData.forearm;o&&(o.scale.z=Xt.clamp(r/Sc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-r)}function Kn(n,e){return new ae(n,e)}function zu(n,e){if(typeof n=="number"&&Number.isFinite(n))return new et(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new et(`#${t}`)}return new et(e)}function Bu(n,e=!1){const t=new _e,i=new ke({color:15186073,roughness:.82}),r=new ke({color:n,roughness:.78}),o=new ke({color:2377082,roughness:.7}),s=new ke({color:15920608,roughness:.9}),a=new ke({color:12597803,roughness:.6}),l=new ke({color:3108804,roughness:.6}),c=e?-1:1,u=new _e,d=Kn(new Ui(.098,.16,6,14),r);d.rotation.x=Math.PI/2,d.position.z=-.14,u.add(d);const f=Kn(new At(.104,.104,.045,14),o);f.rotation.x=Math.PI/2,f.position.z=-.26,u.add(f);const p=Kn(new Ui(.072,.14,6,14),i);p.rotation.x=Math.PI/2,p.position.z=-.38,u.add(p);const g=Kn(new At(.066,.066,.07,14),s);g.rotation.x=Math.PI/2,g.position.z=-.5,u.add(g);const _=Kn(new At(.068,.068,.014,14),a);_.rotation.x=Math.PI/2,_.position.z=-.478,u.add(_);const m=Kn(new At(.068,.068,.014,14),l);m.rotation.x=Math.PI/2,m.position.z=-.522,u.add(m),t.add(u);const h=new _e;h.position.set(0,0,-.6);const w=Kn(new bt(.088,16,12),i);w.scale.set(1,.92,1.08),h.add(w);for(let E=0;E<4;E+=1){const T=Kn(new bt(.021,10,8),i);T.position.set((-.042+E*.028)*(e?-1:1),.042,-.055),h.add(T)}const b=new _e;b.position.set(c*.072,.006,-.028);const y=Kn(new Ui(.026,.05,6,10),i);y.rotation.x=Math.PI/2,y.rotation.z=c*.55,b.add(y);const R=Kn(new bt(.026,10,8),i);return R.position.set(c*.018,0,-.052),b.add(R),h.add(b),t.add(h),t.userData.forearm=u,t.userData.fist=h,t.userData.thumb=b,t.userData.mirror=e,t.userData.materials={skin:i,cloth:r,clothDark:o},t}function Ot(n,e,t){const i=Xt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function co(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function ev(n,e=null){const t=new _e,i=Bu(3235228,!0),r=Bu(3235228,!1);i.position.set(-.34,qt.y,qt.z),r.position.set(qt.x,qt.y,qt.z),t.add(i,r),n.add(t);const o=s=>{const a=zu(s?.skinColor??s?.skin,15186073),l=zu(s?.shirtColor??s?.sleeve??s?.sleeveColor,3235228),c=l.clone().multiplyScalar(.62);for(const u of[i,r]){const d=u.userData.materials;d&&(d.skin.color.copy(a),d.cloth.color.copy(l),d.clothDark.color.copy(c))}};return e&&o(e),{rig:t,leftArm:i,rightArm:r,setPalette:o,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:qt.y,z:qt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const l={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...l[a]??l.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&r.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&Ou[s.userData.itemId]){const d=Ou[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Rn(...u.leftRot):new Rn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=Fu(u.grip,u.scale,u.rot),f=[qt.x-d.x,qt.y-d.y,qt.z-Sc-d.z];if(s.position.set(...f),s.rotation.set(...u.rot),this.weaponBase={pos:f,rot:u.rot.slice()},u.foregrip){const p=Fu(u.foregrip,u.scale,u.rot);this.leftHandHome={x:f[0]+p.x,y:f[1]+p.y,z:f[2]+p.z},this.foregripLocal=new I(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:qt.y,z:qt.z},this.foregripLocal=null;r.add(s),a==="duals"&&(this.dualParts=s.children.map(p=>({slide:p.userData.slide??null,slideHome:p.userData.slideHome??null,magazine:p.userData.magazine??null,magazineHome:p.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const l=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-l,this.stepAccum=l),this.stepAccum=Math.min(this.stepAccum+a*1e3,l*3);this.stepAccum>=l;)this.stepAccum-=l,this.stepClock+=l;const c=this.stepClock,u=Math.max(0,(c-this.actionStarted)/1e3),f=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),p=this.action==="shoot"&&f>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,g=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(f-(this.smoothFade??0))*g,this.smoothKick=(this.smoothKick??0)+(p-(this.smoothKick??0))*g;const _=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,qt.y,qt.z),this.rightArm.position.set(qt.x,qt.y,qt.z);for(const N of[this.leftArm,this.rightArm])N.userData.fist&&(N.userData.fist.rotation.z=0,N.userData.fist.position.z=-Sc),N.userData.forearm&&N.userData.forearm.scale.set(1,1,1);let h=0,w=0,b=0,y=1,R=0,E=0;const T=this.ads??0,F=Math.min(this.move??0,1.6),S=this.crouch??0,v=Math.min(1,F)*(1-.4*S),P=F>1.2?105:S>.5?220:165;this.cadence=(this.cadence??165)+(P-(this.cadence??165))*g;const B=c/this.cadence;this.action==="reload"&&(h=(Ot(0,.35,u)-Ot(1.15,1.4,u))*.55,w=Ot(.35,.7,u)*(1-Ot(.75,1.05,u)),E=Ot(1.05,1.2,u)*(1-Ot(1.25,1.38,u)),b=E,y=1-Ot(.35,.55,u)+Ot(.9,1.1,u),R=Ot(.3,.5,u)*(1-Ot(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const H=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(h/.55):0;if(this.weapon&&this.weaponBase){const N=this.weaponBase,ie=m*.007,pe=this.action==="reload"&&w>.3&&w<.95?Math.sin(c/24)*.006:0;this.weapon.position.x=N.pos[0]+(.02-N.pos[0])*T-this.swayX*4e-4,this.weapon.position.y=N.pos[1]+(.09-N.pos[1])*T+Math.sin(c/620)*.004,this.weapon.position.z=N.pos[2]+ie+Math.sin(B+Math.PI)*.025*v+pe,this.weapon.rotation.x=N.rot[0]+h-m*.012+this.swayY*8e-4,this.weapon.rotation.y=N.rot[1]*(1-T)+this.swayX*8e-4,this.weapon.rotation.z=N.rot[2]+.3*(this.action==="reload"?h/.55:0)*.5+H,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&_>0){const N=this.combo%2===0,ie=Math.sin(Math.min(1,u/.3)*Math.PI)*_;if(this.twoHanded&&this.weapon){const pe=ie;this.rightArm.position.z-=pe*.5,this.rightArm.position.y+=pe*.12,this.rightArm.rotation.x=-.85*pe,this.rightArm.rotation.z=-1.15*pe;const Oe=this.leftArm.position;this.leftArm.position.set(Oe.x,Oe.y+pe*.1,Oe.z-pe*.42),this.leftArm.rotation.set(-.75*pe,0,.85*pe),co(this.rightArm,.9),co(this.leftArm,.9)}else this.rightArm.position.z-=ie*.44,this.rightArm.rotation.y=(N?-.9:.2)*ie,this.rightArm.rotation.x=-.32*ie,this.rightArm.rotation.z=(N?-1.1:.4)*ie,this.leftArm.rotation.x=-.5*ie,this.leftArm.position.z-=.14*ie}else if(this.action==="block"&&_>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&_>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&_>0){const N=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*N,this.rightArm.rotation.x+=.95*N,this.leftArm.rotation.x+=.35*N}else if(this.action==="land"&&_>0){const N=Math.sin(Math.min(1,u/.28)*Math.PI)*_;this.rightArm.position.y-=.16*N,this.leftArm.position.y-=.16*N,this.rightArm.rotation.x+=.5*N,this.leftArm.rotation.x+=.5*N}else if(this.action==="reload"){const N=h/.55;this.rightArm.position.y-=.06*N,this.rightArm.rotation.z=.32*N,this.rightArm.rotation.x=.18*N;const ie=this.leftArm.position;this.leftArm.position.set(ie.x-.06*R,ie.y-.3*R-.12*(1-Ot(1.05,1.25,u))*Ot(1,1.1,u),ie.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*E,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&_>0){const N=Ot(0,.22,u)*(1-Ot(.22,.34,u)),ie=Ot(.24,.42,u);this.rightArm.position.z+=N*.28-ie*.6,this.rightArm.position.y+=N*.16-ie*.06,this.rightArm.rotation.x=.55*N-.75*ie,this.rightArm.rotation.z=-.35*N}else if(this.action==="detonate"&&_>0){const N=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*N,this.rightArm.position.y-=.04*N,this.rightArm.rotation.x=-.5*N}else if(this.action==="heal"&&_>0){const N=Ot(0,.3,u)*(1-Ot(.78,1.02,u));this.rightArm.position.set(.3-.18*N,-.3+.1*N,-.18-.3*N),this.leftArm.position.set(-.34+.18*N,-.3+.08*N,-.18-.32*N),this.rightArm.rotation.x=-.5*N,this.leftArm.rotation.x=-.55*N,this.leftArm.rotation.z=.3*N}else if(this.action==="emote"){const N=Math.sin(u*13),ie=1-Ot(1.55,1.8,u);this.rightArm.position.y+=.16*ie,this.rightArm.position.z+=.06*ie,this.rightArm.rotation.z=(-1.15+N*.5)*ie,this.leftArm.rotation.z=.4*ie,this.weapon&&(this.weapon.rotation.x+=.55*ie),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const N=Ot(.08,.4,u)*(1-Ot(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*N,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*N,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*N,this.weapon.position.x=this.weaponBase.pos[0]-.14*N,this.weapon.position.z=this.weaponBase.pos[2]+.12*N),this.rightArm.rotation.z=-.45*N,this.leftArm.rotation.z=.35*N,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const N=Ot(0,.25,u)*(1-Ot(1.1,1.45,u)),ie=Math.sin(u*14)*.07*N;this.rightArm.position.y+=.32*N+ie,this.rightArm.position.z+=.1*N,this.rightArm.rotation.z=-.95*N,this.rightArm.rotation.x=-.4*N,this.leftArm.position.y+=.1*N,this.leftArm.rotation.z=-.35*N,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const X=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&X&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),co(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const N=this.dashLean;this.rig.rotation.z+=-N*.09,this.rightArm.rotation.z-=.3*N,this.leftArm.rotation.z-=.3*N,this.rightArm.position.x+=.05*N,this.dashLean=Math.abs(N)<.01?0:N*Math.max(0,1-a*5)}const K=this.air??0;K>.01&&(this.leftArm.position.y+=.12*K,this.rightArm.position.y+=.08*K,this.leftArm.rotation.x-=.55*K,this.rightArm.rotation.x-=.35*K),S>.01&&(this.rig.position.y=-.16*S,this.rightArm.position.y-=.05*S,this.leftArm.position.y-=.05*S);const q=T*(1-w*.9);if(q>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*q,this.rightArm.position.y+=.12*q,this.rightArm.position.z+=.08*q),v>.01){const N=Math.sin(B)*.05*v;this.leftArm.position.z+=N,this.rightArm.position.z-=N,this.leftArm.position.y+=Math.abs(Math.cos(B))*.02*v,this.rightArm.position.y+=Math.abs(Math.sin(B))*.02*v,this.leftArm.position.x+=Math.sin(B)*.045*v}this.leftArm.position.y+=Math.sin(c/900)*.006,this.rightArm.position.y+=Math.sin(c/900+.8)*.006;const oe=this.bob??0;if(this.rig.rotation.z=oe>0?Math.sin(c/190)*.012*oe:0,oe>0&&(this.leftArm.position.y+=Math.sin(c/95)*.03*oe,this.rightArm.position.y+=Math.sin(c/95+1.7)*.03*oe),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,X&&y>=1){const N=Jx(this);N&&Qx(this,N)}this.action!=="attack"&&(co(this.rightArm,this.weapon?.78:.42),co(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const N=W.userData;if(this.dualParts){const ie=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((pe,Oe)=>{const je=Oe===ie;pe.magazine&&pe.magazineHome&&(pe.magazine.position.y=pe.magazineHome.y-(je?w*.5:0),pe.magazine.position.z=pe.magazineHome.z+(je?w*.12:0),pe.magazine.visible=!je||w<.92),pe.slide&&pe.slideHome&&(pe.slide.position.z=pe.slideHome.z+(je?b*.06:Oe===0?m*.05:0))})}else N.magazine&&N.magazineHome&&(N.magazine.position.y=N.magazineHome.y-w*.5,N.magazine.position.z=N.magazineHome.z+w*.12,N.magazine.visible=w<.92),N.slide&&N.slideHome&&(N.slide.position.z=N.slideHome.z+Math.max(m*.05,b*.06));if(N.bolt&&N.boltHome&&(N.bolt.position.z=N.boltHome.z+b*.07),N.drum&&(N.drum.rotation.z=this.shotCount*1.05+b*1.2),N.barrels){const ie=s-this.lastShot<200?14:2;this.spin+=(ie-this.spin)*Math.min(1,a*6),N.barrels.rotation.z+=this.spin*a}N.flash&&this.action!=="shoot"&&(N.flash.visible=s-this.lastShot<60)}}}}function tv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const r=ev(n),o=76;let s=0,a=0,l=!1,c=0,u=0,d=!1,f=0,p=0,g=0,_=0,m=1;const h=y=>{l&&(s-=y.movementX*.0022*m,a=Xt.clamp(a-y.movementY*.002*m,-1.35,1.35),f+=y.movementX,p+=y.movementY,n.rotation.set(a,s,0,"YXZ"))},w=()=>{l=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",h),document.addEventListener("pointerlockchange",w),{camera:n,rig:r,get yaw(){return s},set yaw(y){s=y,n.rotation.set(a,s,0,"YXZ")},lookBy(y,R){s-=y*.004*m,a=Xt.clamp(a-R*.004*m,-1.35,1.35),f+=y*2.5,p+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(y){m=Math.min(3,Math.max(.2,Number(y)||1))},setAim(y){c=y?1:0},setScope(y){d=!!y},getSway(){return{x:g,y:_}},updateView(y,R){u+=(c-u)*Math.min(1,y*10);const E=d?1:0,T=o-u*24-E*26+(R?5:0);Math.abs(n.fov-T)>.03&&(n.fov+=(T-n.fov)*Math.min(1,y*9),n.updateProjectionMatrix()),g+=(f-g)*Math.min(1,y*14),_+=(p-_)*Math.min(1,y*14),f*=Math.max(0,1-y*8),p*=Math.max(0,1-y*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",h),document.removeEventListener("pointerlockchange",w),document.pointerLockElement===i&&document.exitPointerLock()}}}const os=1e3/40,ku=2e4,Hu="lucha-libre:trailer-v1",_n=(n,e,t)=>new I(n,e,t),st=Xt.lerp,hs=n=>Math.min(1,Math.max(0,n)),Qc=n=>n*n*(3-2*n),Zn=(n,e,t)=>Qc(hs((n-e)/(t-e))),Pr={x:.18,y:1.3,z:.45},Lr={x:.2,y:1.28,z:.45},nv=[1800,5e3,5740];function Vu(n,e,t){const i=new _e,r=new ae(new Mt(.12,e,n),new ke({color:t,roughness:.45,metalness:.55}));i.add(r);const o=new ae(new Mt(.09,.2,.1),new ke({color:2895670,roughness:.8}));return o.position.set(0,-e/2-.08,n*.28),i.add(o),i}function Gu(){const n=new _e,e=new ae(new Ui(.13,.46,4,10),new ke({color:3235228,roughness:.85}));e.position.y=-.26,e.castShadow=!0,n.add(e);const t=new ae(new At(.145,.13,.09,10),new ke({color:2377082,roughness:.9}));t.position.y=-.5,n.add(t);const i=new ae(new bt(.14,12,10),new ke({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function Wu(n,e,t){if(n<=e[0][0]){t.pos.set(e[0][1],e[0][2],e[0][3]),t.rx=e[0][4],t.rz=e[0][5];return}for(let r=0;r<e.length-1;r+=1){const o=e[r],s=e[r+1];if(n>=o[0]&&n<=s[0]){const a=Qc((n-o[0])/(s[0]-o[0]));t.pos.set(st(o[1],s[1],a),st(o[2],s[2],a),st(o[3],s[3],a)),t.rx=st(o[4],s[4],a),t.rz=st(o[5],s[5],a);return}}const i=e[e.length-1];t.pos.set(i[1],i[2],i[3]),t.rx=i[4],t.rz=i[5]}const iv=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12]],rv=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]];function ov({scene:n,camera:e,playerRoot:t,head:i,parachute:r,rig:o,onDone:s}){const a=document.querySelector("#cinema"),l=document.querySelector("#cinema-subtitle"),c=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,f=0,p=0,g=null,_=0,m=-1,h=null,w=e.fov,b=null,y=!1,R=[];const E=Vu(.34,.13,3356735),T=Vu(.85,.15,4863268);E.position.set(Pr.x,Pr.y,Pr.z),T.position.set(Lr.x,Lr.y,Lr.z),E.visible=!1,T.visible=!1,t.add(E,T);const F=Gu(),S=Gu();t.add(F,S);const v=new ae(new bt(.13,10,8),new ke({color:5913130,roughness:.7,metalness:.3}));v.position.set(.28,1.34,.42),v.visible=!1,t.add(v);const P=_n(3,.35,-11),B=[{at:120,run:()=>Kc()},{at:300,run:()=>{E.visible=!0,tr("mag")}},{at:1100,run:()=>tr("mag")},{at:1800,run:()=>tr("mag")},{at:2400,run:()=>{E.visible=!1,tr("holster")}},{at:3e3,run:()=>{T.visible=!0,tr("draw")}},{at:3400,run:()=>tr("mag")},{at:5e3,run:()=>tr("mag")},{at:5300,run:()=>zx()},{at:8800,run:()=>{Nu(),Bx()}},{at:13100,run:()=>{r.visible=!0,Uu(),kx()}},{at:13600,run:()=>{v.visible=!0}},{at:14300,run:()=>{v.visible=!1,b=new ae(new bt(.16,10,8),new ke({color:5913130,roughness:.7,metalness:.3})),b.position.copy(t.position).add(_n(0,1.4,0)),n.add(b),y=!0}},{at:15800,run:()=>{Hx();const ce=new ae(new bt(.6,14,10),new Ut({color:16761963,transparent:!0,opacity:1}));ce.position.copy(P),n.add(ce),R.push({mesh:ce,kind:"flash",born:15800});for(let te=0;te<10;te+=1){const Y=new ae(new bt(.7+Math.random()*.7,10,8),new ke({color:3948616,transparent:!0,opacity:.75,roughness:1}));Y.position.copy(P).add(_n((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(Y),R.push({mesh:Y,kind:"smoke",born:15800+Math.random()*500,drift:_n((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}},{at:17200,run:()=>{c?.classList.add("show"),Wx()}},{at:17700,run:()=>{r.visible=!1;for(let ce=0;ce<4;ce+=1){const te=new ae(new bt(.4+Math.random()*.3,8,6),new ke({color:9078135,transparent:!0,opacity:.5,roughness:1}));te.position.copy(t.position).add(_n((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(te),R.push({mesh:te,kind:"smoke",born:17700,drift:_n((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:19100,run:()=>a?.classList.add("fade")}],H=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:6e3,text:"SALTA SIN MIEDO AL PUEBLO"},{at:11e3,text:"DOMINA EL CIELO Y LAS CALLES"},{at:16500,text:""}];function X(ce,te){if(ce<6e3){te.pos.set(0,65,8),te.yaw=-1.2;return}if(ce<8600){const Y=Zn(ce,6e3,8600);te.pos.set(st(0,8.1,Y),65+Math.abs(Math.sin(ce/130))*.1,st(8,0,Y)),te.yaw=-Math.PI/2+(Y-.5)*.2;return}if(ce<9400){const Y=hs((ce-8600)/800);te.pos.set(st(8.1,9.7,Qc(Y)),65+Math.sin(Y*Math.PI)*.3,st(0,-.8,Y)),te.yaw=-Math.PI/2;return}if(ce<11300){const Y=(ce-9400)/1900;te.pos.set(st(9.7,7.5,Y),65-10*Y*Y,st(-.8,-4,Y)),te.yaw=Math.PI;return}if(ce<13100){const Y=(ce-11300)/1800;te.pos.set(st(7.5,2,Y),55-20.5*Y*Y,st(-4,-11.5,Y)),te.yaw=Math.PI;return}if(ce<17700){const Y=hs((ce-13100)/4600);te.pos.set(st(2,4,Y),Math.max(0,34.5-7.5*((ce-13100)/1e3)),st(-11.5,-13,Y)),te.yaw=Math.PI;return}te.pos.set(4,0,-13),te.yaw=Math.PI}function K(ce){let te=0;for(const Y of nv){const xe=(ce-Y)/260;xe>0&&xe<1&&(te=Math.max(te,Math.sin(xe*Math.PI)))}return te}const q={pos:_n(0,0,0),rx:0,rz:0},oe={pos:_n(0,0,0),rx:0,rz:0};function W(ce){const te=ce<6600;F.visible=te,S.visible=te,te&&(Wu(ce,iv,q),F.position.copy(q.pos),F.rotation.set(q.rx,0,q.rz),Wu(ce,rv,oe),S.position.copy(oe.pos),S.rotation.set(oe.rx,0,oe.rz))}function N(ce){const te=K(ce);if(E.visible){const Y=Zn(ce,300,700);E.position.set(Pr.x,st(1.05,Pr.y,Y)+Math.sin(ce/150)*.012,Pr.z+te*.06),E.rotation.x=te*.14-(1-Y)*.5}if(T.visible){const Y=Zn(ce,3e3,3400);T.position.set(Lr.x,st(.72,Lr.y,Y)+Math.sin(ce/170)*.014,st(.6,Lr.z,Y)+te*.07),T.rotation.x=te*.12-(1-Y)*.6}}function ie(ce){for(let te=R.length-1;te>=0;te-=1){const Y=R[te],xe=(ce-Y.born)/1e3;xe<0||(Y.kind==="flash"?(Y.mesh.scale.setScalar(1+xe*9),Y.mesh.material.opacity=Math.max(0,1-xe*2.6),xe>.45&&(n.remove(Y.mesh),R.splice(te,1))):(Y.mesh.position.addScaledVector(Y.drift,os/1e3),Y.mesh.scale.setScalar(1+xe*.7),Y.mesh.material.opacity=Math.max(0,.75-xe*.34),xe>2.3&&(n.remove(Y.mesh),R.splice(te,1))))}}const pe={pos:_n(0,65,8),yaw:0},Oe=_n(0,0,0),je=_n(0,0,0),ot=_n(0,0,0),dt=_n(0,0,0);function J(ce){if(X(ce,pe),t.position.copy(pe.pos),t.rotation.y=pe.yaw,W(ce),N(ce),y&&b){const Y=hs((ce-14300)/1500);ot.copy(t.position).add(_n(0,1.4,0)),b.position.lerpVectors(ot,P,Y),b.position.y+=Math.sin(Y*Math.PI)*2,b.rotation.x+=.22}ie(ce);let te=58;if(ce<3e3){const Y=Zn(ce,0,3e3);Oe.set(st(3.4,2.6,Y),st(66.95,66.6,Y),st(6.3,5.5,Y)),je.set(.2,66.6,7.9),te=54}else if(ce<6e3){const Y=Zn(ce,3e3,6e3),xe=st(.85,2.15,Y);Oe.set(Math.sin(xe)*3.2,66.35+Math.sin(Y*Math.PI)*.4,5.6+Math.cos(xe)*2.6),je.set(0,66.35,7.4),te=50}else if(ce<8600){const Y=Zn(ce,6e3,8600);ot.set(st(4.2,-3.8,Y),st(.9,1.5,Y),st(-1.5,-2.6,Y)),Oe.copy(t.position).add(ot),je.copy(t.position).add(dt.set(0,1.2,0)),te=60}else if(ce<11300){const Y=Zn(ce,8600,11300);ot.set(st(3.2,2.2,Y),st(2.6,1.8,Y),st(5.5,4,Y)),Oe.copy(t.position).add(ot),je.copy(t.position),te=66}else if(ce<14300){const Y=Zn(ce,11300,14300);ot.set(st(8,11,Y),st(3,2.5,Y),st(11,14,Y)),Oe.copy(t.position).add(ot),je.copy(t.position),te=68}else if(ce<16500){const Y=Zn(ce,14300,15400);ot.set(11,2.5,14),Oe.copy(t.position).add(ot),je.lerpVectors(t.position,P,Y),te=70}else{const Y=Zn(ce,16500,2e4),xe=st(2.2,3.7,Y),yt=st(6.5,7.6,Y);Oe.set(t.position.x+Math.sin(xe)*yt,t.position.y+st(1.6,2.8,Y),t.position.z+Math.cos(xe)*yt),je.copy(t.position).add(dt.set(0,1.35,0)),te=52}Oe.x+=Math.sin(ce/700)*.06,Oe.y+=Math.sin(ce/560)*.05,e.position.copy(Oe),e.lookAt(je),Math.abs(e.fov-te)>.01&&(e.fov=te,e.updateProjectionMatrix())}function ne(ce){let te=-1;for(let Y=H.length-1;Y>=0;Y-=1)if(ce>=H[Y].at){te=Y;break}if(!(te===m||!l)){if(m=te,te<0||!H[te].text){l.classList.remove("show");return}l.textContent=H[te].text,l.classList.add("show")}}function Ae(){Nu(),Uu();for(const ce of R)n.remove(ce.mesh);R=[],b&&n.remove(b),b=null,t.remove(E,T,v,F,S),r.visible=!1,i&&(i.visible=!1),o&&(o.visible=!0),h&&(h.add(e),e.position.set(0,1.62,0),e.rotation.set(0,0,0),e.fov=w,e.updateProjectionMatrix()),t.position.set(0,65,8),t.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),l?.classList.remove("show"),c?.classList.remove("show"),document.removeEventListener("keydown",Ve),u?.removeEventListener("click",Pe),d=!1,s?.()}function Ve(ce){ce.code==="Space"&&(ce.preventDefault(),Pe())}function Pe(){d&&Ae()}function nt(){try{return sessionStorage.getItem(Hu)===null}catch{return!0}}function Kt(){if(!d){try{sessionStorage.setItem(Hu,"1")}catch{}d=!0,f=0,p=0,g=null,_=0,m=-1,y=!1,w=e.fov,h=e.parent,i&&(i.visible=!0),o&&(o.visible=!1),n.attach(e),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",Ve),u?.addEventListener("click",Pe)}}function C(ce){if(d)for(g===null&&(g=ce),p+=Math.min(200,ce-g),g=ce;p>=os&&d;){p-=os,f+=1;const te=f*os;for(;_<B.length&&te>=B[_].at;)B[_].run(),_+=1;ne(te),J(Math.min(te,ku)),te>=ku&&Ae()}}return{get active(){return d},shouldPlay:nt,start:Kt,skip:Pe,update:C}}const sv=650,av=2200,qu=9,cv=220,lv=2500,Xu=13;function uv(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+sv,n.slideReadyAt=e+av,!0)}function dv(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+cv,n.dashReadyAt=e+lv,!0)}const hv="lucha-libre",fv="lucha-libre:",at={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Fr=new Set,Es=new Set,pv=[],kn=new Map;let Aa={},Yu=!1,fs=null,Ec=null;const bc=new Set,Ra=new Set;function on(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Vi(n){return fv+n}function Bt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function $u(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function wc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n;return{skinColor:$u(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:$u(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor)}}function Ku(n){if(!n||typeof n!="object"||!n.id)return null;const e=wc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return kn.set(n.id,{...kn.get(n.id)||{},...t}),t}function uo(n){try{n?.game?.setRoomPlayers?.(Array.from(kn.values()))}catch{}}async function Bd(){const n=on();if(n){if(!Yu)try{await n.init?.({gameSlug:hv}),Yu=!0}catch{}try{fs=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{fs=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(at.id=e.id??e.playerId??at.id,at.name=e.name??e.displayName??e.username??at.name,at.guest=!!(e.guest??e.isGuest??!1),at.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(at.outfit=l,await n.character?.dress?.(l))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...wc(e),...wc(t)};i.skinColor!==null&&i.skinColor!==void 0&&(at.skinColor=i.skinColor),i.shirtColor!==null&&i.shirtColor!==void 0&&(at.shirtColor=i.shirtColor);try{const l=Bt(n.api,["loadData","getData","load","get"]),c=l?await l("profile"):null;c&&typeof c=="object"&&localStorage.getItem(Vi("profile"))===null&&localStorage.setItem(Vi("profile"),JSON.stringify(c))}catch{}try{n.chat?.onMessage?.(l=>{pv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(at.id)}catch{}try{at.env=fs}catch{}kn.set(at.id,{id:at.id,name:at.name,outfit:at.outfit,skinColor:at.skinColor,shirtColor:at.shirtColor}),uo(n);const r=n.game??n,o=Bt(r,["onPlayerJoin","onPlayerJoined"]),s=Bt(r,["onPlayerLeave","onPlayerLeft"]),a=Bt(r,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(o)try{o(l=>{if(Ku(l))for(const c of Fr)c(l);uo(n)})}catch{}if(s)try{s(l=>{const c=typeof l=="object"?l?.id:l;if(c&&kn.delete(c))for(const u of Es)u(l);uo(n)})}catch{}if(a)try{a(l=>{if(!Array.isArray(l))return;const c=new Set([at.id]);for(const u of l){const d=!kn.has(u?.id);if(Ku(u)&&d&&u.id!==at.id)for(const f of Fr)f(u);c.add(u.id)}for(const u of[...kn.keys()])if(!c.has(u)&&kn.delete(u))for(const d of Es)d({id:u});uo(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const l of Fr)l();return at}for(const e of Fr)e();return at}function kd(){return at}function el(n){return Fr.add(n),()=>Fr.delete(n)}function Hd(n){return Es.add(n),()=>Es.delete(n)}function Vd(n){if(n&&typeof n=="object"&&n.id){const e=kn.get(n.id)||{};kn.set(n.id,{...e,...n,outfit:e.outfit??at.outfit,skinColor:e.skinColor??at.skinColor,shirtColor:e.shirtColor??at.shirtColor})}return Aa={...Aa,...n},uo(on()),Aa}function tl(){return Array.from(kn.values())}function Gd(n,e){localStorage.setItem(Vi(n),JSON.stringify(e));const t=Bt(on()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function Wd(n,e=null){const t=localStorage.getItem(Vi(n));return t===null?e:JSON.parse(t)}function nl(){return at.creator||!1}function qd(n=0){const e=Bt(on()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Vi("leaderboard"))||"[]");t.push({id:at.id,name:at.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(Vi("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function Xd(n={}){const e=Bt(on()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Vi("deaths"))||"[]");t.push({at:Date.now(),id:at.id,...n}),localStorage.setItem(Vi("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function il(){try{on()?.game?.gameplayStart?.()}catch{}}function rl(){try{on()?.game?.gameplayStop?.()}catch{}}function mv(){return fs}function Yd(){const n=on(),e=Bt(n?.ui,["openMenu"])??Bt(n,["openMenu"]);if(e)try{return e(),Tc(!0),!0}catch{}const t=Bt(n?.portal,["showMenu"]);if(t)try{return t(!0),Tc(!0),!0}catch{}return!1}function $d(){const n=on(),e=Bt(n?.portal,["reportEscape","escape","onEscape"])??Bt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Kd(n=!0){const e=on(),t=Bt(e?.portal,["showMenu"])??Bt(e?.ui,["showMenu"]);if(t)try{return t(!!n),Tc(!!n),!0}catch{}return Yd()}function gv(){return at.outfit??null}function Zd(){return{skinColor:at.skinColor??null,shirtColor:at.shirtColor??null,outfit:at.outfit??null}}function Tc(n){try{Ec?.({open:n})}catch{}}function jd(n){Ec=n;const e=on(),t=e?.ui??e,i=Bt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(o=>n?.(typeof o=="object"?o:{open:!!o}))}catch{}const r=Bt(t,["onMenuClose"]);if(r)try{r(()=>n?.({open:!1}))}catch{}return()=>{Ec=null}}function Jd(n){bc.add(n);const e=on(),t=e?.character??e?.ui??e,i=Bt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>_v())}catch{}return()=>bc.delete(n)}function _v(){for(const n of[...bc])try{n()}catch{}}function Qd(n){Ra.add(n);const e=on(),t=e?.emotes??e?.character??e,i=Bt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(r=>{for(const o of[...Ra])try{o(r)}catch{}})}catch{}return()=>Ra.delete(n)}function Bs(n){const e=Bt(on()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??at.outfit}function Ac(){const n=on()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function eh(n){const e=on(),t=e?.settings??e,i=Bt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(r=>n?.(r??Ac()))}catch{}try{n?.(Ac())}catch{}return()=>{}}function ol(n={}){const e=on(),t=e?.stats;for(const[o,s]of Object.entries(n)){if(s==null)continue;const a=t?Bt(t,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(o,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,r=i?Bt(i,["submit","report","setScore","update","post"]):null;if(r)try{Promise.resolve(r(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:Bd,getPlayer:kd,onPlayerJoin:el,onPlayerLeave:Hd,sendPlayerState:Vd,getRoomPlayers:tl,saveData:Gd,loadData:Wd,isCreator:nl,submitScore:qd,reportDeath:Xd,gameplayStart:il,gameplayStop:rl,getPlatformEnv:mv,openMenu:Yd,onMenu:jd,onReset:Jd,onEmote:Qd,dressOutfit:Bs,getSettings:Ac,onSettings:eh,reportStats:ol,reportEscape:$d,showMenu:Kd,getOutfit:gv,getAppearance:Zd});const Pi=document.createElement("div");Pi.id="death-overlay";document.body.appendChild(Pi);const pn=document.querySelector("#world"),Mn=new sx({canvas:pn,antialias:!0});Mn.setPixelRatio(Math.min(window.devicePixelRatio,2));Mn.shadowMap.enabled=!0;Mn.shadowMap.type=sd;Mn.outputColorSpace=vn;const lt=new l0;lt.background=new et(10213887);lt.fog=new Hc(10213887,90,260);const Wt=new Dn(76,1,.1,500);lt.add(new _0(14217983,6967612,2.15));const ks=new M0(16774105,3.2);ks.position.set(-35,75,35);ks.castShadow=!0;ks.shadow.mapSize.set(2048,2048);lt.add(ks);const mn=(n,e=.82)=>new ke({color:n,roughness:e}),qe=(n,e,t,i,r={})=>{const o=new ae(new Mt(...e),mn(t));return o.position.set(...i),o.castShadow=r.castShadow??!0,o.receiveShadow=r.receiveShadow??!0,n.add(o),o},th=(n,e,t,i)=>{const r=new ae(new ki(...e),mn(t));return r.rotation.x=-Math.PI/2,r.position.y=i,r.receiveShadow=!0,n.add(r),r},tt=new _e,Nt=new _e;lt.add(tt,Nt);th(tt,[18,18],4871520,65);qe(tt,[18,1.1,18],3752526,[0,64.35,0]);const qi=mn(3042776);qe(tt,[18,3.2,.5],3752526,[0,66.6,-8.9]);qe(tt,[.5,3.2,17.8],3752526,[-8.9,66.6,0]);qe(tt,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);qe(tt,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);qe(tt,[18,.35,18],3752526,[0,68.35,0]);qe(tt,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);qe(tt,[.14,1.05,12.5],10475759,[-8.6,67.15,0]);qe(tt,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);qe(tt,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);qe(tt,[.6,4,.35],qi,[8.9,66.9,-2.7]);qe(tt,[.6,4,.35],qi,[8.9,66.9,2.7]);qe(tt,[.35,.35,5.4],16734017,[8.9,68.1,0]);qe(tt,[.24,.5,17.4],qi,[-9.1,67.5,0]);qe(tt,[.24,.5,6],qi,[9.1,67.5,-5.7]);qe(tt,[.24,.5,6],qi,[9.1,67.5,5.7]);qe(tt,[6,2.3,2.4],3752526,[0,66.35,10.1]);qe(tt,[4.4,1.15,.3],10475759,[0,66.95,11.25]);qe(tt,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);qe(tt,[.3,2.7,1.5],qi,[0,68.1,-20.7]);qe(tt,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])qe(tt,[.32,.32,13.5],5660265,[n,63.5,.4]),qe(tt,[.16,1.3,.16],5660265,[n,64.2,3.4]),qe(tt,[.16,1.3,.16],5660265,[n,64.2,-2.6]);qe(tt,[.55,1.1,.55],2304047,[0,69.05,0]);const Hs=new _e;for(let n=0;n<4;n+=1){const e=new ae(new Mt(.5,.08,11.2),mn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,Hs.add(e)}Hs.position.set(0,69.65,0);tt.add(Hs);const Vs=new _e;for(const n of[-1,1]){const e=new ae(new Mt(.08,2.3,.28),mn(1909030));e.position.y=n*1.05,Vs.add(e)}Vs.position.set(.62,67.7,-20.7);tt.add(Vs);function xv(n){const e=new _e;qe(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),qe(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),qe(e,[.8,.8,6.5],3752526,[0,3,-6.2]),qe(e,[.25,2.2,1.2],n,[0,4.3,-9]),qe(e,[.2,.45,3.4],3752526,[0,5,-8.6]),qe(e,[.4,.9,.4],2304047,[0,4.35,0]),qe(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const r of[-1.3,1.3])qe(e,[.18,.18,6.2],5660265,[r,.95,.2]),qe(e,[.14,1.2,.14],5660265,[r,1.55,2.1]),qe(e,[.14,1.2,.14],5660265,[r,1.55,-1.7]);const t=new _e;for(let r=0;r<4;r+=1){const o=new ae(new Mt(.36,.06,8.2),mn(1909030)),s=r*Math.PI/2;o.position.set(Math.sin(s)*4,0,Math.cos(s)*4),o.rotation.y=s,t.add(o)}t.position.y=4.95,e.add(t);const i=new _e;for(const r of[-1,1]){const o=new ae(new Mt(.07,1.9,.24),mn(1909030));o.position.y=r*.9,i.add(o)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const ii=xv(3042776);ii.group.position.set(27,60.5,-6);ii.group.rotation.y=.55;ii.group.visible=!1;lt.add(ii.group);function vv(n,e,t,i=1){const r=new _e,o=mn(16055551);for(const[s,a,l,c]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new ae(new bt(c,14,11),o);u.position.set(s,a,l),r.add(u)}r.position.set(n,e,t),r.scale.setScalar(i),tt.add(r)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;vv(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}qe(tt,[.32,.32,.32],4474961,[-7,65.16,5]);const sl=new ae(new At(.4,.46,1.85,16),mn(9517624));sl.position.set(-7,66.15,5);sl.castShadow=!0;tt.add(sl);const nh=new ae(new bt(.4,16,10),mn(9517624));nh.position.set(-7,67.05,5);tt.add(nh);qe(tt,[1,.12,.12],7830403,[-7,67.17,5]);const al=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function Mv(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let r=46;for(i.font=`bold ${r}px Inter, sans-serif`;i.measureText(n).width>470&&r>22;)r-=4,i.font=`bold ${r}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const o=new p0(t);return o.colorSpace=vn,o}for(const n of al){const e=new _e;qe(e,[2.9,1,1.9],6122322,[0,.5,0]),qe(e,[2.9,1,1.9],6714714,[0,1.5,0]),qe(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,r]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])qe(e,[.16,.16,.16],3094056,[i,2.98,r]);const t=new ae(new ki(3.1,1),new Ut({map:Mv(n.title,n.accent),side:cn}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),tt.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])qe(tt,[t,.22,i],14150133,[n,66.05,e]),qe(tt,[t,.18,i],12573162,[n,65.55,e]),qe(tt,[t,.85,i],15923452,[n,65.85,e]);const Ca=new Map;function cl(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return Ca.has(t)||Ca.set(t,new ke({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),Ca.get(t)}function me(n,e,t,i,r={}){const o=new ae(new Mt(...e),cl(t,r));return o.position.set(...i),o.castShadow=r.castShadow??!1,o.receiveShadow=r.receiveShadow??!0,n.add(o),o}function In(n,e,t,i,r,o,s={}){const a=new ae(new At(e,t,i,s.segments??10),cl(r,s));return a.position.set(...o),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Ai(n,e,t,i,r={}){const o=new ae(new bt(e,r.segments??9,Math.max(6,(r.segments??9)-2)),cl(t,r));return o.position.set(...i),o.castShadow=r.castShadow??!1,o.receiveShadow=!0,n.add(o),o}th(Nt,[200,200],6928482,0);qe(Nt,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])qe(Nt,[5,.1,5],13877401,[n,.08,e]);const Pt=new _e;Pt.position.set(0,0,-25);me(Pt,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});me(Pt,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});me(Pt,[2.6,.03,2.6],12729147,[0,.63,0]);me(Pt,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])me(Pt,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const ll=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of ll){me(Pt,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),me(Pt,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])me(Pt,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])me(Pt,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])me(Pt,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of ll)me(Pt,[.1,.1,.26],14147043,[n,1.66,e+.26]),me(Pt,[.26,.1,.1],14147043,[n+.26,1.66,e]);me(Pt,[.1,1,.1],7304057,[6.3,.5,6.26]);me(Pt,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)me(Pt,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);me(Pt,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);me(Pt,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);me(Pt,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])me(Pt,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),me(Pt,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),me(Pt,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),me(Pt,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Nt.add(Pt);const Jt=new _e;Jt.position.set(0,0,12);me(Jt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});In(Jt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});In(Jt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});In(Jt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});In(Jt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});In(Jt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=In(Jt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)me(Jt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])me(Jt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])me(Jt,[.09,.44,.55],2830132,[n-.6,.22,0]),me(Jt,[.09,.44,.55],2830132,[n+.6,.22,0]),me(Jt,[1.7,.06,.16],10251069,[n,.45,-.14]),me(Jt,[1.7,.06,.16],10251069,[n,.45,.02]),me(Jt,[1.7,.06,.16],10251069,[n,.45,.18]),me(Jt,[1.7,.16,.06],10251069,[n,.72,-.24]),me(Jt,[1.7,.16,.06],10251069,[n,.92,-.24]);Nt.add(Jt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new _e;i.position.set(n,0,e),i.scale.setScalar(t),me(i,[.3,.22,.5],6045736,[-.18,.08,.1]),me(i,[.5,.22,.3],6045736,[.16,.08,-.12]),In(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),In(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Ai(i,.16,6045736,[-.2,1.5,.14],{segments:8});const r=me(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);r.rotation.z=-.5;const o=me(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);o.rotation.x=.45;const s=me(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Ai(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Ai(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Ai(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Ai(i,.5,5088090,[.15,4.4,.1],{segments:8}),Ai(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Ai(i,.09,15905076,[.85,3.5,.4],{segments:6}),Nt.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new _e;t.position.set(n,0,e),In(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),In(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),me(t,[.44,.07,.16],2830132,[.22,2.95,0]),me(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[o,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])me(t,[.2,.3,.02],16771496,[o,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=In(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const r=Ai(t,.07,16774084,[0,3.22,0],{segments:8});r.material=new Ut({color:16771496}),Nt.add(t)}const ul=[],Zu=[16747110,16042594,6924776,12684e3,7653524,15896495],ih={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Dr(n,e,t,i,r){const o=new _e;me(o,[.95,.95,.1],15984335,[0,0,0]),me(o,[.72,.72,.06],10216179,[0,0,.05],ih),me(o,[1.14,.1,.16],13616043,[0,-.56,.06]),r&&(me(o,[.28,.82,.05],7420448,[-.66,0,.05]),me(o,[.28,.82,.05],7420448,[.66,0,.05])),o.position.set(e,2.45,t),o.rotation.y=i,n.add(o)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,r=n%3===0?9:7,o=n%3===0?8:7,s=3.5+n%3*.25,a=new _e,l=s+.55;me(a,[r+.35,.5,o+.35],9407364,[0,.25,0],{castShadow:!0}),me(a,[r,s,o],Zu[n%Zu.length],[0,s/2+.5,0],{castShadow:!0});for(const f of[-1,1])for(const p of[-1,1])me(a,[.3,s,.3],15984335,[f*(r/2-.15),s/2+.5,p*(o/2-.15)],{castShadow:!0});const c=o/2+.03;if(me(a,[1.56,2.34,.14],7160867,[0,1.5,c],{castShadow:!0}),me(a,[.68,2.12,.1],9067051,[-.37,1.45,c+.05]),me(a,[.68,2.12,.1],9067051,[.37,1.45,c+.05]),me(a,[.06,.22,.06],16765515,[-.13,1.4,c+.13]),me(a,[.06,.22,.06],16765515,[.13,1.4,c+.13]),me(a,[2.1,.16,1.1],11575434,[0,.58,c+.55],{castShadow:!0}),Dr(a,-r*.31,o/2+.06,0,!0),Dr(a,r*.31,o/2+.06,0,!0),Dr(a,r/2+.06,o*.2,-Math.PI/2,!1),Dr(a,r/2+.06,-o*.2,-Math.PI/2,!1),Dr(a,-r/2-.06,o*.2,Math.PI/2,!1),Dr(a,0,-o/2-.06,Math.PI,!1),n%3===0){me(a,[1.7,.1,.9],9069112,[r*.31,1.85,o/2+.45],{castShadow:!0});for(let f=0;f<3;f+=1)me(a,[.05,.4,.05],3948616,[r*.31-.7+f*.7,2.1,o/2+.86])}me(a,[r+.5,.14,o+.5],10248010,[0,l-.07,0],{castShadow:!0});for(const[f,p,g,_]of[[0,(o+.5)/2-.09,r+.5,.18],[0,-((o+.5)/2-.09),r+.5,.18],[(r+.5)/2-.09,0,.18,o+.5],[-((r+.5)/2-.09),0,.18,o+.5]])me(a,[g,.34,_],8733767,[f,l+.14,p]);me(a,[.66,1.15,.66],10571839,[r*.24,l+.5,-o*.18],{castShadow:!0}),me(a,[.8,.14,.8],7224110,[r*.24,l+1.1,-o*.18]),me(a,[.16,.16,.5],8211002,[r*.24,l+.72,-o*.18-.4]);const u=4,d=o/2+.05;for(let f=0;f<5;f+=1){const p=l*(5-f)/5,g=d+(f+.5)*u/5;me(a,[2.1,p,u/5+.04],11963232,[0,p/2,g],{castShadow:f===0})}for(const f of[-1,1])me(a,[.08,.08,u],6042668,[f*1,l*.5+.45,d+u/2]);me(a,[.1,.5,.1],3948616,[-r*.31,2.75,o/2+.62]),me(a,[.6,.42,.05],3027768,[-r*.31,2.52,o/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Nt.add(a),ul.push({x:t,z:i,angle:e,width:r,depth:o,roofHeight:l,stairLength:u})}const Pa=Os.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Pa.length;n+=1){const e=n*Math.PI*2/Pa.length,t=Pa[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Nt.add(i);const r=new ae(new At(.42,.42,.08,20),mn(16766814));r.position.set(i.position.x,.05,i.position.z),Nt.add(r)}const dl=[];function Gi(n,e){let t=0;for(const i of ul){const r=n-i.x,o=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),l=r*s+o*a,c=-r*a+o*s;Math.abs(l)<=i.width/2&&Math.abs(c)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(l)<1.15&&c>=u&&c<=d){const f=(c-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-f))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of dl)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const en=.45,Xi=[],Qr=[];for(const n of al)Xi.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});Xi.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])Xi.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])Qr.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])Qr.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of ll)Qr.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])Qr.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});Qr.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const yv=3816770;function eo(n,e,t,i){me(Nt,[t,.06,i],yv,[n,.03,e])}function Nn(n,e,t,i){me(Nt,[t,.1,i],11581117,[n,.05,e])}function hl(n,e,t){for(let i=n;i<=e;i+=3.4)me(Nt,[1.7,.02,.2],15913547,[i,.07,t])}function fl(n,e,t){for(let i=n;i<=e;i+=3.4)me(Nt,[.2,.02,1.7],15913547,[t,.07,i])}eo(19.9,-25,28.2,6);eo(-19.9,-25,28.2,6);eo(0,24,68,6);eo(-34,-.5,6,55);eo(34,-.5,6,55);eo(0,-14.6,6,9.6);hl(7.4,33,-25);hl(-33,-7.4,-25);hl(-32,32,24);fl(-26,25,-34);fl(-26,25,34);fl(-18,-11.5,0);Nn(19.9,-28.7,28.2,1.3);Nn(19.9,-21.3,28.2,1.3);Nn(-19.9,-28.7,28.2,1.3);Nn(-19.9,-21.3,28.2,1.3);Nn(0,20.7,68,1.3);Nn(0,27.3,68,1.3);Nn(-36.6,-.5,1.3,55);Nn(-30.3,-.5,1.3,55);Nn(36.6,-.5,1.3,55);Nn(30.3,-.5,1.3,55);Nn(-3.7,-14.6,1.3,9.6);Nn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])me(Nt,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),me(Nt,[t+.2,.25,i+.2],7224110,[n,3.12,e]),Xi.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function rh(n,e,t,i,r,o){me(Nt,[t,r,i],o,[n,r/2,e],{castShadow:!0}),me(Nt,[t+.2,.14,i+.2],7224110,[n,r+.07,e]),Xi.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:r}),dl.push({x:n,z:e,hx:t/2,hz:i/2,h:r})}for(const[n,e,t,i,r,o]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])rh(n,e,t,i,r,o);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])rh(n,e,2.4,.55,.95,13225684);function Lo(n,e,t,i=!1){const r=new _e;me(r,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),me(r,[2.2,.6,1.62],10216179,[-.1,1.28,0],ih),me(r,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,l]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const c=In(r,.33,.33,.24,1909030,[a,.33,l],{segments:10});c.rotation.x=Math.PI/2}me(r,[.1,.16,.42],16774084,[2.12,.72,.55]),me(r,[.1,.16,.42],16774084,[2.12,.72,-.55]),me(r,[.1,.14,.42],12729147,[-2.12,.72,.55]),me(r,[.1,.14,.42],12729147,[-2.12,.72,-.55]),r.position.set(n,0,e),i&&(r.rotation.y=Math.PI/2),Nt.add(r);const o=i?1.05:2.2,s=i?2.2:1.05;Xi.push({minX:n-o,maxX:n+o,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),dl.push({x:n,z:e,hx:o,hz:s,h:1.4})}Lo(24,-26.9,12729147);Lo(-24,-23.1,3042776);Lo(28,25.8,15315516);Lo(-28,22.2,5088090);Lo(2.2,-12.4,3042776,!0);function Sv(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const r=i.geometry.clone().applyMatrix4(i.matrixWorld),o=i.material.uuid;e.has(o)||e.set(o,{material:i.material,geometries:[],casts:!1});const s=e.get(o);s.geometries.push(r),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:r,casts:o}of e.values()){const s=r.length>1?ax(r):r[0];if(!s)continue;const a=new ae(s,i);a.castShadow=o,a.receiveShadow=!0,n.add(a);for(const l of r)l!==s&&l.dispose()}}Sv(Nt);function bs(n){const e=n.y+1.7;for(const t of Xi){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),r=Math.max(t.minZ,Math.min(n.z,t.maxZ)),o=n.x-i,s=n.z-r,a=o*o+s*s;if(!(a>=en*en))if(a>1e-6){const l=Math.sqrt(a);n.x=i+o/l*en,n.z=r+s/l*en}else{const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,f=Math.min(l,c,u,d);f===l?n.x=t.minX-en:f===c?n.x=t.maxX+en:f===u?n.z=t.minZ-en:n.z=t.maxZ+en}}for(const t of Qr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,r=n.z-t.z,o=i*i+r*r,s=t.r+en;if(o>=s*s||o<=1e-6)continue;const a=Math.sqrt(o);n.x=t.x+i/a*s,n.z=t.z+r/a*s}for(const t of ul){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,r=n.z-t.z,o=Math.cos(t.angle),s=Math.sin(t.angle),a=i*o+r*s,l=-i*s+r*o,c=t.width/2,u=t.depth/2,d=Math.max(-c,Math.min(a,c)),f=Math.max(-u,Math.min(l,u)),p=a-d,g=l-f,_=p*p+g*g;if(_>=en*en)continue;let m=a,h=l;if(_>1e-6){const w=Math.sqrt(_);m=d+p/w*en,h=f+g/w*en}else{const w=c+en-Math.abs(a),b=u+en-Math.abs(l);w<b?m=(a<0?-1:1)*(c+en):h=(l<0?-1:1)*(u+en)}n.x=t.x+m*o-h*s,n.z=t.z+m*s+h*o}}function pl(n=3503301,e=14989722){const t=new _e,i=new ae(new Ui(.36,.58,5,10),mn(n));i.position.y=1.03,i.castShadow=!0,t.add(i);const r=new ae(new bt(.28,16,12),mn(e));r.position.y=1.8,r.castShadow=!0,t.add(r);const o=[];for(const s of[-1,1]){const a=new ae(new Ui(.14,.45,4,8),mn(3160912));a.position.set(s*.2,.43,0),t.add(a),o.push(a)}return{root:t,head:r,body:i,legs:o}}function Ev(){const n=new _e,e=new ae(new ki(1.1,.16),new Ut({color:2106412,transparent:!0,opacity:.85,side:cn,depthWrite:!1}));n.add(e);const t=new ae(new ki(1.02,.1),new Ut({color:4906624,side:cn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const di=await Bd()??kd(),Ye=Wd("profile",{}),oh={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},ps=["bandage","medkit"],bv=["grenade","bomb","molotov","c4"],ju=Array.isArray(Ye.ownedWeapons)?Ye.ownedWeapons:[],L={gameMode:Ye.gameMode==="teams"?"teams":"ffa",health:Number(Ye.health)||100,maxHealth:Number(Ye.maxHealth)||100,money:Number(Ye.money)||0,kills:Number(Ye.kills)||0,rebirths:Number(Ye.rebirths)||0,strength:Number(Ye.strength)||0,weaponId:nn[Ye.weaponId]?Ye.weaponId:"fists",ownedWeapons:Array.isArray(Ye.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Ye.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Ye.ownedItems)?[...new Set(["rookie-belt",...Ye.ownedItems])]:["rookie-belt"],itemId:Ye.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Ye.supplies?.bandage??0))||0,energy:Math.max(0,Number(Ye.supplies?.energy??0))||0,medkit:Math.max(0,Number(Ye.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Ye.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Ye.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Ye.supplies?.molotov??0))||0,c4:Math.max(0,Number(Ye.supplies?.c4??0))||0,vest:Math.max(0,Number(Ye.supplies?.vest??0))||0},shield:Math.max(0,Number(Ye.shield??0))||0,abilities:Ye.abilities&&typeof Ye.abilities=="object"?{...Ye.abilities}:{},equippedAbility:Jc[Ye.equippedAbility]?Ye.equippedAbility:null,pistolId:nn[Ye.pistolId]?.category==="pistols"&&ju.includes(Ye.pistolId)?Ye.pistolId:"pistol",rifleId:nn[Ye.rifleId]?.category==="rifles"&&ju.includes(Ye.rifleId)?Ye.rifleId:"ak27",utilityId:ps.includes(Ye.utilityId)?Ye.utilityId:"medkit",explosiveId:Un[Ye.explosiveId]?.slot==="explosive"?Ye.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Ye.slot)?Ye.slot:"gun1",ammo:Object.fromEntries(Object.entries(oh).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Ye.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(Ye.ammo?.[n]?.reserve??e.reserve))||0}]))};L.maxHealth=Math.max(100,L.maxHealth);L.health=Math.min(L.maxHealth,L.health);const dr=pl(di.shirtColor??3503301,di.skinColor??14989722);lt.add(dr.root);const Te=tv({camera:Wt,playerRoot:dr.root,head:dr.head,canvas:pn});function wv(){const n=Zd?.()??{},e=n.skinColor??di.skinColor,t=n.shirtColor??di.shirtColor;e!=null&&(di.skinColor=e),t!=null&&(di.shirtColor=t);for(const i of dr.root.children)i.isMesh&&(i===dr.head?i.material.color.set(e??i.material.color):i.material?.color?.getHexString?.()&&i.material.color.getHex()!==3160912&&i.material.color.set(t??i.material.color));Te.rig.setPalette({skinColor:di.skinColor,shirtColor:di.shirtColor}),n.outfit&&Bs(n.outfit)}wv();const ee=dr.root;ee.position.set(0,65,8);const Xn=new _e,Tv=new ae(new bt(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new ke({color:16736109,roughness:.85,side:cn}));Xn.add(Tv);const sh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;sh.push(new I(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new I(0,-2.2,0))}Xn.add(new f0(new rn().setFromPoints(sh),new Gc({color:2830132})));Xn.position.y=3.6;Xn.visible=!1;ee.add(Xn);const xi=new ae(new gi(.95,.06,10,32),new Ut({color:16777215,transparent:!0,opacity:.85}));xi.rotation.x=-Math.PI/2;xi.position.y=.18;xi.visible=!1;ee.add(xi);const Vt=[];let pi=1,vi=!1,Gs=!1,ws=!1,ah=0,Yn=new Map,to=!1,ch=0,Fi=!1,Rc=0,Oi=!1,ho=0;const Av=24e4,se={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next")},Rv={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of se.hotbarSlots)n.addEventListener("click",()=>Ts(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Ts(n.dataset.slot)},{passive:!1});se.mute&&se.mute.addEventListener("click",()=>{se.mute.textContent=Lx()?"🔇":"🔊"});se.modeFfa&&se.modeFfa.addEventListener("click",()=>uh("ffa"));se.modeTeams&&se.modeTeams.addEventListener("click",()=>uh("teams"));se.podiumNext&&se.podiumNext.addEventListener("click",dh);se.modeFfa&&se.modeFfa.classList.toggle("active",L.gameMode==="ffa");se.modeTeams&&se.modeTeams.classList.toggle("active",L.gameMode==="teams");function Ju(n){const e=L.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function Cv(){const n={melee:{id:L.weaponId,count:""},gun1:{id:L.pistolId,count:Ju(L.pistolId)},gun2:{id:L.rifleId,count:Ju(L.rifleId)},explosive:{id:L.explosiveId,count:`x${L.supplies[L.explosiveId]??0}`},heal:{id:L.utilityId,count:`x${L.supplies[L.utilityId]??0}`}};for(const e of se.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),r=e.querySelector(".slot-count");i&&(i.textContent=Rv[t.id]??i.textContent),r&&(r.textContent=t.count),e.classList.toggle("active",L.slot===e.dataset.slot)}}function Me(n){se.toast.textContent=n,se.toast.classList.add("visible"),clearTimeout(toastTimer),toastTimer=setTimeout(()=>se.toast.classList.remove("visible"),1800)}function lh(){const n=nn[L.weaponId],e=Hi.find(t=>t.id===L.itemId)??Hi[0];return Math.round((n.damage+L.strength+(e.damage??0))*(1+L.rebirths*.2))}function Pv(){return nn[L.weaponId]??nn.fists}function uh(n){L.gameMode=n,kt(),se.modeFfa&&se.modeFfa.classList.toggle("active",n==="ffa"),se.modeTeams&&se.modeTeams.classList.toggle("active",n==="teams"),ii&&(ii.group.visible=n==="teams"),qi.color.setHex(n==="teams"?12729147:3042776),Me(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function ml(){ws=!0,to=!1,se.podium&&(se.podium.hidden=!0),ah=performance.now()+Av,Yn=new Map([["player",0]]),Vt.forEach((n,e)=>{n.team=L.gameMode==="teams"?e%2===0?"blue":"red":null,ii&&(ii.group.visible=L.gameMode==="teams"),qi.color.setHex(L.gameMode==="teams"?12729147:3042776),n.displayColor=L.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),Yn.set(n.id,0)}),se.teamScore&&(se.teamScore.hidden=L.gameMode!=="teams"),Me(L.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function Lv(){let n=0,e=0;for(const[t,i]of Yn)t==="player"||Vt.find(o=>o.id===t)?.team==="red"?n+=i:e+=i;se.teamScore&&(se.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function Dv(n){ws=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:Yn.get("player")??0}];for(const r of Vt)e.push({id:r.id,name:r.team==="red"?"Luchador Rojo":r.team==="blue"?"Luchador Azul":"Rival",team:r.team??null,kills:Yn.get(r.id)??0});e.sort((r,o)=>o.kills-r.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(se.podiumList){se.podiumList.replaceChildren();for(let r=0;r<3;r+=1){const o=e[r];if(!o)break;const s=document.createElement("div");s.className="podium-row";const a=o.id==="player"?` · +$${t[r]}`:"";s.textContent=`${i[r]} ${o.name} · ⚔️ ${o.kills} kills${a}`,se.podiumList.append(s),o.id==="player"&&(L.money+=t[r])}if(L.gameMode==="teams"){const r=e.filter(l=>l.team==="red").reduce((l,c)=>l+c.kills,0),o=e.filter(l=>l.team==="blue").reduce((l,c)=>l+c.kills,0),s=r>=o?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${r} vs ${o} · +$400`:`🔵 Equipo Azul gana ${o} vs ${r}`,se.podiumList.append(a),s==="red"&&(L.money+=400)}}kt(),_t(),$c(),to=!0,ch=n+9e3,se.podium&&(se.podium.hidden=!1)}function dh(){to=!1,se.podium&&(se.podium.hidden=!0),ml()}function Iv(n){if(!vi&&!Gs){ws=!1,se.roundClock&&(se.roundClock.hidden=!0),se.teamScore&&(se.teamScore.hidden=!0);return}if(to){n>=ch&&dh();return}if(!ws){ml();return}const e=Math.max(0,ah-n);if(se.roundClock){se.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),r=String(t%60).padStart(2,"0");se.roundClock.textContent=`⏱ ${i}:${r}`}L.gameMode==="teams"&&Lv(),e<=0&&Dv(n)}function Uv(){let n=null,e=14;for(const t of Vt){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-ee.position.x,t.root.position.z-ee.position.z);i<e&&(e=i,n=t)}n&&Yn.set(n.id,(Yn.get(n.id)??0)+1)}function hh(){if(Oi)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){Rc=performance.now();return}Fi=!Fi,Me(Fi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function kt(){Gd("profile",L)}function Nv(n){openShopKind=n,se.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",mi(),se.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function gl(){openShopKind=null,se.shopModal.hidden=!0}function xn(n,e,t){if(L.money<t){Me("No tienes suficiente dinero.");return}L.money-=t,L.ammo[n].reserve+=e,Po(),kt(),_t(),mi(),Me(`Munición +${e} (reserva: ${L.ammo[n].reserve}).`)}function Fv(n,e,t){if(t){Me(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(L.money<n.price){Me("No tienes suficiente dinero.");return}L.money-=n.price,L.ownedWeapons.push(n.id);const i=oh[n.id];i&&(L.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Po()}n.type==="gun"?n.category==="pistols"?(L.pistolId=n.id,L.slot="gun1"):(L.rifleId=n.id,L.slot="gun2"):(L.weaponId=n.id,L.slot="melee"),kt(),Br(),_t(),mi(),Me(`${n.name} equipado.`)}function Ov(n){if(n.price&&L.money<n.price){Me("No tienes suficiente dinero.");return}n.price&&(L.money-=n.price),L.abilities[n.id]=1,Po(),L.equippedAbility=n.id,abilityState.readyAt=0,kt(),_t(),mi(),Me(`${n.name} comprada y equipada en [F] (3.0s).`)}function zv(n){L.equippedAbility=n.id,kt(),_t(),mi(),Me(`${n.name} equipada en [F].`)}function Bv(n,e,t){if(L.money<t){Me("No tienes suficiente dinero.");return}L.money-=t,L.abilities[n.id]=e+1,Po(),kt(),_t(),mi(),Me(`${n.name} mejorada a Nv${e+1} (${(zs(e+1)/1e3).toFixed(1)}s).`)}function mi(){if(se.shopItems.replaceChildren(),!openShopKind)return;const n=(e,t,i,r)=>{const o=document.createElement("div");o.className="catalog-item",r&&Object.assign(o.style,r);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),o.append(s,a),se.shopItems.append(o),o};if(openShopKind==="guns"){se.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",weaponTab===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{weaponTab=e.id,mi()}),se.shopTabs.append(t)}for(const e of Os.filter(t=>t.category===weaponTab)){const t=L.ownedWeapons.includes(e.id),i=e.category==="pistols"?L.pistolId===e.id:e.category==="rifles"?L.rifleId===e.id:L.weaponId===e.id,r=!!e.requiredKills&&L.kills<e.requiredKills,o=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${o}${r?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>Fv(e,t,r))}if(weaponTab==="melee")for(const e of Hi.filter(t=>t.type==="belt")){const t=L.ownedItems.includes(e.id),i=L.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(L.money<e.price){Me("No tienes suficiente dinero.");return}L.money-=e.price,L.ownedItems.push(e.id)}L.itemId=e.id,kt(),_t(),mi(),Me(`${e.name} equipado.`)})}else weaponTab==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>xn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>xn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>xn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>xn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>xn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>xn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>xn("mg",200,300)))}else if(openShopKind==="abilities")for(const e of zd){const t=L.abilities[e.id]??0,i=Zc[e.rarity],r=L.equippedAbility===e.id,o=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(zs(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${o} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":r?"Equipada [F]":"Equipar",()=>t===0?Ov(e):zv(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<jc){const l=Kx(e,t),c=document.createElement("button");c.textContent=`⬆️ Mejorar (+1s) · $${l.toLocaleString("es-ES")}`,c.addEventListener("click",()=>Bv(e,t,l)),a.append(c)}else{const l=document.createElement("span");l.textContent="⬆️ MÁX 7s",l.className="ability-max",a.append(l)}s.append(a)}else if(openShopKind==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>xn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>xn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>xn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>xn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>xn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>xn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>xn("mg",200,300));else for(const e of Hi.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${L.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(L.money<e.price){Me("No tienes suficiente dinero.");return}L.money-=e.price,t?e.id==="vest"?(L.shield=Math.min(100,L.shield+e.shield),Me(`${e.name}: escudo ${L.shield}.`)):(energyUntil=performance.now()+e.speedBoost*1e3,Me(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(L.supplies[e.id]=(L.supplies[e.id]??0)+1,Po(),Me(`${e.name} comprado (llevas ${L.supplies[e.id]}).`)),kt(),_t(),mi()})}}function Xr(){return L.slot==="gun1"?nn[L.pistolId]??null:L.slot==="gun2"?nn[L.rifleId]??null:null}function Ts(n){if(SLOTS.includes(n)){if(L.slot===n){if(n==="heal"){const e=ps[(ps.indexOf(L.utilityId)+1)%ps.length];L.utilityId=e,kt(),Br(),Te.rig.play("equip",performance.now()),_t(),Me(`Curación: ${Un[e].name}`)}if(n==="explosive"){if(kr){yh(performance.now());return}const e=bv.filter(r=>(L.supplies[r]??0)>0);if(!e.length){Me("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(L.explosiveId),i=e[(t+1)%e.length]??e[0];L.explosiveId=i,kt(),Br(),Te.rig.play("equip",performance.now()),_t(),Me(`Explosivo: ${Un[i].name}`)}return}L.slot=n,kt(),Br(),Te.rig.play("equip",performance.now()),_t()}}function Br(){const n=Xr();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";Te.rig.setWeapon(n.createMesh(),e)}else if(L.slot==="melee"){const e=L.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";Te.rig.setWeapon(e==="fists"?null:nn[e].createMesh(),t)}else if(L.slot==="explosive"){const e=Un[L.explosiveId].createMesh();e.userData.itemId=L.explosiveId,Te.rig.setWeapon(e,"item")}else if(L.slot==="heal"){const e=Un[L.utilityId].createMesh();e.userData.itemId=L.utilityId,Te.rig.setWeapon(e,"item")}else Te.rig.setWeapon(null,"melee")}function _t(){const n=`${pi}/16`;se.room.textContent=n,se.status.textContent=vi?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${pi}/3 mínimo para iniciar la pelea en el pueblo`,se.health.textContent=`${Math.ceil(L.health)} / ${L.maxHealth}`,se.damage.textContent=lh(),se.money.textContent=`$${L.money}`,se.kills.textContent=L.kills,se.medkits.textContent=L.supplies[L.utilityId]??0,se.bombs.textContent=L.supplies[L.explosiveId]??0,se.shield.textContent=L.shield??0,se.rebirths.textContent=L.rebirths,se.zone.textContent=zone==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=Xr(),t=e?L.ammo[e.id]:null;se.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:L.slot==="melee"?i=`${nn[L.weaponId].name} · ${Hi.find(r=>r.id===L.itemId)?.name??""}`:L.slot==="heal"?i=`${Un[L.utilityId].name} · click para usar`:L.slot==="explosive"?i=`${Un[L.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",se.weapon.textContent=i,se.training.hidden=zone!=="sky",se.modePanel&&(se.modePanel.hidden=zone!=="sky"||vi),se.portal.hidden=!0,se.rebirth.disabled=L.money<1500,Cv(),vh()}const Qu=["bat","chair","pistol","ak27"];function ed(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],r=pl(i);r.root.position.set(e.x,e.y,e.z);const o=Ev();o.group.position.y=2.35,r.root.add(o.group);const s=nn[Qu[n%Qu.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),r.root.add(a),lt.add(r.root);const l=performance.now();Vt.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:r.root,head:r.head,body:r.body,legs:r.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:o,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:l+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const td=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function kv(n,e){const t=td[e]??td[2];return t[Math.floor(n.phase*13+e)%t.length]}function Hv(n,e,t){const i=nn[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const r=i.createMesh();r.scale.setScalar(2.4),r.position.set(.42,1.12,-.22),r.rotation.set(.2,Math.PI,.12),n.root.add(r),n.weaponMesh=r,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function fh(){if(!vi){vi=!0,$c();for(let n=Vt.length-1;n>=0;n-=1)Vt[n].practice||(lt.remove(Vt[n].root),Vt.splice(n,1));pi>=3&&nl()&&(ed(0,{x:4,y:0,z:-6}),ed(1,{x:-5,y:0,z:-8})),Me("¡Combate abierto! Usa el portal para saltar al pueblo."),_t()}}function Vv(n){zone=n,parachuteActive=!1,Xn.visible=!1,ee.position.set(0,65,6),verticalVelocity=0,grounded=!0,fallPeakY=65,L.health=L.maxHealth,Kc(),Me("De vuelta en el helicóptero de despliegue."),_t()}function Gv(){zone="town",ml(),parachuteActive=!1,Xn.visible=!1,ee.position.set(0,40,0),verticalVelocity=-2,grounded=!1,fallPeakY=40,_t(),Me("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function Wv(n=1/0){let e=null,t=n;for(const i of Vt){if(!i.alive||L.gameMode==="teams"&&i.team==="red")continue;const r=Math.hypot(i.root.position.x-ee.position.x,i.root.position.z-ee.position.z),o=new I(i.root.position.x-ee.position.x,0,i.root.position.z-ee.position.z).normalize(),s=new I(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw));r<t&&(s.dot(o)>.1||r<1.25)&&(e=i,t=r)}return e?{opponent:e,distance:t}:null}function qv(){const n=performance.now(),e=Pv(),t=Hi.find(o=>o.id===L.itemId)??Hi[0];if(n<attackAt)return;attackAt=n+Math.max(230,e.cooldown+(t.cooldown??0)),Te.rig.play("attack",n),Iu(!1);const i=Wv(e.reach+t.reach);if(!i||zone!=="town")return;Iu(!0),Rs(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let r=lh();An("fury")&&(r=Math.round(r*1.5)),An("godmode")&&(r*=2),Wi(i.opponent,r,n)?(Me("¡Victoria! +$100"),_t()):(An("vampire")&&xl(Math.round(r*.5)),Me(`Golpe: ${r} de daño`))}function Xv(){const n=Xr();if(n){ph(n);return}if(L.slot==="explosive"){Mh(L.explosiveId);return}if(L.slot==="heal"){gh(L.utilityId);return}qv()}function As(n,e){const t=new Ad(new rn().setFromPoints([n,e]),new Gc({color:16769658,transparent:!0,opacity:.9}));lt.add(t),tracers.push({line:t,expires:performance.now()+90})}const Yv=new ke({color:14263361,metalness:.9,roughness:.3});function $v(n,e){const t=new ae(new At(.018,.018,.055,8),Yv);t.position.copy(n),t.rotation.z=Math.PI/2,lt.add(t);const i=new I().crossVectors(e,new I(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new I(0,1.7,0)),spin:new I(Math.random()*14,Math.random()*14,Math.random()*14)})}function ph(n){const e=performance.now();if(e<nextShotAt||reloading)return;const t=L.ammo[n.id];if(t.mag<=0){nextShotAt=e+320,Me(`${n.name} sin balas: pulsa R o compra munición.`);return}nextShotAt=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&_l(),Te.rig.play("shoot",e),Ix(n.id);const i=new E0;i.far=n.range;const r=Wt.getWorldPosition(new I),o=Wt.getWorldDirection(new I),s=Te.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new I):r;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const l=Te.rig.weapon?.userData.eject;$v(l?l.getWorldPosition(new I):a.clone(),o);const c=n.pellets??1,u=new Map;for(let d=0;d<c;d+=1){const f=o.clone(),p=n.spread*(adsActive?.45:1);p&&d>0&&(f.x+=(Math.random()-.5)*p*2,f.y+=(Math.random()-.5)*p*2,f.z+=(Math.random()-.5)*p*2,f.normalize());const g=new Ds(r,f);let _=null,m=n.range;for(const b of Vt){if(!b.alive||L.gameMode==="teams"&&b.team==="red")continue;const y=b.root.position.clone();if(y.y+=1.1,g.distanceToPoint(y)>.62)continue;const R=y.sub(r).dot(f);R>0&&R<m&&(_=b,m=R)}const h=r.clone().addScaledVector(f,m);if(!_&&zone==="town"){i.set(r,f);const b=i.intersectObject(Nt,!0).find(y=>!y.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,h.copy(b.point),Rs(b.point,16765515,6,3.2))}if(As(a,h),!_)continue;let w=n.damage*(1+L.rebirths*.2);n.id==="shotgun"&&(w*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(w*=m>=50?1.4:m<=15?.7:1),w=Math.round(w),An("fury")&&(w=Math.round(w*1.5)),An("godmode")&&(w*=2),u.set(_,(u.get(_)??0)+w)}for(const[d,f]of u){const p=Wi(d,f,e);if(Rs(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),Fx(),An("vampire")&&xl(Math.round(f*.5)),p?Me("¡Baja! +$100"):c===1&&Me(`Impacto: ${f} de daño`),An("explosive")){const g=new ae(new bt(.8,14,10),new Ut({color:16753981,transparent:!0,opacity:.8}));g.position.copy(d.root.position),g.position.y+=1.1,ms(g,380,2.6);for(const _ of Vt)!_.alive||_===d||Math.hypot(_.root.position.x-d.root.position.x,_.root.position.z-d.root.position.z)<=3&&Wi(_,25,e)}}_t()}function _l(){const n=Xr();if(!n||reloading)return;const e=L.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,reloadDoneAt=performance.now()+1400,Te.rig.play("reload",performance.now()),Ux(),Me("🔄 Recargando..."))}function Cc(){L.health=L.maxHealth,kt(),Vv("sky")}function xl(n){L.health=Math.min(L.maxHealth,L.health+n)}function wo(n,e=null){if(!Oi){if(Nx(),Zv(),jv(e),An("godmode")){_t();return}if(An("guard")&&(n*=.2),L.shield>0){const t=Math.min(L.shield,n);L.shield-=t,n-=t}L.health=Math.max(0,L.health-n),L.health<=0&&(Xd({zone,kills:L.kills}),Uv(),Oi=!0,ho=performance.now(),qx(),Pi.classList.add("active"),Te.rig.rig&&(Te.rig.rig.visible=!1),Me("💀 ¡Noqueado! Soltando el arma...")),_t()}}function mh(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(Yn.set("player",(Yn.get("player")??0)+1),Te.rig.play("celebrate",e),L.kills+=1,L.money+=100,qd(L.kills),ol({kills:L.kills,money:L.money}),kt())}function Wi(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&Yn.set(i.id,(Yn.get(i.id)??0)+1),mh(n,t,!i),!0)}function gh(n){const e=Un[n];if(e){if((L.supplies[n]??0)<=0){Me(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&L.health>=L.maxHealth){Me("Ya tienes la salud completa.");return}L.supplies[n]-=1,kt(),Te.rig.play("heal"),e.shield?(L.shield=Math.min(100,L.shield+e.shield),Me(`${e.name}: escudo ${L.shield}.`)):e.speedBoost?(energyUntil=performance.now()+e.speedBoost*1e3,Me(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(xl(Math.round(L.maxHealth*e.heal)),Me(`${e.name} usado: ${Math.ceil(L.health)} / ${L.maxHealth} HP.`)),_t()}}function An(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function ms(n,e,t=1){lt.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const La=new Map;function Kv(n,e=1){const t=`${n}|${e}`;return La.has(t)||La.set(t,new Ut({color:n,transparent:e<1,opacity:e})),La.get(t)}function Rs(n,e,t,i){for(let r=0;r<t;r+=1){const o=new ae(new Mt(.06,.06,.06),Kv(e));o.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:o,expires:performance.now()+380+Math.random()*280,velocity:new I(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new I(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),lt.add(o)}}function _h(n,e,t){Ox();const i=new ae(new Wc(.6,1,28),new Ut({color:16769704,transparent:!0,opacity:.75,side:cn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),lt.add(i);for(let r=0;r<7;r+=1){const o=Math.random()*Math.PI*2,s=new ae(new bt(.32+Math.random()*.3,8,6),new Ut({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(o)*.7,e+.6+Math.random()*.8,t+Math.sin(o)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new I(Math.cos(o)*1.6,1.4+Math.random()*1.2,Math.sin(o)*1.6),gravity:.6,fade:.7}),lt.add(s)}Rs(new I(n,e+1,t),16753981,14,5)}function Zv(){se.damageVignette&&(se.damageVignette.classList.add("active"),clearTimeout(se.damageVignette._hideTimer),se.damageVignette._hideTimer=setTimeout(()=>se.damageVignette.classList.remove("active"),320))}function jv(n){if(!se.damageIndicator||!n)return;const e=n.x-ee.position.x,t=n.z-ee.position.z,i=-Math.sin(Te.yaw),r=-Math.cos(Te.yaw),o=i*e+r*t,s=i*t-r*e;se.damageIndicator.style.transform=`rotate(${Math.atan2(s,o)}rad)`,se.damageIndicator.classList.add("visible"),clearTimeout(se.damageIndicator._hideTimer),se.damageIndicator._hideTimer=setTimeout(()=>se.damageIndicator.classList.remove("visible"),650)}function Jv(){return new I(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw))}function Da(n,e,t){n.health-=e,n.health<=0&&(mh(n,t),Me("¡Baja! +$100"))}function xh(){const n=performance.now(),e=L.equippedAbility?Jc[L.equippedAbility]:null;if(!e){Me("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){Me("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){Me(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!L.abilities[e.id]){Me("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+zs(L.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,xi.material.color.set(Zc[e.rarity].color),xi.visible=!0,Qv(e,n),kt(),_t()}function Qv(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=Jv().multiplyScalar(7);ee.position.add(i),ee.position.x=Xt.clamp(ee.position.x,-90,90),ee.position.z=Xt.clamp(ee.position.z,-90,90),Me("💨 ¡Embestida!");for(const r of Vt)r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=2.4&&Da(r,25,e);break}case"quake":{const i=new ae(new gi(1,.14,10,32),new Ut({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.25,ee.position.z),ms(i,600,8);for(const r of Vt){if(!r.alive)continue;const o=r.root.position.x-ee.position.x,s=r.root.position.z-ee.position.z,a=Math.hypot(o,s);a<=8&&(Da(r,30,e),r.root.position.x+=o/(a||1)*4,r.root.position.z+=s/(a||1)*4)}Me("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new ae(new bt(3.2,14,10),new Ut({color:10133928,transparent:!0,opacity:.55}));i.position.set(ee.position.x,1.4,ee.position.z),ms(i,zs(L.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},Me("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Wt.getWorldDirection(new I),r=ee.position.clone().addScaledVector(i,24);r.x=Xt.clamp(r.x,-90,90),r.z=Xt.clamp(r.z,-90,90),r.y=zone==="town"?Math.max(Gi(r.x,r.z),r.y-6):65,As(Wt.getWorldPosition(new I),ee.position.clone().setY(ee.position.y+1.4)),ee.position.copy(r),Me("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=Vt.filter(r=>r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=15).sort((r,o)=>Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)-Math.hypot(o.root.position.x-ee.position.x,o.root.position.z-ee.position.z))[0];i&&(i.stunnedUntil=t,Da(i,25,e),As(ee.position.clone().setY(ee.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),Me("⚡ Relámpago Paralizante.");break}case"decoy":{const i=pl(8308991);i.root.position.copy(ee.position),i.root.position.y=Gi(ee.position.x,ee.position.z),lt.add(i.root),abilityState.data.decoy=i.root,Me("🪞 Clon Señuelo activo.");break}case"rocket":{verticalVelocity=16,grounded=!1,fallPeakY=Math.max(fallPeakY,ee.position.y),Me("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new ae(new gi(2,.12,10,32),new Ut({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.35,ee.position.z),ms(i,700,3);for(const r of Vt){if(!r.alive)continue;const o=ee.position.x-r.root.position.x,s=ee.position.z-r.root.position.z,a=Math.hypot(o,s);a<=15&&(r.root.position.x+=o/(a||1)*Math.max(0,a-3),r.root.position.z+=s/(a||1)*Math.max(0,a-3))}Me("🧲 ¡Vórtice de Atracción!");break}case"guard":Me("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":Me("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":Me("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":Me("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":Me("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":Me("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":Me("👑 Modo Dios del Ring: invencible + doble daño.");break}}function eM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&lt.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},xi.visible=!1,_t())}function vh(n=performance.now()){if(!se.ability)return;const e=L.equippedAbility?Jc[L.equippedAbility]:null;if(!e||!(L.abilities[e.id]>0)){se.ability.textContent="⚡ [F] —",se.ability.style.color="";return}const t=Zc[e.rarity];An(e.id,n)?(se.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,se.ability.style.color=t.color):n<abilityState.readyAt?(se.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,se.ability.style.color="#94a3b8"):(se.ability.textContent="⚡ [F] ✅",se.ability.style.color=t.color)}let kr=null;const gs=[],_s=[];function Mh(n){const e=Un[n];if(e){if(n==="c4"&&kr){Te.rig.play("detonate"),yh(performance.now());return}if((L.supplies[n]??0)<=0){Me(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}L.supplies[n]-=1,kt(),_t(),n==="bomb"?nM(e):tM(e)}}function tM(n){Te.rig.play("throw");const e=Te.yaw,t=ee.position.x-Math.sin(e)*.9,i=ee.position.z-Math.cos(e)*.9,r=zone==="town"?Gi(t,i):65,o=n.createMesh();o.position.set(t,ee.position.y+1.45,i),lt.add(o),bombs.push({mesh:o,itemId:n.id,velocity:new I(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:r,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?Me("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?Me("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):Me("📡 C4 lanzada: detona con Q o [4].")}function nM(n){Te.rig.play("throw");const e=Te.yaw,t=ee.position.x-Math.sin(e)*1.1,i=ee.position.z-Math.cos(e)*1.1,r=zone==="town"?Gi(t,i):65,o=n.createMesh();o.position.set(t,ee.position.y+1.45,i),lt.add(o);const s=new ae(new Is(n.blastRadius,36),new Ut({color:16723245,transparent:!0,opacity:.3,side:cn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,r+.04,i),lt.add(s),bombs.push({mesh:o,itemId:n.id,velocity:new I(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:r,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),Me("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function yh(n){if(!kr)return;const e=kr;kr=null,Sh(e,n)}function iM(n,e,t,i,r){const o=new _e;o.position.set(n,t+.05,e);const s=new ae(new Is(i.burnRadius,30),new Ut({color:16743213,transparent:!0,opacity:.35,side:cn,depthWrite:!1}));s.rotation.x=-Math.PI/2,o.add(s);for(let a=0;a<7;a+=1){const l=new ae(new Us(.22+Math.random()*.14,.8+Math.random()*.7,8),new Ut({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),c=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;l.position.set(Math.cos(c)*u,.4,Math.sin(c)*u),o.add(l)}lt.add(o),gs.push({mesh:o,until:r+i.burnTime*1e3,nextTick:0,config:i})}function rM(n,e){for(let t=gs.length-1;t>=0;t-=1){const i=gs[t];if(e>=i.until){lt.remove(i.mesh),i.mesh.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),gs.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let o=1;o<i.mesh.children.length;o+=1)i.mesh.children[o].scale.y=.8+.35*Math.sin(e/90+o*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const r=i.mesh.position;zone==="town"&&Math.hypot(ee.position.x-r.x,ee.position.z-r.z)<=i.config.burnRadius&&Math.abs(ee.position.y-r.y)<2.2&&wo(i.config.burnDamage,r);for(const o of Vt)o.alive&&(L.gameMode==="teams"&&o.team==="red"||Math.hypot(o.root.position.x-r.x,o.root.position.z-r.z)<=i.config.burnRadius&&Wi(o,i.config.burnDamage,e))}}function Sh(n,e){const t=Un[n.itemId]??Un.bomb,i=(n.zoneMesh??n.mesh).position,r=new ae(new bt(1.1,20,14),new Ut({color:16757069,transparent:!0,opacity:.85}));r.position.set(i.x,i.y+.9,i.z),lt.add(r),n.flash=r,_h(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of Vt)!s.alive||L.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Wi(s,t.blastDamage,e);Math.hypot(ee.position.x-i.x,ee.position.z-i.z)<=t.blastRadius&&wo(t.blastDamage,i),kt(),_t(),Me(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function oM(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(lt.remove(i.flash,i.mesh),i.zoneMesh&&lt.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){iM(i.mesh.position.x,i.mesh.position.z,i.ground,Un.molotov,e),lt.remove(i.mesh),bombs.splice(t,1),Me("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,kr=i,Me("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const r=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+r*.3,i.zoneMesh.scale.setScalar(.9+r*.1)}i.fuseEnd&&e>=i.fuseEnd&&Sh(i,e)}}function vl(){const n=performance.now();if(zone==="sky"){for(const e of al)if(Math.hypot(ee.position.x-e.x,ee.position.z-e.z)<2.9){openShopKind===e.shop?gl():Nv(e.shop);return}}if(zone==="sky"&&Math.hypot(ee.position.x+7,ee.position.z-5)<2.2&&n-trainingAt>1800){trainingAt=n,L.strength+=1,L.maxHealth+=5,L.health=Math.min(L.maxHealth,L.health+15),kt(),_t(),Me(`Entrenamiento: Fuerza ${L.strength} · Salud máxima ${L.maxHealth}`);return}if(zone==="sky"&&Math.hypot(ee.position.x-8.4,ee.position.z)<3){vi||Gs?Gv():Me("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(zone==="town"){const e=sM();if(e){const t=Os.find(i=>i.id===e.userData.weaponId);t&&L.ownedWeapons.includes(t.id)?(L.weaponId=t.id,L.slot="melee",kt(),Br(),_t(),Me(`${t.name} recogido.`)):t&&Me(`Arma disponible en la armería: $${t.price}.`)}}}function sM(){let n=null,e=2.1;for(const t of Nt.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-ee.position.x,t.position.z-ee.position.z);i<e&&(n=t,e=i)}return n}function Mi(n,e){n==="attack"&&(attackHeld=e,e&&Xv()),n==="aim"&&(aimHeld=e),n==="reload"&&e&&_l(),n==="jump"&&e&&grounded&&(Fi=!1,verticalVelocity=7.5,grounded=!1),n==="interact"&&e&&vl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),hh()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Ts(SLOTS[(SLOTS.indexOf(L.slot)+1)%SLOTS.length]),n==="ability"&&e&&xh()}const nd={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&vl(),n.code==="KeyC"&&!n.repeat&&hh(),n.code==="KeyT"&&!n.repeat&&!openShopKind&&Te.rig.weapon&&Te.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!openShopKind&&(Te.rig.play("celebrate",performance.now()),$c()),n.code==="KeyR"&&_l(),n.code==="KeyQ"&&!n.repeat&&!openShopKind&&Mi("attack",!0),n.code==="KeyF"&&!n.repeat&&xh(),n.code==="Escape"&&(openShopKind?gl():$d()&&Kd()&&document.pointerLockElement&&document.exitPointerLock()),nd[n.code]&&Ts(nd[n.code]),n.code==="Space"&&!n.repeat&&(Fi=!1,Mi("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Mi("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),aimHeld=!1,attackHeld=!1});pn.addEventListener("contextmenu",n=>n.preventDefault());pn.addEventListener("mousedown",()=>{if(window.focus(),!(openShopKind||to||Li.active||Oi)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==pn)try{pn.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});pn.addEventListener("mousedown",n=>{n.button===0&&Mi("attack",!0),n.button===2&&Mi("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Mi("attack",!1),n.button===2&&Mi("aim",!1)});const To=document.querySelector("#move-pad"),Eh=document.querySelector("#joy-knob");let Ao=null;function ss(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function bh(n){const e=To.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,r=n.clientX-t,o=n.clientY-i,s=e.width/2,a=Math.hypot(r,o),l=Math.min(a,s),c=a>0?r/a:0,u=a>0?o/a:0;Eh.style.transform=`translate(${c*l*.6}px, ${u*l*.6}px)`;const d=s*.22;ss("forward",u<-d),ss("back",u>d),ss("left",c<-d),ss("right",c>d)}To.addEventListener("pointerdown",n=>{n.preventDefault(),Ao=n.pointerId,To.setPointerCapture(Ao),bh(n)});To.addEventListener("pointermove",n=>{Ao===n.pointerId&&bh(n)});for(const n of["pointerup","pointercancel"])To.addEventListener(n,e=>{if(Ao===e.pointerId){Ao=null,Eh.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Mi(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Mi(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?gh(L.utilityId):Mh(L.explosiveId)});let Cs=null;pn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Cs=n.pointerId,lastPointer={x:n.clientX,y:n.clientY},pn.setPointerCapture(n.pointerId))});pn.addEventListener("pointermove",n=>{n.pointerId!==Cs||!lastPointer||(Te.lookBy(n.clientX-lastPointer.x,n.clientY-lastPointer.y),lastPointer={x:n.clientX,y:n.clientY})});pn.addEventListener("pointerup",n=>{n.pointerId===Cs&&(Cs=null,lastPointer=null)});se.training.addEventListener("click",vl);se.shopClose.addEventListener("click",gl);se.dev.hidden=!nl();se.dev.addEventListener("click",()=>{vi||(pi=3,_t(),fh())});se.rebirth.addEventListener("click",()=>{if(L.money<1500){Me("Necesitas $1500 para renacer.");return}L.money-=1500,L.rebirths+=1,L.maxHealth+=25,L.health=L.maxHealth,ol({wins:L.rebirths,money:L.money}),kt(),_t(),Me("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});el(()=>{pi=Math.min(16,pi+1),pi>=3?fh():_t()});Hd(()=>{pi=Math.max(1,pi-1),_t()});jd(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),rl();else if(il(),!("ontouchstart"in window)&&document.pointerLockElement!==pn)try{pn.requestPointerLock()?.catch?.(()=>{})}catch{}});Jd(()=>{Cc(),Me("🔄 Personaje reiniciado: de vuelta al Lobby.")});Qd(n=>{Te.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(tl?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Bs(e.outfit)});el(n=>{const t=(tl?.()??[]).find(i=>i.id===n?.id);t?.outfit&&Bs(t.outfit)});function aM(n={}){n.volume!==void 0&&Dx(n.volume);const e=n.music??n.musicVolume;e!==void 0&&Px(e);const t=String(n.quality??"").toLowerCase();t==="low"?(Mn.setPixelRatio(1),Mn.shadowMap.enabled=!1):t==="medium"?(Mn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),Mn.shadowMap.enabled=!0):t==="high"&&(Mn.setPixelRatio(Math.min(window.devicePixelRatio,2)),Mn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(Te.sensitivity=Number(n.sensitivity)||1)}eh(aM);const Li=ov({scene:lt,camera:Wt,playerRoot:ee,head:dr.head,parachute:Xn,rig:Te.rig.rig,onDone:()=>{Te.yaw=0,window.focus(),cM(),il()}});let Pc=0;function cM(){if(window.focus(),!(openShopKind||to||Oi||Li.active)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==pn)try{pn.requestPointerLock()?.catch?.(()=>{})}catch{}}Li.shouldPlay()&&(rl(),Pc=performance.now(),Li.start());function wh(){const n=window.innerWidth,e=window.innerHeight;Mn.setSize(n,e,!1),Wt.aspect=n/e,Wt.updateProjectionMatrix()}window.addEventListener("resize",wh);wh();Br();_t();const lM=new S0,Th=[];for(const n of Xi){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,r=(n.maxZ-n.minZ)/2+.85;Th.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+r},{x:e,z:t-r})}function id(n,e,t=24){let i=null,r=1/0;for(const o of Th){const s=Math.hypot(o.x-n.x,o.z-n.z);if(s>t)continue;const a=Math.hypot(o.x-e.x,o.z-e.z);if(a<5.5)continue;const l=s-Math.min(a,28)*.55;l<r&&(r=l,i=o)}return i}function fo(n,e,t,i,r,o){const s=n.root.position;let a=e-s.x,l=t-s.z;const c=Math.hypot(a,l)||1,u=s.x,d=s.z;o<n.detourUntil?(a=n.detourX,l=n.detourZ):(a/=c,l/=c),s.x+=a*i*r,s.z+=l*i*r,s.x=Xt.clamp(s.x,-45,45),s.z=Xt.clamp(s.z,-45,45),bs(s);const f=Math.hypot(s.x-u,s.z-d);if(i*r>.001&&f<i*r*.25&&o>=n.detourUntil){const p=n.strafePhase>Math.PI?1:-1,g=(e-s.x)/c,_=(t-s.z)/c;n.detourX=-_*p,n.detourZ=g*p,n.detourUntil=o+850}return s.y=Gi(s.x,s.z),c}function uM(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const r=n.visK;n.body.scale.y=r,n.body.position.y=.35+.68*r+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*r,n.bar.group.position.y=2.35-(1-r)*.55;for(const a of n.legs)a.visible=r>.92;const o=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=o?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const l=1.12-(1-r)*.34-s*.12;n.weaponMesh.position.y+=(l-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function dM(n,e){let t=null,i=1/0;if(!An("ghost",e)&&!(L.gameMode==="teams"&&n.team==="red")){const r=Math.hypot(ee.position.x-n.root.position.x,ee.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!0,x:ee.position.x,y:ee.position.y,z:ee.position.z})}for(const r of Vt){if(r===n||!r.alive||L.gameMode==="teams"&&r.team===n.team)continue;const o=Math.hypot(r.root.position.x-n.root.position.x,r.root.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!1,bot:r,x:r.root.position.x,y:r.root.position.y,z:r.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function rd(n,e,t,i,r){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const o=nn[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,l=Math.hypot(s,a)||1,c=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Xt.clamp(n.root.position.x+s/l*c*r*2.3,-45,45),n.root.position.z=Xt.clamp(n.root.position.z+a/l*c*r*2.3,-45,45),bs(n.root.position),n.root.position.y=Gi(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,o?.fireRate??400),As(n.root.position.clone().setY(n.root.position.y+1.3),new I(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||wo(n.damage,n.root.position):Wi(e.bot,n.damage,i,n))}else t>1.75?fo(n,e.x,e.z,2.4,r,i):i>=n.nextAttack&&(n.nextAttack=i+(o?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||wo(n.damage,n.root.position):Wi(e.bot,n.damage,i,n))}function hM(n,e,t){const i=n.root.position.x,r=n.root.position.z,o=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-r),a=new ae(new bt(.16,10,8),mn(4018752));a.position.set(i,o,r),lt.add(a),_s.push({mesh:a,startX:i,startY:o,startZ:r,endX:Xt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Xt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function fM(n,e){for(let t=_s.length-1;t>=0;t-=1){const i=_s[t],r=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*r,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*r;const o=Gi(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(r*Math.PI)*(2.4+r*3)-r*Math.max(0,i.startY-o),i.mesh.rotation.x+=n*9,r<1)continue;lt.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),_s.splice(t,1),_h(i.endX,o,i.endZ);const s=3.4,a=45;for(const c of Vt)!c.alive||c===i.thrower||L.gameMode==="teams"&&c.team===i.team||Math.hypot(c.root.position.x-i.endX,c.root.position.z-i.endZ)<=s&&Wi(c,a,e,i.thrower);!(L.gameMode==="teams"&&i.team==="red")&&Math.hypot(ee.position.x-i.endX,ee.position.z-i.endZ)<=s&&wo(a,new I(i.endX,o,i.endZ))}}function pM(n,e){if(zone!=="town"||!vi&&!Gs)return;const t=abilityState.data.smokePos;for(const i of Vt){i.bar.group.lookAt(Wt.position);const r=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(r,.001),i.bar.fill.position.x=-(1-r)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=nn[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(uM(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const o=dM(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&fo(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),o&&(i.root.rotation.y=Math.atan2(o.x-i.root.position.x,o.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=nn[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)fo(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(o){const p=Math.hypot(o.x-i.root.position.x,o.z-i.root.position.z),g=nn[i.weaponId]?.range??40;p<=g&&rd(i,o,p,e,n)}}continue}if(!o)continue;const s=Math.hypot(o.x-i.root.position.x,o.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const f=id(i.root.position,{x:o.x,z:o.z});if(f&&Math.hypot(f.x-i.root.position.x,f.z-i.root.position.z)>1.4){fo(i,f.x,f.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,Hv(i,kv(i,a),e);continue}const l=e-(i.lastHitAt??0)<2200,c=i.ranged&&i.magLeft<=0;if((l||c)&&e>=i.reloadUntil){const f=id(i.root.position,{x:o.x,z:o.z});if(f){i.coverSpot=f,c?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(c){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,hM(i,o,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(nn[i.weaponId]?.range??40)*.45):1.65;let d=2.5;An("frost",e)&&s<=6&&(d*=.3),s>u?(fo(i,o.x,o.z,d,n,e),i.root.rotation.y=Math.atan2(o.x-i.root.position.x,o.z-i.root.position.z)):rd(i,o,s,e,n)}}function Ah(){requestAnimationFrame(Ah);const n=Math.min(lM.getDelta(),.05),e=performance.now();if(Li.active){if(Pc&&e-Pc>26e3)try{Li.skip?.()}catch{}else try{Li.update(e)}catch{try{Li.skip?.()}catch{}}Mn.render(lt,Wt);return}if(Oi){if(!ho||e-ho>3e3){Oi=!1,Wt.rotation.z=0,Pi.classList.remove("active"),Pi.style.opacity="0",Te.rig.rig&&(Te.rig.rig.visible=!0),Cc();return}const E=Math.min(1,(e-ho)/1100),T=E*E*(3-2*E);Wt.rotation.z=T*.5,Wt.position.y=Math.max(.42,Wt.position.y-n*1.15),Pi.style.opacity=String(Math.min(1,E*1.35)),Mn.render(lt,Wt),e-ho>=1800&&(Oi=!1,Wt.rotation.z=0,Pi.classList.remove("active"),Pi.style.opacity="0",Te.rig.rig&&(Te.rig.rig.visible=!0),Cc());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),r=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),o=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(o)-Number(r),l=Xr();adsActive=(aimHeld||keys.has("KeyE"))&&!!l&&zone==="town"&&!openShopKind;const c=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!adsActive,u=5.5*(c?1.45:1)*(e<energyUntil?1.35:1)*(An("godmode",e)?1.25:1)*(Fi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(c?4:0)+(Te.rig.smoothKick??0)*9-(adsActive?3:0)));se.crosshair&&se.crosshair.style.setProperty("--gap",`${d}px`);const f=Math.hypot(s,a)||1,p=Te.yaw,g=(-Math.sin(p)*s+Math.cos(p)*a)/f,_=(-Math.cos(p)*s-Math.sin(p)*a)/f;e-Rc<160&&uv(mov,e,{grounded,sprinting:c})&&(mov.slideDir=g||_?{x:g,z:_}:{x:-Math.sin(p),z:-Math.cos(p)},Vx(),Rc=0,Te.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?(ee.position.x+=mov.slideDir.x*qu*n,ee.position.z+=mov.slideDir.z*qu*n):(ee.position.x+=g*u*n,ee.position.z+=_*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&dv(mov,e)){const E=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(p)*s+Math.cos(p)*a)/E,z:(-Math.cos(p)*s-Math.sin(p)*a)/E}:{x:-Math.sin(p),z:-Math.cos(p)},Gx(),Te.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&(ee.position.x+=mov.dashDir.x*Xu*n,ee.position.z+=mov.dashDir.z*Xu*n);const h=m?.95:Fi?1.05:1.62;if(Math.abs(Wt.position.y-h)>.01&&(Wt.position.y+=(h-Wt.position.y)*Math.min(1,n*9)),zone==="town"){ee.position.x=Xt.clamp(ee.position.x,-90,90),ee.position.z=Xt.clamp(ee.position.z,-90,90),bs(ee.position);const E=Gi(ee.position.x,ee.position.z),T=keys.has("KeyE")||touchKeys.has("parachute");parachuteActive=T&&!grounded&&verticalVelocity<0&&ee.position.y>E+.5,Xn.visible=parachuteActive,parachuteActive&&(Xn.rotation.z=Math.sin(e/260)*.07),ee.position.y>E||verticalVelocity>0?(parachuteActive||(fallPeakY=Math.max(fallPeakY,ee.position.y)),verticalVelocity=parachuteActive?-4.5:verticalVelocity-18*n,ee.position.y+=verticalVelocity*n,grounded=!1,ee.position.y<=E&&(ee.position.y=E,verticalVelocity=0,grounded=!0,Xn.visible=!1,fallPeakY=E,parachuteActive&&Me("🪂 Aterrizaje suave y seguro: 0 de daño."))):(ee.position.y=E,verticalVelocity=0,grounded=!0,fallPeakY=E)}else{ee.position.x=Xt.clamp(ee.position.x,-8.4,8.4),ee.position.z=Xt.clamp(ee.position.z,-8.4,8.4),bs(ee.position);const E=65;ee.position.y>E||verticalVelocity>0?(verticalVelocity-=18*n,ee.position.y+=verticalVelocity*n,ee.position.y<=E?(ee.position.y=E,verticalVelocity=0,grounded=!0):grounded=!1):(ee.position.y=E,grounded=!0)}zone==="sky"&&(vi||Gs)&&Math.hypot(ee.position.x-8.4,ee.position.z)<3&&e-ringHintAt>4500&&(ringHintAt=e,Me("🟡 [E] Saltar al Pueblo")),grounded&&!wasGrounded&&Te.rig.play("land",e),wasGrounded=grounded,Te.setAim(adsActive),Te.setScope(adsActive&&l?.id==="sniper");const w=Te.getSway();Te.rig.swayX=w.x,Te.rig.swayY=w.y,Te.updateView(n,c),Te.rig.ads+=((adsActive?1:0)-Te.rig.ads)*Math.min(1,n*10),Te.rig.bob=c?1:0;const b=Math.min(1,Math.hypot(s,a)),y=grounded&&b>0?c?1.6:1:0;Te.rig.move+=(y-Te.rig.move)*Math.min(1,n*9),Te.rig.crouch=(Te.rig.crouch??0)+((Fi?1:0)-(Te.rig.crouch??0))*Math.min(1,n*8),Te.rig.air=(Te.rig.air??0)+((grounded?0:1)-(Te.rig.air??0))*Math.min(1,n*6),Te.rig.update(e),zone==="sky"&&Kc(),Hs.rotation.y+=n*26,Vs.rotation.x+=n*44,ii.main.rotation.y+=n*26,ii.tail.rotation.x+=n*44,pM(n,e),fM(n,e),oM(n,e),rM(n,e),Iv(e),eM(e),vh(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),xi.visible&&(xi.rotation.z+=n*1.5);const R=Xr();if(attackHeld&&R?.auto&&ph(R),reloading&&e>=reloadDoneAt){reloading=!1,Te.rig.play("idle",e);const E=R;if(E?.type==="gun"){const T=L.ammo[E.id],F=Math.min(E.mag-T.mag,T.reserve);T.mag+=F,T.reserve-=F,kt(),Me(`🔄 Recargada: ${T.mag} / reserva ${T.reserve}`)}}for(let E=activeFlashes.length-1;E>=0;E-=1){const T=activeFlashes[E];e>=T.until&&(T.mesh.visible=!1,activeFlashes.splice(E,1))}for(let E=tracers.length-1;E>=0;E-=1){const T=tracers[E];e>=T.expires?(lt.remove(T.line),T.line.geometry.dispose(),T.line.material.dispose(),tracers.splice(E,1)):T.line.material.opacity=Math.max(0,(T.expires-e)/90)*.9}for(let E=visualEffects.length-1;E>=0;E-=1){const T=visualEffects[E];e>=T.expires?(lt.remove(T.mesh),T.mesh.geometry.dispose(),T.sharedMaterial||T.mesh.material.dispose(),visualEffects.splice(E,1)):(T.growScale>1&&T.mesh.scale.addScalar((T.growScale-1)*n*4),T.fade&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*T.fade)),T.velocity&&(T.velocity.y-=(T.gravity??9)*n,T.mesh.position.addScaledVector(T.velocity,n),T.mesh.rotation.x+=T.spin.x*n,T.mesh.rotation.y+=T.spin.y*n,T.mesh.rotation.z+=T.spin.z*n),T.mesh.material.transparent&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*1.4)))}e-lastStateSent>100&&(Vd({id:di?.id,position:{x:ee.position.x,y:ee.position.y,z:ee.position.z},health:L.health,zone}),lastStateSent=e),Mn.render(lt,Wt)}Ah();
