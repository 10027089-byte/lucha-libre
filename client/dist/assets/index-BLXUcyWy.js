(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Ac="180",Ah=0,vl=1,Rh=2,ju=1,Ju=2,ui=3,Fi=0,vn=1,sn=2,Pi=0,Ur=1,Ml=2,yl=3,Sl=4,Ch=5,nr=100,Ph=101,Lh=102,Dh=103,Ih=104,Uh=200,Nh=201,Fh=202,Oh=203,Ca=204,Pa=205,zh=206,Bh=207,kh=208,Hh=209,Vh=210,Gh=211,Wh=212,Xh=213,qh=214,La=0,Da=1,Ia=2,zr=3,Ua=4,Na=5,Fa=6,Oa=7,Qu=0,Yh=1,$h=2,Li=0,Kh=1,Zh=2,jh=3,Jh=4,Qh=5,ef=6,tf=7,ed=300,Br=301,kr=302,za=303,Ba=304,Rs=306,ka=1e3,or=1001,Ha=1002,Vn=1003,nf=1004,Do=1005,Jn=1006,Vs=1007,sr=1008,ni=1009,td=1010,nd=1011,go=1012,Rc=1013,ar=1014,hi=1015,wo=1016,Cc=1017,Pc=1018,_o=1020,id=35902,rd=35899,od=1021,sd=1022,kn=1023,xo=1026,vo=1027,ad=1028,Lc=1029,cd=1030,Dc=1031,Ic=1033,os=33776,ss=33777,as=33778,cs=33779,Va=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,$a=37496,Ka=37808,Za=37809,ja=37810,Ja=37811,Qa=37812,ec=37813,tc=37814,nc=37815,ic=37816,rc=37817,oc=37818,sc=37819,ac=37820,cc=37821,lc=36492,uc=36494,dc=36495,hc=36283,fc=36284,pc=36285,mc=36286,rf=3200,of=3201,ld=0,sf=1,Ri="",_n="srgb",Hr="srgb-linear",ms="linear",gt="srgb",fr=7680,El=519,af=512,cf=513,lf=514,ud=515,uf=516,df=517,hf=518,ff=519,bl=35044,wl="300 es",Qn=2e3,gs=2001;class Wr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tl=1234567;const ho=Math.PI/180,Mo=180/Math.PI;function Xr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Uc(n,e){return(n%e+e)%e}function pf(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function mf(n,e,t){return n!==e?(t-n)/(e-n):0}function fo(n,e,t){return(1-t)*n+t*e}function gf(n,e,t,i){return fo(n,e,1-Math.exp(-t*i))}function _f(n,e=1){return e-Math.abs(Uc(n,e*2)-e)}function xf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yf(n,e){return n+Math.random()*(e-n)}function Sf(n){return n*(.5-Math.random())}function Ef(n){n!==void 0&&(Tl=n);let e=Tl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bf(n){return n*ho}function wf(n){return n*Mo}function Tf(n){return(n&n-1)===0&&n!==0}function Af(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cf(n,e,t,i,r){const o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+i)/2),u=s((e+i)/2),d=o((e-i)/2),f=s((e-i)/2),p=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wt={DEG2RAD:ho,RAD2DEG:Mo,generateUUID:Xr,clamp:nt,euclideanModulo:Uc,mapLinear:pf,inverseLerp:mf,lerp:fo,damp:gf,pingpong:_f,smoothstep:xf,smootherstep:vf,randInt:Mf,randFloat:yf,randFloatSpread:Sf,seededRandom:Ef,degToRad:bf,radToDeg:wf,isPowerOfTwo:Tf,ceilPowerOfTwo:Af,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Cf,normalize:ln,denormalize:Pr};class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3];const f=o[s+0],p=o[s+1],g=o[s+2],_=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==p||u!==g){let m=1-a;const h=c*f+l*p+u*g+d*_,w=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,h*w);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const y=a*w;if(c=c*m+f*y,l=l*m+p*y,u=u*m+g*y,d=d*m+_*y,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,s){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=o[s],f=o[s+1],p=o[s+2],g=o[s+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(o/2),f=c(i/2),p=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-l)*p,this._z=(s-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(o-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(s-r)/p,this._x=(o+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*a+r*l-o*c,this._y=r*u+s*c+o*a-i*l,this._z=o*u+s*l+i*c-r*a,this._w=s*u-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=s*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*i),u=2*(a*t-o*r),d=2*(o*i-s*t);return this.x=t+c*l+s*d-a*u,this.y=i+c*u+a*l-o*d,this.z=r+c*d+o*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gs.copy(this).projectOnVector(e),this.sub(Gs)}reflect(e){return this.sub(Gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new I,Al=new qr;class Ke{constructor(e,t,i,r,o,s,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l)}set(e,t,i,r,o,s,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],w=r[1],b=r[4],y=r[7],R=r[2],E=r[5],T=r[8];return o[0]=s*_+a*w+c*R,o[3]=s*m+a*b+c*E,o[6]=s*h+a*y+c*T,o[1]=l*_+u*w+d*R,o[4]=l*m+u*b+d*E,o[7]=l*h+u*y+d*T,o[2]=f*_+p*w+g*R,o[5]=f*m+p*b+g*E,o[8]=f*h+p*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-i*o*u+i*a*c+r*o*l-r*s*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*s-a*l,f=a*c-u*o,p=l*o-s*c,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*s)*_,e[3]=f*_,e[4]=(u*t-r*c)*_,e[5]=(r*o-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(s*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Ke;function dd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){const n=_s("canvas");return n.style.display="block",n}const Rl={};function yo(n){n in Rl||(Rl[n]=!0,console.warn(n))}function Lf(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Cl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){const n={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===gt&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===gt&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hr]:{primaries:e,whitePoint:i,transfer:ms,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const dt=Df();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let pr;class If{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=_s("canvas")),pr.width=e.width,pr.height=e.height;const r=pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_s("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=fi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fi(t[i]/255)*255):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class Nc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Xs(r[s].image)):o.push(Xs(r[s]))}else o=Xs(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function Xs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?If.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nf=0;const qs=new I;class dn extends Wr{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=or,r=or,o=Jn,s=sr,a=kn,c=ni,l=dn.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Xr(),this.name="",this.source=new Nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qs).x}get height(){return this.source.getSize(qs).y}get depth(){return this.source.getSize(qs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ed;dn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(p+1)/2,R=(h+1)/2,E=(u+f)/4,T=(d+_)/4,F=(g+m)/4;return b>y&&b>R?b<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(b),r=E/i,o=T/i):y>R?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=E/r,o=F/r):R<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(R),i=T/o,r=F/o),this.set(i,r,o,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(f-u)/w,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends Wr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new dn(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends Ff{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hd extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class To{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Nn):Nn.fromBufferAttribute(o,s),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),Uo.subVectors(this.max,eo),mr.subVectors(e.a,eo),gr.subVectors(e.b,eo),_r.subVectors(e.c,eo),Mi.subVectors(gr,mr),yi.subVectors(_r,gr),Yi.subVectors(mr,_r);let t=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Yi.z,Yi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Yi.z,0,-Yi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Yi.y,Yi.x,0];return!Ys(t,mr,gr,_r,Uo)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,mr,gr,_r,Uo))?!1:(No.crossVectors(Mi,yi),t=[No.x,No.y,No.z],Ys(t,mr,gr,_r,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,Io=new To,mr=new I,gr=new I,_r=new I,Mi=new I,yi=new I,Yi=new I,eo=new I,Uo=new I,No=new I,$i=new I;function Ys(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){$i.fromArray(n,o);const a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),u=i.dot($i);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const zf=new To,to=new I,$s=new I;class Cs{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zf.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const t=to.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(to,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add($s)),this.expandByPoint(to.copy(e.center).sub($s))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const si=new I,Ks=new I,Fo=new I,Si=new I,Zs=new I,Oo=new I,js=new I;class Ps{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ks.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ks);const o=e.distanceTo(t)*.5,s=-this.direction.dot(Fo),a=Si.dot(this.direction),c=-Si.dot(Fo),l=Si.lengthSq(),u=Math.abs(1-s*s);let d,f,p,g;if(u>0)if(d=s*c-a,f=s*a-c,g=o*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,p=d*(d+s*f+2*a)+f*(s*d+f+2*c)+l}else f=o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-s*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+l):(d=Math.max(0,-(s*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l);else f=s>0?-o:o,d=Math.max(0,-(s*f+a)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ks).addScaledVector(Fo,f),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,o){Zs.subVectors(t,e),Oo.subVectors(i,e),js.crossVectors(Zs,Oo);let s=this.direction.dot(js),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Si.subVectors(this.origin,e);const c=a*this.direction.dot(Oo.crossVectors(Si,Oo));if(c<0)return null;const l=a*this.direction.dot(Zs.cross(Si));if(l<0||c+l>s)return null;const u=-a*Si.dot(js);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(e,t,i,r,o,s,a,c,l,u,d,f,p,g,_,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l,u,d,f,p,g,_,m)}set(e,t,i,r,o,s,a,c,l,u,d,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=o,h[5]=s,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),o=1/xr.setFromMatrixColumn(e,1).length(),s=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const f=s*u,p=s*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){const f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f+_*a,t[4]=g*a-p,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=s*c}else if(e.order==="ZXY"){const f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f-_*a,t[4]=-s*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*u,t[9]=_-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){const f=s*u,p=s*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){const f=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=s*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,kf)}lookAt(e,t,i){const r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ei.crossVectors(i,Sn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ei.crossVectors(i,Sn)),Ei.normalize(),zo.crossVectors(Sn,Ei),r[0]=Ei.x,r[4]=zo.x,r[8]=Sn.x,r[1]=Ei.y,r[5]=zo.y,r[9]=Sn.y,r[2]=Ei.z,r[6]=zo.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],w=i[3],b=i[7],y=i[11],R=i[15],E=r[0],T=r[4],F=r[8],S=r[12],v=r[1],P=r[5],B=r[9],H=r[13],q=r[2],K=r[6],X=r[10],oe=r[14],W=r[3],N=r[7],ie=r[11],pe=r[15];return o[0]=s*E+a*v+c*q+l*W,o[4]=s*T+a*P+c*K+l*N,o[8]=s*F+a*B+c*X+l*ie,o[12]=s*S+a*H+c*oe+l*pe,o[1]=u*E+d*v+f*q+p*W,o[5]=u*T+d*P+f*K+p*N,o[9]=u*F+d*B+f*X+p*ie,o[13]=u*S+d*H+f*oe+p*pe,o[2]=g*E+_*v+m*q+h*W,o[6]=g*T+_*P+m*K+h*N,o[10]=g*F+_*B+m*X+h*ie,o[14]=g*S+_*H+m*oe+h*pe,o[3]=w*E+b*v+y*q+R*W,o[7]=w*T+b*P+y*K+R*N,o[11]=w*F+b*B+y*X+R*ie,o[15]=w*S+b*H+y*oe+R*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+o*c*d-r*l*d-o*a*f+i*l*f+r*a*p-i*c*p)+_*(+t*c*p-t*l*f+o*s*f-r*s*p+r*l*u-o*c*u)+m*(+t*l*d-t*a*p-o*s*d+i*s*p+o*a*u-i*l*u)+h*(-r*a*u-t*c*d+t*a*f+r*s*d-i*s*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],w=d*m*l-_*f*l+_*c*p-a*m*p-d*c*h+a*f*h,b=g*f*l-u*m*l-g*c*p+s*m*p+u*c*h-s*f*h,y=u*_*l-g*d*l+g*a*p-s*_*p-u*a*h+s*d*h,R=g*d*c-u*_*c-g*a*f+s*_*f+u*a*m-s*d*m,E=t*w+i*b+r*y+o*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=w*T,e[1]=(_*f*o-d*m*o-_*r*p+i*m*p+d*r*h-i*f*h)*T,e[2]=(a*m*o-_*c*o+_*r*l-i*m*l-a*r*h+i*c*h)*T,e[3]=(d*c*o-a*f*o-d*r*l+i*f*l+a*r*p-i*c*p)*T,e[4]=b*T,e[5]=(u*m*o-g*f*o+g*r*p-t*m*p-u*r*h+t*f*h)*T,e[6]=(g*c*o-s*m*o-g*r*l+t*m*l+s*r*h-t*c*h)*T,e[7]=(s*f*o-u*c*o+u*r*l-t*f*l-s*r*p+t*c*p)*T,e[8]=y*T,e[9]=(g*d*o-u*_*o-g*i*p+t*_*p+u*i*h-t*d*h)*T,e[10]=(s*_*o-g*a*o+g*i*l-t*_*l-s*i*h+t*a*h)*T,e[11]=(u*a*o-s*d*o-u*i*l+t*d*l+s*i*p-t*a*p)*T,e[12]=R*T,e[13]=(u*_*r-g*d*r+g*i*f-t*_*f-u*i*m+t*d*m)*T,e[14]=(g*a*r-s*_*r-g*i*c+t*_*c+s*i*m-t*a*m)*T,e[15]=(s*d*r-u*a*r+u*i*c-t*d*c-s*i*f+t*a*f)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,u=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*s,0,l*c-r*a,u*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,u=s+s,d=a+a,f=o*l,p=o*u,g=o*d,_=s*u,m=s*d,h=a*d,w=c*l,b=c*u,y=c*d,R=i.x,E=i.y,T=i.z;return r[0]=(1-(_+h))*R,r[1]=(p+y)*R,r[2]=(g-b)*R,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(f+h))*E,r[6]=(m+w)*E,r[7]=0,r[8]=(g+b)*T,r[9]=(m-w)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=xr.set(r[0],r[1],r[2]).length();const s=xr.set(r[4],r[5],r[6]).length(),a=xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);const l=1/o,u=1/s,d=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=Qn,c=!1){const l=this.elements,u=2*o/(t-e),d=2*o/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(c)g=o/(s-o),_=s*o/(s-o);else if(a===Qn)g=-(s+o)/(s-o),_=-2*s*o/(s-o);else if(a===gs)g=-s/(s-o),_=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=Qn,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(c)g=1/(s-o),_=s/(s-o);else if(a===Qn)g=-2/(s-o),_=-(s+o)/(s-o);else if(a===gs)g=-1/(s-o),_=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const xr=new I,Fn=new Lt,Bf=new I(0,0,0),kf=new I(1,1,1),Ei=new I,zo=new I,Sn=new I,Ll=new Lt,Dl=new qr;class Tn{constructor(e=0,t=0,i=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const Il=new I,vr=new qr,ai=new Lt,Bo=new I,no=new I,Vf=new I,Gf=new qr,Ul=new I(1,0,0),Nl=new I(0,1,0),Fl=new I(0,0,1),Ol={type:"added"},Wf={type:"removed"},Mr={type:"childadded",child:null},Js={type:"childremoved",child:null};class jt extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new I,t=new Tn,i=new qr,r=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ke}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Ul,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ul,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(no,Bo,this.up):ai.lookAt(Bo,no,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(ai),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ol),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ol),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){const a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}jt.DEFAULT_UP=new I(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new I,ci=new I,Qs=new I,li=new I,yr=new I,Sr=new I,zl=new I,ea=new I,ta=new I,na=new I,ia=new Ft,ra=new Ft,oa=new Ft;class zn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),On.subVectors(e,t),r.cross(On);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){On.subVectors(r,t),ci.subVectors(i,t),Qs.subVectors(e,t);const s=On.dot(On),a=On.dot(ci),c=On.dot(Qs),l=ci.dot(ci),u=ci.dot(Qs),d=s*l-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,p=(l*c-a*u)*f,g=(s*u-a*c)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,o,s,a,c){return this.getBarycoord(e,t,i,r,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,li.x),c.addScaledVector(s,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,i,r,o,s){return ia.setScalar(0),ra.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,i),oa.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ia,o.x),s.addScaledVector(ra,o.y),s.addScaledVector(oa,o.z),s}static isFrontFacing(e,t,i,r){return On.subVectors(i,t),ci.subVectors(e,t),On.cross(ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),On.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return zn.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let s,a;yr.subVectors(r,i),Sr.subVectors(o,i),ea.subVectors(e,i);const c=yr.dot(ea),l=Sr.dot(ea);if(c<=0&&l<=0)return t.copy(i);ta.subVectors(e,r);const u=yr.dot(ta),d=Sr.dot(ta);if(u>=0&&d<=u)return t.copy(r);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(yr,s);na.subVectors(e,o);const p=yr.dot(na),g=Sr.dot(na);if(g>=0&&p<=g)return t.copy(o);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Sr,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return zl.subVectors(o,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(zl,a);const h=1/(m+_+f);return s=_*h,a=f*h,t.copy(i).addScaledVector(yr,s).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Uc(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=sa(s,o,e+1/3),this.g=sa(s,o,e),this.b=sa(s,o,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return dt.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(on.copy(this),t);const i=on.r,r=on.g,o=on.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let c,l;const u=(a+s)/2;if(a===s)c=0,l=0;else{const d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case i:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-i)/d+2;break;case o:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=_n){dt.workingToColorSpace(on.copy(this),e);const t=on.r,i=on.g,r=on.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ko);const i=fo(bi.h,ko.h,t),r=fo(bi.s,ko.s,t),o=fo(bi.l,ko.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Qe;Qe.NAMES=fd;let Xf=0;class Yr extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Ur,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ca&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const c=o[a];delete c.metadata,s.push(c)}return s}if(t){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Dt extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new I,Ho=new at;let qf=0;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array),o=ln(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}}class pd extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class md extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Yf=0;const Cn=new Lt,aa=new jt,Er=new I,En=new To,io=new To,Kt=new I;class tn extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?md:pd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ke().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];En.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){const a=t[o];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(En.min,io.min),En.expandByPoint(Kt),Kt.addVectors(En.max,io.max),En.expandByPoint(Kt)):(En.expandByPoint(io.min),En.expandByPoint(io.max))}En.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Kt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Kt));if(t)for(let o=0,s=t.length;o<s;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kt.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(e,l),Kt.add(Er)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new I,c[F]=new I;const l=new I,u=new I,d=new I,f=new at,p=new at,g=new at,_=new I,m=new I;function h(F,S,v){l.fromBufferAttribute(i,F),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,v),f.fromBufferAttribute(o,F),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),u.sub(l),d.sub(l),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[F].add(_),a[S].add(_),a[v].add(_),c[F].add(m),c[S].add(m),c[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,S=w.length;F<S;++F){const v=w[F],P=v.start,B=v.count;for(let H=P,q=P+B;H<q;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new I,y=new I,R=new I,E=new I;function T(F){R.fromBufferAttribute(r,F),E.copy(R);const S=a[F];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const P=y.dot(c[F])<0?-1:1;s.setXYZW(F,b.x,b.y,b.z,P)}for(let F=0,S=w.length;F<S;++F){const v=w[F],P=v.start,B=v.count;for(let H=P,q=P+B;H<q;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,o=new I,s=new I,a=new I,c=new I,l=new I,u=new I,d=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new Gn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const o=e.morphAttributes;for(const l in o){const u=[],d=o[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new Lt,Ki=new Ps,Vo=new Cs,kl=new I,Go=new I,Wo=new I,Xo=new I,ca=new I,qo=new I,Hl=new I,Yo=new I;class le extends jt{constructor(e=new tn,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){qo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],d=o[c];u!==0&&(ca.fromBufferAttribute(d,e),s?qo.addScaledVector(ca,u):qo.addScaledVector(ca.sub(t),u))}t.add(qo)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(o),Ki.copy(e.ray).recast(e.near),!(Vo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Vo,kl)===null||Ki.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(Bl.copy(o).invert(),Ki.copy(e.ray).applyMatrix4(Bl),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let r;const o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=s[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=b;y<R;y+=3){const E=a.getX(y),T=a.getX(y+1),F=a.getX(y+2);r=$o(this,h,e,i,l,u,d,E,T,F),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=$o(this,s,e,i,l,u,d,w,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=s[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=b;y<R;y+=3){const E=y,T=y+1,F=y+2;r=$o(this,h,e,i,l,u,d,E,T,F),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const w=m,b=m+1,y=m+2;r=$o(this,s,e,i,l,u,d,w,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function $f(n,e,t,i,r,o,s,a){let c;if(e.side===vn?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,e.side===Fi,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:n}}function $o(n,e,t,i,r,o,s,a,c,l){n.getVertexPosition(a,Go),n.getVertexPosition(c,Wo),n.getVertexPosition(l,Xo);const u=$f(n,e,t,i,Go,Wo,Xo,Hl);if(u){const d=new I;zn.getBarycoord(Hl,Go,Wo,Xo,d),r&&(u.uv=zn.getInterpolatedAttribute(r,a,c,l,d,new at)),o&&(u.uv1=zn.getInterpolatedAttribute(o,a,c,l,d,new at)),s&&(u.normal=zn.getInterpolatedAttribute(s,a,c,l,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};zn.getNormal(Go,Wo,Xo,f.normal),u.face=f,u.barycoord=d}return u}class Rt extends tn{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const c=[],l=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(_,m,h,w,b,y,R,E,T,F,S){const v=y/T,P=R/F,B=y/2,H=R/2,q=E/2,K=T+1,X=F+1;let oe=0,W=0;const N=new I;for(let ie=0;ie<X;ie++){const pe=ie*P-H;for(let Oe=0;Oe<K;Oe++){const Ze=Oe*v-B;N[_]=Ze*w,N[m]=pe*b,N[h]=q,l.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[h]=E>0?1:-1,u.push(N.x,N.y,N.z),d.push(Oe/T),d.push(1-ie/F),oe+=1}}for(let ie=0;ie<F;ie++)for(let pe=0;pe<T;pe++){const Oe=f+pe+K*ie,Ze=f+pe+K*(ie+1),it=f+(pe+1)+K*(ie+1),ct=f+(pe+1)+K*ie;c.push(Oe,Ze,ct),c.push(Ze,it,ct),W+=6}a.addGroup(p,W,S),p+=W,f+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function un(n){const e={};for(let t=0;t<n.length;t++){const i=Vr(n[t]);for(const r in i)e[r]=i[r]}return e}function Kf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Zf={clone:Vr,merge:un};var jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _d extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new I,Vl=new at,Gl=new at;class Pn extends _d{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Gl),t.subVectors(Gl,Vl)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ho*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const br=-90,wr=1;class Qf extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pn(br,wr,e,t);r.layers=this.layers,this.add(r);const o=new Pn(br,wr,e,t);o.layers=this.layers,this.add(o);const s=new Pn(br,wr,e,t);s.layers=this.layers,this.add(s);const a=new Pn(br,wr,e,t);a.layers=this.layers,this.add(a);const c=new Pn(br,wr,e,t);c.layers=this.layers,this.add(c);const l=new Pn(br,wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,c]=t;for(const l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class xd extends dn{constructor(e=[],t=Br,i,r,o,s,a,c,l,u){super(e,t,i,r,o,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class e0 extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new xd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rt(5,5,5),o=new Oi({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Pi});o.uniforms.tEquirect.value=t;const s=new le(r,o),a=t.minFilter;return t.minFilter===sr&&(t.minFilter=Jn),new Qf(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}}class Me extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t0={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Oc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class n0 extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ua=new I,i0=new I,r0=new Ke;class er{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ua.subVectors(i,t).cross(i0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ua),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||r0.getNormalMatrix(e),r=this.coplanarPoint(ua).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Cs,o0=new at(.5,.5),Ko=new I;class zc{constructor(e=new er,t=new er,i=new er,r=new er,o=new er,s=new er){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],c=o[2],l=o[3],u=o[4],d=o[5],f=o[6],p=o[7],g=o[8],_=o[9],m=o[10],h=o[11],w=o[12],b=o[13],y=o[14],R=o[15];if(r[0].setComponents(l-s,p-u,h-g,R-w).normalize(),r[1].setComponents(l+s,p+u,h+g,R+w).normalize(),r[2].setComponents(l+a,p+d,h+_,R+b).normalize(),r[3].setComponents(l-a,p-d,h-_,R-b).normalize(),i)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(l-c,p-f,h-m,R-y).normalize();else if(r[4].setComponents(l-c,p-f,h-m,R-y).normalize(),t===Qn)r[5].setComponents(l+c,p+f,h+m,R+y).normalize();else if(t===gs)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=o0.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ko.x=r.normal.x>0?e.max.x:e.min.x,Ko.y=r.normal.y>0?e.max.y:e.min.y,Ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bc extends Yr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xs=new I,vs=new I,Wl=new Lt,ro=new Ps,Zo=new Cs,da=new I,Xl=new I;class vd extends jt{constructor(e=new tn,t=new Bc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)xs.fromBufferAttribute(t,r-1),vs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xs.distanceTo(vs);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=o,e.ray.intersectsSphere(Zo)===!1)return;Wl.copy(r).invert(),ro.copy(e.ray).applyMatrix4(Wl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const h=u.getX(_),w=u.getX(_+1),b=jo(this,e,ro,c,h,w,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),h=jo(this,e,ro,c,_,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,s.start),g=Math.min(f.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const h=jo(this,e,ro,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=jo(this,e,ro,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function jo(n,e,t,i,r,o,s){const a=n.geometry.attributes.position;if(xs.fromBufferAttribute(a,r),vs.fromBufferAttribute(a,o),t.distanceSqToSegment(xs,vs,da,Xl)>i)return;da.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(da);if(!(l<e.near||l>e.far))return{distance:l,point:Xl.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const ql=new I,Yl=new I;class s0 extends vd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)ql.fromBufferAttribute(t,r),Yl.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ql.distanceTo(Yl);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class a0 extends dn{constructor(e,t,i,r,o,s,a,c,l){super(e,t,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Md extends dn{constructor(e,t,i=ar,r,o,s,a=Vn,c=Vn,l,u=xo,d=1){if(u!==xo&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,o,s,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yd extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Di extends tn{constructor(e=1,t=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));const s=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,g=i*2+o,_=r+1,m=new I,h=new I;for(let w=0;w<=g;w++){let b=0,y=0,R=0,E=0;if(w<=i){const S=w/i,v=S*Math.PI/2;y=-u-e*Math.cos(v),R=e*Math.sin(v),E=-e*Math.cos(v),b=S*d}else if(w<=i+o){const S=(w-i)/o;y=-u+S*t,R=e,E=0,b=d+S*f}else{const S=(w-i-o)/i,v=S*Math.PI/2;y=u+e*Math.sin(v),R=e*Math.cos(v),E=e*Math.sin(v),b=d+f+S*d}const T=Math.max(0,Math.min(1,b/p));let F=0;w===0?F=.5/r:w===g&&(F=-.5/r);for(let S=0;S<=r;S++){const v=S/r,P=v*Math.PI*2,B=Math.sin(P),H=Math.cos(P);h.x=-R*H,h.y=y,h.z=R*B,a.push(h.x,h.y,h.z),m.set(-R*H,E,R*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(v+F,T)}if(w>0){const S=(w-1)*_;for(let v=0;v<r;v++){const P=S+v,B=S+v+1,H=w*_+v,q=w*_+v+1;s.push(P,B,H),s.push(B,q,H)}}}this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ls extends tn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],s=[],a=[],c=[],l=new I,u=new at;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends tn{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],p=[];let g=0;const _=[],m=i/2;let h=0;w(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function w(){const y=new I,R=new I;let E=0;const T=(t-e)/i;for(let F=0;F<=o;F++){const S=[],v=F/o,P=v*(t-e)+e;for(let B=0;B<=r;B++){const H=B/r,q=H*c+a,K=Math.sin(q),X=Math.cos(q);R.x=P*K,R.y=-v*i+m,R.z=P*X,d.push(R.x,R.y,R.z),y.set(K,T,X).normalize(),f.push(y.x,y.y,y.z),p.push(H,1-v),S.push(g++)}_.push(S)}for(let F=0;F<r;F++)for(let S=0;S<o;S++){const v=_[S][F],P=_[S+1][F],B=_[S+1][F+1],H=_[S][F+1];(e>0||S!==0)&&(u.push(v,P,H),E+=3),(t>0||S!==o-1)&&(u.push(P,B,H),E+=3)}l.addGroup(h,E,0),h+=E}function b(y){const R=g,E=new at,T=new I;let F=0;const S=y===!0?e:t,v=y===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;const P=g;for(let B=0;B<=r;B++){const q=B/r*c+a,K=Math.cos(q),X=Math.sin(q);T.x=S*X,T.y=m*v,T.z=S*K,d.push(T.x,T.y,T.z),f.push(0,v,0),E.x=K*.5+.5,E.y=X*.5*v+.5,p.push(E.x,E.y),g++}for(let B=0;B<r;B++){const H=R+B,q=P+B;y===!0?u.push(q,q+1,H):u.push(q+1,q,H),F+=3}l.addGroup(h,F,y===!0?1:2),h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ds extends bt{constructor(e=1,t=1,i=32,r=1,o=!1,s=0,a=Math.PI*2){super(0,e,t,i,r,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Ds(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends tn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const w=h*f-s;for(let b=0;b<l;b++){const y=b*d-o;g.push(y,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<a;w++){const b=w+l*h,y=w+l*(h+1),R=w+1+l*(h+1),E=w+1+l*h;p.push(b,y,E),p.push(y,R,E)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class kc extends tn{constructor(e=.5,t=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let d=e;const f=(t-e)/r,p=new I,g=new at;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const h=o+m/i*s;p.x=d*Math.cos(h),p.y=d*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let _=0;_<r;_++){const m=_*(i+1);for(let h=0;h<i;h++){const w=h+m,b=w,y=w+i+1,R=w+i+2,E=w+1;a.push(b,y,E),a.push(y,R,E)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class yt extends tn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const u=[],d=new I,f=new I,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const w=[],b=h/i;let y=0;h===0&&s===0?y=.5/t:h===i&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const E=R/t;d.x=-e*Math.cos(r+E*o)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(r+E*o)*Math.sin(s+b*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-b),w.push(l++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){const b=u[h][w+1],y=u[h][w],R=u[h+1][w],E=u[h+1][w+1];(h!==0||s>0)&&p.push(b,y,E),(h!==i-1||c<Math.PI)&&p.push(y,R,E)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ii extends tn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],c=[],l=[],u=new I,d=new I,f=new I;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*o,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,w=(r+1)*p+g;s.push(_,m,w),s.push(m,h,w)}this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ke extends Yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class c0 extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class l0 extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sd extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class u0 extends Sd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ha=new Lt,$l=new I,Kl=new I;class d0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ed extends _d{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class h0 extends d0{constructor(){super(new Ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class f0 extends Sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new h0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class p0 extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class m0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Zl=new Lt;class g0{constructor(e,t,i=0,r=1/0){this.ray=new Ps(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,t=!0,i=[]){return gc(e,this,i,t),i.sort(jl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)gc(e[r],this,i,t);return i.sort(jl),i}}function jl(n,e){return n.distance-e.distance}function gc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)gc(o[s],e,t,!0)}}function Jl(n,e,t,i){const r=_0(i);switch(t){case od:return n*e;case ad:return n*e/r.components*r.byteLength;case Lc:return n*e/r.components*r.byteLength;case cd:return n*e*2/r.components*r.byteLength;case Dc:return n*e*2/r.components*r.byteLength;case sd:return n*e*3/r.components*r.byteLength;case kn:return n*e*4/r.components*r.byteLength;case Ic:return n*e*4/r.components*r.byteLength;case os:case ss:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case as:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ga:case Xa:return Math.max(n,16)*Math.max(e,8)/4;case Va:case Wa:return Math.max(n,8)*Math.max(e,8)/2;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(n){switch(n){case ni:case td:return{byteLength:1,components:1};case go:case nd:case wo:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case ar:case Rc:case hi:return{byteLength:4,components:1};case id:case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);function bd(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function x0(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:o,update:s}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:v0,alphahash_pars_fragment:M0,alphamap_fragment:y0,alphamap_pars_fragment:S0,alphatest_fragment:E0,alphatest_pars_fragment:b0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:I0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:z0,color_pars_fragment:B0,color_pars_vertex:k0,color_vertex:H0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:Z0,envmap_fragment:j0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:ep,envmap_physical_pars_fragment:dp,envmap_vertex:tp,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:rp,fog_pars_fragment:op,gradientmap_pars_fragment:sp,lightmap_pars_fragment:ap,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:up,lights_toon_fragment:hp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:vp,lights_fragment_end:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:bp,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:zp,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:Zp,dithering_pars_fragment:jp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:sm,skinnormal_vertex:am,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:hm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:xm,background_frag:vm,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:Sm,cube_frag:Em,depth_vert:bm,depth_frag:wm,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Im,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:zm,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:Hm,meshphysical_vert:Vm,meshphysical_frag:Gm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Km,sprite_vert:Zm,sprite_frag:jm},xe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Zn={basic:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:un([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:un([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:un([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:un([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:un([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:un([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:un([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:un([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:un([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:un([xe.lights,xe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Zn.physical={uniforms:un([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Jo={r:0,b:0,g:0},ji=new Tn,Jm=new Lt;function Qm(n,e,t,i,r,o,s){const a=new Qe(0);let c=o===!0?0:1,l,u,d=null,f=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const R=g(b);R===null?h(a,c):R&&R.isColor&&(h(R,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===Rs)?(u===void 0&&(u=new le(new Rt(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Vr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(ji)),u.material.toneMapped=dt.getTransfer(R.colorSpace)!==gt,(d!==R||f!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new le(new zi(2,2),new Oi({name:"BackgroundMaterial",uniforms:Vr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(R.colorSpace)!==gt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=R,f=R.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function h(b,y){b.getRGB(Jo,gd(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,y,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,h(a,c)},render:_,addToRenderList:m,dispose:w}}function eg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,s=!1;function a(v,P,B,H,q){let K=!1;const X=d(H,B,P);o!==X&&(o=X,l(o.object)),K=p(v,H,B,q),K&&g(v,H,B,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,y(v,P,B,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function d(v,P,B){const H=B.wireframe===!0;let q=i[v.id];q===void 0&&(q={},i[v.id]=q);let K=q[P.id];K===void 0&&(K={},q[P.id]=K);let X=K[H];return X===void 0&&(X=f(c()),K[H]=X),X}function f(v){const P=[],B=[],H=[];for(let q=0;q<t;q++)P[q]=0,B[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:H,object:v,attributes:{},index:null}}function p(v,P,B,H){const q=o.attributes,K=P.attributes;let X=0;const oe=B.getAttributes();for(const W in oe)if(oe[W].location>=0){const ie=q[W];let pe=K[W];if(pe===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;X++}return o.attributesNum!==X||o.index!==H}function g(v,P,B,H){const q={},K=P.attributes;let X=0;const oe=B.getAttributes();for(const W in oe)if(oe[W].location>=0){let ie=K[W];ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));const pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),q[W]=pe,X++}o.attributes=q,o.attributesNum=X,o.index=H}function _(){const v=o.newAttributes;for(let P=0,B=v.length;P<B;P++)v[P]=0}function m(v){h(v,0)}function h(v,P){const B=o.newAttributes,H=o.enabledAttributes,q=o.attributeDivisors;B[v]=1,H[v]===0&&(n.enableVertexAttribArray(v),H[v]=1),q[v]!==P&&(n.vertexAttribDivisor(v,P),q[v]=P)}function w(){const v=o.newAttributes,P=o.enabledAttributes;for(let B=0,H=P.length;B<H;B++)P[B]!==v[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function b(v,P,B,H,q,K,X){X===!0?n.vertexAttribIPointer(v,P,B,q,K):n.vertexAttribPointer(v,P,B,H,q,K)}function y(v,P,B,H){_();const q=H.attributes,K=B.getAttributes(),X=P.defaultAttributeValues;for(const oe in K){const W=K[oe];if(W.location>=0){let N=q[oe];if(N===void 0&&(oe==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),oe==="instanceColor"&&v.instanceColor&&(N=v.instanceColor)),N!==void 0){const ie=N.normalized,pe=N.itemSize,Oe=e.get(N);if(Oe===void 0)continue;const Ze=Oe.buffer,it=Oe.type,ct=Oe.bytesPerElement,J=it===n.INT||it===n.UNSIGNED_INT||N.gpuType===Rc;if(N.isInterleavedBufferAttribute){const ne=N.data,Ae=ne.stride,Ve=N.offset;if(ne.isInstancedInterleavedBuffer){for(let Pe=0;Pe<W.locationSize;Pe++)h(W.location+Pe,ne.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)m(W.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Pe=0;Pe<W.locationSize;Pe++)b(W.location+Pe,pe/W.locationSize,it,ie,Ae*ct,(Ve+pe/W.locationSize*Pe)*ct,J)}else{if(N.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)h(W.location+ne,N.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let ne=0;ne<W.locationSize;ne++)b(W.location+ne,pe/W.locationSize,it,ie,pe*ct,pe/W.locationSize*ne*ct,J)}}else if(X!==void 0){const ie=X[oe];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(W.location,ie);break;case 3:n.vertexAttrib3fv(W.location,ie);break;case 4:n.vertexAttrib4fv(W.location,ie);break;default:n.vertexAttrib1fv(W.location,ie)}}}}w()}function R(){F();for(const v in i){const P=i[v];for(const B in P){const H=P[B];for(const q in H)u(H[q].object),delete H[q];delete P[B]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const B in P){const H=P[B];for(const q in H)u(H[q].object),delete H[q];delete P[B]}delete i[v.id]}function T(v){for(const P in i){const B=i[P];if(B[v.id]===void 0)continue;const H=B[v.id];for(const q in H)u(H[q].object),delete H[q];delete B[v.id]}}function F(){S(),s=!0,o!==r&&(o=r,l(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function tg(n,e,t){let i;function r(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function c(l,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ng(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const F=T===wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ni&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hi&&!F)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function ig(n){const e=this;let t=null,i=0,r=!1,o=!1;const s=new er,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||o&&!m)o?u(null):l();else{const w=o?0:i,b=w*4;let y=h.clippingState||null;c.value=y,y=u(g,f,b,p);for(let R=0;R!==b;++R)y[R]=t[R];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const h=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,y=p;b!==_;++b,y+=4)s.copy(d[b]).applyMatrix4(w,a),s.normal.toArray(m,y),m[y+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function rg(n){let e=new WeakMap;function t(s,a){return a===za?s.mapping=Br:a===Ba&&(s.mapping=kr),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===za||a===Ba)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new e0(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const Dr=4,Ql=[.125,.215,.35,.446,.526,.582],ir=20,fa=new Ed,eu=new Qe;let pa=null,ma=0,ga=0,_a=!1;const tr=(1+Math.sqrt(5))/2,Tr=1/tr,tu=[new I(-tr,Tr,0),new I(tr,Tr,0),new I(-Tr,0,tr),new I(Tr,0,tr),new I(0,tr,-Tr),new I(0,tr,Tr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],og=new I;class nu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:s=256,position:a=og}=o;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=_a,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Br||e.mapping===kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:wo,format:kn,colorSpace:Hr,depthBuffer:!1},r=iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(o)),this._blurMaterial=ag(o,e,t)}return r}_compileMaterial(e){const t=new le(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,i,r,o){const c=new Pn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(eu),d.toneMapping=Li,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const _=new Dt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new le(new Rt,_);let h=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,h=!0):(_.color.copy(eu),h=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[b],o.y,o.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[b],o.z)):(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[b]));const R=this._cubeSize;Qo(r,y*R,b>2?R:0,R,R),d.setRenderTarget(r),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Br||e.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new le(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;Qo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=tu[(r-o-1)%tu.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new le(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ir-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):ir;m>ir&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);const h=[];let w=0;for(let T=0;T<ir;++T){const F=T/_,S=Math.exp(-F*F/2);h.push(S),T===0?w+=S:T<m&&(w+=2*S)}for(let T=0;T<h.length;T++)h[T]=h[T]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const y=this._sizeLods[r],R=3*y*(r>b-Dr?r-b+Dr:0),E=4*(this._cubeSize-y);Qo(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(d,fa)}}function sg(n){const e=[],t=[],i=[];let r=n;const o=n-Dr+1+Ql.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);t.push(a);let c=1/a;s>n-Dr?c=Ql[s-n+Dr-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,w=new Float32Array(_*g*p),b=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,F=E>2?0:-1,S=[T,F,0,T+2/3,F,0,T+2/3,F+1,0,T,F,0,T+2/3,F+1,0,T,F+1,0];w.set(S,_*g*E),b.set(f,m*g*E);const v=[E,E,E,E,E,E];y.set(v,h*g*E)}const R=new tn;R.setAttribute("position",new Gn(w,_)),R.setAttribute("uv",new Gn(b,m)),R.setAttribute("faceIndex",new Gn(y,h)),e.push(R),r>Dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function iu(n,e,t){const i=new cr(n,e,t);return i.texture.mapping=Rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ag(n,e,t){const i=new Float32Array(ir),r=new I(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ru(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ou(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function cg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===za||c===Ba,u=c===Br||c===kr;if(l||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nu(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new nu(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function lg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&yo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ug(n,e,t,i){const r={},o=new WeakMap;function s(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];const p=o.get(f);p&&(e.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(d){const f=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let b=0,y=w.length;b<y;b+=3){const R=w[b+0],E=w[b+1],T=w[b+2];f.push(R,E,E,T,T,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){const R=b+0,E=b+1,T=b+2;f.push(R,E,E,T,T,R)}}else return;const m=new(dd(f)?md:pd)(f,1);m.version=_;const h=o.get(d);h&&e.remove(h),o.set(d,m)}function u(d){const f=o.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function dg(n,e,t){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function c(f,p){n.drawElements(i,p,o,f*s),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*s,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function d(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/s,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,_,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w]*_[w];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function hg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fg(n,e,t){const i=new WeakMap,r=new Ft;function o(s,a,c){const l=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*R*4*d),T=new hd(E,y,R,d);T.type=hi,T.needsUpdate=!0;const F=b*4;for(let v=0;v<d;v++){const P=m[v],B=h[v],H=w[v],q=y*R*4*v;for(let K=0;K<P.count;K++){const X=K*F;p===!0&&(r.fromBufferAttribute(P,K),E[q+X+0]=r.x,E[q+X+1]=r.y,E[q+X+2]=r.z,E[q+X+3]=0),g===!0&&(r.fromBufferAttribute(B,K),E[q+X+4]=r.x,E[q+X+5]=r.y,E[q+X+6]=r.z,E[q+X+7]=0),_===!0&&(r.fromBufferAttribute(H,K),E[q+X+8]=r.x,E[q+X+9]=r.y,E[q+X+10]=r.z,E[q+X+11]=H.itemSize===4?r.w:1)}}f={count:d,texture:T,size:new at(y,R)},i.set(a,f),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function pg(n,e,t,i){let r=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function s(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}const wd=new dn,su=new Md(1,1),Td=new hd,Ad=new Of,Rd=new xd,au=[],cu=[],lu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function $r(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=au[r];if(o===void 0&&(o=new Float32Array(r),au[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Is(n,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),qt(t,i)}}function Mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),qt(t,i)}}function yg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;lu.set(i),n.uniformMatrix4fv(this.addr,!1,lu),qt(t,i)}}function Sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function Tg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function Rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Pg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=ud,o=su):o=wd,t.setTexture2D(e||o,r)}function Lg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ad,r)}function Dg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Rd,r)}function Ig(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Td,r)}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Ng(n,e){n.uniform1fv(this.addr,e)}function Fg(n,e){const t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function Og(n,e){const t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function zg(n,e){const t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function Bg(n,e){const t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kg(n,e){const t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hg(n,e){const t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vg(n,e){n.uniform1iv(this.addr,e)}function Gg(n,e){n.uniform2iv(this.addr,e)}function Wg(n,e){n.uniform3iv(this.addr,e)}function Xg(n,e){n.uniform4iv(this.addr,e)}function qg(n,e){n.uniform1uiv(this.addr,e)}function Yg(n,e){n.uniform2uiv(this.addr,e)}function $g(n,e){n.uniform3uiv(this.addr,e)}function Kg(n,e){n.uniform4uiv(this.addr,e)}function Zg(n,e,t){const i=this.cache,r=e.length,o=Is(t,r);Xt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||wd,o[s])}function jg(n,e,t){const i=this.cache,r=e.length,o=Is(t,r);Xt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ad,o[s])}function Jg(n,e,t){const i=this.cache,r=e.length,o=Is(t,r);Xt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Rd,o[s])}function Qg(n,e,t){const i=this.cache,r=e.length,o=Is(t,r);Xt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Td,o[s])}function e_(n){switch(n){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class t_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class n_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e_(t.type)}}class i_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,t[a.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function hu(n,e){n.seq.push(e),n.map[e.id]=e}function r_(n,e,t){const i=n.name,r=i.length;for(xa.lastIndex=0;;){const o=xa.exec(i),s=xa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){hu(t,l===void 0?new t_(a,n,e):new n_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new i_(a),hu(t,d)),t=d}}}class ls{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);r_(o,s,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){const a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function fu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const o_=37297;let s_=0;function a_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const pu=new Ke;function c_(n){dt._getMatrix(pu,dt.workingColorSpace,n);const e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case ms:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+a_(n.getShaderSource(e),a)}else return o}function l_(n,e){const t=c_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u_(n,e){let t;switch(e){case Kh:t="Linear";break;case Zh:t="Reinhard";break;case jh:t="Cineon";break;case Jh:t="ACESFilmic";break;case ef:t="AgX";break;case tf:t="Neutral";break;case Qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const es=new I;function d_(){dt.getLuminanceCoefficients(es);const n=es.x.toFixed(4),e=es.y.toFixed(4),t=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function f_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),s=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function so(n){return n!==""}function gu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(m_,__)}const g_=new Map;function __(n,e){let t=Je[e];if(t===void 0){const i=g_.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}const x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(n){return n.replace(x_,v_)}function v_(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function vu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function M_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function y_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case kr:e="ENVMAP_TYPE_CUBE";break;case Rs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(e="ENVMAP_MODE_REFRACTION"),e}function E_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Yh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function b_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w_(n,e,t,i){const r=n.getContext(),o=t.defines;let s=t.vertexShader,a=t.fragmentShader;const c=M_(t),l=y_(t),u=S_(t),d=E_(t),f=b_(t),p=h_(t),g=f_(o),_=r.createProgram();let m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),h.length>0&&(h+=`
`)):(m=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),h=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Je.tonemapping_pars_fragment:"",t.toneMapping!==Li?u_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,l_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),s=_c(s),s=gu(s,t),s=_u(s,t),a=_c(a),a=gu(a,t),a=_u(a,t),s=xu(s),a=xu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=w+m+s,y=w+h+a,R=fu(r,r.VERTEX_SHADER,b),E=fu(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(P){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(R)||"",q=r.getShaderInfoLog(E)||"",K=B.trim(),X=H.trim(),oe=q.trim();let W=!0,N=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,E);else{const ie=mu(r,R,"vertex"),pe=mu(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+ie+`
`+pe)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||oe==="")&&(N=!1);N&&(P.diagnostics={runnable:W,programLog:K,vertexShader:{log:X,prefix:m},fragmentShader:{log:oe,prefix:h}})}r.deleteShader(R),r.deleteShader(E),F=new ls(r,_),S=p_(r,_)}let F;this.getUniforms=function(){return F===void 0&&T(this),F};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,o_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let T_=0;class A_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new R_(e),t.set(e,i)),i}}class R_{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}}function C_(n,e,t,i,r,o,s){const a=new Fc,c=new A_,l=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,P,B,H){const q=B.fog,K=H.geometry,X=S.isMeshStandardMaterial?B.environment:null,oe=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),W=oe&&oe.mapping===Rs?oe.image.height:null,N=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pe=ie!==void 0?ie.length:0;let Oe=0;K.morphAttributes.position!==void 0&&(Oe=1),K.morphAttributes.normal!==void 0&&(Oe=2),K.morphAttributes.color!==void 0&&(Oe=3);let Ze,it,ct,J;if(N){const ft=Zn[N];Ze=ft.vertexShader,it=ft.fragmentShader}else Ze=S.vertexShader,it=S.fragmentShader,c.update(S),ct=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);const ne=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,et=!!S.map,Yt=!!S.matcap,C=!!oe,ae=!!S.aoMap,te=!!S.lightMap,Y=!!S.bumpMap,me=!!S.normalMap,xt=!!S.displacementMap,De=!!S.emissiveMap,je=!!S.metalnessMap,$t=!!S.roughnessMap,Bt=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,Z=S.sheen>0,re=S.transmission>0,$=Bt&&!!S.anisotropyMap,Fe=A&&!!S.clearcoatMap,fe=A&&!!S.clearcoatNormalMap,Ie=A&&!!S.clearcoatRoughnessMap,Ue=k&&!!S.iridescenceMap,de=k&&!!S.iridescenceThicknessMap,be=Z&&!!S.sheenColorMap,Ge=Z&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,Se=!!S.specularColorMap,$e=!!S.specularIntensityMap,D=re&&!!S.transmissionMap,he=re&&!!S.thicknessMap,_e=!!S.gradientMap,Re=!!S.alphaMap,ce=S.alphaTest>0,Q=!!S.alphaHash,Le=!!S.extensions;let Ye=Li;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const Et={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:it,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Hr,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:Yt,envMap:C,envMapMode:C&&oe.mapping,envMapCubeUVHeight:W,aoMap:ae,lightMap:te,bumpMap:Y,normalMap:me,displacementMap:f&&xt,emissiveMap:De,normalMapObjectSpace:me&&S.normalMapType===sf,normalMapTangentSpace:me&&S.normalMapType===ld,metalnessMap:je,roughnessMap:$t,anisotropy:Bt,anisotropyMap:$,clearcoat:A,clearcoatMap:Fe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:k,iridescenceMap:Ue,iridescenceThicknessMap:de,sheen:Z,sheenColorMap:be,sheenRoughnessMap:Ge,specularMap:Ne,specularColorMap:Se,specularIntensityMap:$e,transmission:re,transmissionMap:D,thicknessMap:he,gradientMap:_e,opaque:S.transparent===!1&&S.blending===Ur&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:ce,alphaHash:Q,combine:S.combine,mapUv:et&&_(S.map.channel),aoMapUv:ae&&_(S.aoMap.channel),lightMapUv:te&&_(S.lightMap.channel),bumpMapUv:Y&&_(S.bumpMap.channel),normalMapUv:me&&_(S.normalMap.channel),displacementMapUv:xt&&_(S.displacementMap.channel),emissiveMapUv:De&&_(S.emissiveMap.channel),metalnessMapUv:je&&_(S.metalnessMap.channel),roughnessMapUv:$t&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:Fe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Ne&&_(S.specularMap.channel),specularColorMapUv:Se&&_(S.specularColorMap.channel),specularIntensityMapUv:$e&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:Re&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(me||Bt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(et||Re),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:De&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function h(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(v,S),b(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const v=g[S.type];let P;if(v){const B=Zn[v];P=Zf.clone(B.uniforms)}else P=S.uniforms;return P}function R(S,v){let P;for(let B=0,H=u.length;B<H;B++){const q=u[B];if(q.cacheKey===v){P=q,++P.usedTimes;break}}return P===void 0&&(P=new w_(n,v,S,o),u.push(P)),P}function E(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:F}}function P_(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,c){n.get(s)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function L_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yu(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(d,f,p,g,_,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,f,p,g,_,m){const h=s(d,f,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(d,f,p,g,_,m){const h=s(d,f,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||L_),i.length>1&&i.sort(f||Mu),r.length>1&&r.sort(f||Mu)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:c,finish:u,sort:l}}function D_(){let n=new WeakMap;function e(i,r){const o=n.get(i);let s;return o===void 0?(s=new yu,n.set(i,[s])):r>=o.length?(s=new yu,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function I_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Qe};break;case"SpotLight":t={position:new I,direction:new I,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function U_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let N_=0;function F_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O_(n){const e=new I_,t=U_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,o=new Lt,s=new Lt;function a(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,w=0,b=0,y=0,R=0,E=0,T=0;l.sort(F_);for(let S=0,v=l.length;S<v;S++){const P=l[S],B=P.color,H=P.intensity,q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*H,d+=B.g*H,f+=B.b*H;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],H);T++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const oe=P.shadow,W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=X,p++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(B).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[_]=X;const oe=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,oe.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=oe.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=K,y++}_++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(B).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=X,m++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const oe=P.shadow,W=t.get(P);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,W.shadowCameraNear=oe.camera.near,W.shadowCameraFar=oe.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=X,g++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(H),X.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[h]=X,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const F=i.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==h||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==y||F.numSpotMaps!==R||F.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,F.directionalLength=p,F.pointLength=g,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=h,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=y,F.numSpotMaps=R,F.numLightProbes=T,i.version=N_++)}function c(l,u){let d=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){const b=l[h];if(b.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),s.identity(),o.copy(b.matrixWorld),o.premultiply(m),s.extractRotation(o),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Su(n){const e=new O_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:s}}function z_(n){let e=new WeakMap;function t(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Su(n),e.set(r,[a])):o>=s.length?(a=new Su(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`;function H_(n,e,t){let i=new zc;const r=new at,o=new at,s=new Ft,a=new c0({depthPacking:of}),c=new l0,l={},u=t.maxTextureSize,d={[Fi]:vn,[vn]:Fi,[sn]:sn},f=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:B_,fragmentShader:k_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let h=this.type;this.render=function(E,T,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=h!==ui&&this.type===ui,q=h===ui&&this.type!==ui;for(let K=0,X=E.length;K<X;K++){const oe=E[K],W=oe.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const N=W.getFrameExtents();if(r.multiply(N),o.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/N.x),r.x=o.x*N.x,W.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/N.y),r.y=o.y*N.y,W.mapSize.y=o.y)),W.map===null||H===!0||q===!0){const pe=this.type!==ui?{minFilter:Vn,magFilter:Vn}:{};W.map!==null&&W.map.dispose(),W.map=new cr(r.x,r.y,pe),W.map.texture.name=oe.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ie=W.getViewportCount();for(let pe=0;pe<ie;pe++){const Oe=W.getViewport(pe);s.set(o.x*Oe.x,o.y*Oe.y,o.x*Oe.z,o.y*Oe.w),B.viewport(s),W.updateMatrices(oe,pe),i=W.getFrustum(),y(T,F,W.camera,oe,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&w(W,F),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(S,v,P)};function w(E,T){const F=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new cr(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,F,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,F,p,_,null)}function b(E,T,F,S){let v=null;const P=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=F.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const B=v.uuid,H=T.uuid;let q=l[B];q===void 0&&(q={},l[B]=q);let K=q[H];K===void 0&&(K=v.clone(),q[H]=K,T.addEventListener("dispose",R)),v=K}if(v.visible=T.visible,v.wireframe=T.wireframe,S===ui?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const B=n.properties.get(v);B.light=F}return v}function y(E,T,F,S,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===ui)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);const H=e.update(E),q=E.material;if(Array.isArray(q)){const K=H.groups;for(let X=0,oe=K.length;X<oe;X++){const W=K[X],N=q[W.materialIndex];if(N&&N.visible){const ie=b(E,N,S,v);E.onBeforeShadow(n,E,T,F,H,ie,W),n.renderBufferDirect(F,null,H,ie,E,W),E.onAfterShadow(n,E,T,F,H,ie,W)}}}else if(q.visible){const K=b(E,q,S,v);E.onBeforeShadow(n,E,T,F,H,K,null),n.renderBufferDirect(F,null,H,K,E,null),E.onAfterShadow(n,E,T,F,H,K,null)}}const B=E.children;for(let H=0,q=B.length;H<q;H++)y(B[H],T,F,S,v)}function R(E){E.target.removeEventListener("dispose",R);for(const F in l){const S=l[F],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const V_={[La]:Da,[Ia]:Fa,[Ua]:Oa,[zr]:Na,[Da]:La,[Fa]:Ia,[Oa]:Ua,[Na]:zr};function G_(n,e){function t(){let D=!1;const he=new Ft;let _e=null;const Re=new Ft(0,0,0,0);return{setMask:function(ce){_e!==ce&&!D&&(n.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){D=ce},setClear:function(ce,Q,Le,Ye,Et){Et===!0&&(ce*=Ye,Q*=Ye,Le*=Ye),he.set(ce,Q,Le,Ye),Re.equals(he)===!1&&(n.clearColor(ce,Q,Le,Ye),Re.copy(he))},reset:function(){D=!1,_e=null,Re.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,_e=null,Re=null,ce=null;return{setReversed:function(Q){if(he!==Q){const Le=e.get("EXT_clip_control");Q?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=Q;const Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(Q){Q?ne(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Q){_e!==Q&&!D&&(n.depthMask(Q),_e=Q)},setFunc:function(Q){if(he&&(Q=V_[Q]),Re!==Q){switch(Q){case La:n.depthFunc(n.NEVER);break;case Da:n.depthFunc(n.ALWAYS);break;case Ia:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ce!==Q&&(he&&(Q=1-Q),n.clearDepth(Q),ce=Q)},reset:function(){D=!1,_e=null,Re=null,ce=null,he=!1}}}function r(){let D=!1,he=null,_e=null,Re=null,ce=null,Q=null,Le=null,Ye=null,Et=null;return{setTest:function(ft){D||(ft?ne(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(ft){he!==ft&&!D&&(n.stencilMask(ft),he=ft)},setFunc:function(ft,ri,Yn){(_e!==ft||Re!==ri||ce!==Yn)&&(n.stencilFunc(ft,ri,Yn),_e=ft,Re=ri,ce=Yn)},setOp:function(ft,ri,Yn){(Q!==ft||Le!==ri||Ye!==Yn)&&(n.stencilOp(ft,ri,Yn),Q=ft,Le=ri,Ye=Yn)},setLocked:function(ft){D=ft},setClear:function(ft){Et!==ft&&(n.clearStencil(ft),Et=ft)},reset:function(){D=!1,he=null,_e=null,Re=null,ce=null,Q=null,Le=null,Ye=null,Et=null}}}const o=new t,s=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,w=null,b=null,y=null,R=null,E=null,T=new Qe(0,0,0),F=0,S=!1,v=null,P=null,B=null,H=null,q=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,oe=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=oe>=2);let N=null,ie={};const pe=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Ze=new Ft().fromArray(pe),it=new Ft().fromArray(Oe);function ct(D,he,_e,Re){const ce=new Uint8Array(4),Q=n.createTexture();n.bindTexture(D,Q),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<_e;Le++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(he+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return Q}const J={};J[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),s.setFunc(zr),Y(!1),me(vl),ne(n.CULL_FACE),ae(Pi);function ne(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ae(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ve(D,he){return d[D]!==he?(n.bindFramebuffer(D,he),d[D]=he,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Pe(D,he){let _e=p,Re=!1;if(D){_e=f.get(he),_e===void 0&&(_e=[],f.set(he,_e));const ce=D.textures;if(_e.length!==ce.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Le=ce.length;Q<Le;Q++)_e[Q]=n.COLOR_ATTACHMENT0+Q;_e.length=ce.length,Re=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Re=!0);Re&&n.drawBuffers(_e)}function et(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Yt={[nr]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};Yt[Dh]=n.MIN,Yt[Ih]=n.MAX;const C={[Uh]:n.ZERO,[Nh]:n.ONE,[Fh]:n.SRC_COLOR,[Ca]:n.SRC_ALPHA,[Vh]:n.SRC_ALPHA_SATURATE,[kh]:n.DST_COLOR,[zh]:n.DST_ALPHA,[Oh]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[Hh]:n.ONE_MINUS_DST_COLOR,[Bh]:n.ONE_MINUS_DST_ALPHA,[Gh]:n.CONSTANT_COLOR,[Wh]:n.ONE_MINUS_CONSTANT_COLOR,[Xh]:n.CONSTANT_ALPHA,[qh]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(D,he,_e,Re,ce,Q,Le,Ye,Et,ft){if(D===Pi){_===!0&&(Ae(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),D!==Ch){if(D!==m||ft!==S){if((h!==nr||y!==nr)&&(n.blendEquation(n.FUNC_ADD),h=nr,y=nr),ft)switch(D){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFunc(n.ONE,n.ONE);break;case yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,b=null,R=null,E=null,T.set(0,0,0),F=0,m=D,S=ft}return}ce=ce||he,Q=Q||_e,Le=Le||Re,(he!==h||ce!==y)&&(n.blendEquationSeparate(Yt[he],Yt[ce]),h=he,y=ce),(_e!==w||Re!==b||Q!==R||Le!==E)&&(n.blendFuncSeparate(C[_e],C[Re],C[Q],C[Le]),w=_e,b=Re,R=Q,E=Le),(Ye.equals(T)===!1||Et!==F)&&(n.blendColor(Ye.r,Ye.g,Ye.b,Et),T.copy(Ye),F=Et),m=D,S=!1}function te(D,he){D.side===sn?Ae(n.CULL_FACE):ne(n.CULL_FACE);let _e=D.side===vn;he&&(_e=!_e),Y(_e),D.blending===Ur&&D.transparent===!1?ae(Pi):ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),o.setMask(D.colorWrite);const Re=D.stencilWrite;a.setTest(Re),Re&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function me(D){D!==Ah?(ne(n.CULL_FACE),D!==P&&(D===vl?n.cullFace(n.BACK):D===Rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),P=D}function xt(D){D!==B&&(X&&n.lineWidth(D),B=D)}function De(D,he,_e){D?(ne(n.POLYGON_OFFSET_FILL),(H!==he||q!==_e)&&(n.polygonOffset(he,_e),H=he,q=_e)):Ae(n.POLYGON_OFFSET_FILL)}function je(D){D?ne(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function $t(D){D===void 0&&(D=n.TEXTURE0+K-1),N!==D&&(n.activeTexture(D),N=D)}function Bt(D,he,_e){_e===void 0&&(N===null?_e=n.TEXTURE0+K-1:_e=N);let Re=ie[_e];Re===void 0&&(Re={type:void 0,texture:void 0},ie[_e]=Re),(Re.type!==D||Re.texture!==he)&&(N!==_e&&(n.activeTexture(_e),N=_e),n.bindTexture(D,he||J[D]),Re.type=D,Re.texture=he)}function A(){const D=ie[N];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(D){Ze.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ze.copy(D))}function Ge(D){it.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),it.copy(D))}function Ne(D,he){let _e=l.get(he);_e===void 0&&(_e=new WeakMap,l.set(he,_e));let Re=_e.get(D);Re===void 0&&(Re=n.getUniformBlockIndex(he,D.name),_e.set(D,Re))}function Se(D,he){const Re=l.get(he).get(D);c.get(he)!==Re&&(n.uniformBlockBinding(he,Re,D.__bindingPointIndex),c.set(he,Re))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},N=null,ie={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,w=null,b=null,y=null,R=null,E=null,T=new Qe(0,0,0),F=0,S=!1,v=null,P=null,B=null,H=null,q=null,Ze.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ne,disable:Ae,bindFramebuffer:Ve,drawBuffers:Pe,useProgram:et,setBlending:ae,setMaterial:te,setFlipSided:Y,setCullFace:me,setLineWidth:xt,setPolygonOffset:De,setScissorTest:je,activeTexture:$t,bindTexture:Bt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ue,texImage3D:de,updateUBOMapping:Ne,uniformBlockBinding:Se,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Fe,scissor:be,viewport:Ge,reset:$e}}function W_(n,e,t,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):_s("canvas")}function _(A,x,k){let Z=1;const re=Bt(A);if((re.width>k||re.height>k)&&(Z=k/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Z*re.width),Fe=Math.floor(Z*re.height);d===void 0&&(d=g($,Fe));const fe=x?g($,Fe):d;return fe.width=$,fe.height=Fe,fe.getContext("2d").drawImage(A,0,0,$,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Fe+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function h(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,Z,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Fe=re?ms:dt.getTransfer(Z);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Fe===gt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(A,x){let k;return A?x===null||x===ar||x===_o?k=n.DEPTH24_STENCIL8:x===hi?k=n.DEPTH32F_STENCIL8:x===go&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ar||x===_o?k=n.DEPTH_COMPONENT24:x===hi?k=n.DEPTH_COMPONENT32F:x===go&&(k=n.DEPTH_COMPONENT16),k}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Vn&&A.minFilter!==Jn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function E(A){const x=A.target;x.removeEventListener("dispose",E),F(x),x.isVideoTexture&&u.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),v(x)}function F(A){const x=i.get(A);if(x.__webglInit===void 0)return;const k=A.source,Z=f.get(k);if(Z){const re=Z[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(A),Object.keys(Z).length===0&&f.delete(k)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const k=A.source,Z=f.get(k);delete Z[x.__cacheKey],s.memory.textures--}function v(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let re=0;re<x.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let Z=0,re=k.length;Z<re;Z++){const $=i.get(k[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(k[Z])}i.remove(A)}let P=0;function B(){P=0}function H(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function q(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function K(A,x){const k=i.get(A);if(A.isVideoTexture&&je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function X(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function oe(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(A,x){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ne(k,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const N={[ka]:n.REPEAT,[or]:n.CLAMP_TO_EDGE,[Ha]:n.MIRRORED_REPEAT},ie={[Vn]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Vs]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},pe={[af]:n.NEVER,[ff]:n.ALWAYS,[cf]:n.LESS,[ud]:n.LEQUAL,[lf]:n.EQUAL,[hf]:n.GEQUAL,[uf]:n.GREATER,[df]:n.NOTEQUAL};function Oe(A,x){if(x.type===hi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Jn||x.magFilter===Vs||x.magFilter===Do||x.magFilter===sr||x.minFilter===Jn||x.minFilter===Vs||x.minFilter===Do||x.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,N[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,N[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,N[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ie[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Vn||x.minFilter!==Do&&x.minFilter!==sr||x.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ze(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E));const Z=x.source;let re=f.get(Z);re===void 0&&(re={},f.set(Z,re));const $=q(x);if($!==A.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),re[$].usedTimes++;const Fe=re[A.__cacheKey];Fe!==void 0&&(re[A.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(x)),A.__cacheKey=$,A.__webglTexture=re[$].texture}return k}function it(A,x,k){return Math.floor(Math.floor(A/k)/x)}function ct(A,x,k,Z){const $=A.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,Z,x.data);else{$.sort((de,be)=>de.start-be.start);let Fe=0;for(let de=1;de<$.length;de++){const be=$[Fe],Ge=$[de],Ne=be.start+be.count,Se=it(Ge.start,x.width,4),$e=it(be.start,x.width,4);Ge.start<=Ne+1&&Se===$e&&it(Ge.start+Ge.count-1,x.width,4)===Se?be.count=Math.max(be.count,Ge.start+Ge.count-be.start):(++Fe,$[Fe]=Ge)}$.length=Fe+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let de=0,be=$.length;de<be;de++){const Ge=$[de],Ne=Math.floor(Ge.start/4),Se=Math.ceil(Ge.count/4),$e=Ne%x.width,D=Math.floor(Ne/x.width),he=Se,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,$e,D,he,_e,k,Z,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function J(A,x,k){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);const re=Ze(A,x),$=x.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+k);const Fe=i.get($);if($.version!==Fe.__version||re===!0){t.activeTexture(n.TEXTURE0+k);const fe=dt.getPrimaries(dt.workingColorSpace),Ie=x.colorSpace===Ri?null:dt.getPrimaries(x.colorSpace),Ue=x.colorSpace===Ri||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let de=_(x.image,!1,r.maxTextureSize);de=$t(x,de);const be=o.convert(x.format,x.colorSpace),Ge=o.convert(x.type);let Ne=b(x.internalFormat,be,Ge,x.colorSpace,x.isVideoTexture);Oe(Z,x);let Se;const $e=x.mipmaps,D=x.isVideoTexture!==!0,he=Fe.__version===void 0||re===!0,_e=$.dataReady,Re=R(x,de);if(x.isDepthTexture)Ne=y(x.format===vo,x.type),he&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ne,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,Ge,null));else if(x.isDataTexture)if($e.length>0){D&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,$e[0].width,$e[0].height);for(let ce=0,Q=$e.length;ce<Q;ce++)Se=$e[ce],D?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,be,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,Se.width,Se.height,0,be,Ge,Se.data);x.generateMipmaps=!1}else D?(he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,de.width,de.height),_e&&ct(x,de,be,Ge)):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,Ge,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ne,$e[0].width,$e[0].height,de.depth);for(let ce=0,Q=$e.length;ce<Q;ce++)if(Se=$e[ce],x.format!==kn)if(be!==null)if(D){if(_e)if(x.layerUpdates.size>0){const Le=Jl(Se.width,Se.height,x.format,x.type);for(const Ye of x.layerUpdates){const Et=Se.data.subarray(Ye*Le/Se.data.BYTES_PER_ELEMENT,(Ye+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Ye,Se.width,Se.height,1,be,Et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,be,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,be,Ge,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,Se.width,Se.height,de.depth,0,be,Ge,Se.data)}else{D&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ne,$e[0].width,$e[0].height);for(let ce=0,Q=$e.length;ce<Q;ce++)Se=$e[ce],x.format!==kn?be!==null?D?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,be,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,Se.width,Se.height,0,be,Ge,Se.data)}else if(x.isDataArrayTexture)if(D){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ne,de.width,de.height,de.depth),_e)if(x.layerUpdates.size>0){const ce=Jl(de.width,de.height,x.format,x.type);for(const Q of x.layerUpdates){const Le=de.data.subarray(Q*ce/de.data.BYTES_PER_ELEMENT,(Q+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,de.width,de.height,1,be,Ge,Le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,Ge,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,be,Ge,de.data);else if(x.isData3DTexture)D?(he&&t.texStorage3D(n.TEXTURE_3D,Re,Ne,de.width,de.height,de.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,Ge,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,be,Ge,de.data);else if(x.isFramebufferTexture){if(he)if(D)t.texStorage2D(n.TEXTURE_2D,Re,Ne,de.width,de.height);else{let ce=de.width,Q=de.height;for(let Le=0;Le<Re;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ne,ce,Q,0,be,Ge,null),ce>>=1,Q>>=1}}else if($e.length>0){if(D&&he){const ce=Bt($e[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ne,ce.width,ce.height)}for(let ce=0,Q=$e.length;ce<Q;ce++)Se=$e[ce],D?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be,Ge,Se):t.texImage2D(n.TEXTURE_2D,ce,Ne,be,Ge,Se);x.generateMipmaps=!1}else if(D){if(he){const ce=Bt(de);t.texStorage2D(n.TEXTURE_2D,Re,Ne,ce.width,ce.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ge,de)}else t.texImage2D(n.TEXTURE_2D,0,Ne,be,Ge,de);m(x)&&h(Z),Fe.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ne(A,x,k){if(x.image.length!==6)return;const Z=Ze(A,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const $=i.get(re);if(re.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);const Fe=dt.getPrimaries(dt.workingColorSpace),fe=x.colorSpace===Ri?null:dt.getPrimaries(x.colorSpace),Ie=x.colorSpace===Ri||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ue=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!Ue&&!de?be[Q]=_(x.image[Q],!0,r.maxCubemapSize):be[Q]=de?x.image[Q].image:x.image[Q],be[Q]=$t(x,be[Q]);const Ge=be[0],Ne=o.convert(x.format,x.colorSpace),Se=o.convert(x.type),$e=b(x.internalFormat,Ne,Se,x.colorSpace),D=x.isVideoTexture!==!0,he=$.__version===void 0||Z===!0,_e=re.dataReady;let Re=R(x,Ge);Oe(n.TEXTURE_CUBE_MAP,x);let ce;if(Ue){D&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,Ge.width,Ge.height);for(let Q=0;Q<6;Q++){ce=be[Q].mipmaps;for(let Le=0;Le<ce.length;Le++){const Ye=ce[Le];x.format!==kn?Ne!==null?D?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,Ye.width,Ye.height,Ne,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,$e,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,Ye.width,Ye.height,Ne,Se,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,$e,Ye.width,Ye.height,0,Ne,Se,Ye.data)}}}else{if(ce=x.mipmaps,D&&he){ce.length>0&&Re++;const Q=Bt(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(de){D?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,Ne,Se,be[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,be[Q].width,be[Q].height,0,Ne,Se,be[Q].data);for(let Le=0;Le<ce.length;Le++){const Et=ce[Le].image[Q].image;D?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,Et.width,Et.height,Ne,Se,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,$e,Et.width,Et.height,0,Ne,Se,Et.data)}}else{D?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Se,be[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Ne,Se,be[Q]);for(let Le=0;Le<ce.length;Le++){const Ye=ce[Le];D?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,Ne,Se,Ye.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,$e,Ne,Se,Ye.image[Q])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),$.__version=re.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ae(A,x,k,Z,re,$){const Fe=o.convert(k.format,k.colorSpace),fe=o.convert(k.type),Ie=b(k.internalFormat,Fe,fe,k.colorSpace),Ue=i.get(x),de=i.get(k);if(de.__renderTarget=x,!Ue.__hasExternalTextures){const be=Math.max(1,x.width>>$),Ge=Math.max(1,x.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Ie,be,Ge,x.depth,0,Fe,fe,null):t.texImage2D(re,$,Ie,be,Ge,0,Fe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,re,de.__webglTexture,0,xt(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,re,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const Z=x.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,$=y(x.stencilBuffer,re),Fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=xt(x);De(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,A)}else{const Z=x.textures;for(let re=0;re<Z.length;re++){const $=Z[re],Fe=o.convert($.format,$.colorSpace),fe=o.convert($.type),Ie=b($.internalFormat,Fe,fe,$.colorSpace),Ue=xt(x);k&&De(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ie,x.width,x.height):De(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const re=Z.__webglTexture,$=xt(x);if(x.depthTexture.format===xo)De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===vo)De(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function et(A){const x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=Z}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=A.texture.mipmaps;Z&&Z.length>0?Pe(x.__webglFramebuffer[0],A):Pe(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[Z],A,!1);else{const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{const Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,A,!1);else{const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(A,x,k){const Z=i.get(A);x!==void 0&&Ae(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&et(A)}function C(A){const x=A.texture,k=i.get(A),Z=i.get(x);A.addEventListener("dispose",T);const re=A.textures,$=A.isWebGLCubeRenderTarget===!0,Fe=re.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,s.memory.textures++),$){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)k.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else k.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<x.mipmaps.length;fe++)k.__webglFramebuffer[fe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let fe=0,Ie=re.length;fe<Ie;fe++){const Ue=i.get(re[fe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&De(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ie=re[fe];k.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);const Ue=o.convert(Ie.format,Ie.colorSpace),de=o.convert(Ie.type),be=b(Ie.internalFormat,Ue,de,Ie.colorSpace,A.isXRRenderTarget===!0),Ge=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,be,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,x);for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[fe][Ie],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else Ae(k.__webglFramebuffer[fe],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let fe=0,Ie=re.length;fe<Ie;fe++){const Ue=re[fe],de=i.get(Ue);let be=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,de.__webglTexture),Oe(be,Ue),Ae(k.__webglFramebuffer,A,Ue,n.COLOR_ATTACHMENT0+fe,be,0),m(Ue)&&h(be)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Oe(fe,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[Ie],A,x,n.COLOR_ATTACHMENT0,fe,Ie);else Ae(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,fe,0);m(x)&&h(fe),t.unbindTexture()}A.depthBuffer&&et(A)}function ae(A){const x=A.textures;for(let k=0,Z=x.length;k<Z;k++){const re=x[k];if(m(re)){const $=w(A),Fe=i.get(re).__webglTexture;t.bindTexture($,Fe),h($),t.unbindTexture()}}}const te=[],Y=[];function me(A){if(A.samples>0){if(De(A)===!1){const x=A.textures,k=A.width,Z=A.height;let re=n.COLOR_BUFFER_BIT;const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(A),fe=x.length>1;if(fe)for(let Ue=0;Ue<x.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ie=A.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<x.length;Ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const de=i.get(x[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,re,n.NEAREST),c===!0&&(te.length=0,Y.length=0,te.push(n.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push($),Y.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ue=0;Ue<x.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const de=i.get(x[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function xt(A){return Math.min(r.maxSamples,A.samples)}function De(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function je(A){const x=s.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function $t(A,x){const k=A.colorSpace,Z=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Hr&&k!==Ri&&(dt.getTransfer(k)===gt?(Z!==kn||re!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=oe,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=De}function X_(n,e){function t(i,r=Ri){let o;const s=dt.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===nd)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===wo)return n.HALF_FLOAT;if(i===od)return n.ALPHA;if(i===sd)return n.RGB;if(i===kn)return n.RGBA;if(i===xo)return n.DEPTH_COMPONENT;if(i===vo)return n.DEPTH_STENCIL;if(i===ad)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===cd)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===os||i===ss||i===as||i===cs)if(s===gt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===os)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ss)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===as)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===os)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ss)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===as)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ga||i===Wa||i===Xa)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Va)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ga)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Ya||i===$a)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qa||i===Ya)return s===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===$a)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ka||i===Za||i===ja||i===Ja||i===Qa||i===ec||i===tc||i===nc||i===ic||i===rc||i===oc||i===sc||i===ac||i===cc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ka)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ja)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return s===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===uc||i===dc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===lc)return s===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===fc||i===pc||i===mc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===hc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`;class $_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Oi({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K_ extends Wr{constructor(e,t){super();const i=this;let r=null,o=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new $_,h={},w=t.getContextAttributes();let b=null,y=null;const R=[],E=[],T=new at;let F=null;const S=new Pn;S.viewport=new Ft;const v=new Pn;v.viewport=new Ft;const P=[S,v],B=new p0;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=R[J];return ne===void 0&&(ne=new la,R[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=R[J];return ne===void 0&&(ne=new la,R[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=R[J];return ne===void 0&&(ne=new la,R[J]=ne),ne.getHandSpace()};function K(J){const ne=E.indexOf(J.inputSource);if(ne===-1)return;const Ae=R[ne];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,l||s),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",oe);for(let J=0;J<R.length;J++){const ne=E[J];ne!==null&&(E[J]=null,R[J].disconnect(ne))}H=null,q=null,m.reset();for(const J in h)delete h[J];e.setRenderTarget(b),p=null,f=null,d=null,r=null,y=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",X),r.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ve=null,Pe=null;w.depth&&(Pe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=w.stencil?vo:xo,Ve=w.stencil?_o:ar);const et={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(et),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new cr(f.textureWidth,f.textureHeight,{format:kn,type:ni,depthTexture:new Md(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new cr(p.framebufferWidth,p.framebufferHeight,{format:kn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),ct.setContext(r),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(J){for(let ne=0;ne<J.removed.length;ne++){const Ae=J.removed[ne],Ve=E.indexOf(Ae);Ve>=0&&(E[Ve]=null,R[Ve].disconnect(Ae))}for(let ne=0;ne<J.added.length;ne++){const Ae=J.added[ne];let Ve=E.indexOf(Ae);if(Ve===-1){for(let et=0;et<R.length;et++)if(et>=E.length){E.push(Ae),Ve=et;break}else if(E[et]===null){E[et]=Ae,Ve=et;break}if(Ve===-1)break}const Pe=R[Ve];Pe&&Pe.connect(Ae)}}const W=new I,N=new I;function ie(J,ne,Ae){W.setFromMatrixPosition(ne.matrixWorld),N.setFromMatrixPosition(Ae.matrixWorld);const Ve=W.distanceTo(N),Pe=ne.projectionMatrix.elements,et=Ae.projectionMatrix.elements,Yt=Pe[14]/(Pe[10]-1),C=Pe[14]/(Pe[10]+1),ae=(Pe[9]+1)/Pe[5],te=(Pe[9]-1)/Pe[5],Y=(Pe[8]-1)/Pe[0],me=(et[8]+1)/et[0],xt=Yt*Y,De=Yt*me,je=Ve/(-Y+me),$t=je*-Y;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($t),J.translateZ(je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Bt=Yt+je,A=C+je,x=xt-$t,k=De+(Ve-$t),Z=ae*C/A*Bt,re=te*C/A*Bt;J.projectionMatrix.makePerspective(x,k,Z,re,Bt,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pe(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ne=J.near,Ae=J.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),B.near=v.near=S.near=ne,B.far=v.far=S.far=Ae,(H!==B.near||q!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,q=B.far),B.layers.mask=J.layers.mask|6,S.layers.mask=B.layers.mask&3,v.layers.mask=B.layers.mask&5;const Ve=J.parent,Pe=B.cameras;pe(B,Ve);for(let et=0;et<Pe.length;et++)pe(Pe[et],Ve);Pe.length===2?ie(B,S,v):B.projectionMatrix.copy(S.projectionMatrix),Oe(J,B,Ve)};function Oe(J,ne,Ae){Ae===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return h[J]};let Ze=null;function it(J,ne){if(u=ne.getViewerPose(l||s),g=ne,u!==null){const Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ve=!1;Ae.length!==B.cameras.length&&(B.cameras.length=0,Ve=!0);for(let C=0;C<Ae.length;C++){const ae=Ae[C];let te=null;if(p!==null)te=p.getViewport(ae);else{const me=d.getViewSubImage(f,ae);te=me.viewport,C===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let Y=P[C];Y===void 0&&(Y=new Pn,Y.layers.enable(C),Y.viewport=new Ft,P[C]=Y),Y.matrix.fromArray(ae.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ae.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(te.x,te.y,te.width,te.height),C===0&&(B.matrix.copy(Y.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ve===!0&&B.cameras.push(Y)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const C=d.getDepthInformation(Ae[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<Ae.length;C++){const ae=Ae[C].camera;if(ae){let te=h[ae];te||(te=new yd,h[ae]=te);const Y=d.getCameraImage(ae);te.sourceTexture=Y}}}}for(let Ae=0;Ae<R.length;Ae++){const Ve=E[Ae],Pe=R[Ae];Ve!==null&&Pe!==void 0&&Pe.update(Ve,ne,l||s)}Ze&&Ze(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ct=new bd;ct.setAnimationLoop(it),this.setAnimationLoop=function(J){Ze=J},this.dispose=function(){}}}const Ji=new Tn,Z_=new Lt;function j_(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,gd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(m,h):h.isMeshToonMaterial?(o(m,h),d(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h)):h.isMeshStandardMaterial?(o(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(o(m,h),g(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),_(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,w,b):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===vn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===vn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const w=e.get(h),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Ji)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function J_(n,e,t,i){let r={},o={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){const y=b.program;i.uniformBlockBinding(w,y)}function l(w,b){let y=r[w.id];y===void 0&&(g(w),y=u(w),r[w.id]=y,w.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(w,R);const E=e.render.frame;o[w.id]!==E&&(f(w),o[w.id]=E)}function u(w){const b=d();w.__bindingPointIndex=b;const y=n.createBuffer(),R=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let w=0;w<a;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=r[w.id],y=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,T=y.length;E<T;E++){const F=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,v=F.length;S<v;S++){const P=F[S];if(p(P,E,S,R)===!0){const B=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let K=0;K<H.length;K++){const X=H[K],oe=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,B+q,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,q),q+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,b,y,R){const E=w.value,T=b+"_"+y;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const F=R[T];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return R[T]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function g(w){const b=w.uniforms;let y=0;const R=16;for(let T=0,F=b.length;T<F;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,P=S.length;v<P;v++){const B=S[v],H=Array.isArray(B.value)?B.value:[B.value];for(let q=0,K=H.length;q<K;q++){const X=H[q],oe=_(X),W=y%R,N=W%oe.boundary,ie=W+N;y+=N,ie!==0&&R-ie<oe.storage&&(y+=R-ie),B.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=oe.storage}}}const E=y%R;return E>0&&(y+=R-E),w.__size=y,w.__cache={},this}function _(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const y=s.indexOf(b.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function h(){for(const w in r)n.deleteBuffer(r[w]);s=[],r={},o={}}return{bind:c,update:l,dispose:h}}class Q_{constructor(e={}){const{canvas:t=Pf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=_n;let E=0,T=0,F=null,S=-1,v=null;const P=new Ft,B=new Ft;let H=null;const q=new Qe(0);let K=0,X=t.width,oe=t.height,W=1,N=null,ie=null;const pe=new Ft(0,0,X,oe),Oe=new Ft(0,0,X,oe);let Ze=!1;const it=new zc;let ct=!1,J=!1;const ne=new Lt,Ae=new I,Ve=new Ft,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Yt(){return F===null?W:1}let C=i;function ae(M,O){return t.getContext(M,O)}try{const M={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ac}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){const O="webgl2";if(C=ae(O,M),C===null)throw ae(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let te,Y,me,xt,De,je,$t,Bt,A,x,k,Z,re,$,Fe,fe,Ie,Ue,de,be,Ge,Ne,Se,$e;function D(){te=new lg(C),te.init(),Ne=new X_(C,te),Y=new ng(C,te,e,Ne),me=new G_(C,te),Y.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),xt=new hg(C),De=new P_,je=new W_(C,te,me,De,Y,Ne,xt),$t=new rg(y),Bt=new cg(y),A=new x0(C),Se=new eg(C,A),x=new ug(C,A,xt,Se),k=new pg(C,x,A,xt),de=new fg(C,Y,je),fe=new ig(De),Z=new C_(y,$t,Bt,te,Y,Se,fe),re=new j_(y,De),$=new D_,Fe=new z_(te),Ue=new Qm(y,$t,Bt,me,k,p,c),Ie=new H_(y,k,Y),$e=new J_(C,xt,Y,me),be=new tg(C,te,xt),Ge=new dg(C,te,xt),xt.programs=Z.programs,y.capabilities=Y,y.extensions=te,y.properties=De,y.renderLists=$,y.shadowMap=Ie,y.state=me,y.info=xt}D();const he=new K_(y,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(X,oe,!1))},this.getSize=function(M){return M.set(X,oe)},this.setSize=function(M,O,V=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,oe=O,t.width=Math.floor(M*W),t.height=Math.floor(O*W),V===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(X*W,oe*W).floor()},this.setDrawingBufferSize=function(M,O,V){X=M,oe=O,W=V,t.width=Math.floor(M*V),t.height=Math.floor(O*V),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,O,V,G){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,O,V,G),me.viewport(P.copy(pe).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,O,V,G){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,O,V,G),me.scissor(B.copy(Oe).multiplyScalar(W).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(M){me.setScissorTest(Ze=M)},this.setOpaqueSort=function(M){N=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,V=!0){let G=0;if(M){let z=!1;if(F!==null){const ue=F.texture.format;z=ue===Ic||ue===Dc||ue===Lc}if(z){const ue=F.texture.type,Ee=ue===ni||ue===ar||ue===go||ue===_o||ue===Cc||ue===Pc,Ce=Ue.getClearColor(),we=Ue.getClearAlpha(),He=Ce.r,We=Ce.g,ze=Ce.b;Ee?(g[0]=He,g[1]=We,g[2]=ze,g[3]=we,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=He,_[1]=We,_[2]=ze,_[3]=we,C.clearBufferiv(C.COLOR,0,_))}else G|=C.COLOR_BUFFER_BIT}O&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ue.dispose(),$.dispose(),Fe.dispose(),De.dispose(),$t.dispose(),Bt.dispose(),k.dispose(),Se.dispose(),$e.dispose(),Z.dispose(),he.dispose(),he.removeEventListener("sessionstart",Yn),he.removeEventListener("sessionend",fl),Xi.stop()};function _e(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=xt.autoReset,O=Ie.enabled,V=Ie.autoUpdate,G=Ie.needsUpdate,z=Ie.type;D(),xt.autoReset=M,Ie.enabled=O,Ie.autoUpdate=V,Ie.needsUpdate=G,Ie.type=z}function ce(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Q(M){const O=M.target;O.removeEventListener("dispose",Q),Le(O)}function Le(M){Ye(M),De.remove(M)}function Ye(M){const O=De.get(M).programs;O!==void 0&&(O.forEach(function(V){Z.releaseProgram(V)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,V,G,z,ue){O===null&&(O=Pe);const Ee=z.isMesh&&z.matrixWorld.determinant()<0,Ce=yh(M,O,V,G,z);me.setMaterial(G,Ee);let we=V.index,He=1;if(G.wireframe===!0){if(we=x.getWireframeAttribute(V),we===void 0)return;He=2}const We=V.drawRange,ze=V.attributes.position;let tt=We.start*He,mt=(We.start+We.count)*He;ue!==null&&(tt=Math.max(tt,ue.start*He),mt=Math.min(mt,(ue.start+ue.count)*He)),we!==null?(tt=Math.max(tt,0),mt=Math.min(mt,we.count)):ze!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,ze.count));const Ut=mt-tt;if(Ut<0||Ut===1/0)return;Se.setup(z,G,Ce,V,we);let wt,vt=be;if(we!==null&&(wt=A.get(we),vt=Ge,vt.setIndex(wt)),z.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*Yt()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(z.isLine){let Be=G.linewidth;Be===void 0&&(Be=1),me.setLineWidth(Be*Yt()),z.isLineSegments?vt.setMode(C.LINES):z.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else z.isPoints?vt.setMode(C.POINTS):z.isSprite&&vt.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Be=z._multiDrawStarts,Ct=z._multiDrawCounts,ut=z._multiDrawCount,Mn=we?A.get(we).bytesPerElement:1,hr=De.get(G).currentProgram.getUniforms();for(let yn=0;yn<ut;yn++)hr.setValue(C,"_gl_DrawID",yn),vt.render(Be[yn]/Mn,Ct[yn])}else if(z.isInstancedMesh)vt.renderInstances(tt,Ut,z.count);else if(V.isInstancedBufferGeometry){const Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,Be);vt.renderInstances(tt,Ut,Ct)}else vt.render(tt,Ut)};function Et(M,O,V){M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=vn,M.needsUpdate=!0,Lo(M,O,V),M.side=Fi,M.needsUpdate=!0,Lo(M,O,V),M.side=sn):Lo(M,O,V)}this.compile=function(M,O,V=null){V===null&&(V=M),h=Fe.get(V),h.init(O),b.push(h),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),M!==V&&M.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const G=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){const Ce=ue[Ee];Et(Ce,V,z),G.add(Ce)}else Et(ue,V,z),G.add(ue)}),h=b.pop(),G},this.compileAsync=function(M,O,V=null){const G=this.compile(M,O,V);return new Promise(z=>{function ue(){if(G.forEach(function(Ee){De.get(Ee).currentProgram.isReady()&&G.delete(Ee)}),G.size===0){z(M);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ft=null;function ri(M){ft&&ft(M)}function Yn(){Xi.stop()}function fl(){Xi.start()}const Xi=new bd;Xi.setAnimationLoop(ri),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(M){ft=M,he.setAnimationLoop(M),M===null?Xi.stop():Xi.start()},he.addEventListener("sessionstart",Yn),he.addEventListener("sessionend",fl),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,O,F),h=Fe.get(M,b.length),h.init(O),b.push(h),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),it.setFromProjectionMatrix(ne,Qn,O.reversedDepth),J=this.localClippingEnabled,ct=fe.init(this.clippingPlanes,J),m=$.get(M,w.length),m.init(),w.push(m),he.enabled===!0&&he.isPresenting===!0){const ue=y.xr.getDepthSensingMesh();ue!==null&&ks(ue,O,-1/0,y.sortObjects)}ks(M,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(N,ie),et=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,et&&Ue.addToRenderList(m,M),this.info.render.frame++,ct===!0&&fe.beginShadows();const V=h.state.shadowsArray;Ie.render(V,M,O),ct===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,z=m.transmissive;if(h.setupLights(),O.isArrayCamera){const ue=O.cameras;if(z.length>0)for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++){const we=ue[Ee];ml(G,z,M,we)}et&&Ue.render(M);for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++){const we=ue[Ee];pl(m,M,we,we.viewport)}}else z.length>0&&ml(G,z,M,O),et&&Ue.render(M),pl(m,M,O);F!==null&&T===0&&(je.updateMultisampleRenderTarget(F),je.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(y,M,O),Se.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],ct===!0&&fe.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ks(M,O,V,G){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)h.pushLight(M),M.castShadow&&h.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||it.intersectsSprite(M)){G&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ne);const Ee=k.update(M),Ce=M.material;Ce.visible&&m.push(M,Ee,Ce,V,Ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||it.intersectsObject(M))){const Ee=k.update(M),Ce=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){const we=Ee.groups;for(let He=0,We=we.length;He<We;He++){const ze=we[He],tt=Ce[ze.materialIndex];tt&&tt.visible&&m.push(M,Ee,tt,V,Ve.z,ze)}}else Ce.visible&&m.push(M,Ee,Ce,V,Ve.z,null)}}const ue=M.children;for(let Ee=0,Ce=ue.length;Ee<Ce;Ee++)ks(ue[Ee],O,V,G)}function pl(M,O,V,G){const z=M.opaque,ue=M.transmissive,Ee=M.transparent;h.setupLightsView(V),ct===!0&&fe.setGlobalState(y.clippingPlanes,V),G&&me.viewport(P.copy(G)),z.length>0&&Po(z,O,V),ue.length>0&&Po(ue,O,V),Ee.length>0&&Po(Ee,O,V),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ml(M,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[G.id]===void 0&&(h.state.transmissionRenderTarget[G.id]=new cr(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?wo:ni,minFilter:sr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ue=h.state.transmissionRenderTarget[G.id],Ee=G.viewport||P;ue.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);const Ce=y.getRenderTarget(),we=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(q),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),et&&Ue.render(V);const We=y.toneMapping;y.toneMapping=Li;const ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),h.setupLightsView(G),ct===!0&&fe.setGlobalState(y.clippingPlanes,G),Po(M,V,G),je.updateMultisampleRenderTarget(ue),je.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let mt=0,Ut=O.length;mt<Ut;mt++){const wt=O[mt],vt=wt.object,Be=wt.geometry,Ct=wt.material,ut=wt.group;if(Ct.side===sn&&vt.layers.test(G.layers)){const Mn=Ct.side;Ct.side=vn,Ct.needsUpdate=!0,gl(vt,V,G,Be,Ct,ut),Ct.side=Mn,Ct.needsUpdate=!0,tt=!0}}tt===!0&&(je.updateMultisampleRenderTarget(ue),je.updateRenderTargetMipmap(ue))}y.setRenderTarget(Ce,we,He),y.setClearColor(q,K),ze!==void 0&&(G.viewport=ze),y.toneMapping=We}function Po(M,O,V){const G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ue=M.length;z<ue;z++){const Ee=M[z],Ce=Ee.object,we=Ee.geometry,He=Ee.group;let We=Ee.material;We.allowOverride===!0&&G!==null&&(We=G),Ce.layers.test(V.layers)&&gl(Ce,O,V,we,We,He)}}function gl(M,O,V,G,z,ue){M.onBeforeRender(y,O,V,G,z,ue),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(y,O,V,G,M,ue),z.transparent===!0&&z.side===sn&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,y.renderBufferDirect(V,O,G,z,M,ue),z.side=Fi,z.needsUpdate=!0,y.renderBufferDirect(V,O,G,z,M,ue),z.side=sn):y.renderBufferDirect(V,O,G,z,M,ue),M.onAfterRender(y,O,V,G,z,ue)}function Lo(M,O,V){O.isScene!==!0&&(O=Pe);const G=De.get(M),z=h.state.lights,ue=h.state.shadowsArray,Ee=z.state.version,Ce=Z.getParameters(M,z.state,ue,O,V),we=Z.getProgramCacheKey(Ce);let He=G.programs;G.environment=M.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(M.isMeshStandardMaterial?Bt:$t).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",Q),He=new Map,G.programs=He);let We=He.get(we);if(We!==void 0){if(G.currentProgram===We&&G.lightsStateVersion===Ee)return xl(M,Ce),We}else Ce.uniforms=Z.getUniforms(M),M.onBeforeCompile(Ce,y),We=Z.acquireProgram(Ce,we),He.set(we,We),G.uniforms=Ce.uniforms;const ze=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ze.clippingPlanes=fe.uniform),xl(M,Ce),G.needsLights=Eh(M),G.lightsStateVersion=Ee,G.needsLights&&(ze.ambientLightColor.value=z.state.ambient,ze.lightProbe.value=z.state.probe,ze.directionalLights.value=z.state.directional,ze.directionalLightShadows.value=z.state.directionalShadow,ze.spotLights.value=z.state.spot,ze.spotLightShadows.value=z.state.spotShadow,ze.rectAreaLights.value=z.state.rectArea,ze.ltc_1.value=z.state.rectAreaLTC1,ze.ltc_2.value=z.state.rectAreaLTC2,ze.pointLights.value=z.state.point,ze.pointLightShadows.value=z.state.pointShadow,ze.hemisphereLights.value=z.state.hemi,ze.directionalShadowMap.value=z.state.directionalShadowMap,ze.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ze.spotShadowMap.value=z.state.spotShadowMap,ze.spotLightMatrix.value=z.state.spotLightMatrix,ze.spotLightMap.value=z.state.spotLightMap,ze.pointShadowMap.value=z.state.pointShadowMap,ze.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=We,G.uniformsList=null,We}function _l(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=ls.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function xl(M,O){const V=De.get(M);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function yh(M,O,V,G,z){O.isScene!==!0&&(O=Pe),je.resetTextureUnits();const ue=O.fog,Ee=G.isMeshStandardMaterial?O.environment:null,Ce=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Hr,we=(G.isMeshStandardMaterial?Bt:$t).get(G.envMap||Ee),He=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ze=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,mt=!!V.morphAttributes.color;let Ut=Li;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ut=y.toneMapping);const wt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=wt!==void 0?wt.length:0,Be=De.get(G),Ct=h.state.lights;if(ct===!0&&(J===!0||M!==v)){const cn=M===v&&G.id===S;fe.setState(G,M,cn)}let ut=!1;G.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ct.state.version||Be.outputColorSpace!==Ce||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==we||G.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==We||Be.morphTargets!==ze||Be.morphNormals!==tt||Be.morphColors!==mt||Be.toneMapping!==Ut||Be.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,Be.__version=G.version);let Mn=Be.currentProgram;ut===!0&&(Mn=Lo(G,O,z));let hr=!1,yn=!1,Qr=!1;const Pt=Mn.getUniforms(),An=Be.uniforms;if(me.useProgram(Mn.program)&&(hr=!0,yn=!0,Qr=!0),G.id!==S&&(S=G.id,yn=!0),hr||v!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Pt.setValue(C,"projectionMatrix",M.projectionMatrix),Pt.setValue(C,"viewMatrix",M.matrixWorldInverse);const pn=Pt.map.cameraPosition;pn!==void 0&&pn.setValue(C,Ae.setFromMatrixPosition(M.matrixWorld)),Y.logarithmicDepthBuffer&&Pt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Pt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,yn=!0,Qr=!0)}if(z.isSkinnedMesh){Pt.setOptional(C,z,"bindMatrix"),Pt.setOptional(C,z,"bindMatrixInverse");const cn=z.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Pt.setValue(C,"boneTexture",cn.boneTexture,je))}z.isBatchedMesh&&(Pt.setOptional(C,z,"batchingTexture"),Pt.setValue(C,"batchingTexture",z._matricesTexture,je),Pt.setOptional(C,z,"batchingIdTexture"),Pt.setValue(C,"batchingIdTexture",z._indirectTexture,je),Pt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&Pt.setValue(C,"batchingColorTexture",z._colorsTexture,je));const Rn=V.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&de.update(z,V,Mn),(yn||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Pt.setValue(C,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(An.envMap.value=we,An.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),yn&&(Pt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&Sh(An,Qr),ue&&G.fog===!0&&re.refreshFogUniforms(An,ue),re.refreshMaterialUniforms(An,G,W,oe,h.state.transmissionRenderTarget[M.id]),ls.upload(C,_l(Be),An,je)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ls.upload(C,_l(Be),An,je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Pt.setValue(C,"center",z.center),Pt.setValue(C,"modelViewMatrix",z.modelViewMatrix),Pt.setValue(C,"normalMatrix",z.normalMatrix),Pt.setValue(C,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const cn=G.uniformsGroups;for(let pn=0,Hs=cn.length;pn<Hs;pn++){const qi=cn[pn];$e.update(qi,Mn),$e.bind(qi,Mn)}}return Mn}function Sh(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Eh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,O,V){const G=De.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=O,De.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){const V=De.get(M);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const bh=C.createFramebuffer();this.setRenderTarget=function(M,O=0,V=0){F=M,E=O,T=V;let G=!0,z=null,ue=!1,Ee=!1;if(M){const we=De.get(M);if(we.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(we.__webglFramebuffer===void 0)je.setupRenderTarget(M);else if(we.__hasExternalTextures)je.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ze=M.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&De.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(M)}}const He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ee=!0);const We=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(We[O])?z=We[O][V]:z=We[O],ue=!0):M.samples>0&&je.useMultisampledRTT(M)===!1?z=De.get(M).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[V]:z=We,P.copy(M.viewport),B.copy(M.scissor),H=M.scissorTest}else P.copy(pe).multiplyScalar(W).floor(),B.copy(Oe).multiplyScalar(W).floor(),H=Ze;if(V!==0&&(z=bh),me.bindFramebuffer(C.FRAMEBUFFER,z)&&G&&me.drawBuffers(M,z),me.viewport(P),me.scissor(B),me.setScissorTest(H),ue){const we=De.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,V)}else if(Ee){const we=O;for(let He=0;He<M.textures.length;He++){const We=De.get(M.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,We.__webglTexture,V,we)}}else if(M!==null&&V!==0){const we=De.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(M,O,V,G,z,ue,Ee,Ce=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){me.bindFramebuffer(C.FRAMEBUFFER,we);try{const He=M.textures[Ce],We=He.format,ze=He.type;if(!Y.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-G&&V>=0&&V<=M.height-z&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(O,V,G,z,Ne.convert(We),Ne.convert(ze),ue))}finally{const He=F!==null?De.get(F).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,O,V,G,z,ue,Ee,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we)if(O>=0&&O<=M.width-G&&V>=0&&V<=M.height-z){me.bindFramebuffer(C.FRAMEBUFFER,we);const He=M.textures[Ce],We=He.format,ze=He.type;if(!Y.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(O,V,G,z,Ne.convert(We),Ne.convert(ze),0);const mt=F!==null?De.get(F).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,mt);const Ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Lf(C,Ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(tt),C.deleteSync(Ut),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,V=0){const G=Math.pow(2,-V),z=Math.floor(M.image.width*G),ue=Math.floor(M.image.height*G),Ee=O!==null?O.x:0,Ce=O!==null?O.y:0;je.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,Ee,Ce,z,ue),me.unbindTexture()};const wh=C.createFramebuffer(),Th=C.createFramebuffer();this.copyTextureToTexture=function(M,O,V=null,G=null,z=0,ue=null){ue===null&&(z!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=z,z=0):ue=0);let Ee,Ce,we,He,We,ze,tt,mt,Ut;const wt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(V!==null)Ee=V.max.x-V.min.x,Ce=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,He=V.min.x,We=V.min.y,ze=V.isBox3?V.min.z:0;else{const Rn=Math.pow(2,-z);Ee=Math.floor(wt.width*Rn),Ce=Math.floor(wt.height*Rn),M.isDataArrayTexture?we=wt.depth:M.isData3DTexture?we=Math.floor(wt.depth*Rn):we=1,He=0,We=0,ze=0}G!==null?(tt=G.x,mt=G.y,Ut=G.z):(tt=0,mt=0,Ut=0);const vt=Ne.convert(O.format),Be=Ne.convert(O.type);let Ct;O.isData3DTexture?(je.setTexture3D(O,0),Ct=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),Ct=C.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const ut=C.getParameter(C.UNPACK_ROW_LENGTH),Mn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hr=C.getParameter(C.UNPACK_SKIP_PIXELS),yn=C.getParameter(C.UNPACK_SKIP_ROWS),Qr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const Pt=M.isDataArrayTexture||M.isData3DTexture,An=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){const Rn=De.get(M),cn=De.get(O),pn=De.get(Rn.__renderTarget),Hs=De.get(cn.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,pn.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let qi=0;qi<we;qi++)Pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(M).__webglTexture,z,ze+qi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(O).__webglTexture,ue,Ut+qi)),C.blitFramebuffer(He,We,Ee,Ce,tt,mt,Ee,Ce,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||De.has(M)){const Rn=De.get(M),cn=De.get(O);me.bindFramebuffer(C.READ_FRAMEBUFFER,wh),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Th);for(let pn=0;pn<we;pn++)Pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,z,ze+pn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,z),An?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,cn.__webglTexture,ue,Ut+pn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,cn.__webglTexture,ue),z!==0?C.blitFramebuffer(He,We,Ee,Ce,tt,mt,Ee,Ce,C.COLOR_BUFFER_BIT,C.NEAREST):An?C.copyTexSubImage3D(Ct,ue,tt,mt,Ut+pn,He,We,Ee,Ce):C.copyTexSubImage2D(Ct,ue,tt,mt,He,We,Ee,Ce);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else An?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Ct,ue,tt,mt,Ut,Ee,Ce,we,vt,Be,wt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,ue,tt,mt,Ut,Ee,Ce,we,vt,wt.data):C.texSubImage3D(Ct,ue,tt,mt,Ut,Ee,Ce,we,vt,Be,wt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,tt,mt,Ee,Ce,vt,Be,wt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,tt,mt,wt.width,wt.height,vt,wt.data):C.texSubImage2D(C.TEXTURE_2D,ue,tt,mt,Ee,Ce,vt,Be,wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hr),C.pixelStorei(C.UNPACK_SKIP_ROWS,yn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Qr),ue===0&&O.generateMipmaps&&C.generateMipmap(Ct),me.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?je.setTextureCube(M,0):M.isData3DTexture?je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?je.setTexture2DArray(M,0):je.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){E=0,T=0,F=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function ex(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),o={},s={},a=n[0].morphTargetsRelative,c=new tn;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=Eu(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][f]);const g=Eu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Eu(n){let e,t,i,r=-1,o=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const s=new e(o),a=new Gn(s,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else s.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const va=new Map;function U(n){const e=n.join("-");return va.has(e)||va.set(e,new ke({color:n[0],metalness:n[1],roughness:n[2]})),va.get(e)}const ht=[2436149,.92,.3],st=[1316893,.88,.34],Xe=[8226189,.85,.28],Hn=[9067051,.12,.62],Ii=[5978652,.1,.68],Qt=[2764339,.18,.72],Tt=[13211183,.95,.26],ei=[12597803,.4,.5],bu=[7328767,.6,.15],Ma=[15782579,.05,.85],ya=new Map;function hn(n){return ya.has(n)||ya.set(n,new Dt({color:n})),ya.get(n)}function j(n,e,t,i){const r=new le(new Rt(...e),t);return r.position.set(...i),n.add(r),r}function ye(n,e,t,i,r,o,s="z"){const a=new le(new bt(e,t,i,12),r);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...o),n.add(a),a}function Kr(n,e,t,i,r=1){const o=new le(new yt(e,10,8),t);return o.position.set(...i),o.scale.z=r,n.add(o),o}function Wn(n,e,t){const i=new le(new yt(.008,6,5),hn(e));return i.position.set(...t),n.add(i),i}function gi(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function ur(n,e){const t=new le(new yt(.085,8,6),new Dt({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function dr(n,e,t,i){const r=new le(new Rt(.02,.02,.02),hn(16769658));r.position.set(e,t,i),r.visible=!1,n.add(r),n.userData.eject=r}function tx(n,e,t,i=8191851){const r=j(n,[.014,.024,.018],U(st),[0,.085,e]);Wn(r,i,[0,.013,0]),j(n,[.055,.018,.02],U(st),[0,.082,t]),Wn(n,16733525,[.014,.095,t+.006]),Wn(n,16733525,[-.014,.095,t+.006])}function Us(n,e,t=0,i=.03){const r=j(n,[.05,.19,.075],e,[t,-.115,i]);r.rotation.x=.22,j(n,[.052,.1,.02],U(Tt),[t,-.075,i+.038]).rotation.x=.22,j(n,[.052,.06,.015],U(Tt),[t,-.175,i-.03]).rotation.x=.22,j(n,[.038,.02,.09],U(st),[t,-.215,i+.005]);for(const o of[-.05,-.02,.01,.04])j(n,[.056,.012,.01],U(st),[t,-.13+o*.6,i+.005+o*.35]).rotation.x=.22;return j(n,[.014,.045,.016],U(Xe),[t,-.045,i-.055]),j(n,[.02,.065,.008],U(Xe),[t,-.05,i-.085]),j(n,[.02,.026,.03],U(Xe),[t,-.012,i-.075]),r}function nx(){const n=new Me,e=new Me;j(e,[.042,.055,.3],U(Qt),[0,-.01,-.02]),j(e,[.036,.02,.34],U(st),[0,.042,-.03]),Us(n,U(Qt)),dr(e,.03,.055,.05);const t=new Me;j(t,[.05,.055,.36],U(ht),[0,.068,-.04]),ye(t,.016,.016,.05,U(st),[0,.062,-.24]);const i=ye(t,.011,.011,.04,hn(657930),[0,.062,-.252]);i.rotation.x=0;for(let o=0;o<5;o+=1)j(t,[.056,.04,.006],U(st),[0,.068,.1+o*.016]);tx(t,-.2,.09),gi(e,"slide",t);const r=new Me;j(r,[.034,.16,.06],U(Xe),[0,-.12,.045]),j(r,[.04,.016,.07],U(Tt),[0,-.205,.05]);for(const o of[.02,-.01,-.04])j(r,[.038,.012,.02],hn(2236962),[0,o,.045]);return gi(n,"magazine",r),n.add(e),ur(n,-.29),n}function ix(){const n=new Me,e=new Me;j(e,[.04,.055,.16],U(ht),[0,.05,-.02]),j(e,[.03,.03,.14],U(Xe),[0,.09,-.01]),ye(e,.018,.018,.34,U(Xe),[0,.075,-.26]),ye(e,.02,.02,.3,U(ht),[0,.098,-.24]),j(e,[.012,.026,.016],U(st),[0,.128,-.4]),Wn(e,16733525,[0,.143,-.4]),j(e,[.045,.014,.03],U(Tt),[0,.02,-.24]),ye(e,.008,.008,.12,U(Xe),[0,.028,-.22]),j(e,[.014,.05,.014],U(Xe),[0,0,0]),dr(e,.028,.06,.03);const t=new Me,i=ye(t,.05,.05,.1,U(st),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let o=0;o<6;o+=1){const s=o/6*Math.PI*2,a=ye(t,.016,.016,.104,hn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const c=j(t,[.104,.008,.012],U(Tt),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);c.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const r=j(e,[.012,.05,.02],U(Xe),[0,.105,.04]);return r.rotation.x=-.3,Us(n,U(Ii),0,.05),n.add(e),ur(n,-.46),n}function wu(n=!1){const e=new Me,t=n?-1:1;j(e,[.038,.05,.26],U(Qt),[0,-.01,-.02]);const i=new Me;j(i,[.046,.048,.3],U(ht),[0,.055,-.04]),ye(i,.014,.014,.05,U(st),[0,.05,-.2]);for(let o=0;o<4;o+=1)j(i,[.052,.034,.005],U(st),[0,.055,.08+o*.014]);j(i,[.012,.02,.014],U(st),[0,.082,-.17]),Wn(i,8191851,[0,.095,-.17]),j(i,[.05,.014,.016],U(st),[0,.078,.08]),Wn(i,16733525,[t*.012,.088,.086]),gi(e,"slide",i),Us(e,U(Qt)),dr(e,t*.026,.045,.04);const r=new Me;return j(r,[.03,.13,.05],U(Xe),[0,-.1,.04]),j(r,[.036,.014,.06],U(Tt),[0,-.17,.042]),gi(e,"magazine",r),ur(e,-.24),e}function rx(){const n=new Me,e=wu(!1);e.position.set(.06,0,0);const t=wu(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function ox(){const n=new Me,e=new Me;j(e,[.05,.075,.42],U(ht),[0,.02,-.08]),j(e,[.054,.02,.2],U(st),[0,.07,-.04]);for(const p of[-.028,.028])for(const g of[-.22,-.08,.06])Kr(e,.006,U(Xe),[p,.02,g]);const t=j(e,[.056,.012,.06],U(Xe),[0,.045,.04]);t.rotation.z=.15,j(e,[.012,.03,.03],U(Xe),[.028,.045,-.12]),gi(e,"bolt",(()=>{const p=new Me;return j(p,[.058,.018,.1],U(Xe),[0,.075,-.02]),j(p,[.06,.012,.03],U(st),[0,.075,.045]),p})()),n.add(e);const i=new Me;j(i,[.045,.09,.3],U(Ii),[0,-.005,.32]),j(i,[.05,.1,.03],U(Tt),[0,-.005,.48]),j(i,[.048,.05,.1],U(Ii),[0,.035,.17]),n.add(i);const r=new Me;j(r,[.05,.05,.2],U(Hn),[0,-.005,-.36]),j(r,[.052,.02,.2],U(Hn),[0,.045,-.36]),ye(r,.014,.014,.22,U(ht),[0,.075,-.36]),n.add(r),ye(n,.013,.013,.3,U(st),[0,.05,-.62]);for(let p=0;p<4;p+=1)ye(n,.0135,.0135,.28,U(Xe),[.009*Math.cos(p*1.57),.05+.006*Math.sin(p*1.57),-.61]);const o=ye(n,.02,.016,.06,U(ht),[0,.05,-.78]);o.rotation.y=.12,j(n,[.05,.02,.012],U(ht),[0,.062,-.74]);const s=new Me;j(s,[.014,.045,.012],U(ht),[0,.1,-.72]),j(s,[.045,.01,.012],U(ht),[0,.115,-.72]),Wn(s,16733525,[0,.126,-.716]),j(s,[.014,.03,.012],U(ht),[0,.095,-.72]),n.add(s);const a=j(n,[.036,.014,.03],U(st),[0,.09,.02]);a.rotation.z=.05;const c=new Me,l=j(c,[.042,.09,.075],U(Tt),[0,-.08,-.1]);l.rotation.x=.12;const u=j(c,[.042,.09,.07],U(Tt),[0,-.155,-.125]);u.rotation.x=.34;const d=j(c,[.042,.07,.062],U(Tt),[0,-.215,-.165]);d.rotation.x=.58;for(let p=0;p<4;p+=1){const g=j(c,[.046,.012,.01],U(st),[0,-.05-p*.045,-.095-p*.022]);g.rotation.x=.2+p*.12}j(c,[.048,.014,.07],U(Xe),[0,-.25,-.185]).rotation.x=.6,gi(n,"magazine",c);const f=j(n,[.042,.13,.06],U(Hn),[0,-.1,.1]);return f.rotation.x=.3,dr(n,.032,.05,-.02),ur(n,-.84),n}function sx(){const n=new Me,e=new Me;j(e,[.05,.08,.3],U(ht),[0,.015,-.02]),j(e,[.054,.024,.1],U(st),[0,.06,.02]),j(e,[.03,.024,.14],U(Xe),[.032,.03,-.02]),n.add(e),ye(n,.024,.024,.62,U(st),[0,.055,-.45]),ye(n,.017,.017,.5,U(Xe),[0,-.005,-.42]),ye(n,.02,.02,.05,U(ht),[0,.055,-.77]),ye(n,.009,.009,.03,hn(592137),[0,.055,-.78]),j(n,[.014,.028,.014],U(ht),[0,.09,-.74]),Wn(n,8191851,[0,.107,-.74]);const t=new Me;j(t,[.045,.085,.3],U(Hn),[0,-.01,.26]),j(t,[.05,.095,.025],U(st),[0,-.01,.42]),j(t,[.048,.04,.14],U(Hn),[0,.03,.13]);for(const s of[-.01,.01])j(t,[.052,.006,.22],U(Ii),[0,-.01+s,.26]);n.add(t);const i=new Me,r=ye(i,.034,.034,.2,U(Ii),[0,-.005,-.34],"y");r.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=ye(i,.036,.036,.014,U(Hn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}j(i,[.06,.02,.04],U(Ii),[0,-.02,-.26]),gi(n,"slide",i);const o=new Me;j(o,[.014,.02,.2],U(st),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=ye(o,.011,.011,.05,U(ei),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,ye(o,.0115,.0115,.014,U(Tt),[.035,.02,.076-s*.056])}return n.add(o),Us(n,U(Hn),0,.09),dr(n,.032,.06,0),ur(n,-.8),n}function ax(){const n=new Me,e=new Me;j(e,[.045,.07,.4],U(Qt),[0,.015,-.04]),j(e,[.05,.018,.28],U(st),[0,.062,-.04]);for(const l of[-4,-2,0,2,4])j(e,[.014,.01,.024],U(st),[0,.075,l*.03]);j(e,[.014,.05,.1],U(Qt),[0,.05,.1]),gi(e,"bolt",(()=>{const l=new Me;return Kr(l,.016,U(Xe),[.042,.03,.06]),ye(l,.008,.008,.07,U(Xe),[.03,.03,.02],"x"),l})()),n.add(e),ye(n,.017,.019,.72,U(st),[0,.045,-.58]);for(let l=0;l<4;l+=1){const u=l*1.57;ye(n,.018,.018,.6,U(ht),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}ye(n,.022,.017,.07,U(ht),[0,.045,-.94]),ye(n,.008,.008,.03,hn(592137),[0,.045,-.955]),j(n,[.012,.024,.01],U(ht),[0,.078,-.9]),Wn(n,8191851,[0,.093,-.9]);const t=new Me;ye(t,.032,.032,.26,U(st),[0,.13,-.1],"y"),ye(t,.045,.034,.08,U(ht),[0,.13,-.26],"y"),ye(t,.034,.042,.05,U(ht),[0,.13,.06],"y"),ye(t,.038,.038,.006,U(bu),[0,.13,.088],"y"),ye(t,.04,.04,.005,U(bu),[0,.13,-.298],"y"),ye(t,.018,.018,.09,U(st),[0,.105,-.08],"y"),ye(t,.018,.018,.09,U(st),[0,.105,-.2],"y"),ye(t,.02,.02,.03,U(Xe),[.034,.13,-.02],"x"),ye(t,.016,.016,.024,U(Xe),[0,.164,-.05],"y"),ye(t,.016,.016,.024,U(Xe),[0,.164,-.13],"y"),ye(t,.016,.016,.024,U(Xe),[.032,.155,-.09],"x"),n.add(t);const i=new Me;j(i,[.042,.08,.34],U(Qt),[0,-.01,.3]),j(i,[.048,.09,.025],U(st),[0,-.01,.48]),j(i,[.03,.05,.12],U(Qt),[0,.045,.2]),j(i,[.036,.026,.1],U(st),[0,.062,.2]);for(const l of[-.02,0,.02])j(i,[.04,.006,.09],U(Qt),[0,.072+l,.2]);n.add(i);const r=new Me,o=j(r,[.012,.14,.012],U(st),[-.03,-.03,-.85]);o.rotation.z=1.35;const s=j(r,[.012,.14,.012],U(st),[.03,-.03,-.85]);s.rotation.z=-1.35,j(r,[.02,.02,.03],U(Xe),[0,.005,-.85]),n.add(r);const a=new Me;j(a,[.035,.11,.07],U(st),[0,-.07,-.05]),j(a,[.04,.012,.075],U(Xe),[0,-.13,-.05]);for(const l of[0,-.03,-.06])j(a,[.037,.01,.02],hn(1710618),[0,l-.02,-.05]);gi(n,"magazine",a);const c=j(n,[.038,.12,.055],U(Qt),[0,-.09,.09]);return c.rotation.x=.28,dr(n,.03,.055,.02),ur(n,-1),n}function cx(){const n=new Me,e=new Me;j(e,[.14,.17,.5],U(Qt),[0,.01,-.05]),j(e,[.15,.03,.3],U(ht),[0,.11,-.05]),j(e,[.16,.02,.22],U(ht),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])j(e,[.16,.014,.024],hn(16742195),[0,.055,a]),j(e,[.16,.014,.024],hn(16742195),[0,-.06,a]);n.add(e);const t=new Me;ye(t,.035,.04,.1,U(Xe),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const c=a/6*Math.PI*2;ye(t,.017,.017,.5,U(st),[.045*Math.cos(c),.01+.045*Math.sin(c),-.58],"y"),ye(t,.019,.019,.03,U(Tt),[.045*Math.cos(c),.01+.045*Math.sin(c),-.82],"y")}for(const a of[-.42,-.56,-.7]){const c=ye(t,.075,.075,.02,U(Xe),[0,.01,a],"y");for(let l=0;l<6;l+=1){const u=l/6*Math.PI*2;ye(t,.019,.019,.024,hn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}c.rotation.z=Math.PI/2}const i=ye(t,.085,.085,.025,U(Tt),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const c=ye(n,.008,.008,.03,U(Tt),[.085,-.02-a*.038,-.14+a%2*.01],"z"),l=ye(n,.011,.011,.05,U(Tt),[.085,-.002-a*.038,-.11+a%2*.01],"z");c.visible=!0,l.visible=!0}j(n,[.016,.2,.02],U(Xe),[.1,-.13,-.11]);const r=j(n,[.05,.02,.16],U(ht),[0,.14,.08]);r.rotation.x=-.15;const o=j(n,[.05,.02,.16],U(ht),[0,.08,.24]);o.rotation.x=.5;const s=j(n,[.05,.14,.06],U(Qt),[0,-.13,.12]);return s.rotation.x=.3,j(n,[.06,.03,.14],U(Xe),[0,-.04,.2]),j(n,[.05,.05,.05],U(Xe),[0,-.05,-.3]),dr(n,.09,.04,-.02),ur(n,-.88),n}function lx(){const n=new Me,e=j(n,[.22,.24,.36],U(Ma),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])j(n,[.245,.045,.385],U(ei),[0,t,-.015]);j(n,[.2,.06,.1],U(Ma),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])j(n,[.05,.05,.14],U(Ma),[t,.14,.06]).rotation.x=.5;return j(n,[.19,.1,.28],U(ei),[0,-.14,.08]),n}function ux(){const n=new Me;ye(n,.028,.032,.34,U(Ii),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])ye(n,.036,.036,.028,U(Qt),[0,-.14+e*.4,.22-e*.36],"z");return ye(n,.032,.05,.1,U(Hn),[0,.02,-.02],"z"),ye(n,.05,.075,.42,U(Hn),[0,.18,-.28],"z"),ye(n,.075,.08,.18,U(Hn),[0,.4,-.56],"z"),ye(n,.08,.06,.05,U(Hn),[0,.5,-.67],"z"),ye(n,.062,.062,.014,U(Tt),[0,.53,-.7],"z"),j(n,[.016,.05,.016],U(Tt),[0,.51,-.7]),n}function dx(){const n=new Me;ye(n,.03,.03,.5,U(Xe),[0,-.1,.16],"z"),ye(n,.034,.034,.06,U(Xe),[0,-.02,-.06],"z");const e=ye(n,.034,.034,.09,U(Xe),[0,.04,-.11],"x");e.rotation.z=.35,ye(n,.034,.034,.24,U(Xe),[0,.14,-.18],"z"),ye(n,.042,.042,.045,U(ht),[0,.23,-.28],"z"),ye(n,.038,.038,.045,U(Xe),[0,-.28,.3],"z");const t=ye(n,.03,.03,.05,U(ei),[.04,0,-.06],"x");t.rotation.z=1.1,Kr(n,.026,U(ei),[.07,.03,-.06]);for(const i of[-.19,-.16])ye(n,.032,.032,.016,U(ht),[0,.14,-.2+i*.4],"z");return ye(n,.036,.036,.02,U(ht),[0,-.3,.31],"z"),n}function hx(){const n=new Me;j(n,[.4,.035,.36],U(Xe),[0,.02,0]);for(const i of[-.1,0,.1])j(n,[.42,.01,.03],U(ht),[0,.045,i]);j(n,[.4,.3,.03],U(Xe),[0,.19,-.18]),j(n,[.36,.02,.035],U(ht),[0,.28,-.18]);for(const i of[-.17,.17])for(const r of[-.15,.15]){const o=j(n,[.03,.34,.03],U(ht),[i,-.15,r]);o.rotation.x=r>0?.08:-.08}const e=j(n,[.37,.02,.02],U(Xe),[0,-.3,0]);e.rotation.z=.18;const t=j(n,[.37,.02,.02],U(Xe),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])j(n,[.34,.02,.02],U(Xe),[0,-.3,i]);j(n,[.02,.02,.4],U(Xe),[-.17,-.3,0]),j(n,[.02,.02,.4],U(Xe),[.17,-.3,0]);for(const i of[-.15,0,.15])Kr(n,.02,U(ei),[i,.36,-.19]);return n}function fx(){const n=new Me;ye(n,.115,.13,.5,U(ei),[0,.02,-.02],"y"),ye(n,.13,.115,.06,U(ei),[0,-.23,-.02],"y"),ye(n,.06,.11,.05,U(ei),[0,.29,-.02],"y"),j(n,[.02,.02,.02],U(Tt),[0,.02,-.02]);const e=ye(n,.035,.035,.02,U(Tt),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=j(n,[.012,.024,.006],hn(8191851),[.078,.33,-.02]);t.rotation.z=.6,ye(n,.012,.012,.07,U(Xe),[.04,.3,-.02],"x"),j(n,[.11,.016,.05],U(Xe),[0,.36,-.02]),j(n,[.05,.02,.06],U(ht),[0,.37,.045]);const i=ye(n,.007,.007,.08,U(Tt),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,Kr(n,.016,U(ei),[.08,.4,.02]);const r=ye(n,.011,.011,.28,U(Qt),[.06,.22,.06],"z");r.rotation.x=-.7,r.rotation.y=.4,ye(n,.013,.013,.07,U(Qt),[.09,.16,-.12],"z"),ye(n,.024,.016,.05,U(Qt),[.09,.15,-.16],"z");for(const o of[-.1,.02,.14])ye(n,.132,.132,.05,hn(16117990),[0,o,-.02],"y");return n}function px(){const n=new Me;ye(n,.026,.032,.56,U(Ii),[0,-.06,.14],"z"),ye(n,.033,.033,.05,U(Tt),[0,-.28,.3],"z"),ye(n,.033,.033,.05,U(Tt),[0,.16,0],"z");for(const t of[.04,.12,.2])ye(n,.034,.034,.024,U(Qt),[0,-.24+t*.5,.26-t*.32],"z");const e=j(n,[.1,.12,.24],U(Tt),[0,.22,-.05]);return j(e,[.104,.03,.244],U(ht),[0,0,0]),j(e,[.13,.13,.05],U(ht),[0,0,-.11]),Kr(e,.055,U(Tt),[0,0,.11]),j(e,[.12,.012,.02],hn(16773808),[0,.035,-.02]),j(e,[.12,.012,.02],hn(16773808),[0,-.035,-.02]),Wn(e,16773808,[0,0,.12]),Wn(e,16733525,[0,0,-.14]),n}const Ns=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:nx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:ix},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:rx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:ox},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:sx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:ax},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:cx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:lx},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:ux},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:dx},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:hx},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:fx},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:px}],en=Object.fromEntries(Ns.map(n=>[n.id,n]));function ts(n,e){const t=new Me,i=new le(new Rt(.72,.13,.08),new ke({color:n,metalness:.25,roughness:.5}));t.add(i);const r=new le(new Rt(.2,.2,.045),new ke({color:e,metalness:.72,roughness:.25}));return t.add(r),t}function mx(){const n=new Me,e=new le(new bt(.11,.11,.16,14),new ke({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new le(new ii(.115,.02,8,16),new ke({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function gx(){const n=new Me,e=new le(new bt(.075,.075,.3,14),new ke({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new le(new bt(.078,.078,.12,14),new ke({color:16769611,roughness:.5}));n.add(t);const i=new le(new ii(.03,.012,6,10),new ke({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function _x(){const n=new Me,e=new le(new Rt(.3,.22,.14),new ke({color:15922423,roughness:.5}));n.add(e);const t=new ke({color:14826299,roughness:.4}),i=new le(new Rt(.06,.16,.02),t);i.position.z=.075,n.add(i);const r=new le(new Rt(.16,.06,.02),t);return r.position.z=.075,n.add(r),n}function xx(){const n=new Me,e=new le(new bt(.075,.075,.42,12),new ke({color:12859180,roughness:.55}));n.add(e);const t=new le(new bt(.05,.05,.08,10),new ke({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new le(new bt(.016,.016,.16,8),new ke({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const r=new le(new bt(.082,.082,.06,12),new ke({color:15325373,roughness:.6}));return r.position.y=-.05,n.add(r),n}function vx(){const n=new Me,e=new le(new yt(.085,14,12),new ke({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const o of[-.03,0,.03]){const s=new le(new ii(.082,.008,6,18),new ke({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=o,n.add(s)}const t=new le(new Rt(.03,.09,.02),new ke({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new le(new ii(.028,.007,6,12),new ke({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const r=new le(new bt(.016,.016,.07,8),new ke({color:7171956,metalness:.6,roughness:.35}));return r.position.y=.11,n.add(r),n}function Mx(){const n=new Me,e=new le(new bt(.06,.075,.24,12),new ke({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new le(new bt(.055,.07,.15,12),new ke({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new le(new bt(.028,.045,.1,10),new ke({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const r=new le(new yt(.045,8,6),new ke({color:14205584,roughness:.95}));r.position.y=.23,n.add(r);const o=new le(new Ds(.025,.09,8),new Dt({color:16753981}));o.position.set(.01,.31,0),o.rotation.z=.2,n.add(o);for(const s of[-.06,.02]){const a=new le(new bt(.062,.062,.02,12),new ke({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function yx(){const n=new Me,e=new le(new Rt(.22,.1,.14),new ke({color:14209981,roughness:.7}));n.add(e);const t=new le(new Rt(.224,.034,.144),new ke({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new le(new Rt(.05,.05,.05),new ke({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const r=new le(new yt(.012,8,6),new Dt({color:16723245}));r.position.set(.08,.1,0),n.add(r);const o=new le(new bt(.004,.004,.1,6),new ke({color:10134187,metalness:.7,roughness:.35}));return o.position.set(-.08,.09,0),o.rotation.z=-.25,n.add(o),n}function Sx(){const n=new Me,e=new le(new Rt(.36,.4,.12),new ke({color:3955263,roughness:.6}));n.add(e);const t=new le(new Rt(.22,.07,.13),new ke({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new le(new Rt(.12,.12,.02),new ke({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Bi=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>ts(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>ts(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>ts(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>ts(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:mx},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:gx},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:_x},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:vx},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:xx},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:Mx},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:yx},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:Sx}],In=Object.fromEntries(Bi.map(n=>[n.id,n]));let rr=null,Ln=!1,ns=null,jn=null,po=1,Ai=null,Lr=1;function Vc(n){return(!jn||jn.context!==n)&&(jn=n.createGain(),jn.gain.value=Ln?0:po,jn.connect(n.destination)),jn}function Ex(n){const e=Vc(n);return(!Ai||Ai.context!==n)&&(Ai=n.createGain(),Ai.gain.value=Ln?0:Lr,Ai.connect(e)),Ai}function bx(n){return Lr=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Lr)&&(Lr=1),Ai&&(Ai.gain.value=Ln?0:Lr),Lr}function Ao(){if(typeof window>"u")return null;if(!rr){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;rr=new n}return rr.state==="suspended"&&rr.resume(),rr}function Cd(n){if(!ns){ns=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=ns.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return ns}function Mt({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:r=null,delay:o=0,q:s=1}={}){const a=Ao();if(!a||Ln)return;const c=a.currentTime+o,l=a.createBufferSource();l.buffer=Cd(a),l.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,c),r!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,r),c+n);const d=a.createGain();d.gain.setValueAtTime(e,c),d.gain.exponentialRampToValueAtTime(8e-4,c+n),l.connect(u).connect(d).connect(Vc(a)),l.start(c),l.stop(c+n+.02)}function _t({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:r=.2,delay:o=0}={}){const s=Ao();if(!s||Ln)return;const a=s.currentTime+o,c=s.createOscillator();c.type=n,c.frequency.setValueAtTime(e,a),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const l=s.createGain();l.gain.setValueAtTime(r,a),l.gain.exponentialRampToValueAtTime(8e-4,a+i),c.connect(l).connect(Vc(s)),c.start(a),c.stop(a+i+.02)}function wx(){return Ln=!Ln,Ln||Ao(),jn&&rr&&(jn.gain.value=Ln?0:po),Ln}function Tx(n){const e=Number(n);return po=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,jn&&rr&&(jn.gain.value=Ln?0:po),po}function Ax(n){switch(n){case"pistol":Mt({duration:.12,volume:.4,freq:2600,freqEnd:500}),_t({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Mt({duration:.2,volume:.5,freq:1900,freqEnd:320}),_t({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Mt({duration:.09,volume:.32,freq:2900,freqEnd:700}),_t({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Mt({duration:.1,volume:.4,freq:2200,freqEnd:420}),_t({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Mt({duration:.32,volume:.55,freq:1500,freqEnd:160}),_t({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Mt({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),_t({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Mt({duration:.07,volume:.34,freq:2600,freqEnd:600}),_t({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Mt({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function Rx(){_t({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Mt({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),_t({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Mt({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),_t({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function Tu(n){Mt({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Mt({duration:.12,volume:.3,freq:700,freqEnd:180}),_t({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function Cx(){_t({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Mt({duration:.09,volume:.16,freq:900,freqEnd:300})}function Px(){_t({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function Lx(){Mt({duration:.85,volume:.65,freq:900,freqEnd:60}),_t({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Mt({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function Gc(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])_t({type:"sine",freq:n,duration:1.6,volume:e,delay:t});_t({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Ro(){_t({type:"square",freq:640,duration:.08,volume:.14}),_t({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function Qi(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;_t({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Mt({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function Dx(){Mt({duration:.05,volume:.18,freq:4400,q:6}),_t({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),Mt({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),_t({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let mo=null;function Ix(){const n=Ao();if(!n||Ln||mo)return;const e=n.createBufferSource();e.buffer=Cd(n),e.loop=!0;const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(640,n.currentTime),t.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),e.connect(t).connect(i).connect(Ex(n)),e.start(),mo={src:e,gain:i}}function Au(){if(!mo)return;const{src:n,gain:e}=mo;mo=null;const t=Ao();if(!t){try{n.stop()}catch{}return}try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),t.currentTime),e.gain.exponentialRampToValueAtTime(8e-4,t.currentTime+.5),n.stop(t.currentTime+.55)}catch{try{n.stop()}catch{}}}function Ux(){Mt({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),_t({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),Mt({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function Nx(){Mt({duration:1.2,volume:.7,freq:700,freqEnd:45}),_t({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),Mt({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),Mt({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),Mt({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function Fx(){Mt({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),_t({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function Ox(){Mt({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),_t({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function zx(){for(const[n,e]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])_t({type:"sine",freq:n,duration:2.8,volume:e}),_t({type:"triangle",freq:n*2.002,duration:2.4,volume:e*.35,delay:.03});_t({type:"sine",freq:130.81,duration:3,volume:.2}),Mt({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}const Bx=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],Wc=Object.fromEntries(Bx.map(n=>[n.id,n])),kx=3e3,Hx=4,Xc=1+Hx,Pd=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],qc=Object.fromEntries(Pd.map(n=>[n.id,n]));function Fs(n){return kx+(Math.max(1,Math.min(Xc,n))-1)*1e3}function Vx(n,e){return e>=Xc?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Gt={x:.34,y:-.3,z:-.18},xc=.6;function Ru(n,e,t){return new I(...n).multiplyScalar(e).applyEuler(new Tn(t[0],t[1],t[2]))}const Cu={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Gx=new I(0,0,-1),Sa={x:-.34-.08,y:Gt.y-.1,z:Gt.z},Wx=new qr().setFromAxisAngle(new I(0,0,1),-.55);function Xx(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new I(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function qx(n,e){const t=new I(Sa.x,Sa.y,Sa.z),i=e.clone().sub(t),r=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Gx,i.normalize()),n.leftArm.quaternion.multiply(Wx);const o=n.leftArm.userData.forearm;o&&(o.scale.z=Wt.clamp(r/xc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-r)}function $n(n,e){return new le(n,e)}function Pu(n,e){if(typeof n=="number"&&Number.isFinite(n))return new Qe(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new Qe(`#${t}`)}return new Qe(e)}function Lu(n,e=!1){const t=new Me,i=new ke({color:15186073,roughness:.82}),r=new ke({color:n,roughness:.78}),o=new ke({color:2377082,roughness:.7}),s=new ke({color:15920608,roughness:.9}),a=new ke({color:12597803,roughness:.6}),c=new ke({color:3108804,roughness:.6}),l=e?-1:1,u=new Me,d=$n(new Di(.098,.16,6,14),r);d.rotation.x=Math.PI/2,d.position.z=-.14,u.add(d);const f=$n(new bt(.104,.104,.045,14),o);f.rotation.x=Math.PI/2,f.position.z=-.26,u.add(f);const p=$n(new Di(.072,.14,6,14),i);p.rotation.x=Math.PI/2,p.position.z=-.38,u.add(p);const g=$n(new bt(.066,.066,.07,14),s);g.rotation.x=Math.PI/2,g.position.z=-.5,u.add(g);const _=$n(new bt(.068,.068,.014,14),a);_.rotation.x=Math.PI/2,_.position.z=-.478,u.add(_);const m=$n(new bt(.068,.068,.014,14),c);m.rotation.x=Math.PI/2,m.position.z=-.522,u.add(m),t.add(u);const h=new Me;h.position.set(0,0,-.6);const w=$n(new yt(.088,16,12),i);w.scale.set(1,.92,1.08),h.add(w);for(let E=0;E<4;E+=1){const T=$n(new yt(.021,10,8),i);T.position.set((-.042+E*.028)*(e?-1:1),.042,-.055),h.add(T)}const b=new Me;b.position.set(l*.072,.006,-.028);const y=$n(new Di(.026,.05,6,10),i);y.rotation.x=Math.PI/2,y.rotation.z=l*.55,b.add(y);const R=$n(new yt(.026,10,8),i);return R.position.set(l*.018,0,-.052),b.add(R),h.add(b),t.add(h),t.userData.forearm=u,t.userData.fist=h,t.userData.thumb=b,t.userData.mirror=e,t.userData.materials={skin:i,cloth:r,clothDark:o},t}function Nt(n,e,t){const i=Wt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function oo(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Yx(n,e=null){const t=new Me,i=Lu(3235228,!0),r=Lu(3235228,!1);i.position.set(-.34,Gt.y,Gt.z),r.position.set(Gt.x,Gt.y,Gt.z),t.add(i,r),n.add(t);const o=s=>{const a=Pu(s?.skinColor??s?.skin,15186073),c=Pu(s?.shirtColor??s?.sleeve??s?.sleeveColor,3235228),l=c.clone().multiplyScalar(.62);for(const u of[i,r]){const d=u.userData.materials;d&&(d.skin.color.copy(a),d.cloth.color.copy(c),d.clothDark.color.copy(l))}};return e&&o(e),{rig:t,leftArm:i,rightArm:r,setPalette:o,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Gt.y,z:Gt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const c={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...c[a]??c.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&r.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&Cu[s.userData.itemId]){const d=Cu[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Tn(...u.leftRot):new Tn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=Ru(u.grip,u.scale,u.rot),f=[Gt.x-d.x,Gt.y-d.y,Gt.z-xc-d.z];if(s.position.set(...f),s.rotation.set(...u.rot),this.weaponBase={pos:f,rot:u.rot.slice()},u.foregrip){const p=Ru(u.foregrip,u.scale,u.rot);this.leftHandHome={x:f[0]+p.x,y:f[1]+p.y,z:f[2]+p.z},this.foregripLocal=new I(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:Gt.y,z:Gt.z},this.foregripLocal=null;r.add(s),a==="duals"&&(this.dualParts=s.children.map(p=>({slide:p.userData.slide??null,slideHome:p.userData.slideHome??null,magazine:p.userData.magazine??null,magazineHome:p.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const c=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-c,this.stepAccum=c),this.stepAccum=Math.min(this.stepAccum+a*1e3,c*3);this.stepAccum>=c;)this.stepAccum-=c,this.stepClock+=c;const l=this.stepClock,u=Math.max(0,(l-this.actionStarted)/1e3),f=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),p=this.action==="shoot"&&f>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,g=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(f-(this.smoothFade??0))*g,this.smoothKick=(this.smoothKick??0)+(p-(this.smoothKick??0))*g;const _=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Gt.y,Gt.z),this.rightArm.position.set(Gt.x,Gt.y,Gt.z);for(const N of[this.leftArm,this.rightArm])N.userData.fist&&(N.userData.fist.rotation.z=0,N.userData.fist.position.z=-xc),N.userData.forearm&&N.userData.forearm.scale.set(1,1,1);let h=0,w=0,b=0,y=1,R=0,E=0;const T=this.ads??0,F=Math.min(this.move??0,1.6),S=this.crouch??0,v=Math.min(1,F)*(1-.4*S),P=F>1.2?105:S>.5?220:165;this.cadence=(this.cadence??165)+(P-(this.cadence??165))*g;const B=l/this.cadence;this.action==="reload"&&(h=(Nt(0,.35,u)-Nt(1.15,1.4,u))*.55,w=Nt(.35,.7,u)*(1-Nt(.75,1.05,u)),E=Nt(1.05,1.2,u)*(1-Nt(1.25,1.38,u)),b=E,y=1-Nt(.35,.55,u)+Nt(.9,1.1,u),R=Nt(.3,.5,u)*(1-Nt(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const H=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(h/.55):0;if(this.weapon&&this.weaponBase){const N=this.weaponBase,ie=m*.007,pe=this.action==="reload"&&w>.3&&w<.95?Math.sin(l/24)*.006:0;this.weapon.position.x=N.pos[0]+(.02-N.pos[0])*T-this.swayX*4e-4,this.weapon.position.y=N.pos[1]+(.09-N.pos[1])*T+Math.sin(l/620)*.004,this.weapon.position.z=N.pos[2]+ie+Math.sin(B+Math.PI)*.025*v+pe,this.weapon.rotation.x=N.rot[0]+h-m*.012+this.swayY*8e-4,this.weapon.rotation.y=N.rot[1]*(1-T)+this.swayX*8e-4,this.weapon.rotation.z=N.rot[2]+.3*(this.action==="reload"?h/.55:0)*.5+H,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&_>0){const N=this.combo%2===0,ie=Math.sin(Math.min(1,u/.3)*Math.PI)*_;if(this.twoHanded&&this.weapon){const pe=ie;this.rightArm.position.z-=pe*.5,this.rightArm.position.y+=pe*.12,this.rightArm.rotation.x=-.85*pe,this.rightArm.rotation.z=-1.15*pe;const Oe=this.leftArm.position;this.leftArm.position.set(Oe.x,Oe.y+pe*.1,Oe.z-pe*.42),this.leftArm.rotation.set(-.75*pe,0,.85*pe),oo(this.rightArm,.9),oo(this.leftArm,.9)}else this.rightArm.position.z-=ie*.44,this.rightArm.rotation.y=(N?-.9:.2)*ie,this.rightArm.rotation.x=-.32*ie,this.rightArm.rotation.z=(N?-1.1:.4)*ie,this.leftArm.rotation.x=-.5*ie,this.leftArm.position.z-=.14*ie}else if(this.action==="block"&&_>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&_>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&_>0){const N=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*N,this.rightArm.rotation.x+=.95*N,this.leftArm.rotation.x+=.35*N}else if(this.action==="land"&&_>0){const N=Math.sin(Math.min(1,u/.28)*Math.PI)*_;this.rightArm.position.y-=.16*N,this.leftArm.position.y-=.16*N,this.rightArm.rotation.x+=.5*N,this.leftArm.rotation.x+=.5*N}else if(this.action==="reload"){const N=h/.55;this.rightArm.position.y-=.06*N,this.rightArm.rotation.z=.32*N,this.rightArm.rotation.x=.18*N;const ie=this.leftArm.position;this.leftArm.position.set(ie.x-.06*R,ie.y-.3*R-.12*(1-Nt(1.05,1.25,u))*Nt(1,1.1,u),ie.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*E,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&_>0){const N=Nt(0,.22,u)*(1-Nt(.22,.34,u)),ie=Nt(.24,.42,u);this.rightArm.position.z+=N*.28-ie*.6,this.rightArm.position.y+=N*.16-ie*.06,this.rightArm.rotation.x=.55*N-.75*ie,this.rightArm.rotation.z=-.35*N}else if(this.action==="detonate"&&_>0){const N=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*N,this.rightArm.position.y-=.04*N,this.rightArm.rotation.x=-.5*N}else if(this.action==="heal"&&_>0){const N=Nt(0,.3,u)*(1-Nt(.78,1.02,u));this.rightArm.position.set(.3-.18*N,-.3+.1*N,-.18-.3*N),this.leftArm.position.set(-.34+.18*N,-.3+.08*N,-.18-.32*N),this.rightArm.rotation.x=-.5*N,this.leftArm.rotation.x=-.55*N,this.leftArm.rotation.z=.3*N}else if(this.action==="emote"){const N=Math.sin(u*13),ie=1-Nt(1.55,1.8,u);this.rightArm.position.y+=.16*ie,this.rightArm.position.z+=.06*ie,this.rightArm.rotation.z=(-1.15+N*.5)*ie,this.leftArm.rotation.z=.4*ie,this.weapon&&(this.weapon.rotation.x+=.55*ie),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const N=Nt(.08,.4,u)*(1-Nt(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*N,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*N,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*N,this.weapon.position.x=this.weaponBase.pos[0]-.14*N,this.weapon.position.z=this.weaponBase.pos[2]+.12*N),this.rightArm.rotation.z=-.45*N,this.leftArm.rotation.z=.35*N,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const N=Nt(0,.25,u)*(1-Nt(1.1,1.45,u)),ie=Math.sin(u*14)*.07*N;this.rightArm.position.y+=.32*N+ie,this.rightArm.position.z+=.1*N,this.rightArm.rotation.z=-.95*N,this.rightArm.rotation.x=-.4*N,this.leftArm.position.y+=.1*N,this.leftArm.rotation.z=-.35*N,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const q=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&q&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),oo(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const N=this.dashLean;this.rig.rotation.z+=-N*.09,this.rightArm.rotation.z-=.3*N,this.leftArm.rotation.z-=.3*N,this.rightArm.position.x+=.05*N,this.dashLean=Math.abs(N)<.01?0:N*Math.max(0,1-a*5)}const K=this.air??0;K>.01&&(this.leftArm.position.y+=.12*K,this.rightArm.position.y+=.08*K,this.leftArm.rotation.x-=.55*K,this.rightArm.rotation.x-=.35*K),S>.01&&(this.rig.position.y=-.16*S,this.rightArm.position.y-=.05*S,this.leftArm.position.y-=.05*S);const X=T*(1-w*.9);if(X>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*X,this.rightArm.position.y+=.12*X,this.rightArm.position.z+=.08*X),v>.01){const N=Math.sin(B)*.05*v;this.leftArm.position.z+=N,this.rightArm.position.z-=N,this.leftArm.position.y+=Math.abs(Math.cos(B))*.02*v,this.rightArm.position.y+=Math.abs(Math.sin(B))*.02*v,this.leftArm.position.x+=Math.sin(B)*.045*v}this.leftArm.position.y+=Math.sin(l/900)*.006,this.rightArm.position.y+=Math.sin(l/900+.8)*.006;const oe=this.bob??0;if(this.rig.rotation.z=oe>0?Math.sin(l/190)*.012*oe:0,oe>0&&(this.leftArm.position.y+=Math.sin(l/95)*.03*oe,this.rightArm.position.y+=Math.sin(l/95+1.7)*.03*oe),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,q&&y>=1){const N=Xx(this);N&&qx(this,N)}this.action!=="attack"&&(oo(this.rightArm,this.weapon?.78:.42),oo(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const N=W.userData;if(this.dualParts){const ie=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((pe,Oe)=>{const Ze=Oe===ie;pe.magazine&&pe.magazineHome&&(pe.magazine.position.y=pe.magazineHome.y-(Ze?w*.5:0),pe.magazine.position.z=pe.magazineHome.z+(Ze?w*.12:0),pe.magazine.visible=!Ze||w<.92),pe.slide&&pe.slideHome&&(pe.slide.position.z=pe.slideHome.z+(Ze?b*.06:Oe===0?m*.05:0))})}else N.magazine&&N.magazineHome&&(N.magazine.position.y=N.magazineHome.y-w*.5,N.magazine.position.z=N.magazineHome.z+w*.12,N.magazine.visible=w<.92),N.slide&&N.slideHome&&(N.slide.position.z=N.slideHome.z+Math.max(m*.05,b*.06));if(N.bolt&&N.boltHome&&(N.bolt.position.z=N.boltHome.z+b*.07),N.drum&&(N.drum.rotation.z=this.shotCount*1.05+b*1.2),N.barrels){const ie=s-this.lastShot<200?14:2;this.spin+=(ie-this.spin)*Math.min(1,a*6),N.barrels.rotation.z+=this.spin*a}N.flash&&this.action!=="shoot"&&(N.flash.visible=s-this.lastShot<60)}}}}function $x({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const r=Yx(n),o=76;let s=0,a=0,c=!1,l=0,u=0,d=!1,f=0,p=0,g=0,_=0,m=1;const h=y=>{c&&(s-=y.movementX*.0022*m,a=Wt.clamp(a-y.movementY*.002*m,-1.35,1.35),f+=y.movementX,p+=y.movementY,n.rotation.set(a,s,0,"YXZ"))},w=()=>{c=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",h),document.addEventListener("pointerlockchange",w),{camera:n,rig:r,get yaw(){return s},set yaw(y){s=y,n.rotation.set(a,s,0,"YXZ")},lookBy(y,R){s-=y*.004*m,a=Wt.clamp(a-R*.004*m,-1.35,1.35),f+=y*2.5,p+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(y){m=Math.min(3,Math.max(.2,Number(y)||1))},setAim(y){l=y?1:0},setScope(y){d=!!y},getSway(){return{x:g,y:_}},updateView(y,R){u+=(l-u)*Math.min(1,y*10);const E=d?1:0,T=o-u*24-E*26+(R?5:0);Math.abs(n.fov-T)>.03&&(n.fov+=(T-n.fov)*Math.min(1,y*9),n.updateProjectionMatrix()),g+=(f-g)*Math.min(1,y*14),_+=(p-_)*Math.min(1,y*14),f*=Math.max(0,1-y*8),p*=Math.max(0,1-y*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",h),document.removeEventListener("pointerlockchange",w),document.pointerLockElement===i&&document.exitPointerLock()}}}const is=1e3/40,Du=2e4,Iu="lucha-libre:trailer-v1",mn=(n,e,t)=>new I(n,e,t),rt=Wt.lerp,ao=n=>Math.min(1,Math.max(0,n)),Ms=n=>n*n*(3-2*n),Kn=(n,e,t)=>Ms(ao((n-e)/(t-e))),Ar={x:.18,y:1.3,z:.45},Rr={x:.2,y:1.28,z:.45},Kx=[1800,5e3,5740];function Uu(n,e,t){const i=new Me,r=new le(new Rt(.12,e,n),new ke({color:t,roughness:.45,metalness:.55}));i.add(r);const o=new le(new Rt(.09,.2,.1),new ke({color:2895670,roughness:.8}));return o.position.set(0,-e/2-.08,n*.28),i.add(o),i}function Nu(){const n=new Me,e=new le(new Di(.13,.46,4,10),new ke({color:3235228,roughness:.85}));e.position.y=-.26,e.castShadow=!0,n.add(e);const t=new le(new bt(.145,.13,.09,10),new ke({color:2377082,roughness:.9}));t.position.y=-.5,n.add(t);const i=new le(new yt(.14,12,10),new ke({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function Fu(n,e,t){if(n<=e[0][0]){t.pos.set(e[0][1],e[0][2],e[0][3]),t.rx=e[0][4],t.rz=e[0][5];return}for(let r=0;r<e.length-1;r+=1){const o=e[r],s=e[r+1];if(n>=o[0]&&n<=s[0]){const a=Ms((n-o[0])/(s[0]-o[0]));t.pos.set(rt(o[1],s[1],a),rt(o[2],s[2],a),rt(o[3],s[3],a)),t.rx=rt(o[4],s[4],a),t.rz=rt(o[5],s[5],a);return}}const i=e[e.length-1];t.pos.set(i[1],i[2],i[3]),t.rx=i[4],t.rz=i[5]}const Zx=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12]],jx=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]];function Jx({scene:n,camera:e,playerRoot:t,head:i,parachute:r,rig:o,onDone:s}){const a=document.querySelector("#cinema"),c=document.querySelector("#cinema-subtitle"),l=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,f=0,p=0,g=null,_=0,m=-1,h=null,w=e.fov,b=null,y=!1,R=[];const E=Uu(.34,.13,3356735),T=Uu(.85,.15,4863268);E.position.set(Ar.x,Ar.y,Ar.z),T.position.set(Rr.x,Rr.y,Rr.z),E.visible=!1,T.visible=!1,t.add(E,T);const F=Nu(),S=Nu();t.add(F,S);const v=new le(new yt(.13,10,8),new ke({color:5913130,roughness:.7,metalness:.3}));v.position.set(.28,1.34,.42),v.visible=!1,t.add(v);const P=mn(3,.35,-11),B=[{at:300,run:()=>{E.visible=!0,Qi("mag")}},{at:1100,run:()=>Qi("mag")},{at:1800,run:()=>Qi("mag")},{at:2400,run:()=>{E.visible=!1,Qi("holster")}},{at:3e3,run:()=>{T.visible=!0,Qi("draw")}},{at:3400,run:()=>Qi("mag")},{at:5e3,run:()=>Qi("mag")},{at:5300,run:()=>Dx()},{at:8800,run:()=>Ix()},{at:13100,run:()=>{r.visible=!0,Au(),Ux()}},{at:13600,run:()=>{v.visible=!0}},{at:14300,run:()=>{v.visible=!1,b=new le(new yt(.16,10,8),new ke({color:5913130,roughness:.7,metalness:.3})),b.position.copy(t.position).add(mn(0,1.4,0)),n.add(b),y=!0}},{at:15800,run:()=>{Nx();const ae=new le(new yt(.6,14,10),new Dt({color:16761963,transparent:!0,opacity:1}));ae.position.copy(P),n.add(ae),R.push({mesh:ae,kind:"flash",born:15800});for(let te=0;te<10;te+=1){const Y=new le(new yt(.7+Math.random()*.7,10,8),new ke({color:3948616,transparent:!0,opacity:.75,roughness:1}));Y.position.copy(P).add(mn((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(Y),R.push({mesh:Y,kind:"smoke",born:15800+Math.random()*500,drift:mn((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}},{at:17200,run:()=>{l?.classList.add("show"),zx()}},{at:17700,run:()=>{r.visible=!1;for(let ae=0;ae<4;ae+=1){const te=new le(new yt(.4+Math.random()*.3,8,6),new ke({color:9078135,transparent:!0,opacity:.5,roughness:1}));te.position.copy(t.position).add(mn((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(te),R.push({mesh:te,kind:"smoke",born:17700,drift:mn((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:19100,run:()=>a?.classList.add("fade")}],H=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:6e3,text:"SALTA SIN MIEDO AL PUEBLO"},{at:11e3,text:"DOMINA EL CIELO Y LAS CALLES"},{at:16500,text:""}];function q(ae,te){if(ae<6e3){te.pos.set(0,65,8),te.yaw=.62;return}if(ae<8600){const Y=Kn(ae,6e3,8600);te.pos.set(Math.sin(Y*Math.PI)*1.1,65+Math.abs(Math.sin(ae/130))*.1,rt(8,5.3,Y)),te.yaw=Math.PI+(Y-.5)*.25;return}if(ae<9400){const Y=ao((ae-8600)/800),me=ao(Y/.258);te.pos.set(0,me<1?rt(65,67.15,Ms(me)):rt(67.15,69.3,Ms((Y-.258)/.742)),rt(5.3,2.2,Y)),te.yaw=Math.PI;return}if(ae<11300){const Y=(ae-9400)/1900;te.pos.set(rt(0,1.2,Y),69.3-4.8*Y*Y,rt(2.2,-10.5,Y)),te.yaw=Math.PI;return}if(ae<13100){const Y=(ae-11300)/1800;te.pos.set(rt(1.2,2,Y),64.5-30*Y*Y,rt(-10.5,-11.5,Y)),te.yaw=Math.PI;return}if(ae<17700){const Y=ao((ae-13100)/4600);te.pos.set(rt(2,4,Y),Math.max(0,34.5-7.5*((ae-13100)/1e3)),rt(-11.5,-13,Y)),te.yaw=Math.PI;return}te.pos.set(4,0,-13),te.yaw=Math.PI}function K(ae){let te=0;for(const Y of Kx){const me=(ae-Y)/260;me>0&&me<1&&(te=Math.max(te,Math.sin(me*Math.PI)))}return te}const X={pos:mn(0,0,0),rx:0,rz:0},oe={pos:mn(0,0,0),rx:0,rz:0};function W(ae){const te=ae<6600;F.visible=te,S.visible=te,te&&(Fu(ae,Zx,X),F.position.copy(X.pos),F.rotation.set(X.rx,0,X.rz),Fu(ae,jx,oe),S.position.copy(oe.pos),S.rotation.set(oe.rx,0,oe.rz))}function N(ae){const te=K(ae);if(E.visible){const Y=Kn(ae,300,700);E.position.set(Ar.x,rt(1.05,Ar.y,Y)+Math.sin(ae/150)*.012,Ar.z+te*.06),E.rotation.x=te*.14-(1-Y)*.5}if(T.visible){const Y=Kn(ae,3e3,3400);T.position.set(Rr.x,rt(.72,Rr.y,Y)+Math.sin(ae/170)*.014,rt(.6,Rr.z,Y)+te*.07),T.rotation.x=te*.12-(1-Y)*.6}}function ie(ae){for(let te=R.length-1;te>=0;te-=1){const Y=R[te],me=(ae-Y.born)/1e3;me<0||(Y.kind==="flash"?(Y.mesh.scale.setScalar(1+me*9),Y.mesh.material.opacity=Math.max(0,1-me*2.6),me>.45&&(n.remove(Y.mesh),R.splice(te,1))):(Y.mesh.position.addScaledVector(Y.drift,is/1e3),Y.mesh.scale.setScalar(1+me*.7),Y.mesh.material.opacity=Math.max(0,.75-me*.34),me>2.3&&(n.remove(Y.mesh),R.splice(te,1))))}}const pe={pos:mn(0,65,8),yaw:0},Oe=mn(0,0,0),Ze=mn(0,0,0),it=mn(0,0,0),ct=mn(0,0,0);function J(ae){if(q(ae,pe),t.position.copy(pe.pos),t.rotation.y=pe.yaw,W(ae),N(ae),y&&b){const Y=ao((ae-14300)/1500);it.copy(t.position).add(mn(0,1.4,0)),b.position.lerpVectors(it,P,Y),b.position.y+=Math.sin(Y*Math.PI)*2,b.rotation.x+=.22}ie(ae);let te=58;if(ae<3e3){const Y=Kn(ae,0,3e3);Oe.set(rt(2.4,1.7,Y),rt(66.8,66.5,Y),rt(10.9,10.3,Y)),Ze.set(.15,66.9,8),te=54}else if(ae<6e3){const Y=Kn(ae,3e3,6e3),me=rt(.85,2.15,Y);Oe.set(Math.sin(me)*3.4,66.35+Math.sin(Y*Math.PI)*.4,8+Math.cos(me)*3.4),Ze.set(0,66.35,8),te=50}else if(ae<8600){const Y=Kn(ae,6e3,8600);it.set(rt(4.2,-3.8,Y),rt(.9,1.5,Y),rt(2.6,-2.4,Y)),Oe.copy(t.position).add(it),Ze.copy(t.position).add(ct.set(0,1.2,0)),te=60}else if(ae<11300){const Y=Kn(ae,8600,11300);it.set(rt(3.2,2.2,Y),rt(2.6,1.8,Y),rt(5.5,4,Y)),Oe.copy(t.position).add(it),Ze.copy(t.position),te=66}else if(ae<14300){const Y=Kn(ae,11300,14300);it.set(rt(8,11,Y),rt(3,2.5,Y),rt(11,14,Y)),Oe.copy(t.position).add(it),Ze.copy(t.position),te=68}else if(ae<16500){const Y=Kn(ae,14300,15400);it.set(11,2.5,14),Oe.copy(t.position).add(it),Ze.lerpVectors(t.position,P,Y),te=70}else{const Y=Kn(ae,16500,2e4),me=rt(2.2,3.7,Y),xt=rt(6.5,7.6,Y);Oe.set(t.position.x+Math.sin(me)*xt,t.position.y+rt(1.6,2.8,Y),t.position.z+Math.cos(me)*xt),Ze.copy(t.position).add(ct.set(0,1.35,0)),te=52}Oe.x+=Math.sin(ae/700)*.06,Oe.y+=Math.sin(ae/560)*.05,e.position.copy(Oe),e.lookAt(Ze),Math.abs(e.fov-te)>.01&&(e.fov=te,e.updateProjectionMatrix())}function ne(ae){let te=-1;for(let Y=H.length-1;Y>=0;Y-=1)if(ae>=H[Y].at){te=Y;break}if(!(te===m||!c)){if(m=te,te<0||!H[te].text){c.classList.remove("show");return}c.textContent=H[te].text,c.classList.add("show")}}function Ae(){Au();for(const ae of R)n.remove(ae.mesh);R=[],b&&n.remove(b),b=null,t.remove(E,T,v,F,S),r.visible=!1,i&&(i.visible=!1),o&&(o.visible=!0),h&&(h.add(e),e.position.set(0,1.62,0),e.rotation.set(0,0,0),e.fov=w,e.updateProjectionMatrix()),t.position.set(0,65,8),t.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),c?.classList.remove("show"),l?.classList.remove("show"),document.removeEventListener("keydown",Ve),u?.removeEventListener("click",Pe),d=!1,s?.()}function Ve(ae){ae.code==="Space"&&(ae.preventDefault(),Pe())}function Pe(){d&&Ae()}function et(){try{return sessionStorage.getItem(Iu)===null}catch{return!0}}function Yt(){if(!d){try{sessionStorage.setItem(Iu,"1")}catch{}d=!0,f=0,p=0,g=null,_=0,m=-1,y=!1,w=e.fov,h=e.parent,i&&(i.visible=!0),o&&(o.visible=!1),n.attach(e),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",Ve),u?.addEventListener("click",Pe)}}function C(ae){if(d)for(g===null&&(g=ae),p+=Math.min(200,ae-g),g=ae;p>=is&&d;){p-=is,f+=1;const te=f*is;for(;_<B.length&&te>=B[_].at;)B[_].run(),_+=1;ne(te),J(Math.min(te,Du)),te>=Du&&Ae()}}return{get active(){return d},shouldPlay:et,start:Yt,skip:Pe,update:C}}const Qx=650,ev=2200,Ou=9,tv=220,nv=2500,zu=13;function iv(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Qx,n.slideReadyAt=e+ev,!0)}function rv(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+tv,n.dashReadyAt=e+nv,!0)}const ov="lucha-libre",sv="lucha-libre:",ot={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Ir=new Set,ys=new Set,av=[],Bn=new Map;let Ea={},Bu=!1,us=null,vc=null;const Mc=new Set,ba=new Set;function nn(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function ki(n){return sv+n}function Ot(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function ku(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function yc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n;return{skinColor:ku(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:ku(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor)}}function Hu(n){if(!n||typeof n!="object"||!n.id)return null;const e=yc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return Bn.set(n.id,{...Bn.get(n.id)||{},...t}),t}function co(n){try{n?.game?.setRoomPlayers?.(Array.from(Bn.values()))}catch{}}async function Ld(){const n=nn();if(n){if(!Bu)try{await n.init?.({gameSlug:ov}),Bu=!0}catch{}try{us=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{us=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(ot.id=e.id??e.playerId??ot.id,ot.name=e.name??e.displayName??e.username??ot.name,ot.guest=!!(e.guest??e.isGuest??!1),ot.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const c=await n.avatar?.getOutfitKey?.();c&&(ot.outfit=c,await n.character?.dress?.(c))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...yc(e),...yc(t)};i.skinColor!==null&&i.skinColor!==void 0&&(ot.skinColor=i.skinColor),i.shirtColor!==null&&i.shirtColor!==void 0&&(ot.shirtColor=i.shirtColor);try{const c=Ot(n.api,["loadData","getData","load","get"]),l=c?await c("profile"):null;l&&typeof l=="object"&&localStorage.getItem(ki("profile"))===null&&localStorage.setItem(ki("profile"),JSON.stringify(l))}catch{}try{n.chat?.onMessage?.(c=>{av.push({...typeof c=="object"?c:{text:String(c)},at:Date.now()})}),n.chat?.attachBubble?.(ot.id)}catch{}try{ot.env=us}catch{}Bn.set(ot.id,{id:ot.id,name:ot.name,outfit:ot.outfit,skinColor:ot.skinColor,shirtColor:ot.shirtColor}),co(n);const r=n.game??n,o=Ot(r,["onPlayerJoin","onPlayerJoined"]),s=Ot(r,["onPlayerLeave","onPlayerLeft"]),a=Ot(r,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(o)try{o(c=>{if(Hu(c))for(const l of Ir)l(c);co(n)})}catch{}if(s)try{s(c=>{const l=typeof c=="object"?c?.id:c;if(l&&Bn.delete(l))for(const u of ys)u(c);co(n)})}catch{}if(a)try{a(c=>{if(!Array.isArray(c))return;const l=new Set([ot.id]);for(const u of c){const d=!Bn.has(u?.id);if(Hu(u)&&d&&u.id!==ot.id)for(const f of Ir)f(u);l.add(u.id)}for(const u of[...Bn.keys()])if(!l.has(u)&&Bn.delete(u))for(const d of ys)d({id:u});co(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const c of Ir)c();return ot}for(const e of Ir)e();return ot}function Dd(){return ot}function Yc(n){return Ir.add(n),()=>Ir.delete(n)}function Id(n){return ys.add(n),()=>ys.delete(n)}function Ud(n){if(n&&typeof n=="object"&&n.id){const e=Bn.get(n.id)||{};Bn.set(n.id,{...e,...n,outfit:e.outfit??ot.outfit,skinColor:e.skinColor??ot.skinColor,shirtColor:e.shirtColor??ot.shirtColor})}return Ea={...Ea,...n},co(nn()),Ea}function $c(){return Array.from(Bn.values())}function Nd(n,e){localStorage.setItem(ki(n),JSON.stringify(e));const t=Ot(nn()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function Fd(n,e=null){const t=localStorage.getItem(ki(n));return t===null?e:JSON.parse(t)}function Kc(){return ot.creator||!1}function Od(n=0){const e=Ot(nn()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(ki("leaderboard"))||"[]");t.push({id:ot.id,name:ot.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(ki("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function zd(n={}){const e=Ot(nn()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(ki("deaths"))||"[]");t.push({at:Date.now(),id:ot.id,...n}),localStorage.setItem(ki("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function Zc(){try{nn()?.game?.gameplayStart?.()}catch{}}function jc(){try{nn()?.game?.gameplayStop?.()}catch{}}function cv(){return us}function Bd(){const n=nn(),e=Ot(n?.ui,["openMenu"])??Ot(n,["openMenu"]);if(e)try{return e(),Sc(!0),!0}catch{}const t=Ot(n?.portal,["showMenu"]);if(t)try{return t(!0),Sc(!0),!0}catch{}return!1}function kd(){const n=nn(),e=Ot(n?.portal,["reportEscape","escape","onEscape"])??Ot(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Hd(n=!0){const e=nn(),t=Ot(e?.portal,["showMenu"])??Ot(e?.ui,["showMenu"]);if(t)try{return t(!!n),Sc(!!n),!0}catch{}return Bd()}function lv(){return ot.outfit??null}function Vd(){return{skinColor:ot.skinColor??null,shirtColor:ot.shirtColor??null,outfit:ot.outfit??null}}function Sc(n){try{vc?.({open:n})}catch{}}function Gd(n){vc=n;const e=nn(),t=e?.ui??e,i=Ot(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(o=>n?.(typeof o=="object"?o:{open:!!o}))}catch{}const r=Ot(t,["onMenuClose"]);if(r)try{r(()=>n?.({open:!1}))}catch{}return()=>{vc=null}}function Wd(n){Mc.add(n);const e=nn(),t=e?.character??e?.ui??e,i=Ot(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>uv())}catch{}return()=>Mc.delete(n)}function uv(){for(const n of[...Mc])try{n()}catch{}}function Xd(n){ba.add(n);const e=nn(),t=e?.emotes??e?.character??e,i=Ot(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(r=>{for(const o of[...ba])try{o(r)}catch{}})}catch{}return()=>ba.delete(n)}function Os(n){const e=Ot(nn()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??ot.outfit}function Ec(){const n=nn()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function qd(n){const e=nn(),t=e?.settings??e,i=Ot(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(r=>n?.(r??Ec()))}catch{}try{n?.(Ec())}catch{}return()=>{}}function Jc(n={}){const e=nn(),t=e?.stats;for(const[o,s]of Object.entries(n)){if(s==null)continue;const a=t?Ot(t,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(o,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,r=i?Ot(i,["submit","report","setScore","update","post"]):null;if(r)try{Promise.resolve(r(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:Ld,getPlayer:Dd,onPlayerJoin:Yc,onPlayerLeave:Id,sendPlayerState:Ud,getRoomPlayers:$c,saveData:Nd,loadData:Fd,isCreator:Kc,submitScore:Od,reportDeath:zd,gameplayStart:Zc,gameplayStop:jc,getPlatformEnv:cv,openMenu:Bd,onMenu:Gd,onReset:Wd,onEmote:Xd,dressOutfit:Os,getSettings:Ec,onSettings:qd,reportStats:Jc,reportEscape:kd,showMenu:Hd,getOutfit:lv,getAppearance:Vd});const fn=document.querySelector("#world"),xn=new Q_({canvas:fn,antialias:!0});xn.setPixelRatio(Math.min(window.devicePixelRatio,2));xn.shadowMap.enabled=!0;xn.shadowMap.type=Ju;xn.outputColorSpace=_n;const lt=new n0;lt.background=new Qe(10213887);lt.fog=new Oc(10213887,90,260);const Vt=new Pn(76,1,.1,500);lt.add(new u0(14217983,6967612,2.15));const zs=new f0(16774105,3.2);zs.position.set(-35,75,35);zs.castShadow=!0;zs.shadow.mapSize.set(2048,2048);lt.add(zs);const ti=(n,e=.82)=>new ke({color:n,roughness:e}),an=(n,e,t,i,r={})=>{const o=new le(new Rt(...e),ti(t));return o.position.set(...i),o.castShadow=r.castShadow??!0,o.receiveShadow=r.receiveShadow??!0,n.add(o),o},Yd=(n,e,t,i)=>{const r=new le(new zi(...e),ti(t));return r.rotation.x=-Math.PI/2,r.position.y=i,r.receiveShadow=!0,n.add(r),r},wn=new Me,It=new Me;lt.add(wn,It);Yd(wn,[18,18],6867123,65);an(wn,[18,1.1,18],15137023,[0,64.35,0]);function dv(n,e,t,i=1){const r=new Me,o=ti(16055551);for(const[s,a,c,l]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new le(new yt(l,14,11),o);u.position.set(s,a,c),r.add(u)}r.position.set(n,e,t),r.scale.setScalar(i),wn.add(r)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;dv(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}an(wn,[.32,.32,.32],4474961,[-7,65.16,5]);const Qc=new le(new bt(.4,.46,1.85,16),ti(9517624));Qc.position.set(-7,66.15,5);Qc.castShadow=!0;wn.add(Qc);const $d=new le(new yt(.4,16,10),ti(9517624));$d.position.set(-7,67.05,5);wn.add($d);an(wn,[1,.12,.12],7830403,[-7,67.17,5]);const Gi=new Me,Kd=new le(new ii(1.6,.18,12,40),new ke({color:16765515,emissive:14263361,emissiveIntensity:.9,roughness:.3,metalness:.6}));Kd.position.y=2.15;Gi.add(Kd);an(Gi,[1.7,.26,1.7],9069112,[0,.13,0]);an(Gi,[1.2,.2,1.2],7031343,[0,.36,0]);an(Gi,[.16,1.2,.16],6111269,[-1.5,1.1,0]);an(Gi,[.16,1.2,.16],6111269,[1.5,1.1,0]);Gi.position.set(0,65,4.5);wn.add(Gi);const el=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function hv(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let r=46;for(i.font=`bold ${r}px Inter, sans-serif`;i.measureText(n).width>470&&r>22;)r-=4,i.font=`bold ${r}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const o=new a0(t);return o.colorSpace=_n,o}for(const n of el){const e=new Me;an(e,[3.4,1.05,1.1],7031343,[0,.52,0]),an(e,[3.6,.12,1.3],9069112,[0,1.1,0]);for(const i of[-1,1])an(e,[.14,2.6,.14],6111269,[i*1.6,1.3,-.4]);an(e,[3.8,.14,1.6],3232381,[0,2.7,-.1]);const t=new le(new zi(3.1,1),new Dt({map:hv(n.title,n.accent),side:sn}));t.position.set(0,2.05,.35),e.add(t),e.position.set(n.x,65,n.z),wn.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])an(wn,[t,.22,i],14150133,[n,66.05,e]),an(wn,[t,.18,i],12573162,[n,65.55,e]),an(wn,[t,.85,i],15923452,[n,65.85,e]);const wa=new Map;function tl(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return wa.has(t)||wa.set(t,new ke({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),wa.get(t)}function ge(n,e,t,i,r={}){const o=new le(new Rt(...e),tl(t,r));return o.position.set(...i),o.castShadow=r.castShadow??!1,o.receiveShadow=r.receiveShadow??!0,n.add(o),o}function Dn(n,e,t,i,r,o,s={}){const a=new le(new bt(e,t,i,s.segments??10),tl(r,s));return a.position.set(...o),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Ti(n,e,t,i,r={}){const o=new le(new yt(e,r.segments??9,Math.max(6,(r.segments??9)-2)),tl(t,r));return o.position.set(...i),o.castShadow=r.castShadow??!1,o.receiveShadow=!0,n.add(o),o}Yd(It,[200,200],6928482,0);an(It,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])an(It,[5,.1,5],13877401,[n,.08,e]);const At=new Me;At.position.set(0,0,-25);ge(At,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});ge(At,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});ge(At,[2.6,.03,2.6],12729147,[0,.63,0]);ge(At,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])ge(At,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const nl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of nl){ge(At,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),ge(At,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])ge(At,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])ge(At,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])ge(At,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of nl)ge(At,[.1,.1,.26],14147043,[n,1.66,e+.26]),ge(At,[.26,.1,.1],14147043,[n+.26,1.66,e]);ge(At,[.1,1,.1],7304057,[6.3,.5,6.26]);ge(At,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)ge(At,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);ge(At,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);ge(At,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);ge(At,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])ge(At,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),ge(At,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),ge(At,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),ge(At,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);It.add(At);const Zt=new Me;Zt.position.set(0,0,12);ge(Zt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});Dn(Zt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});Dn(Zt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});Dn(Zt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});Dn(Zt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});Dn(Zt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=Dn(Zt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)ge(Zt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])ge(Zt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])ge(Zt,[.09,.44,.55],2830132,[n-.6,.22,0]),ge(Zt,[.09,.44,.55],2830132,[n+.6,.22,0]),ge(Zt,[1.7,.06,.16],10251069,[n,.45,-.14]),ge(Zt,[1.7,.06,.16],10251069,[n,.45,.02]),ge(Zt,[1.7,.06,.16],10251069,[n,.45,.18]),ge(Zt,[1.7,.16,.06],10251069,[n,.72,-.24]),ge(Zt,[1.7,.16,.06],10251069,[n,.92,-.24]);It.add(Zt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new Me;i.position.set(n,0,e),i.scale.setScalar(t),ge(i,[.3,.22,.5],6045736,[-.18,.08,.1]),ge(i,[.5,.22,.3],6045736,[.16,.08,-.12]),Dn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),Dn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Ti(i,.16,6045736,[-.2,1.5,.14],{segments:8});const r=ge(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);r.rotation.z=-.5;const o=ge(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);o.rotation.x=.45;const s=ge(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Ti(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Ti(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Ti(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Ti(i,.5,5088090,[.15,4.4,.1],{segments:8}),Ti(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Ti(i,.09,15905076,[.85,3.5,.4],{segments:6}),It.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new Me;t.position.set(n,0,e),Dn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),Dn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),ge(t,[.44,.07,.16],2830132,[.22,2.95,0]),ge(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[o,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])ge(t,[.2,.3,.02],16771496,[o,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=Dn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const r=Ti(t,.07,16774084,[0,3.22,0],{segments:8});r.material=new Dt({color:16771496}),It.add(t)}const il=[],Vu=[16747110,16042594,6924776,12684e3,7653524,15896495],Zd={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Cr(n,e,t,i,r){const o=new Me;ge(o,[.95,.95,.1],15984335,[0,0,0]),ge(o,[.72,.72,.06],10216179,[0,0,.05],Zd),ge(o,[1.14,.1,.16],13616043,[0,-.56,.06]),r&&(ge(o,[.28,.82,.05],7420448,[-.66,0,.05]),ge(o,[.28,.82,.05],7420448,[.66,0,.05])),o.position.set(e,2.45,t),o.rotation.y=i,n.add(o)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,r=n%3===0?9:7,o=n%3===0?8:7,s=3.5+n%3*.25,a=new Me,c=s+.55;ge(a,[r+.35,.5,o+.35],9407364,[0,.25,0],{castShadow:!0}),ge(a,[r,s,o],Vu[n%Vu.length],[0,s/2+.5,0],{castShadow:!0});for(const f of[-1,1])for(const p of[-1,1])ge(a,[.3,s,.3],15984335,[f*(r/2-.15),s/2+.5,p*(o/2-.15)],{castShadow:!0});const l=o/2+.03;if(ge(a,[1.56,2.34,.14],7160867,[0,1.5,l],{castShadow:!0}),ge(a,[.68,2.12,.1],9067051,[-.37,1.45,l+.05]),ge(a,[.68,2.12,.1],9067051,[.37,1.45,l+.05]),ge(a,[.06,.22,.06],16765515,[-.13,1.4,l+.13]),ge(a,[.06,.22,.06],16765515,[.13,1.4,l+.13]),ge(a,[2.1,.16,1.1],11575434,[0,.58,l+.55],{castShadow:!0}),Cr(a,-r*.31,o/2+.06,0,!0),Cr(a,r*.31,o/2+.06,0,!0),Cr(a,r/2+.06,o*.2,-Math.PI/2,!1),Cr(a,r/2+.06,-o*.2,-Math.PI/2,!1),Cr(a,-r/2-.06,o*.2,Math.PI/2,!1),Cr(a,0,-o/2-.06,Math.PI,!1),n%3===0){ge(a,[1.7,.1,.9],9069112,[r*.31,1.85,o/2+.45],{castShadow:!0});for(let f=0;f<3;f+=1)ge(a,[.05,.4,.05],3948616,[r*.31-.7+f*.7,2.1,o/2+.86])}ge(a,[r+.5,.14,o+.5],10248010,[0,c-.07,0],{castShadow:!0});for(const[f,p,g,_]of[[0,(o+.5)/2-.09,r+.5,.18],[0,-((o+.5)/2-.09),r+.5,.18],[(r+.5)/2-.09,0,.18,o+.5],[-((r+.5)/2-.09),0,.18,o+.5]])ge(a,[g,.34,_],8733767,[f,c+.14,p]);ge(a,[.66,1.15,.66],10571839,[r*.24,c+.5,-o*.18],{castShadow:!0}),ge(a,[.8,.14,.8],7224110,[r*.24,c+1.1,-o*.18]),ge(a,[.16,.16,.5],8211002,[r*.24,c+.72,-o*.18-.4]);const u=4,d=o/2+.05;for(let f=0;f<5;f+=1){const p=c*(5-f)/5,g=d+(f+.5)*u/5;ge(a,[2.1,p,u/5+.04],11963232,[0,p/2,g],{castShadow:f===0})}for(const f of[-1,1])ge(a,[.08,.08,u],6042668,[f*1,c*.5+.45,d+u/2]);ge(a,[.1,.5,.1],3948616,[-r*.31,2.75,o/2+.62]),ge(a,[.6,.42,.05],3027768,[-r*.31,2.52,o/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,It.add(a),il.push({x:t,z:i,angle:e,width:r,depth:o,roofHeight:c,stairLength:u})}const Ta=Ns.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Ta.length;n+=1){const e=n*Math.PI*2/Ta.length,t=Ta[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,It.add(i);const r=new le(new bt(.42,.42,.08,20),ti(16766814));r.position.set(i.position.x,.05,i.position.z),It.add(r)}const rl=[];function Hi(n,e){let t=0;for(const i of il){const r=n-i.x,o=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),c=r*s+o*a,l=-r*a+o*s;Math.abs(c)<=i.width/2&&Math.abs(l)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(c)<1.15&&l>=u&&l<=d){const f=(l-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-f))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of rl)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const Jt=.45,Wi=[],Zr=[];for(const n of el)Wi.push({minX:n.x-1.7,maxX:n.x+1.7,minZ:n.z-.55,maxZ:n.z+.55,bottom:65,top:66.65});Wi.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])Wi.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])Zr.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])Zr.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of nl)Zr.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])Zr.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});Zr.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const fv=3816770;function jr(n,e,t,i){ge(It,[t,.06,i],fv,[n,.03,e])}function Un(n,e,t,i){ge(It,[t,.1,i],11581117,[n,.05,e])}function ol(n,e,t){for(let i=n;i<=e;i+=3.4)ge(It,[1.7,.02,.2],15913547,[i,.07,t])}function sl(n,e,t){for(let i=n;i<=e;i+=3.4)ge(It,[.2,.02,1.7],15913547,[t,.07,i])}jr(19.9,-25,28.2,6);jr(-19.9,-25,28.2,6);jr(0,24,68,6);jr(-34,-.5,6,55);jr(34,-.5,6,55);jr(0,-14.6,6,9.6);ol(7.4,33,-25);ol(-33,-7.4,-25);ol(-32,32,24);sl(-26,25,-34);sl(-26,25,34);sl(-18,-11.5,0);Un(19.9,-28.7,28.2,1.3);Un(19.9,-21.3,28.2,1.3);Un(-19.9,-28.7,28.2,1.3);Un(-19.9,-21.3,28.2,1.3);Un(0,20.7,68,1.3);Un(0,27.3,68,1.3);Un(-36.6,-.5,1.3,55);Un(-30.3,-.5,1.3,55);Un(36.6,-.5,1.3,55);Un(30.3,-.5,1.3,55);Un(-3.7,-14.6,1.3,9.6);Un(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])ge(It,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),ge(It,[t+.2,.25,i+.2],7224110,[n,3.12,e]),Wi.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function jd(n,e,t,i,r,o){ge(It,[t,r,i],o,[n,r/2,e],{castShadow:!0}),ge(It,[t+.2,.14,i+.2],7224110,[n,r+.07,e]),Wi.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:r}),rl.push({x:n,z:e,hx:t/2,hz:i/2,h:r})}for(const[n,e,t,i,r,o]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])jd(n,e,t,i,r,o);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])jd(n,e,2.4,.55,.95,13225684);function Co(n,e,t,i=!1){const r=new Me;ge(r,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),ge(r,[2.2,.6,1.62],10216179,[-.1,1.28,0],Zd),ge(r,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,c]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const l=Dn(r,.33,.33,.24,1909030,[a,.33,c],{segments:10});l.rotation.x=Math.PI/2}ge(r,[.1,.16,.42],16774084,[2.12,.72,.55]),ge(r,[.1,.16,.42],16774084,[2.12,.72,-.55]),ge(r,[.1,.14,.42],12729147,[-2.12,.72,.55]),ge(r,[.1,.14,.42],12729147,[-2.12,.72,-.55]),r.position.set(n,0,e),i&&(r.rotation.y=Math.PI/2),It.add(r);const o=i?1.05:2.2,s=i?2.2:1.05;Wi.push({minX:n-o,maxX:n+o,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),rl.push({x:n,z:e,hx:o,hz:s,h:1.4})}Co(24,-26.9,12729147);Co(-24,-23.1,3042776);Co(28,25.8,15315516);Co(-28,22.2,5088090);Co(2.2,-12.4,3042776,!0);function pv(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const r=i.geometry.clone().applyMatrix4(i.matrixWorld),o=i.material.uuid;e.has(o)||e.set(o,{material:i.material,geometries:[],casts:!1});const s=e.get(o);s.geometries.push(r),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:r,casts:o}of e.values()){const s=r.length>1?ex(r):r[0];if(!s)continue;const a=new le(s,i);a.castShadow=o,a.receiveShadow=!0,n.add(a);for(const c of r)c!==s&&c.dispose()}}pv(It);function Ss(n){const e=n.y+1.7;for(const t of Wi){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),r=Math.max(t.minZ,Math.min(n.z,t.maxZ)),o=n.x-i,s=n.z-r,a=o*o+s*s;if(!(a>=Jt*Jt))if(a>1e-6){const c=Math.sqrt(a);n.x=i+o/c*Jt,n.z=r+s/c*Jt}else{const c=n.x-t.minX,l=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,f=Math.min(c,l,u,d);f===c?n.x=t.minX-Jt:f===l?n.x=t.maxX+Jt:f===u?n.z=t.minZ-Jt:n.z=t.maxZ+Jt}}for(const t of Zr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,r=n.z-t.z,o=i*i+r*r,s=t.r+Jt;if(o>=s*s||o<=1e-6)continue;const a=Math.sqrt(o);n.x=t.x+i/a*s,n.z=t.z+r/a*s}for(const t of il){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,r=n.z-t.z,o=Math.cos(t.angle),s=Math.sin(t.angle),a=i*o+r*s,c=-i*s+r*o,l=t.width/2,u=t.depth/2,d=Math.max(-l,Math.min(a,l)),f=Math.max(-u,Math.min(c,u)),p=a-d,g=c-f,_=p*p+g*g;if(_>=Jt*Jt)continue;let m=a,h=c;if(_>1e-6){const w=Math.sqrt(_);m=d+p/w*Jt,h=f+g/w*Jt}else{const w=l+Jt-Math.abs(a),b=u+Jt-Math.abs(c);w<b?m=(a<0?-1:1)*(l+Jt):h=(c<0?-1:1)*(u+Jt)}n.x=t.x+m*o-h*s,n.z=t.z+m*s+h*o}}function al(n=3503301,e=14989722){const t=new Me,i=new le(new Di(.36,.58,5,10),ti(n));i.position.y=1.03,i.castShadow=!0,t.add(i);const r=new le(new yt(.28,16,12),ti(e));r.position.y=1.8,r.castShadow=!0,t.add(r);const o=[];for(const s of[-1,1]){const a=new le(new Di(.14,.45,4,8),ti(3160912));a.position.set(s*.2,.43,0),t.add(a),o.push(a)}return{root:t,head:r,body:i,legs:o}}function mv(){const n=new Me,e=new le(new zi(1.1,.16),new Dt({color:2106412,transparent:!0,opacity:.85,side:sn,depthWrite:!1}));n.add(e);const t=new le(new zi(1.02,.1),new Dt({color:4906624,side:sn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const di=await Ld()??Dd(),qe=Fd("profile",{}),Jd={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},ds=["bandage","medkit"],gv=["grenade","bomb","molotov","c4"],Gu=Array.isArray(qe.ownedWeapons)?qe.ownedWeapons:[],L={gameMode:qe.gameMode==="teams"?"teams":"ffa",health:Number(qe.health)||100,maxHealth:Number(qe.maxHealth)||100,money:Number(qe.money)||0,kills:Number(qe.kills)||0,rebirths:Number(qe.rebirths)||0,strength:Number(qe.strength)||0,weaponId:en[qe.weaponId]?qe.weaponId:"fists",ownedWeapons:Array.isArray(qe.ownedWeapons)?[...new Set(["fists","pistol","ak27",...qe.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(qe.ownedItems)?[...new Set(["rookie-belt",...qe.ownedItems])]:["rookie-belt"],itemId:qe.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(qe.supplies?.bandage??0))||0,energy:Math.max(0,Number(qe.supplies?.energy??0))||0,medkit:Math.max(0,Number(qe.supplies?.medkit??1))||0,grenade:Math.max(0,Number(qe.supplies?.grenade??0))||0,bomb:Math.max(0,Number(qe.supplies?.bomb??1))||0,molotov:Math.max(0,Number(qe.supplies?.molotov??0))||0,c4:Math.max(0,Number(qe.supplies?.c4??0))||0,vest:Math.max(0,Number(qe.supplies?.vest??0))||0},shield:Math.max(0,Number(qe.shield??0))||0,abilities:qe.abilities&&typeof qe.abilities=="object"?{...qe.abilities}:{},equippedAbility:qc[qe.equippedAbility]?qe.equippedAbility:null,pistolId:en[qe.pistolId]?.category==="pistols"&&Gu.includes(qe.pistolId)?qe.pistolId:"pistol",rifleId:en[qe.rifleId]?.category==="rifles"&&Gu.includes(qe.rifleId)?qe.rifleId:"ak27",utilityId:ds.includes(qe.utilityId)?qe.utilityId:"medkit",explosiveId:In[qe.explosiveId]?.slot==="explosive"?qe.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(qe.slot)?qe.slot:"gun1",ammo:Object.fromEntries(Object.entries(Jd).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(qe.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(qe.ammo?.[n]?.reserve??e.reserve))||0}]))};L.maxHealth=Math.max(100,L.maxHealth);L.health=Math.min(L.maxHealth,L.health);const lr=al(di.shirtColor??3503301,di.skinColor??14989722);lt.add(lr.root);const Te=$x({camera:Vt,playerRoot:lr.root,head:lr.head,canvas:fn});function _v(){const n=Vd?.()??{},e=n.skinColor??di.skinColor,t=n.shirtColor??di.shirtColor;e!=null&&(di.skinColor=e),t!=null&&(di.shirtColor=t);for(const i of lr.root.children)i.isMesh&&(i===lr.head?i.material.color.set(e??i.material.color):i.material?.color?.getHexString?.()&&i.material.color.getHex()!==3160912&&i.material.color.set(t??i.material.color));Te.rig.setPalette({skinColor:di.skinColor,shirtColor:di.shirtColor}),n.outfit&&Os(n.outfit)}_v();const ee=lr.root;ee.position.set(0,65,8);const Xn=new Me,xv=new le(new yt(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new ke({color:16736109,roughness:.85,side:sn}));Xn.add(xv);const Qd=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;Qd.push(new I(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new I(0,-2.2,0))}Xn.add(new s0(new tn().setFromPoints(Qd),new Bc({color:2830132})));Xn.position.y=3.6;Xn.visible=!1;ee.add(Xn);const _i=new le(new ii(.95,.06,10,32),new Dt({color:16777215,transparent:!0,opacity:.85}));_i.rotation.x=-Math.PI/2;_i.position.y=.18;_i.visible=!1;ee.add(_i);const kt=[];let pi=1,xi=!1,Bs=!1,Es=!1,eh=0,qn=new Map,Jr=!1,th=0,Ui=!1,bc=0,Ni=!1,lo=0;const vv=24e4,se={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next")},Mv={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of se.hotbarSlots)n.addEventListener("click",()=>bs(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),bs(n.dataset.slot)},{passive:!1});se.mute&&se.mute.addEventListener("click",()=>{se.mute.textContent=wx()?"🔇":"🔊"});se.modeFfa&&se.modeFfa.addEventListener("click",()=>ih("ffa"));se.modeTeams&&se.modeTeams.addEventListener("click",()=>ih("teams"));se.podiumNext&&se.podiumNext.addEventListener("click",rh);se.modeFfa&&se.modeFfa.classList.toggle("active",L.gameMode==="ffa");se.modeTeams&&se.modeTeams.classList.toggle("active",L.gameMode==="teams");function Wu(n){const e=L.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function yv(){const n={melee:{id:L.weaponId,count:""},gun1:{id:L.pistolId,count:Wu(L.pistolId)},gun2:{id:L.rifleId,count:Wu(L.rifleId)},explosive:{id:L.explosiveId,count:`x${L.supplies[L.explosiveId]??0}`},heal:{id:L.utilityId,count:`x${L.supplies[L.utilityId]??0}`}};for(const e of se.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),r=e.querySelector(".slot-count");i&&(i.textContent=Mv[t.id]??i.textContent),r&&(r.textContent=t.count),e.classList.toggle("active",L.slot===e.dataset.slot)}}function ve(n){se.toast.textContent=n,se.toast.classList.add("visible"),clearTimeout(toastTimer),toastTimer=setTimeout(()=>se.toast.classList.remove("visible"),1800)}function nh(){const n=en[L.weaponId],e=Bi.find(t=>t.id===L.itemId)??Bi[0];return Math.round((n.damage+L.strength+(e.damage??0))*(1+L.rebirths*.2))}function Sv(){return en[L.weaponId]??en.fists}function ih(n){L.gameMode=n,zt(),se.modeFfa&&se.modeFfa.classList.toggle("active",n==="ffa"),se.modeTeams&&se.modeTeams.classList.toggle("active",n==="teams"),ve(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function cl(){Es=!0,Jr=!1,se.podium&&(se.podium.hidden=!0),eh=performance.now()+vv,qn=new Map([["player",0]]),kt.forEach((n,e)=>{n.team=L.gameMode==="teams"?e%2===0?"blue":"red":null,n.displayColor=L.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),qn.set(n.id,0)}),se.teamScore&&(se.teamScore.hidden=L.gameMode!=="teams"),ve(L.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function Ev(){let n=0,e=0;for(const[t,i]of qn)t==="player"||kt.find(o=>o.id===t)?.team==="red"?n+=i:e+=i;se.teamScore&&(se.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function bv(n){Es=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:qn.get("player")??0}];for(const r of kt)e.push({id:r.id,name:r.team==="red"?"Luchador Rojo":r.team==="blue"?"Luchador Azul":"Rival",team:r.team??null,kills:qn.get(r.id)??0});e.sort((r,o)=>o.kills-r.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(se.podiumList){se.podiumList.replaceChildren();for(let r=0;r<3;r+=1){const o=e[r];if(!o)break;const s=document.createElement("div");s.className="podium-row";const a=o.id==="player"?` · +$${t[r]}`:"";s.textContent=`${i[r]} ${o.name} · ⚔️ ${o.kills} kills${a}`,se.podiumList.append(s),o.id==="player"&&(L.money+=t[r])}if(L.gameMode==="teams"){const r=e.filter(c=>c.team==="red").reduce((c,l)=>c+l.kills,0),o=e.filter(c=>c.team==="blue").reduce((c,l)=>c+l.kills,0),s=r>=o?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${r} vs ${o} · +$400`:`🔵 Equipo Azul gana ${o} vs ${r}`,se.podiumList.append(a),s==="red"&&(L.money+=400)}}zt(),pt(),Gc(),Jr=!0,th=n+9e3,se.podium&&(se.podium.hidden=!1)}function rh(){Jr=!1,se.podium&&(se.podium.hidden=!0),cl()}function wv(n){if(!xi&&!Bs){Es=!1,se.roundClock&&(se.roundClock.hidden=!0),se.teamScore&&(se.teamScore.hidden=!0);return}if(Jr){n>=th&&rh();return}if(!Es){cl();return}const e=Math.max(0,eh-n);if(se.roundClock){se.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),r=String(t%60).padStart(2,"0");se.roundClock.textContent=`⏱ ${i}:${r}`}L.gameMode==="teams"&&Ev(),e<=0&&bv(n)}function Tv(){let n=null,e=14;for(const t of kt){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-ee.position.x,t.root.position.z-ee.position.z);i<e&&(e=i,n=t)}n&&qn.set(n.id,(qn.get(n.id)??0)+1)}function oh(){if(Ni)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){bc=performance.now();return}Ui=!Ui,ve(Ui?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function zt(){Nd("profile",L)}function Av(n){openShopKind=n,se.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",mi(),se.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function ll(){openShopKind=null,se.shopModal.hidden=!0}function gn(n,e,t){if(L.money<t){ve("No tienes suficiente dinero.");return}L.money-=t,L.ammo[n].reserve+=e,Ro(),zt(),pt(),mi(),ve(`Munición +${e} (reserva: ${L.ammo[n].reserve}).`)}function Rv(n,e,t){if(t){ve(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(L.money<n.price){ve("No tienes suficiente dinero.");return}L.money-=n.price,L.ownedWeapons.push(n.id);const i=Jd[n.id];i&&(L.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Ro()}n.type==="gun"?n.category==="pistols"?(L.pistolId=n.id,L.slot="gun1"):(L.rifleId=n.id,L.slot="gun2"):(L.weaponId=n.id,L.slot="melee"),zt(),Fr(),pt(),mi(),ve(`${n.name} equipado.`)}function Cv(n){if(n.price&&L.money<n.price){ve("No tienes suficiente dinero.");return}n.price&&(L.money-=n.price),L.abilities[n.id]=1,Ro(),L.equippedAbility=n.id,abilityState.readyAt=0,zt(),pt(),mi(),ve(`${n.name} comprada y equipada en [F] (3.0s).`)}function Pv(n){L.equippedAbility=n.id,zt(),pt(),mi(),ve(`${n.name} equipada en [F].`)}function Lv(n,e,t){if(L.money<t){ve("No tienes suficiente dinero.");return}L.money-=t,L.abilities[n.id]=e+1,Ro(),zt(),pt(),mi(),ve(`${n.name} mejorada a Nv${e+1} (${(Fs(e+1)/1e3).toFixed(1)}s).`)}function mi(){if(se.shopItems.replaceChildren(),!openShopKind)return;const n=(e,t,i,r)=>{const o=document.createElement("div");o.className="catalog-item",r&&Object.assign(o.style,r);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),o.append(s,a),se.shopItems.append(o),o};if(openShopKind==="guns"){se.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",weaponTab===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{weaponTab=e.id,mi()}),se.shopTabs.append(t)}for(const e of Ns.filter(t=>t.category===weaponTab)){const t=L.ownedWeapons.includes(e.id),i=e.category==="pistols"?L.pistolId===e.id:e.category==="rifles"?L.rifleId===e.id:L.weaponId===e.id,r=!!e.requiredKills&&L.kills<e.requiredKills,o=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${o}${r?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>Rv(e,t,r))}if(weaponTab==="melee")for(const e of Bi.filter(t=>t.type==="belt")){const t=L.ownedItems.includes(e.id),i=L.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(L.money<e.price){ve("No tienes suficiente dinero.");return}L.money-=e.price,L.ownedItems.push(e.id)}L.itemId=e.id,zt(),pt(),mi(),ve(`${e.name} equipado.`)})}else weaponTab==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>gn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>gn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>gn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>gn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>gn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>gn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>gn("mg",200,300)))}else if(openShopKind==="abilities")for(const e of Pd){const t=L.abilities[e.id]??0,i=Wc[e.rarity],r=L.equippedAbility===e.id,o=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(Fs(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${o} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":r?"Equipada [F]":"Equipar",()=>t===0?Cv(e):Pv(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<Xc){const c=Vx(e,t),l=document.createElement("button");l.textContent=`⬆️ Mejorar (+1s) · $${c.toLocaleString("es-ES")}`,l.addEventListener("click",()=>Lv(e,t,c)),a.append(l)}else{const c=document.createElement("span");c.textContent="⬆️ MÁX 7s",c.className="ability-max",a.append(c)}s.append(a)}else if(openShopKind==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>gn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>gn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>gn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>gn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>gn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>gn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>gn("mg",200,300));else for(const e of Bi.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${L.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(L.money<e.price){ve("No tienes suficiente dinero.");return}L.money-=e.price,t?e.id==="vest"?(L.shield=Math.min(100,L.shield+e.shield),ve(`${e.name}: escudo ${L.shield}.`)):(energyUntil=performance.now()+e.speedBoost*1e3,ve(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(L.supplies[e.id]=(L.supplies[e.id]??0)+1,Ro(),ve(`${e.name} comprado (llevas ${L.supplies[e.id]}).`)),zt(),pt(),mi()})}}function Gr(){return L.slot==="gun1"?en[L.pistolId]??null:L.slot==="gun2"?en[L.rifleId]??null:null}function bs(n){if(SLOTS.includes(n)){if(L.slot===n){if(n==="heal"){const e=ds[(ds.indexOf(L.utilityId)+1)%ds.length];L.utilityId=e,zt(),Fr(),Te.rig.play("equip",performance.now()),pt(),ve(`Curación: ${In[e].name}`)}if(n==="explosive"){if(Or){ph(performance.now());return}const e=gv.filter(r=>(L.supplies[r]??0)>0);if(!e.length){ve("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(L.explosiveId),i=e[(t+1)%e.length]??e[0];L.explosiveId=i,zt(),Fr(),Te.rig.play("equip",performance.now()),pt(),ve(`Explosivo: ${In[i].name}`)}return}L.slot=n,zt(),Fr(),Te.rig.play("equip",performance.now()),pt()}}function Fr(){const n=Gr();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";Te.rig.setWeapon(n.createMesh(),e)}else if(L.slot==="melee"){const e=L.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";Te.rig.setWeapon(e==="fists"?null:en[e].createMesh(),t)}else if(L.slot==="explosive"){const e=In[L.explosiveId].createMesh();e.userData.itemId=L.explosiveId,Te.rig.setWeapon(e,"item")}else if(L.slot==="heal"){const e=In[L.utilityId].createMesh();e.userData.itemId=L.utilityId,Te.rig.setWeapon(e,"item")}else Te.rig.setWeapon(null,"melee")}function pt(){const n=`${pi}/16`;se.room.textContent=n,se.status.textContent=xi?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${pi}/3 mínimo para iniciar la pelea en el pueblo`,se.health.textContent=`${Math.ceil(L.health)} / ${L.maxHealth}`,se.damage.textContent=nh(),se.money.textContent=`$${L.money}`,se.kills.textContent=L.kills,se.medkits.textContent=L.supplies[L.utilityId]??0,se.bombs.textContent=L.supplies[L.explosiveId]??0,se.shield.textContent=L.shield??0,se.rebirths.textContent=L.rebirths,se.zone.textContent=zone==="sky"?"Lobby en el Cielo · y = 65":"Pueblo-Ciudad · y = 0";const e=Gr(),t=e?L.ammo[e.id]:null;se.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:L.slot==="melee"?i=`${en[L.weaponId].name} · ${Bi.find(r=>r.id===L.itemId)?.name??""}`:L.slot==="heal"?i=`${In[L.utilityId].name} · click para usar`:L.slot==="explosive"?i=`${In[L.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",se.weapon.textContent=i,se.training.hidden=zone!=="sky",se.modePanel&&(se.modePanel.hidden=zone!=="sky"||xi),se.portal.hidden=!0,se.rebirth.disabled=L.money<1500,yv(),hh()}const Xu=["bat","chair","pistol","ak27"];function qu(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],r=al(i);r.root.position.set(e.x,e.y,e.z);const o=mv();o.group.position.y=2.35,r.root.add(o.group);const s=en[Xu[n%Xu.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),r.root.add(a),lt.add(r.root);const c=performance.now();kt.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:r.root,head:r.head,body:r.body,legs:r.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:o,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:c+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const Yu=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function Dv(n,e){const t=Yu[e]??Yu[2];return t[Math.floor(n.phase*13+e)%t.length]}function Iv(n,e,t){const i=en[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const r=i.createMesh();r.scale.setScalar(2.4),r.position.set(.42,1.12,-.22),r.rotation.set(.2,Math.PI,.12),n.root.add(r),n.weaponMesh=r,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function sh(){if(!xi){xi=!0,Gc();for(let n=kt.length-1;n>=0;n-=1)kt[n].practice||(lt.remove(kt[n].root),kt.splice(n,1));pi>=3&&Kc()&&(qu(0,{x:4,y:0,z:-6}),qu(1,{x:-5,y:0,z:-8})),ve("¡Combate abierto! Usa el portal para saltar al pueblo."),pt()}}function Uv(n){zone=n,parachuteActive=!1,Xn.visible=!1,ee.position.set(0,65,8),verticalVelocity=0,grounded=!0,fallPeakY=65,L.health=L.maxHealth,ve("Has vuelto al Lobby en el Cielo."),pt()}function Nv(){zone="town",cl(),parachuteActive=!1,Xn.visible=!1,ee.position.set(0,40,0),verticalVelocity=-2,grounded=!1,fallPeakY=40,pt(),ve("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function Fv(n=1/0){let e=null,t=n;for(const i of kt){if(!i.alive||L.gameMode==="teams"&&i.team==="red")continue;const r=Math.hypot(i.root.position.x-ee.position.x,i.root.position.z-ee.position.z),o=new I(i.root.position.x-ee.position.x,0,i.root.position.z-ee.position.z).normalize(),s=new I(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw));r<t&&(s.dot(o)>.1||r<1.25)&&(e=i,t=r)}return e?{opponent:e,distance:t}:null}function Ov(){const n=performance.now(),e=Sv(),t=Bi.find(o=>o.id===L.itemId)??Bi[0];if(n<attackAt)return;attackAt=n+Math.max(230,e.cooldown+(t.cooldown??0)),Te.rig.play("attack",n),Tu(!1);const i=Fv(e.reach+t.reach);if(!i||zone!=="town")return;Tu(!0),Ts(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let r=nh();bn("fury")&&(r=Math.round(r*1.5)),bn("godmode")&&(r*=2),Vi(i.opponent,r,n)?(ve("¡Victoria! +$100"),pt()):(bn("vampire")&&dl(Math.round(r*.5)),ve(`Golpe: ${r} de daño`))}function zv(){const n=Gr();if(n){ah(n);return}if(L.slot==="explosive"){fh(L.explosiveId);return}if(L.slot==="heal"){lh(L.utilityId);return}Ov()}function ws(n,e){const t=new vd(new tn().setFromPoints([n,e]),new Bc({color:16769658,transparent:!0,opacity:.9}));lt.add(t),tracers.push({line:t,expires:performance.now()+90})}const Bv=new ke({color:14263361,metalness:.9,roughness:.3});function kv(n,e){const t=new le(new bt(.018,.018,.055,8),Bv);t.position.copy(n),t.rotation.z=Math.PI/2,lt.add(t);const i=new I().crossVectors(e,new I(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new I(0,1.7,0)),spin:new I(Math.random()*14,Math.random()*14,Math.random()*14)})}function ah(n){const e=performance.now();if(e<nextShotAt||reloading)return;const t=L.ammo[n.id];if(t.mag<=0){nextShotAt=e+320,ve(`${n.name} sin balas: pulsa R o compra munición.`);return}nextShotAt=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&ul(),Te.rig.play("shoot",e),Ax(n.id);const i=new g0;i.far=n.range;const r=Vt.getWorldPosition(new I),o=Vt.getWorldDirection(new I),s=Te.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new I):r;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const c=Te.rig.weapon?.userData.eject;kv(c?c.getWorldPosition(new I):a.clone(),o);const l=n.pellets??1,u=new Map;for(let d=0;d<l;d+=1){const f=o.clone(),p=n.spread*(adsActive?.45:1);p&&d>0&&(f.x+=(Math.random()-.5)*p*2,f.y+=(Math.random()-.5)*p*2,f.z+=(Math.random()-.5)*p*2,f.normalize());const g=new Ps(r,f);let _=null,m=n.range;for(const b of kt){if(!b.alive||L.gameMode==="teams"&&b.team==="red")continue;const y=b.root.position.clone();if(y.y+=1.1,g.distanceToPoint(y)>.62)continue;const R=y.sub(r).dot(f);R>0&&R<m&&(_=b,m=R)}const h=r.clone().addScaledVector(f,m);if(!_&&zone==="town"){i.set(r,f);const b=i.intersectObject(It,!0).find(y=>!y.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,h.copy(b.point),Ts(b.point,16765515,6,3.2))}if(ws(a,h),!_)continue;let w=n.damage*(1+L.rebirths*.2);n.id==="shotgun"&&(w*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(w*=m>=50?1.4:m<=15?.7:1),w=Math.round(w),bn("fury")&&(w=Math.round(w*1.5)),bn("godmode")&&(w*=2),u.set(_,(u.get(_)??0)+w)}for(const[d,f]of u){const p=Vi(d,f,e);if(Ts(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),Px(),bn("vampire")&&dl(Math.round(f*.5)),p?ve("¡Baja! +$100"):l===1&&ve(`Impacto: ${f} de daño`),bn("explosive")){const g=new le(new yt(.8,14,10),new Dt({color:16753981,transparent:!0,opacity:.8}));g.position.copy(d.root.position),g.position.y+=1.1,hs(g,380,2.6);for(const _ of kt)!_.alive||_===d||Math.hypot(_.root.position.x-d.root.position.x,_.root.position.z-d.root.position.z)<=3&&Vi(_,25,e)}}pt()}function ul(){const n=Gr();if(!n||reloading)return;const e=L.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,reloadDoneAt=performance.now()+1400,Te.rig.play("reload",performance.now()),Rx(),ve("🔄 Recargando..."))}function wc(){L.health=L.maxHealth,zt(),Uv("sky")}function dl(n){L.health=Math.min(L.maxHealth,L.health+n)}function So(n,e=null){if(!Ni){if(Cx(),Vv(),Gv(e),bn("godmode")){pt();return}if(bn("guard")&&(n*=.2),L.shield>0){const t=Math.min(L.shield,n);L.shield-=t,n-=t}L.health=Math.max(0,L.health-n),L.health<=0&&(zd({zone,kills:L.kills}),Tv(),Ni=!0,lo=performance.now(),Te.rig.rig&&(Te.rig.rig.visible=!1),ve("💀 ¡Noqueado! Soltando el arma...")),pt()}}function ch(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(qn.set("player",(qn.get("player")??0)+1),Te.rig.play("celebrate",e),L.kills+=1,L.money+=100,Od(L.kills),Jc({kills:L.kills,money:L.money}),zt())}function Vi(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&qn.set(i.id,(qn.get(i.id)??0)+1),ch(n,t,!i),!0)}function lh(n){const e=In[n];if(e){if((L.supplies[n]??0)<=0){ve(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&L.health>=L.maxHealth){ve("Ya tienes la salud completa.");return}L.supplies[n]-=1,zt(),Te.rig.play("heal"),e.shield?(L.shield=Math.min(100,L.shield+e.shield),ve(`${e.name}: escudo ${L.shield}.`)):e.speedBoost?(energyUntil=performance.now()+e.speedBoost*1e3,ve(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(dl(Math.round(L.maxHealth*e.heal)),ve(`${e.name} usado: ${Math.ceil(L.health)} / ${L.maxHealth} HP.`)),pt()}}function bn(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function hs(n,e,t=1){lt.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const Aa=new Map;function Hv(n,e=1){const t=`${n}|${e}`;return Aa.has(t)||Aa.set(t,new Dt({color:n,transparent:e<1,opacity:e})),Aa.get(t)}function Ts(n,e,t,i){for(let r=0;r<t;r+=1){const o=new le(new Rt(.06,.06,.06),Hv(e));o.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:o,expires:performance.now()+380+Math.random()*280,velocity:new I(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new I(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),lt.add(o)}}function uh(n,e,t){Lx();const i=new le(new kc(.6,1,28),new Dt({color:16769704,transparent:!0,opacity:.75,side:sn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),lt.add(i);for(let r=0;r<7;r+=1){const o=Math.random()*Math.PI*2,s=new le(new yt(.32+Math.random()*.3,8,6),new Dt({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(o)*.7,e+.6+Math.random()*.8,t+Math.sin(o)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new I(Math.cos(o)*1.6,1.4+Math.random()*1.2,Math.sin(o)*1.6),gravity:.6,fade:.7}),lt.add(s)}Ts(new I(n,e+1,t),16753981,14,5)}function Vv(){se.damageVignette&&(se.damageVignette.classList.add("active"),clearTimeout(se.damageVignette._hideTimer),se.damageVignette._hideTimer=setTimeout(()=>se.damageVignette.classList.remove("active"),320))}function Gv(n){if(!se.damageIndicator||!n)return;const e=n.x-ee.position.x,t=n.z-ee.position.z,i=-Math.sin(Te.yaw),r=-Math.cos(Te.yaw),o=i*e+r*t,s=i*t-r*e;se.damageIndicator.style.transform=`rotate(${Math.atan2(s,o)}rad)`,se.damageIndicator.classList.add("visible"),clearTimeout(se.damageIndicator._hideTimer),se.damageIndicator._hideTimer=setTimeout(()=>se.damageIndicator.classList.remove("visible"),650)}function Wv(){return new I(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw))}function Ra(n,e,t){n.health-=e,n.health<=0&&(ch(n,t),ve("¡Baja! +$100"))}function dh(){const n=performance.now(),e=L.equippedAbility?qc[L.equippedAbility]:null;if(!e){ve("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){ve("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){ve(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!L.abilities[e.id]){ve("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+Fs(L.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,_i.material.color.set(Wc[e.rarity].color),_i.visible=!0,Xv(e,n),zt(),pt()}function Xv(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=Wv().multiplyScalar(7);ee.position.add(i),ee.position.x=Wt.clamp(ee.position.x,-90,90),ee.position.z=Wt.clamp(ee.position.z,-90,90),ve("💨 ¡Embestida!");for(const r of kt)r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=2.4&&Ra(r,25,e);break}case"quake":{const i=new le(new ii(1,.14,10,32),new Dt({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.25,ee.position.z),hs(i,600,8);for(const r of kt){if(!r.alive)continue;const o=r.root.position.x-ee.position.x,s=r.root.position.z-ee.position.z,a=Math.hypot(o,s);a<=8&&(Ra(r,30,e),r.root.position.x+=o/(a||1)*4,r.root.position.z+=s/(a||1)*4)}ve("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new le(new yt(3.2,14,10),new Dt({color:10133928,transparent:!0,opacity:.55}));i.position.set(ee.position.x,1.4,ee.position.z),hs(i,Fs(L.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},ve("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Vt.getWorldDirection(new I),r=ee.position.clone().addScaledVector(i,24);r.x=Wt.clamp(r.x,-90,90),r.z=Wt.clamp(r.z,-90,90),r.y=zone==="town"?Math.max(Hi(r.x,r.z),r.y-6):65,ws(Vt.getWorldPosition(new I),ee.position.clone().setY(ee.position.y+1.4)),ee.position.copy(r),ve("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=kt.filter(r=>r.alive&&Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)<=15).sort((r,o)=>Math.hypot(r.root.position.x-ee.position.x,r.root.position.z-ee.position.z)-Math.hypot(o.root.position.x-ee.position.x,o.root.position.z-ee.position.z))[0];i&&(i.stunnedUntil=t,Ra(i,25,e),ws(ee.position.clone().setY(ee.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),ve("⚡ Relámpago Paralizante.");break}case"decoy":{const i=al(8308991);i.root.position.copy(ee.position),i.root.position.y=Hi(ee.position.x,ee.position.z),lt.add(i.root),abilityState.data.decoy=i.root,ve("🪞 Clon Señuelo activo.");break}case"rocket":{verticalVelocity=16,grounded=!1,fallPeakY=Math.max(fallPeakY,ee.position.y),ve("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new le(new ii(2,.12,10,32),new Dt({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(ee.position.x,.35,ee.position.z),hs(i,700,3);for(const r of kt){if(!r.alive)continue;const o=ee.position.x-r.root.position.x,s=ee.position.z-r.root.position.z,a=Math.hypot(o,s);a<=15&&(r.root.position.x+=o/(a||1)*Math.max(0,a-3),r.root.position.z+=s/(a||1)*Math.max(0,a-3))}ve("🧲 ¡Vórtice de Atracción!");break}case"guard":ve("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":ve("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":ve("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":ve("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":ve("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":ve("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":ve("👑 Modo Dios del Ring: invencible + doble daño.");break}}function qv(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&lt.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},_i.visible=!1,pt())}function hh(n=performance.now()){if(!se.ability)return;const e=L.equippedAbility?qc[L.equippedAbility]:null;if(!e||!(L.abilities[e.id]>0)){se.ability.textContent="⚡ [F] —",se.ability.style.color="";return}const t=Wc[e.rarity];bn(e.id,n)?(se.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,se.ability.style.color=t.color):n<abilityState.readyAt?(se.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,se.ability.style.color="#94a3b8"):(se.ability.textContent="⚡ [F] ✅",se.ability.style.color=t.color)}let Or=null;const fs=[],ps=[];function fh(n){const e=In[n];if(e){if(n==="c4"&&Or){Te.rig.play("detonate"),ph(performance.now());return}if((L.supplies[n]??0)<=0){ve(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}L.supplies[n]-=1,zt(),pt(),n==="bomb"?$v(e):Yv(e)}}function Yv(n){Te.rig.play("throw");const e=Te.yaw,t=ee.position.x-Math.sin(e)*.9,i=ee.position.z-Math.cos(e)*.9,r=zone==="town"?Hi(t,i):65,o=n.createMesh();o.position.set(t,ee.position.y+1.45,i),lt.add(o),bombs.push({mesh:o,itemId:n.id,velocity:new I(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:r,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?ve("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?ve("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):ve("📡 C4 lanzada: detona con Q o [4].")}function $v(n){Te.rig.play("throw");const e=Te.yaw,t=ee.position.x-Math.sin(e)*1.1,i=ee.position.z-Math.cos(e)*1.1,r=zone==="town"?Hi(t,i):65,o=n.createMesh();o.position.set(t,ee.position.y+1.45,i),lt.add(o);const s=new le(new Ls(n.blastRadius,36),new Dt({color:16723245,transparent:!0,opacity:.3,side:sn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,r+.04,i),lt.add(s),bombs.push({mesh:o,itemId:n.id,velocity:new I(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:r,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),ve("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function ph(n){if(!Or)return;const e=Or;Or=null,mh(e,n)}function Kv(n,e,t,i,r){const o=new Me;o.position.set(n,t+.05,e);const s=new le(new Ls(i.burnRadius,30),new Dt({color:16743213,transparent:!0,opacity:.35,side:sn,depthWrite:!1}));s.rotation.x=-Math.PI/2,o.add(s);for(let a=0;a<7;a+=1){const c=new le(new Ds(.22+Math.random()*.14,.8+Math.random()*.7,8),new Dt({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),l=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;c.position.set(Math.cos(l)*u,.4,Math.sin(l)*u),o.add(c)}lt.add(o),fs.push({mesh:o,until:r+i.burnTime*1e3,nextTick:0,config:i})}function Zv(n,e){for(let t=fs.length-1;t>=0;t-=1){const i=fs[t];if(e>=i.until){lt.remove(i.mesh),i.mesh.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),fs.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let o=1;o<i.mesh.children.length;o+=1)i.mesh.children[o].scale.y=.8+.35*Math.sin(e/90+o*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const r=i.mesh.position;zone==="town"&&Math.hypot(ee.position.x-r.x,ee.position.z-r.z)<=i.config.burnRadius&&Math.abs(ee.position.y-r.y)<2.2&&So(i.config.burnDamage,r);for(const o of kt)o.alive&&(L.gameMode==="teams"&&o.team==="red"||Math.hypot(o.root.position.x-r.x,o.root.position.z-r.z)<=i.config.burnRadius&&Vi(o,i.config.burnDamage,e))}}function mh(n,e){const t=In[n.itemId]??In.bomb,i=(n.zoneMesh??n.mesh).position,r=new le(new yt(1.1,20,14),new Dt({color:16757069,transparent:!0,opacity:.85}));r.position.set(i.x,i.y+.9,i.z),lt.add(r),n.flash=r,uh(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of kt)!s.alive||L.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Vi(s,t.blastDamage,e);Math.hypot(ee.position.x-i.x,ee.position.z-i.z)<=t.blastRadius&&So(t.blastDamage,i),zt(),pt(),ve(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function jv(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(lt.remove(i.flash,i.mesh),i.zoneMesh&&lt.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){Kv(i.mesh.position.x,i.mesh.position.z,i.ground,In.molotov,e),lt.remove(i.mesh),bombs.splice(t,1),ve("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,Or=i,ve("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const r=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+r*.3,i.zoneMesh.scale.setScalar(.9+r*.1)}i.fuseEnd&&e>=i.fuseEnd&&mh(i,e)}}function hl(){const n=performance.now();if(zone==="sky"){for(const e of el)if(Math.hypot(ee.position.x-e.x,ee.position.z-e.z)<2.9){openShopKind===e.shop?ll():Av(e.shop);return}}if(zone==="sky"&&Math.hypot(ee.position.x+7,ee.position.z-5)<2.2&&n-trainingAt>1800){trainingAt=n,L.strength+=1,L.maxHealth+=5,L.health=Math.min(L.maxHealth,L.health+15),zt(),pt(),ve(`Entrenamiento: Fuerza ${L.strength} · Salud máxima ${L.maxHealth}`);return}if(zone==="sky"&&Math.hypot(ee.position.x,ee.position.z-4.5)<2.6){xi||Bs?Nv():ve("⏳ El aro se activará cuando haya 3 luchadores.");return}if(zone==="town"){const e=Jv();if(e){const t=Ns.find(i=>i.id===e.userData.weaponId);t&&L.ownedWeapons.includes(t.id)?(L.weaponId=t.id,L.slot="melee",zt(),Fr(),pt(),ve(`${t.name} recogido.`)):t&&ve(`Arma disponible en la armería: $${t.price}.`)}}}function Jv(){let n=null,e=2.1;for(const t of It.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-ee.position.x,t.position.z-ee.position.z);i<e&&(n=t,e=i)}return n}function vi(n,e){n==="attack"&&(attackHeld=e,e&&zv()),n==="aim"&&(aimHeld=e),n==="reload"&&e&&ul(),n==="jump"&&e&&grounded&&(Ui=!1,verticalVelocity=7.5,grounded=!1),n==="interact"&&e&&hl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),oh()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&bs(SLOTS[(SLOTS.indexOf(L.slot)+1)%SLOTS.length]),n==="ability"&&e&&dh()}const $u={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&hl(),n.code==="KeyC"&&!n.repeat&&oh(),n.code==="KeyT"&&!n.repeat&&!openShopKind&&Te.rig.weapon&&Te.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!openShopKind&&(Te.rig.play("celebrate",performance.now()),Gc()),n.code==="KeyR"&&ul(),n.code==="KeyQ"&&!n.repeat&&!openShopKind&&vi("attack",!0),n.code==="KeyF"&&!n.repeat&&dh(),n.code==="Escape"&&(openShopKind?ll():kd()&&Hd()&&document.pointerLockElement&&document.exitPointerLock()),$u[n.code]&&bs($u[n.code]),n.code==="Space"&&!n.repeat&&(Ui=!1,vi("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&vi("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),aimHeld=!1,attackHeld=!1});fn.addEventListener("contextmenu",n=>n.preventDefault());fn.addEventListener("mousedown",()=>{if(window.focus(),!(openShopKind||Jr||Ci.active||Ni)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==fn)try{fn.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});fn.addEventListener("mousedown",n=>{n.button===0&&vi("attack",!0),n.button===2&&vi("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&vi("attack",!1),n.button===2&&vi("aim",!1)});const Eo=document.querySelector("#move-pad"),gh=document.querySelector("#joy-knob");let bo=null;function rs(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function _h(n){const e=Eo.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,r=n.clientX-t,o=n.clientY-i,s=e.width/2,a=Math.hypot(r,o),c=Math.min(a,s),l=a>0?r/a:0,u=a>0?o/a:0;gh.style.transform=`translate(${l*c*.6}px, ${u*c*.6}px)`;const d=s*.22;rs("forward",u<-d),rs("back",u>d),rs("left",l<-d),rs("right",l>d)}Eo.addEventListener("pointerdown",n=>{n.preventDefault(),bo=n.pointerId,Eo.setPointerCapture(bo),_h(n)});Eo.addEventListener("pointermove",n=>{bo===n.pointerId&&_h(n)});for(const n of["pointerup","pointercancel"])Eo.addEventListener(n,e=>{if(bo===e.pointerId){bo=null,gh.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),vi(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>vi(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?lh(L.utilityId):fh(L.explosiveId)});let As=null;fn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(As=n.pointerId,lastPointer={x:n.clientX,y:n.clientY},fn.setPointerCapture(n.pointerId))});fn.addEventListener("pointermove",n=>{n.pointerId!==As||!lastPointer||(Te.lookBy(n.clientX-lastPointer.x,n.clientY-lastPointer.y),lastPointer={x:n.clientX,y:n.clientY})});fn.addEventListener("pointerup",n=>{n.pointerId===As&&(As=null,lastPointer=null)});se.training.addEventListener("click",hl);se.shopClose.addEventListener("click",ll);se.dev.hidden=!Kc();se.dev.addEventListener("click",()=>{xi||(pi=3,pt(),sh())});se.rebirth.addEventListener("click",()=>{if(L.money<1500){ve("Necesitas $1500 para renacer.");return}L.money-=1500,L.rebirths+=1,L.maxHealth+=25,L.health=L.maxHealth,Jc({wins:L.rebirths,money:L.money}),zt(),pt(),ve("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});Yc(()=>{pi=Math.min(16,pi+1),pi>=3?sh():pt()});Id(()=>{pi=Math.max(1,pi-1),pt()});Gd(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),jc();else if(Zc(),!("ontouchstart"in window)&&document.pointerLockElement!==fn)try{fn.requestPointerLock()?.catch?.(()=>{})}catch{}});Wd(()=>{wc(),ve("🔄 Personaje reiniciado: de vuelta al Lobby.")});Xd(n=>{Te.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?($c?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Os(e.outfit)});Yc(n=>{const t=($c?.()??[]).find(i=>i.id===n?.id);t?.outfit&&Os(t.outfit)});function Qv(n={}){n.volume!==void 0&&Tx(n.volume);const e=n.music??n.musicVolume;e!==void 0&&bx(e);const t=String(n.quality??"").toLowerCase();t==="low"?(xn.setPixelRatio(1),xn.shadowMap.enabled=!1):t==="medium"?(xn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),xn.shadowMap.enabled=!0):t==="high"&&(xn.setPixelRatio(Math.min(window.devicePixelRatio,2)),xn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(Te.sensitivity=Number(n.sensitivity)||1)}qd(Qv);const Ci=Jx({scene:lt,camera:Vt,playerRoot:ee,head:lr.head,parachute:Xn,rig:Te.rig.rig,onDone:()=>{Te.yaw=0,window.focus(),eM(),Zc()}});let Tc=0;function eM(){if(window.focus(),!(openShopKind||Jr||Ni||Ci.active)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==fn)try{fn.requestPointerLock()?.catch?.(()=>{})}catch{}}Ci.shouldPlay()&&(jc(),Tc=performance.now(),Ci.start());function xh(){const n=window.innerWidth,e=window.innerHeight;xn.setSize(n,e,!1),Vt.aspect=n/e,Vt.updateProjectionMatrix()}window.addEventListener("resize",xh);xh();Fr();pt();const tM=new m0,vh=[];for(const n of Wi){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,r=(n.maxZ-n.minZ)/2+.85;vh.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+r},{x:e,z:t-r})}function Ku(n,e,t=24){let i=null,r=1/0;for(const o of vh){const s=Math.hypot(o.x-n.x,o.z-n.z);if(s>t)continue;const a=Math.hypot(o.x-e.x,o.z-e.z);if(a<5.5)continue;const c=s-Math.min(a,28)*.55;c<r&&(r=c,i=o)}return i}function uo(n,e,t,i,r,o){const s=n.root.position;let a=e-s.x,c=t-s.z;const l=Math.hypot(a,c)||1,u=s.x,d=s.z;o<n.detourUntil?(a=n.detourX,c=n.detourZ):(a/=l,c/=l),s.x+=a*i*r,s.z+=c*i*r,s.x=Wt.clamp(s.x,-45,45),s.z=Wt.clamp(s.z,-45,45),Ss(s);const f=Math.hypot(s.x-u,s.z-d);if(i*r>.001&&f<i*r*.25&&o>=n.detourUntil){const p=n.strafePhase>Math.PI?1:-1,g=(e-s.x)/l,_=(t-s.z)/l;n.detourX=-_*p,n.detourZ=g*p,n.detourUntil=o+850}return s.y=Hi(s.x,s.z),l}function nM(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const r=n.visK;n.body.scale.y=r,n.body.position.y=.35+.68*r+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*r,n.bar.group.position.y=2.35-(1-r)*.55;for(const a of n.legs)a.visible=r>.92;const o=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=o?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const c=1.12-(1-r)*.34-s*.12;n.weaponMesh.position.y+=(c-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function iM(n,e){let t=null,i=1/0;if(!bn("ghost",e)&&!(L.gameMode==="teams"&&n.team==="red")){const r=Math.hypot(ee.position.x-n.root.position.x,ee.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!0,x:ee.position.x,y:ee.position.y,z:ee.position.z})}for(const r of kt){if(r===n||!r.alive||L.gameMode==="teams"&&r.team===n.team)continue;const o=Math.hypot(r.root.position.x-n.root.position.x,r.root.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!1,bot:r,x:r.root.position.x,y:r.root.position.y,z:r.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function Zu(n,e,t,i,r){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const o=en[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,c=Math.hypot(s,a)||1,l=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Wt.clamp(n.root.position.x+s/c*l*r*2.3,-45,45),n.root.position.z=Wt.clamp(n.root.position.z+a/c*l*r*2.3,-45,45),Ss(n.root.position),n.root.position.y=Hi(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,o?.fireRate??400),ws(n.root.position.clone().setY(n.root.position.y+1.3),new I(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||So(n.damage,n.root.position):Vi(e.bot,n.damage,i,n))}else t>1.75?uo(n,e.x,e.z,2.4,r,i):i>=n.nextAttack&&(n.nextAttack=i+(o?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||So(n.damage,n.root.position):Vi(e.bot,n.damage,i,n))}function rM(n,e,t){const i=n.root.position.x,r=n.root.position.z,o=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-r),a=new le(new yt(.16,10,8),ti(4018752));a.position.set(i,o,r),lt.add(a),ps.push({mesh:a,startX:i,startY:o,startZ:r,endX:Wt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Wt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function oM(n,e){for(let t=ps.length-1;t>=0;t-=1){const i=ps[t],r=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*r,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*r;const o=Hi(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(r*Math.PI)*(2.4+r*3)-r*Math.max(0,i.startY-o),i.mesh.rotation.x+=n*9,r<1)continue;lt.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),ps.splice(t,1),uh(i.endX,o,i.endZ);const s=3.4,a=45;for(const l of kt)!l.alive||l===i.thrower||L.gameMode==="teams"&&l.team===i.team||Math.hypot(l.root.position.x-i.endX,l.root.position.z-i.endZ)<=s&&Vi(l,a,e,i.thrower);!(L.gameMode==="teams"&&i.team==="red")&&Math.hypot(ee.position.x-i.endX,ee.position.z-i.endZ)<=s&&So(a,new I(i.endX,o,i.endZ))}}function sM(n,e){if(zone!=="town"||!xi&&!Bs)return;const t=abilityState.data.smokePos;for(const i of kt){i.bar.group.lookAt(Vt.position);const r=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(r,.001),i.bar.fill.position.x=-(1-r)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=en[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(nM(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const o=iM(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&uo(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),o&&(i.root.rotation.y=Math.atan2(o.x-i.root.position.x,o.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=en[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)uo(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(o){const p=Math.hypot(o.x-i.root.position.x,o.z-i.root.position.z),g=en[i.weaponId]?.range??40;p<=g&&Zu(i,o,p,e,n)}}continue}if(!o)continue;const s=Math.hypot(o.x-i.root.position.x,o.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const f=Ku(i.root.position,{x:o.x,z:o.z});if(f&&Math.hypot(f.x-i.root.position.x,f.z-i.root.position.z)>1.4){uo(i,f.x,f.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,Iv(i,Dv(i,a),e);continue}const c=e-(i.lastHitAt??0)<2200,l=i.ranged&&i.magLeft<=0;if((c||l)&&e>=i.reloadUntil){const f=Ku(i.root.position,{x:o.x,z:o.z});if(f){i.coverSpot=f,l?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(l){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,rM(i,o,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(en[i.weaponId]?.range??40)*.45):1.65;let d=2.5;bn("frost",e)&&s<=6&&(d*=.3),s>u?(uo(i,o.x,o.z,d,n,e),i.root.rotation.y=Math.atan2(o.x-i.root.position.x,o.z-i.root.position.z)):Zu(i,o,s,e,n)}}function Mh(){requestAnimationFrame(Mh);const n=Math.min(tM.getDelta(),.05),e=performance.now();if(Ci.active){if(Tc&&e-Tc>26e3)try{Ci.skip?.()}catch{}else try{Ci.update(e)}catch{try{Ci.skip?.()}catch{}}xn.render(lt,Vt);return}if(Ni){if(!lo||e-lo>3e3){Ni=!1,Vt.rotation.z=0,Te.rig.rig&&(Te.rig.rig.visible=!0),wc();return}const E=Math.min(1,(e-lo)/1100),T=E*E*(3-2*E);Vt.rotation.z=T*.5,Vt.position.y=Math.max(.42,Vt.position.y-n*1.15),xn.render(lt,Vt),e-lo>=1100&&(Ni=!1,Vt.rotation.z=0,Te.rig.rig&&(Te.rig.rig.visible=!0),wc());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),r=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),o=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(o)-Number(r),c=Gr();adsActive=(aimHeld||keys.has("KeyE"))&&!!c&&zone==="town"&&!openShopKind;const l=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!adsActive,u=5.5*(l?1.45:1)*(e<energyUntil?1.35:1)*(bn("godmode",e)?1.25:1)*(Ui?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(l?4:0)+(Te.rig.smoothKick??0)*9-(adsActive?3:0)));se.crosshair&&se.crosshair.style.setProperty("--gap",`${d}px`);const f=Math.hypot(s,a)||1,p=Te.yaw,g=(-Math.sin(p)*s+Math.cos(p)*a)/f,_=(-Math.cos(p)*s-Math.sin(p)*a)/f;e-bc<160&&iv(mov,e,{grounded,sprinting:l})&&(mov.slideDir=g||_?{x:g,z:_}:{x:-Math.sin(p),z:-Math.cos(p)},Fx(),bc=0,Te.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?(ee.position.x+=mov.slideDir.x*Ou*n,ee.position.z+=mov.slideDir.z*Ou*n):(ee.position.x+=g*u*n,ee.position.z+=_*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&rv(mov,e)){const E=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(p)*s+Math.cos(p)*a)/E,z:(-Math.cos(p)*s-Math.sin(p)*a)/E}:{x:-Math.sin(p),z:-Math.cos(p)},Ox(),Te.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&(ee.position.x+=mov.dashDir.x*zu*n,ee.position.z+=mov.dashDir.z*zu*n);const h=m?.95:Ui?1.05:1.62;if(Math.abs(Vt.position.y-h)>.01&&(Vt.position.y+=(h-Vt.position.y)*Math.min(1,n*9)),zone==="town"){ee.position.x=Wt.clamp(ee.position.x,-90,90),ee.position.z=Wt.clamp(ee.position.z,-90,90),Ss(ee.position);const E=Hi(ee.position.x,ee.position.z),T=keys.has("KeyE")||touchKeys.has("parachute");parachuteActive=T&&!grounded&&verticalVelocity<0&&ee.position.y>E+.5,Xn.visible=parachuteActive,parachuteActive&&(Xn.rotation.z=Math.sin(e/260)*.07),ee.position.y>E||verticalVelocity>0?(parachuteActive||(fallPeakY=Math.max(fallPeakY,ee.position.y)),verticalVelocity=parachuteActive?-4.5:verticalVelocity-18*n,ee.position.y+=verticalVelocity*n,grounded=!1,ee.position.y<=E&&(ee.position.y=E,verticalVelocity=0,grounded=!0,Xn.visible=!1,fallPeakY=E,parachuteActive&&ve("🪂 Aterrizaje suave y seguro: 0 de daño."))):(ee.position.y=E,verticalVelocity=0,grounded=!0,fallPeakY=E)}else{ee.position.x=Wt.clamp(ee.position.x,-8.4,8.4),ee.position.z=Wt.clamp(ee.position.z,-8.4,8.4),Ss(ee.position);const E=65;ee.position.y>E||verticalVelocity>0?(verticalVelocity-=18*n,ee.position.y+=verticalVelocity*n,ee.position.y<=E?(ee.position.y=E,verticalVelocity=0,grounded=!0):grounded=!1):(ee.position.y=E,grounded=!0)}zone==="sky"&&(xi||Bs)&&Math.hypot(ee.position.x,ee.position.z-4.5)<2.6&&e-ringHintAt>4500&&(ringHintAt=e,ve("🟡 [E] Saltar al Pueblo")),grounded&&!wasGrounded&&Te.rig.play("land",e),wasGrounded=grounded,Te.setAim(adsActive),Te.setScope(adsActive&&c?.id==="sniper");const w=Te.getSway();Te.rig.swayX=w.x,Te.rig.swayY=w.y,Te.updateView(n,l),Te.rig.ads+=((adsActive?1:0)-Te.rig.ads)*Math.min(1,n*10),Te.rig.bob=l?1:0;const b=Math.min(1,Math.hypot(s,a)),y=grounded&&b>0?l?1.6:1:0;Te.rig.move+=(y-Te.rig.move)*Math.min(1,n*9),Te.rig.crouch=(Te.rig.crouch??0)+((Ui?1:0)-(Te.rig.crouch??0))*Math.min(1,n*8),Te.rig.air=(Te.rig.air??0)+((grounded?0:1)-(Te.rig.air??0))*Math.min(1,n*6),Te.rig.update(e),sM(n,e),oM(n,e),jv(n,e),Zv(n,e),wv(e),qv(e),hh(e),Gi.scale.setScalar(1+Math.sin(e/300)*.04),_i.visible&&(_i.rotation.z+=n*1.5);const R=Gr();if(attackHeld&&R?.auto&&ah(R),reloading&&e>=reloadDoneAt){reloading=!1,Te.rig.play("idle",e);const E=R;if(E?.type==="gun"){const T=L.ammo[E.id],F=Math.min(E.mag-T.mag,T.reserve);T.mag+=F,T.reserve-=F,zt(),ve(`🔄 Recargada: ${T.mag} / reserva ${T.reserve}`)}}for(let E=activeFlashes.length-1;E>=0;E-=1){const T=activeFlashes[E];e>=T.until&&(T.mesh.visible=!1,activeFlashes.splice(E,1))}for(let E=tracers.length-1;E>=0;E-=1){const T=tracers[E];e>=T.expires?(lt.remove(T.line),T.line.geometry.dispose(),T.line.material.dispose(),tracers.splice(E,1)):T.line.material.opacity=Math.max(0,(T.expires-e)/90)*.9}for(let E=visualEffects.length-1;E>=0;E-=1){const T=visualEffects[E];e>=T.expires?(lt.remove(T.mesh),T.mesh.geometry.dispose(),T.sharedMaterial||T.mesh.material.dispose(),visualEffects.splice(E,1)):(T.growScale>1&&T.mesh.scale.addScalar((T.growScale-1)*n*4),T.fade&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*T.fade)),T.velocity&&(T.velocity.y-=(T.gravity??9)*n,T.mesh.position.addScaledVector(T.velocity,n),T.mesh.rotation.x+=T.spin.x*n,T.mesh.rotation.y+=T.spin.y*n,T.mesh.rotation.z+=T.spin.z*n),T.mesh.material.transparent&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*1.4)))}e-lastStateSent>100&&(Ud({id:di?.id,position:{x:ee.position.x,y:ee.position.y,z:ee.position.z},health:L.health,zone}),lastStateSent=e),xn.render(lt,Vt)}Mh();
