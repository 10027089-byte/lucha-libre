(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const il="180",wf=0,ou=1,Tf=2,qd=1,Xd=2,Mi=3,Ki=0,wn=1,dn=2,Wi=0,$o=1,su=2,ru=3,au=4,Af=5,mo=100,Rf=101,Cf=102,Pf=103,Lf=104,Df=200,If=201,Uf=202,Nf=203,ic=204,oc=205,Ff=206,Of=207,zf=208,Bf=209,kf=210,Hf=211,Gf=212,Vf=213,Wf=214,sc=0,rc=1,ac=2,Jo=3,cc=4,lc=5,uc=6,dc=7,Yd=0,qf=1,Xf=2,qi=0,Yf=1,$f=2,Kf=3,Zf=4,jf=5,Jf=6,Qf=7,$d=300,Qo=301,es=302,hc=303,fc=304,$r=306,pc=1e3,xo=1001,mc=1002,jn=1003,e0=1004,js=1005,ri=1006,da=1007,vo=1008,ui=1009,Kd=1010,Zd=1011,Us=1012,ol=1013,Mo=1014,Si=1015,qs=1016,sl=1017,rl=1018,Ns=1020,jd=35902,Jd=35899,Qd=1021,eh=1022,Kn=1023,Fs=1026,Os=1027,th=1028,al=1029,nh=1030,cl=1031,ll=1033,br=33776,wr=33777,Tr=33778,Ar=33779,gc=35840,_c=35841,xc=35842,vc=35843,Mc=36196,yc=37492,Sc=37496,Ec=37808,bc=37809,wc=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Lc=37816,Dc=37817,Ic=37818,Uc=37819,Nc=37820,Fc=37821,Oc=36492,zc=36494,Bc=36495,kc=36283,Hc=36284,Gc=36285,Vc=36286,t0=3200,n0=3201,ih=0,i0=1,Hi="",Sn="srgb",ts="srgb-linear",Nr="linear",yt="srgb",To=7680,cu=519,o0=512,s0=513,r0=514,oh=515,a0=516,c0=517,l0=518,u0=519,lu=35044,uu="300 es",ai=2e3,Fr=2001;class ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let du=1234567;const Rs=Math.PI/180,zs=180/Math.PI;function rs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function ul(n,e){return(n%e+e)%e}function d0(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function h0(n,e,t){return n!==e?(t-n)/(e-n):0}function Cs(n,e,t){return(1-t)*n+t*e}function f0(n,e,t,i){return Cs(n,e,1-Math.exp(-t*i))}function p0(n,e=1){return e-Math.abs(ul(n,e*2)-e)}function m0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function g0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function x0(n,e){return n+Math.random()*(e-n)}function v0(n){return n*(.5-Math.random())}function M0(n){n!==void 0&&(du=n);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(n){return n*Rs}function S0(n){return n*zs}function E0(n){return(n&n-1)===0&&n!==0}function b0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function T0(n,e,t,i,o){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+i)/2),u=r((e+i)/2),d=s((e-i)/2),f=r((e-i)/2),h=s((i-e)/2),_=r((i-e)/2);switch(o){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Yt={DEG2RAD:Rs,RAD2DEG:zs,generateUUID:rs,clamp:ct,euclideanModulo:ul,mapLinear:d0,inverseLerp:h0,lerp:Cs,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:_0,randFloat:x0,randFloatSpread:v0,seededRandom:M0,degToRad:y0,radToDeg:S0,isPowerOfTwo:E0,ceilPowerOfTwo:b0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:T0,normalize:fn,denormalize:Vo};class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*o+e.x,this.y=s*o+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,s,r,a){let l=i[o+0],c=i[o+1],u=i[o+2],d=i[o+3];const f=s[r+0],h=s[r+1],_=s[r+2],g=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==f||c!==h||u!==_){let m=1-a;const p=l*f+c*h+u*_+d*g,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,p*S);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*S;if(l=l*m+f*v,c=c*m+h*v,u=u*m+_*v,d=d*m+g*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,s,r){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],d=s[r],f=s[r+1],h=s[r+2],_=s[r+3];return e[t]=a*_+u*d+l*h-c*f,e[t+1]=l*_+u*f+c*d-a*h,e[t+2]=c*_+u*h+a*f-l*d,e[t+3]=u*_-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),d=a(s/2),f=l(i/2),h=l(o/2),_=l(s/2);switch(r){case"XYZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"YXZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"ZXY":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"ZYX":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"YZX":this._x=f*u*d+c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d-f*h*_;break;case"XZY":this._x=f*u*d-c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d+f*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(r-o)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(o+r)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(o+r)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(r-o)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*a+o*c-s*l,this._y=o*u+r*l+s*a-i*c,this._z=s*u+r*c+i*l-o*a,this._w=r*u-i*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*e._w+i*e._x+o*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*r+t*this._w,this._x=h*i+t*this._x,this._y=h*o+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=o*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*i),u=2*(a*t-s*o),d=2*(s*i-r*t);return this.x=t+l*c+r*d-a*u,this.y=i+l*u+a*c-s*d,this.z=o+l*d+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-i*l,this.z=i*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new L,hu=new as;class Je{constructor(e,t,i,o,s,r,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c)}set(e,t,i,o,s,r,a,l,c){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],_=i[8],g=o[0],m=o[3],p=o[6],S=o[1],b=o[4],v=o[7],R=o[2],w=o[5],A=o[8];return s[0]=r*g+a*S+l*R,s[3]=r*m+a*b+l*w,s[6]=r*p+a*v+l*A,s[1]=c*g+u*S+d*R,s[4]=c*m+u*b+d*w,s[7]=c*p+u*v+d*A,s[2]=f*g+h*S+_*R,s[5]=f*m+h*b+_*w,s[8]=f*p+h*v+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*a*c-i*s*u+i*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*r-a*c,f=a*l-u*s,h=c*s-r*l,_=t*d+i*f+o*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(o*c-u*i)*g,e[2]=(a*i-o*r)*g,e[3]=f*g,e[4]=(u*t-o*l)*g,e[5]=(o*s-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fa.makeScale(e,t)),this}rotate(e){return this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Je;function sh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A0(){const n=Or("canvas");return n.style.display="block",n}const fu={};function Bs(n){n in fu||(fu[n]=!0,console.warn(n))}function R0(n,e,t){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const pu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){const n={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===yt&&(o.r=bi(o.r),o.g=bi(o.g),o.b=bi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===yt&&(o.r=Ko(o.r),o.g=Ko(o.g),o.b=Ko(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Hi?Nr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ts]:{primaries:e,whitePoint:i,transfer:Nr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}const gt=C0();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ao;class P0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=Or("canvas")),Ao.width=e.width,Ao.height=e.height;const o=Ao.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=bi(s[r]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L0=0;class dl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(pa(o[r].image)):s.push(pa(o[r]))}else s=pa(o);i.url=s}return t||(e.images[this.uuid]=i),i}}function pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?P0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let D0=0;const ma=new L;class _n extends ss{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=xo,o=xo,s=ri,r=vo,a=Kn,l=ui,c=_n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=rs(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pc:e.x=e.x-Math.floor(e.x);break;case xo:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pc:e.y=e.y-Math.floor(e.y);break;case xo:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=$d;_n.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,i=0,o=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(h+1)/2,R=(p+1)/2,w=(u+f)/4,A=(d+g)/4,D=(_+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(b),o=w/i,s=A/i):v>R?v<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),i=w/o,s=D/o):R<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(R),i=A/s,o=D/s),this.set(i,o,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-g)/S,this.z=(f-u)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I0 extends ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const o={width:e,height:t,depth:i.depth},s=new _n(o);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new dl(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yo extends I0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rh extends _n{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class U0 extends _n{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xs{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Vn):Vn.fromBufferAttribute(s,r),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Qs.subVectors(this.max,ms),Ro.subVectors(e.a,ms),Co.subVectors(e.b,ms),Po.subVectors(e.c,ms),Li.subVectors(Co,Ro),Di.subVectors(Po,Co),so.subVectors(Ro,Po);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-so.z,so.y,Li.z,0,-Li.x,Di.z,0,-Di.x,so.z,0,-so.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-so.y,so.x,0];return!ga(t,Ro,Co,Po,Qs)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,Ro,Co,Po,Qs))?!1:(er.crossVectors(Li,Di),t=[er.x,er.y,er.z],ga(t,Ro,Co,Po,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mi=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,Js=new Xs,Ro=new L,Co=new L,Po=new L,Li=new L,Di=new L,so=new L,ms=new L,Qs=new L,er=new L,ro=new L;function ga(n,e,t,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){ro.fromArray(n,s);const a=o.x*Math.abs(ro.x)+o.y*Math.abs(ro.y)+o.z*Math.abs(ro.z),l=e.dot(ro),c=t.dot(ro),u=i.dot(ro);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const N0=new Xs,gs=new L,_a=new L;class Kr{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):N0.setFromPoints(e).getCenter(i);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(gs,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(_a)),this.expandByPoint(gs.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const gi=new L,xa=new L,tr=new L,Ii=new L,va=new L,nr=new L,Ma=new L;class Zr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){xa.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(xa);const s=e.distanceTo(t)*.5,r=-this.direction.dot(tr),a=Ii.dot(this.direction),l=-Ii.dot(tr),c=Ii.lengthSq(),u=Math.abs(1-r*r);let d,f,h,_;if(u>0)if(d=r*l-a,f=r*a-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const g=1/u;d*=g,f*=g,h=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(xa).addScaledVector(tr,f),h}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const i=gi.dot(this.direction),o=gi.dot(gi)-i*i,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,o,s){va.subVectors(t,e),nr.subVectors(i,e),Ma.crossVectors(va,nr);let r=this.direction.dot(Ma),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ii.subVectors(this.origin,e);const l=a*this.direction.dot(nr.crossVectors(Ii,nr));if(l<0)return null;const c=a*this.direction.dot(va.cross(Ii));if(c<0||l+c>r)return null;const u=-a*Ii.dot(Ma);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,i,o,s,r,a,l,c,u,d,f,h,_,g,m){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c,u,d,f,h,_,g,m)}set(e,t,i,o,s,r,a,l,c,u,d,f,h,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Lo.setFromMatrixColumn(e,0).length(),s=1/Lo.setFromMatrixColumn(e,1).length(),r=1/Lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,s=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=r*u,h=r*d,_=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+_*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=_+h*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,_=c*u,g=c*d;t[0]=f+g*a,t[4]=_*a-h,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-a,t[2]=h*a-_,t[6]=g+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,_=c*u,g=c*d;t[0]=f-g*a,t[4]=-r*d,t[8]=_+h*a,t[1]=h+_*a,t[5]=r*u,t[9]=g-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*u,h=r*d,_=a*u,g=a*d;t[0]=l*u,t[4]=_*c-h,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,h=r*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-f*d,t[8]=_*d+h,t[1]=d,t[5]=r*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=r*l,h=r*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+g,t[5]=r*u,t[9]=h*d-_,t[2]=_*d-h,t[6]=a*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,O0)}lookAt(e,t,i){const o=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ui.crossVectors(i,Rn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ui.crossVectors(i,Rn)),Ui.normalize(),ir.crossVectors(Rn,Ui),o[0]=Ui.x,o[4]=ir.x,o[8]=Rn.x,o[1]=Ui.y,o[5]=ir.y,o[9]=Rn.y,o[2]=Ui.z,o[6]=ir.z,o[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],_=i[2],g=i[6],m=i[10],p=i[14],S=i[3],b=i[7],v=i[11],R=i[15],w=o[0],A=o[4],D=o[8],y=o[12],M=o[1],I=o[5],z=o[9],H=o[13],q=o[2],Z=o[6],X=o[10],ce=o[14],W=o[3],F=o[7],oe=o[11],_e=o[15];return s[0]=r*w+a*M+l*q+c*W,s[4]=r*A+a*I+l*Z+c*F,s[8]=r*D+a*z+l*X+c*oe,s[12]=r*y+a*H+l*ce+c*_e,s[1]=u*w+d*M+f*q+h*W,s[5]=u*A+d*I+f*Z+h*F,s[9]=u*D+d*z+f*X+h*oe,s[13]=u*y+d*H+f*ce+h*_e,s[2]=_*w+g*M+m*q+p*W,s[6]=_*A+g*I+m*Z+p*F,s[10]=_*D+g*z+m*X+p*oe,s[14]=_*y+g*H+m*ce+p*_e,s[3]=S*w+b*M+v*q+R*W,s[7]=S*A+b*I+v*Z+R*F,s[11]=S*D+b*z+v*X+R*oe,s[15]=S*y+b*H+v*ce+R*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*d-o*c*d-s*a*f+i*c*f+o*a*h-i*l*h)+g*(+t*l*h-t*c*f+s*r*f-o*r*h+o*c*u-s*l*u)+m*(+t*c*d-t*a*h-s*r*d+i*r*h+s*a*u-i*c*u)+p*(-o*a*u-t*l*d+t*a*f+o*r*d-i*r*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],_=e[12],g=e[13],m=e[14],p=e[15],S=d*m*c-g*f*c+g*l*h-a*m*h-d*l*p+a*f*p,b=_*f*c-u*m*c-_*l*h+r*m*h+u*l*p-r*f*p,v=u*g*c-_*d*c+_*a*h-r*g*h-u*a*p+r*d*p,R=_*d*l-u*g*l-_*a*f+r*g*f+u*a*m-r*d*m,w=t*S+i*b+o*v+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=S*A,e[1]=(g*f*s-d*m*s-g*o*h+i*m*h+d*o*p-i*f*p)*A,e[2]=(a*m*s-g*l*s+g*o*c-i*m*c-a*o*p+i*l*p)*A,e[3]=(d*l*s-a*f*s-d*o*c+i*f*c+a*o*h-i*l*h)*A,e[4]=b*A,e[5]=(u*m*s-_*f*s+_*o*h-t*m*h-u*o*p+t*f*p)*A,e[6]=(_*l*s-r*m*s-_*o*c+t*m*c+r*o*p-t*l*p)*A,e[7]=(r*f*s-u*l*s+u*o*c-t*f*c-r*o*h+t*l*h)*A,e[8]=v*A,e[9]=(_*d*s-u*g*s-_*i*h+t*g*h+u*i*p-t*d*p)*A,e[10]=(r*g*s-_*a*s+_*i*c-t*g*c-r*i*p+t*a*p)*A,e[11]=(u*a*s-r*d*s-u*i*c+t*d*c+r*i*h-t*a*h)*A,e[12]=R*A,e[13]=(u*g*o-_*d*o+_*i*f-t*g*f-u*i*m+t*d*m)*A,e[14]=(_*a*o-r*g*o-_*i*l+t*g*l+r*i*m-t*a*m)*A,e[15]=(r*d*o-u*a*o+u*i*l-t*d*l-r*i*f+t*a*f)*A,this}scale(e){const t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),s=1-i,r=e.x,a=e.y,l=e.z,c=s*r,u=s*a;return this.set(c*r+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*r,0,c*l-o*a,u*l+o*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,s,r){return this.set(1,i,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,u=r+r,d=a+a,f=s*c,h=s*u,_=s*d,g=r*u,m=r*d,p=a*d,S=l*c,b=l*u,v=l*d,R=i.x,w=i.y,A=i.z;return o[0]=(1-(g+p))*R,o[1]=(h+v)*R,o[2]=(_-b)*R,o[3]=0,o[4]=(h-v)*w,o[5]=(1-(f+p))*w,o[6]=(m+S)*w,o[7]=0,o[8]=(_+b)*A,o[9]=(m-S)*A,o[10]=(1-(f+g))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let s=Lo.set(o[0],o[1],o[2]).length();const r=Lo.set(o[4],o[5],o[6]).length(),a=Lo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],Wn.copy(this);const c=1/s,u=1/r,d=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),i.x=s,i.y=r,i.z=a,this}makePerspective(e,t,i,o,s,r,a=ai,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-o),f=(t+e)/(t-e),h=(i+o)/(i-o);let _,g;if(l)_=s/(r-s),g=r*s/(r-s);else if(a===ai)_=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Fr)_=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,s,r,a=ai,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-o),f=-(t+e)/(t-e),h=-(i+o)/(i-o);let _,g;if(l)_=1/(r-s),g=r/(r-s);else if(a===ai)_=-2/(r-s),g=-(r+s)/(r-s);else if(a===Fr)_=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lo=new L,Wn=new Bt,F0=new L(0,0,0),O0=new L(1,1,1),Ui=new L,ir=new L,Rn=new L,gu=new Bt,_u=new as;class Dn{constructor(e=0,t=0,i=0,o=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],u=o[9],d=o[2],f=o[6],h=o[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let z0=0;const xu=new L,Do=new as,_i=new Bt,or=new L,_s=new L,B0=new L,k0=new as,vu=new L(1,0,0),Mu=new L(0,1,0),yu=new L(0,0,1),Su={type:"added"},H0={type:"removed"},Io={type:"childadded",child:null},ya={type:"childremoved",child:null};class on extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new L,t=new Dn,i=new as,o=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Je}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?or.copy(e):or.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(_s,or,this.up):_i.lookAt(or,_s,this.up),this.quaternion.setFromRotationMatrix(_i),o&&(_i.extractRotation(o.matrixWorld),Do.setFromRotationMatrix(_i),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Io.child=e,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),ya.child=e,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),h=r(e.animations),_=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=o,i;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}on.DEFAULT_UP=new L(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new L,xi=new L,Sa=new L,vi=new L,Uo=new L,No=new L,Eu=new L,Ea=new L,ba=new L,wa=new L,Ta=new Vt,Aa=new Vt,Ra=new Vt;class Yn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),qn.subVectors(e,t),o.cross(qn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){qn.subVectors(o,t),xi.subVectors(i,t),Sa.subVectors(e,t);const r=qn.dot(qn),a=qn.dot(xi),l=qn.dot(Sa),c=xi.dot(xi),u=xi.dot(Sa),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,_=(r*u-a*l)*f;return s.set(1-h-_,_,h)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,o,s,r,a,l){return this.getBarycoord(e,t,i,o,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,o,s,r){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,i),Ra.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(Ta,s.x),r.addScaledVector(Aa,s.y),r.addScaledVector(Ra,s.z),r}static isFrontFacing(e,t,i,o){return qn.subVectors(i,t),xi.subVectors(e,t),qn.cross(xi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),qn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,s){return Yn.getInterpolation(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,s=this.c;let r,a;Uo.subVectors(o,i),No.subVectors(s,i),Ea.subVectors(e,i);const l=Uo.dot(Ea),c=No.dot(Ea);if(l<=0&&c<=0)return t.copy(i);ba.subVectors(e,o);const u=Uo.dot(ba),d=No.dot(ba);if(u>=0&&d<=u)return t.copy(o);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(Uo,r);wa.subVectors(e,s);const h=Uo.dot(wa),_=No.dot(wa);if(_>=0&&h<=_)return t.copy(s);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(No,a);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return Eu.subVectors(s,o),a=(d-u)/(d-u+(h-_)),t.copy(o).addScaledVector(Eu,a);const p=1/(m+g+f);return r=g*p,a=f*p,t.copy(i).addScaledVector(Uo,r).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=gt.workingColorSpace){if(e=ul(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Ca(r,s,e+1/3),this.g=Ca(r,s,e),this.b=Ca(r,s,e-1/3)}return gt.colorSpaceToWorking(this,o),this}setStyle(e,t=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const i=ah[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return gt.workingToColorSpace(un.copy(this),e),Math.round(ct(un.r*255,0,255))*65536+Math.round(ct(un.g*255,0,255))*256+Math.round(ct(un.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(un.copy(this),t);const i=un.r,o=un.g,s=un.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=u<=.5?d/(r+a):d/(2-r-a),r){case i:l=(o-s)/d+(o<s?6:0);break;case o:l=(s-i)/d+2;break;case s:l=(i-o)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Sn){gt.workingToColorSpace(un.copy(this),e);const t=un.r,i=un.g,o=un.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(sr);const i=Cs(Ni.h,sr.h,t),o=Cs(Ni.s,sr.s,t),s=Cs(Ni.l,sr.l,t);return this.setHSL(i,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*o,this.g=s[1]*t+s[4]*i+s[7]*o,this.b=s[2]*t+s[5]*i+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new tt;tt.NAMES=ah;let G0=0;class cs extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=$o,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=oc,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==mo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new L,rr=new ot;let V0=0;class Jn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lu,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lu&&(e.usage=this.usage),e}}class ch extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lh extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let W0=0;const Fn=new Bt,Pa=new on,Fo=new L,Cn=new Xs,xs=new Xs,en=new L;class Jt extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?lh:ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Cn.min,xs.min),Cn.expandByPoint(en),en.addVectors(Cn.max,xs.max),Cn.expandByPoint(en)):(Cn.expandByPoint(xs.min),Cn.expandByPoint(xs.max))}Cn.getCenter(i);let o=0;for(let s=0,r=e.count;s<r;s++)en.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(en));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(e,c),en.add(Fo)),o=Math.max(o,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new L,l[D]=new L;const c=new L,u=new L,d=new L,f=new ot,h=new ot,_=new ot,g=new L,m=new L;function p(D,y,M){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,M),f.fromBufferAttribute(s,D),h.fromBufferAttribute(s,y),_.fromBufferAttribute(s,M),u.sub(c),d.sub(c),h.sub(f),_.sub(f);const I=1/(h.x*_.y-_.x*h.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(I),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(I),a[D].add(g),a[y].add(g),a[M].add(g),l[D].add(m),l[y].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,y=S.length;D<y;++D){const M=S[D],I=M.start,z=M.count;for(let H=I,q=I+z;H<q;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new L,v=new L,R=new L,w=new L;function A(D){R.fromBufferAttribute(o,D),w.copy(R);const y=a[D];b.copy(y),b.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(w,y);const I=v.dot(l[D])<0?-1:1;r.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,y=S.length;D<y;++D){const M=S[D],I=M.start,z=M.count;for(let H=I,q=I+z;H<q;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const o=new L,s=new L,r=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let f=0,h=e.count;f<h;f+=3){const _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),u.subVectors(r,s),d.subVectors(o,s),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,s),d.subVectors(o,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let p=0;p<u;p++)f[_++]=c[h++]}return new Jn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(o[l]=u,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bu=new Bt,ao=new Zr,ar=new Kr,wu=new L,cr=new L,lr=new L,ur=new L,La=new L,dr=new L,Tu=new L,hr=new L;class te extends on{constructor(e=new Jt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(La.fromBufferAttribute(d,e),r?dr.addScaledVector(La,u):dr.addScaledVector(La.sub(t),u))}t.add(dr)}return t}raycast(e,t){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(s),ao.copy(e.ray).recast(e.near),!(ar.containsPoint(ao.origin)===!1&&(ao.intersectSphere(ar,wu)===null||ao.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(bu.copy(s).invert(),ao.copy(e.ray).applyMatrix4(bu),!(i.boundingBox!==null&&ao.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ao)))}_computeIntersections(e,t,i){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=r[m.materialIndex],S=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=S,R=b;v<R;v+=3){const w=a.getX(v),A=a.getX(v+1),D=a.getX(v+2);o=fr(this,p,e,i,c,u,d,w,A,D),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const S=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=fr(this,r,e,i,c,u,d,S,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=r[m.materialIndex],S=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=S,R=b;v<R;v+=3){const w=v,A=v+1,D=v+2;o=fr(this,p,e,i,c,u,d,w,A,D),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const S=m,b=m+1,v=m+2;o=fr(this,r,e,i,c,u,d,S,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function q0(n,e,t,i,o,s,r,a){let l;if(e.side===wn?l=i.intersectTriangle(r,s,o,!0,a):l=i.intersectTriangle(o,s,r,e.side===Ki,a),l===null)return null;hr.copy(a),hr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:n}}function fr(n,e,t,i,o,s,r,a,l,c){n.getVertexPosition(a,cr),n.getVertexPosition(l,lr),n.getVertexPosition(c,ur);const u=q0(n,e,t,i,cr,lr,ur,Tu);if(u){const d=new L;Yn.getBarycoord(Tu,cr,lr,ur,d),o&&(u.uv=Yn.getInterpolatedAttribute(o,a,l,c,d,new ot)),s&&(u.uv1=Yn.getInterpolatedAttribute(s,a,l,c,d,new ot)),r&&(u.normal=Yn.getInterpolatedAttribute(r,a,l,c,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Yn.getNormal(cr,lr,ur,f.normal),u.face=f,u.barycoord=d}return u}class st extends Jt{constructor(e=1,t=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],d=[];let f=0,h=0;_("z","y","x",-1,-1,i,t,e,r,s,0),_("z","y","x",1,-1,i,t,-e,r,s,1),_("x","z","y",1,1,e,i,t,o,r,2),_("x","z","y",1,-1,e,i,-t,o,r,3),_("x","y","z",1,-1,e,t,i,o,s,4),_("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function _(g,m,p,S,b,v,R,w,A,D,y){const M=v/A,I=R/D,z=v/2,H=R/2,q=w/2,Z=A+1,X=D+1;let ce=0,W=0;const F=new L;for(let oe=0;oe<X;oe++){const _e=oe*I-H;for(let qe=0;qe<Z;qe++){const pt=qe*M-z;F[g]=pt*S,F[m]=_e*b,F[p]=q,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[p]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(qe/A),d.push(1-oe/D),ce+=1}}for(let oe=0;oe<D;oe++)for(let _e=0;_e<A;_e++){const qe=f+_e+Z*oe,pt=f+_e+Z*(oe+1),Tt=f+(_e+1)+Z*(oe+1),ht=f+(_e+1)+Z*oe;l.push(qe,pt,ht),l.push(pt,Tt,ht),W+=6}a.addGroup(h,W,y),h+=W,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ns(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=ns(n[t]);for(const o in i)e[o]=i[o]}return e}function X0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Y0={clone:ns,merge:pn};var $0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class dh extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new L,Au=new ot,Ru=new ot;class zn extends dh{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,i,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*i/c,o*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Oo=-90,zo=1;class Z0 extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new zn(Oo,zo,e,t);o.layers=this.layers,this.add(o);const s=new zn(Oo,zo,e,t);s.layers=this.layers,this.add(s);const r=new zn(Oo,zo,e,t);r.layers=this.layers,this.add(r);const a=new zn(Oo,zo,e,t);a.layers=this.layers,this.add(a);const l=new zn(Oo,zo,e,t);l.layers=this.layers,this.add(l);const c=new zn(Oo,zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,s),e.setRenderTarget(i,1,o),e.render(t,r),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class hh extends _n{constructor(e=[],t=Qo,i,o,s,r,a,l,c,u){super(e,t,i,o,s,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class j0 extends yo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new hh(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new st(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Wi});s.uniforms.tEquirect.value=t;const r=new te(o,s),a=t.minFilter;return t.minFilter===vo&&(t.minFilter=ri),new Z0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,o);e.setRenderTarget(s)}}class pe extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J0={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&f>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class fl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Q0 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ia=new L,ep=new L,tp=new Je;class ho{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Ia.subVectors(i,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ia),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tp.getNormalMatrix(e),o=this.coplanarPoint(Ia).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const co=new Kr,np=new ot(.5,.5),pr=new L;class pl{constructor(e=new ho,t=new ho,i=new ho,o=new ho,s=new ho,r=new ho){this.planes=[e,t,i,o,s,r]}set(e,t,i,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){const o=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],_=s[8],g=s[9],m=s[10],p=s[11],S=s[12],b=s[13],v=s[14],R=s[15];if(o[0].setComponents(c-r,h-u,p-_,R-S).normalize(),o[1].setComponents(c+r,h+u,p+_,R+S).normalize(),o[2].setComponents(c+a,h+d,p+g,R+b).normalize(),o[3].setComponents(c-a,h-d,p-g,R-b).normalize(),i)o[4].setComponents(l,f,m,v).normalize(),o[5].setComponents(c-l,h-f,p-m,R-v).normalize();else if(o[4].setComponents(c-l,h-f,p-m,R-v).normalize(),t===ai)o[5].setComponents(c+l,h+f,p+m,R+v).normalize();else if(t===Fr)o[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(e){co.center.set(0,0,0);const t=np.distanceTo(e.center);return co.radius=.7071067811865476+t,co.applyMatrix4(e.matrixWorld),this.intersectsSphere(co)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(pr.x=o.normal.x>0?e.max.x:e.min.x,pr.y=o.normal.y>0?e.max.y:e.min.y,pr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jr extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zr=new L,Br=new L,Cu=new Bt,vs=new Zr,mr=new Kr,Ua=new L,Pu=new L;class ml extends on{constructor(e=new Jt,t=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,s=t.count;o<s;o++)zr.fromBufferAttribute(t,o-1),Br.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=zr.distanceTo(Br);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(o),mr.radius+=s,e.ray.intersectsSphere(mr)===!1)return;Cu.copy(o).invert(),vs.copy(e.ray).applyMatrix4(Cu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let g=h,m=_-1;g<m;g+=c){const p=u.getX(g),S=u.getX(g+1),b=gr(this,e,vs,l,p,S,g);b&&t.push(b)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(h),p=gr(this,e,vs,l,g,m,_-1);p&&t.push(p)}}else{const h=Math.max(0,r.start),_=Math.min(f.count,r.start+r.count);for(let g=h,m=_-1;g<m;g+=c){const p=gr(this,e,vs,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=gr(this,e,vs,l,_-1,h,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function gr(n,e,t,i,o,s,r){const a=n.geometry.attributes.position;if(zr.fromBufferAttribute(a,o),Br.fromBufferAttribute(a,s),t.distanceSqToSegment(zr,Br,Ua,Pu)>i)return;Ua.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ua);if(!(c<e.near||c>e.far))return{distance:c,point:Pu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Lu=new L,Du=new L;class ip extends ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,s=t.count;o<s;o+=2)Lu.fromBufferAttribute(t,o),Du.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Lu.distanceTo(Du);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class op extends _n{constructor(e,t,i,o,s,r,a,l,c){super(e,t,i,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fh extends _n{constructor(e,t,i=Mo,o,s,r,a=jn,l=jn,c,u=Fs,d=1){if(u!==Fs&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,o,s,r,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ph extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jr extends Jt{constructor(e=1,t=1,i=4,o=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,_=i*2+s,g=o+1,m=new L,p=new L;for(let S=0;S<=_;S++){let b=0,v=0,R=0,w=0;if(S<=i){const y=S/i,M=y*Math.PI/2;v=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),b=y*d}else if(S<=i+s){const y=(S-i)/s;v=-u+y*t,R=e,w=0,b=d+y*f}else{const y=(S-i-s)/i,M=y*Math.PI/2;v=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),b=d+f+y*d}const A=Math.max(0,Math.min(1,b/h));let D=0;S===0?D=.5/o:S===_&&(D=-.5/o);for(let y=0;y<=o;y++){const M=y/o,I=M*Math.PI*2,z=Math.sin(I),H=Math.cos(I);p.x=-R*H,p.y=v,p.z=R*z,a.push(p.x,p.y,p.z),m.set(-R*H,w,R*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+D,A)}if(S>0){const y=(S-1)*g;for(let M=0;M<o;M++){const I=y+M,z=y+M+1,H=S*g+M,q=S*g+M+1;r.push(I,z,H),r.push(z,q,H)}}}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qr extends Jt{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new L,u=new ot;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=i+d/t*o;c.x=e*Math.cos(h),c.y=e*Math.sin(h),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pt extends Jt{constructor(e=1,t=1,i=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const u=[],d=[],f=[],h=[];let _=0;const g=[],m=i/2;let p=0;S(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2));function S(){const v=new L,R=new L;let w=0;const A=(t-e)/i;for(let D=0;D<=s;D++){const y=[],M=D/s,I=M*(t-e)+e;for(let z=0;z<=o;z++){const H=z/o,q=H*l+a,Z=Math.sin(q),X=Math.cos(q);R.x=I*Z,R.y=-M*i+m,R.z=I*X,d.push(R.x,R.y,R.z),v.set(Z,A,X).normalize(),f.push(v.x,v.y,v.z),h.push(H,1-M),y.push(_++)}g.push(y)}for(let D=0;D<o;D++)for(let y=0;y<s;y++){const M=g[y][D],I=g[y+1][D],z=g[y+1][D+1],H=g[y][D+1];(e>0||y!==0)&&(u.push(M,I,H),w+=3),(t>0||y!==s-1)&&(u.push(I,z,H),w+=3)}c.addGroup(p,w,0),p+=w}function b(v){const R=_,w=new ot,A=new L;let D=0;const y=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=o;z++)d.push(0,m*M,0),f.push(0,M,0),h.push(.5,.5),_++;const I=_;for(let z=0;z<=o;z++){const q=z/o*l+a,Z=Math.cos(q),X=Math.sin(q);A.x=y*X,A.y=m*M,A.z=y*Z,d.push(A.x,A.y,A.z),f.push(0,M,0),w.x=Z*.5+.5,w.y=X*.5*M+.5,h.push(w.x,w.y),_++}for(let z=0;z<o;z++){const H=R+z,q=I+z;v===!0?u.push(q,q+1,H):u.push(q+1,q,H),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ea extends Pt{constructor(e=1,t=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ea(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gl extends Jt{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const s=[],r=[];a(o),c(i),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new L,v=new L,R=new L;for(let w=0;w<t.length;w+=3)h(t[w+0],b),h(t[w+1],v),h(t[w+2],R),l(b,v,R,S)}function l(S,b,v,R){const w=R+1,A=[];for(let D=0;D<=w;D++){A[D]=[];const y=S.clone().lerp(v,D/w),M=b.clone().lerp(v,D/w),I=w-D;for(let z=0;z<=I;z++)z===0&&D===w?A[D][z]=y:A[D][z]=y.clone().lerp(M,z/I)}for(let D=0;D<w;D++)for(let y=0;y<2*(w-D)-1;y++){const M=Math.floor(y/2);y%2===0?(f(A[D][M+1]),f(A[D+1][M]),f(A[D][M])):(f(A[D][M+1]),f(A[D+1][M+1]),f(A[D+1][M]))}}function c(S){const b=new L;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(S),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function u(){const S=new L;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const v=m(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;r.push(v,1-R)}_(),d()}function d(){for(let S=0;S<r.length;S+=6){const b=r[S+0],v=r[S+2],R=r[S+4],w=Math.max(b,v,R),A=Math.min(b,v,R);w>.9&&A<.1&&(b<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),R<.2&&(r[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function h(S,b){const v=S*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function _(){const S=new L,b=new L,v=new L,R=new L,w=new ot,A=new ot,D=new ot;for(let y=0,M=0;y<s.length;y+=9,M+=6){S.set(s[y+0],s[y+1],s[y+2]),b.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),w.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),D.set(r[M+4],r[M+5]),R.copy(S).add(b).add(v).divideScalar(3);const I=m(R);g(w,M+0,S,I),g(A,M+2,b,I),g(D,M+4,v,I)}}function g(S,b,v,R){R<0&&S.x===1&&(r[b]=S.x-1),v.x===0&&v.z===0&&(r[b]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.vertices,e.indices,e.radius,e.details)}}class _l extends gl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _l(e.radius,e.detail)}}class ji extends Jt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,d=e/a,f=t/l,h=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const S=p*f-r;for(let b=0;b<c;b++){const v=b*d-s;_.push(v,-S,0),g.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const b=S+c*p,v=S+c*(p+1),R=S+1+c*(p+1),w=S+1+c*p;h.push(b,v,w),h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.width,e.height,e.widthSegments,e.heightSegments)}}class xl extends Jt{constructor(e=.5,t=1,i=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:r},i=Math.max(3,i),o=Math.max(1,o);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/o,h=new L,_=new ot;for(let g=0;g<=o;g++){for(let m=0;m<=i;m++){const p=s+m/i*r;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,u.push(_.x,_.y)}d+=f}for(let g=0;g<o;g++){const m=g*(i+1);for(let p=0;p<i;p++){const S=p+m,b=S,v=S+i+1,R=S+i+2,w=S+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ct extends Jt{constructor(e=1,t=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const u=[],d=new L,f=new L,h=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){const S=[],b=p/i;let v=0;p===0&&r===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const w=R/t;d.x=-e*Math.cos(o+w*s)*Math.sin(r+b*a),d.y=e*Math.cos(r+b*a),d.z=e*Math.sin(o+w*s)*Math.sin(r+b*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(w+v,1-b),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const b=u[p][S+1],v=u[p][S],R=u[p+1][S],w=u[p+1][S+1];(p!==0||r>0)&&h.push(b,v,w),(p!==i-1||l<Math.PI)&&h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class di extends Jt{constructor(e=1,t=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],l=[],c=[],u=new L,d=new L,f=new L;for(let h=0;h<=i;h++)for(let _=0;_<=o;_++){const g=_/o*s,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/o),c.push(h/i)}for(let h=1;h<=i;h++)for(let _=1;_<=o;_++){const g=(o+1)*h+_-1,m=(o+1)*(h-1)+_-1,p=(o+1)*(h-1)+_,S=(o+1)*h+_;r.push(g,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Te extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sp extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rp extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class mh extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ap extends mh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new Bt,Iu=new L,Uu=new L;class cp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gh extends dh{constructor(e=-1,t=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lp extends cp{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class up extends mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new lp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class dp extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class hp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Nu=new Bt;class _h{constructor(e,t,i=0,o=1/0){this.ray=new Zr(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(e,t=!0,i=[]){return Wc(e,this,i,t),i.sort(Fu),i}intersectObjects(e,t=!0,i=[]){for(let o=0,s=e.length;o<s;o++)Wc(e[o],this,i,t);return i.sort(Fu),i}}function Fu(n,e){return n.distance-e.distance}function Wc(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)Wc(s[r],e,t,!0)}}function Ou(n,e,t,i){const o=fp(i);switch(t){case Qd:return n*e;case th:return n*e/o.components*o.byteLength;case al:return n*e/o.components*o.byteLength;case nh:return n*e*2/o.components*o.byteLength;case cl:return n*e*2/o.components*o.byteLength;case eh:return n*e*3/o.components*o.byteLength;case Kn:return n*e*4/o.components*o.byteLength;case ll:return n*e*4/o.components*o.byteLength;case br:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case vc:return Math.max(n,16)*Math.max(e,8)/4;case gc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oc:case zc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(n){switch(n){case ui:case Kd:return{byteLength:1,components:1};case Us:case Zd:case qs:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Mo:case ol:case Si:return{byteLength:4,components:1};case jd:case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function xh(){let n=null,e=!1,t=null,i=null;function o(s,r){t(s,r),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function pp(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){const _=d[f],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:xp,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:yp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:bp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:zp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:qp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Kp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:am,envmap_vertex:jp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:em,fog_pars_fragment:tm,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:om,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:cm,lights_toon_pars_fragment:lm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:hm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Mm,map_fragment:ym,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:bm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Im,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Gm,packing:Vm,premultiplied_alpha_fragment:Wm,project_vertex:qm,dithering_fragment:Xm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:jm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:eg,skinning_pars_vertex:tg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:og,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:cg,transmission_pars_fragment:lg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:hg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:_g,cube_vert:xg,cube_frag:vg,depth_vert:Mg,depth_frag:yg,distanceRGBA_vert:Sg,distanceRGBA_frag:Eg,equirect_vert:bg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ig,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Hg,points_vert:Gg,points_frag:Vg,shadow_vert:Wg,shadow_frag:qg,sprite_vert:Xg,sprite_frag:Yg},ve={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},oi={basic:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:pn([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:pn([ve.lights,ve.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const _r={r:0,b:0,g:0},lo=new Dn,$g=new Bt;function Kg(n,e,t,i,o,s,r){const a=new tt(0);let l=s===!0?0:1,c,u,d=null,f=0,h=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1;const R=_(b);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=_(v);R&&(R.isCubeTexture||R.mapping===$r)?(u===void 0&&(u=new te(new st(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:ns(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),lo.copy(v.backgroundRotation),lo.x*=-1,lo.y*=-1,lo.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(lo)),u.material.toneMapped=gt.getTransfer(R.colorSpace)!==yt,(d!==R||f!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new te(new ji(2,2),new Zi({name:"BackgroundMaterial",uniforms:ns(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=gt.getTransfer(R.colorSpace)!==yt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,f=R.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(_r,uh(n)),i.buffers.color.setClear(_r.r,_r.g,_r.b,v,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:g,addToRenderList:m,dispose:S}}function Zg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let s=o,r=!1;function a(M,I,z,H,q){let Z=!1;const X=d(H,z,I);s!==X&&(s=X,c(s.object)),Z=h(M,H,z,q),Z&&_(M,H,z,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,v(M,I,z,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,I,z){const H=z.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let Z=q[I.id];Z===void 0&&(Z={},q[I.id]=Z);let X=Z[H];return X===void 0&&(X=f(l()),Z[H]=X),X}function f(M){const I=[],z=[],H=[];for(let q=0;q<t;q++)I[q]=0,z[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:H,object:M,attributes:{},index:null}}function h(M,I,z,H){const q=s.attributes,Z=I.attributes;let X=0;const ce=z.getAttributes();for(const W in ce)if(ce[W].location>=0){const oe=q[W];let _e=Z[W];if(_e===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),oe===void 0||oe.attribute!==_e||_e&&oe.data!==_e.data)return!0;X++}return s.attributesNum!==X||s.index!==H}function _(M,I,z,H){const q={},Z=I.attributes;let X=0;const ce=z.getAttributes();for(const W in ce)if(ce[W].location>=0){let oe=Z[W];oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const _e={};_e.attribute=oe,oe&&oe.data&&(_e.data=oe.data),q[W]=_e,X++}s.attributes=q,s.attributesNum=X,s.index=H}function g(){const M=s.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const z=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;z[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),q[M]!==I&&(n.vertexAttribDivisor(M,I),q[M]=I)}function S(){const M=s.newAttributes,I=s.enabledAttributes;for(let z=0,H=I.length;z<H;z++)I[z]!==M[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function b(M,I,z,H,q,Z,X){X===!0?n.vertexAttribIPointer(M,I,z,q,Z):n.vertexAttribPointer(M,I,z,H,q,Z)}function v(M,I,z,H){g();const q=H.attributes,Z=z.getAttributes(),X=I.defaultAttributeValues;for(const ce in Z){const W=Z[ce];if(W.location>=0){let F=q[ce];if(F===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const oe=F.normalized,_e=F.itemSize,qe=e.get(F);if(qe===void 0)continue;const pt=qe.buffer,Tt=qe.type,ht=qe.bytesPerElement,K=Tt===n.INT||Tt===n.UNSIGNED_INT||F.gpuType===ol;if(F.isInterleavedBufferAttribute){const ne=F.data,we=ne.stride,ke=F.offset;if(ne.isInstancedInterleavedBuffer){for(let Ue=0;Ue<W.locationSize;Ue++)p(W.location+Ue,ne.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)m(W.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Ue=0;Ue<W.locationSize;Ue++)b(W.location+Ue,_e/W.locationSize,Tt,oe,we*ht,(ke+_e/W.locationSize*Ue)*ht,K)}else{if(F.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)p(W.location+ne,F.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let ne=0;ne<W.locationSize;ne++)b(W.location+ne,_e/W.locationSize,Tt,oe,_e*ht,_e/W.locationSize*ne*ht,K)}}else if(X!==void 0){const oe=X[ce];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}S()}function R(){D();for(const M in i){const I=i[M];for(const z in I){const H=I[z];for(const q in H)u(H[q].object),delete H[q];delete I[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const I=i[M.id];for(const z in I){const H=I[z];for(const q in H)u(H[q].object),delete H[q];delete I[z]}delete i[M.id]}function A(M){for(const I in i){const z=i[I];if(z[M.id]===void 0)continue;const H=z[M.id];for(const q in H)u(H[q].object),delete H[q];delete z[M.id]}}function D(){y(),r=!0,s!==o&&(s=o,c(s.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function jg(n,e,t){let i;function o(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let _=0;_<d;_++)h+=u[_];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)r(c[_],u[_],f[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*f[g];t.update(_,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jg(n,e,t,i){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ui&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Qg(n){const e=this;let t=null,i=0,o=!1,s=!1;const r=new ho,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||o;return o=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!o||_===null||_.length===0||s&&!m)s?u(null):c();else{const S=s?0:i,b=S*4;let v=p.clippingState||null;l.value=v,v=u(_,f,b,h);for(let R=0;R!==b;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=h+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=h;b!==g;++b,v+=4)r.copy(d[b]).applyMatrix4(S,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function e_(n){let e=new WeakMap;function t(r,a){return a===hc?r.mapping=Qo:a===fc&&(r.mapping=es),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===hc||a===fc)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new j0(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",o),t(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const qo=4,zu=[.125,.215,.35,.446,.526,.582],go=20,Fa=new gh,Bu=new tt;let Oa=null,za=0,Ba=0,ka=!1;const fo=(1+Math.sqrt(5))/2,Bo=1/fo,ku=[new L(-fo,Bo,0),new L(fo,Bo,0),new L(-Bo,0,fo),new L(Bo,0,fo),new L(0,fo,-Bo),new L(0,fo,Bo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],t_=new L;class Hu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,s={}){const{size:r=256,position:a=t_}=s;Oa=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,za,Ba),this._renderer.xr.enabled=ka,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qo||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:qs,format:Kn,colorSpace:ts,depthBuffer:!1},o=Gu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(s)),this._blurMaterial=i_(s,e,t)}return o}_compileMaterial(e){const t=new te(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,i,o,s){const l=new zn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Bu),d.toneMapping=qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const g=new It({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new te(new st,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Bu),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));const R=this._cubeSize;xr(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Qo||e.mapping===es;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new te(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ku[(o-s-1)%ku.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,o,"latitudinal",s),this._halfBlur(r,e,i,i,o,"longitudinal",s)}_halfBlur(e,t,i,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new te(this._lodPlanes[o],c),f=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*go-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):go;m>go&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${go}`);const p=[];let S=0;for(let A=0;A<go;++A){const D=A/g,y=Math.exp(-D*D/2);p.push(y),A===0?S+=y:A<m&&(S+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-qo?o-b+qo:0),w=4*(this._cubeSize-v);xr(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Fa)}}function n_(n){const e=[],t=[],i=[];let o=n;const s=n-qo+1+zu.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);t.push(a);let l=1/a;r>n-qo?l=zu[r-n+qo-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,_=6,g=3,m=2,p=1,S=new Float32Array(g*_*h),b=new Float32Array(m*_*h),v=new Float32Array(p*_*h);for(let w=0;w<h;w++){const A=w%3*2/3-1,D=w>2?0:-1,y=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];S.set(y,g*_*w),b.set(f,m*_*w);const M=[w,w,w,w,w,w];v.set(M,p*_*w)}const R=new Jt;R.setAttribute("position",new Jn(S,g)),R.setAttribute("uv",new Jn(b,m)),R.setAttribute("faceIndex",new Jn(v,p)),e.push(R),o>qo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gu(n,e,t){const i=new yo(n,e,t);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function i_(n,e,t){const i=new Float32Array(go),o=new L(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:go,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Vu(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Wu(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function o_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===hc||l===fc,u=l===Qo||l===es;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&o(h)?(t===null&&(t=new Hu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function s_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Bs("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function r_(n,e,t,i){const o={},s=new WeakMap;function r(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete o[f.id];const h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,_=d.attributes.position;let g=0;if(h!==null){const S=h.array;g=h.version;for(let b=0,v=S.length;b<v;b+=3){const R=S[b+0],w=S[b+1],A=S[b+2];f.push(R,w,w,A,A,R)}}else if(_!==void 0){const S=_.array;g=_.version;for(let b=0,v=S.length/3-1;b<v;b+=3){const R=b+0,w=b+1,A=b+2;f.push(R,w,w,A,A,R)}}else return;const m=new(sh(f)?lh:ch)(f,1);m.version=g;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){const f=s.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function a_(n,e,t){let i;function o(f){i=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*r),t.update(h,i,1)}function c(f,h,_){_!==0&&(n.drawElementsInstanced(i,h,s,f*r,_),t.update(h,i,_))}function u(f,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];t.update(m,i,1)}function d(f,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=h[S]*g[S];t.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function c_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function l_(n,e,t){const i=new WeakMap,o=new Vt;function s(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*R*4*d),A=new rh(w,v,R,d);A.type=Si,A.needsUpdate=!0;const D=b*4;for(let M=0;M<d;M++){const I=m[M],z=p[M],H=S[M],q=v*R*4*M;for(let Z=0;Z<I.count;Z++){const X=Z*D;h===!0&&(o.fromBufferAttribute(I,Z),w[q+X+0]=o.x,w[q+X+1]=o.y,w[q+X+2]=o.z,w[q+X+3]=0),_===!0&&(o.fromBufferAttribute(z,Z),w[q+X+4]=o.x,w[q+X+5]=o.y,w[q+X+6]=o.z,w[q+X+7]=0),g===!0&&(o.fromBufferAttribute(H,Z),w[q+X+8]=o.x,w[q+X+9]=o.y,w[q+X+10]=o.z,w[q+X+11]=H.itemSize===4?o.w:1)}}f={count:d,texture:A,size:new ot(v,R)},i.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function u_(n,e,t,i){let o=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const vh=new _n,qu=new fh(1,1),Mh=new rh,yh=new U0,Sh=new hh,Xu=[],Yu=[],$u=new Float32Array(16),Ku=new Float32Array(9),Zu=new Float32Array(4);function ls(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let s=Xu[o];if(s===void 0&&(s=new Float32Array(o),Xu[o]=s),e!==0){i.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(s,a)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function m_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Zu.set(i),n.uniformMatrix2fv(this.addr,!1,Zu),jt(t,i)}}function g_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),jt(t,i)}}function __(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),jt(t,i)}}function x_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function M_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function S_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function b_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function w_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function T_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(qu.compareFunction=oh,s=qu):s=vh,t.setTexture2D(e||s,o)}function A_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||yh,o)}function R_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||Sh,o)}function C_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Mh,o)}function P_(n){switch(n){case 5126:return d_;case 35664:return h_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return x_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return y_;case 5125:return S_;case 36294:return E_;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function L_(n,e){n.uniform1fv(this.addr,e)}function D_(n,e){const t=ls(e,this.size,2);n.uniform2fv(this.addr,t)}function I_(n,e){const t=ls(e,this.size,3);n.uniform3fv(this.addr,t)}function U_(n,e){const t=ls(e,this.size,4);n.uniform4fv(this.addr,t)}function N_(n,e){const t=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F_(n,e){const t=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O_(n,e){const t=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z_(n,e){n.uniform1iv(this.addr,e)}function B_(n,e){n.uniform2iv(this.addr,e)}function k_(n,e){n.uniform3iv(this.addr,e)}function H_(n,e){n.uniform4iv(this.addr,e)}function G_(n,e){n.uniform1uiv(this.addr,e)}function V_(n,e){n.uniform2uiv(this.addr,e)}function W_(n,e){n.uniform3uiv(this.addr,e)}function q_(n,e){n.uniform4uiv(this.addr,e)}function X_(n,e,t){const i=this.cache,o=e.length,s=ta(t,o);Zt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==o;++r)t.setTexture2D(e[r]||vh,s[r])}function Y_(n,e,t){const i=this.cache,o=e.length,s=ta(t,o);Zt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||yh,s[r])}function $_(n,e,t){const i=this.cache,o=e.length,s=ta(t,o);Zt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==o;++r)t.setTextureCube(e[r]||Sh,s[r])}function K_(n,e,t){const i=this.cache,o=e.length,s=ta(t,o);Zt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||Mh,s[r])}function Z_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return I_;case 35666:return U_;case 35674:return N_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}class j_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}}class J_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}}class Q_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],i)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function ju(n,e){n.seq.push(e),n.map[e.id]=e}function ex(n,e,t){const i=n.name,o=i.length;for(Ha.lastIndex=0;;){const s=Ha.exec(i),r=Ha.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){ju(t,c===void 0?new j_(a,n,e):new J_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Q_(a),ju(t,d)),t=d}}}class Rr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),r=e.getUniformLocation(t,s.name);ex(s,r,this)}}setValue(e,t,i,o){const s=this.map[t];s!==void 0&&s.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&i.push(r)}return i}}function Ju(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tx=37297;let nx=0;function ix(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const Qu=new Je;function ox(n){gt._getMatrix(Qu,gt.workingColorSpace,n);const e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Nr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ed(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ix(n.getShaderSource(e),a)}else return s}function sx(n,e){const t=ox(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rx(n,e){let t;switch(e){case Yf:t="Linear";break;case $f:t="Reinhard";break;case Kf:t="Cineon";break;case Zf:t="ACESFilmic";break;case Jf:t="AgX";break;case Qf:t="Neutral";break;case jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vr=new L;function ax(){gt.getLuminanceCoefficients(vr);const n=vr.x.toFixed(4),e=vr.y.toFixed(4),t=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function lx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(e,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function bs(n){return n!==""}function td(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(n){return n.replace(dx,fx)}const hx=new Map;function fx(n,e){let t=et[e];if(t===void 0){const i=hx.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(n){return n.replace(px,mx)}function mx(n,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function od(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function gx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function _x(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qo:case es:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function vx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function Mx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yx(n,e,t,i){const o=n.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=gx(t),c=_x(t),u=xx(t),d=vx(t),f=Mx(t),h=cx(t),_=lx(s),g=o.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?et.tonemapping_pars_fragment:"",t.toneMapping!==qi?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),r=qc(r),r=td(r,t),r=nd(r,t),a=qc(a),a=td(a,t),a=nd(a,t),r=id(r),a=id(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+m+r,v=S+p+a,R=Ju(o,o.VERTEX_SHADER,b),w=Ju(o,o.FRAGMENT_SHADER,v);o.attachShader(g,R),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function A(I){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(g)||"",H=o.getShaderInfoLog(R)||"",q=o.getShaderInfoLog(w)||"",Z=z.trim(),X=H.trim(),ce=q.trim();let W=!0,F=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,R,w);else{const oe=ed(o,R,"vertex"),_e=ed(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+oe+`
`+_e)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ce==="")&&(F=!1);F&&(I.diagnostics={runnable:W,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:ce,prefix:p}})}o.deleteShader(R),o.deleteShader(w),D=new Rr(o,g),y=ux(o,g)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,tx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=w,this}let Sx=0;class Ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bx(e),t.set(e,i)),i}}class bx{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}}function wx(n,e,t,i,o,s,r){const a=new hl,l=new Ex,c=new Set,u=[],d=o.logarithmicDepthBuffer,f=o.vertexTextures;let h=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,I,z,H){const q=z.fog,Z=H.geometry,X=y.isMeshStandardMaterial?z.environment:null,ce=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),W=ce&&ce.mapping===$r?ce.image.height:null,F=_[y.type];y.precision!==null&&(h=o.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=oe!==void 0?oe.length:0;let qe=0;Z.morphAttributes.position!==void 0&&(qe=1),Z.morphAttributes.normal!==void 0&&(qe=2),Z.morphAttributes.color!==void 0&&(qe=3);let pt,Tt,ht,K;if(F){const xt=oi[F];pt=xt.vertexShader,Tt=xt.fragmentShader}else pt=y.vertexShader,Tt=y.fragmentShader,l.update(y),ht=l.getVertexShaderID(y),K=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),ke=H.isInstancedMesh===!0,Ue=H.isBatchedMesh===!0,rt=!!y.map,Qt=!!y.matcap,C=!!ce,Et=!!y.aoMap,$e=!!y.lightMap,Be=!!y.bumpMap,Ce=!!y.normalMap,At=!!y.displacementMap,Pe=!!y.emissiveMap,Y=!!y.metalnessMap,se=!!y.roughnessMap,Q=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,k=y.iridescence>0,J=y.sheen>0,re=y.transmission>0,$=Q&&!!y.anisotropyMap,Oe=T&&!!y.clearcoatMap,me=T&&!!y.clearcoatNormalMap,Ie=T&&!!y.clearcoatRoughnessMap,Ne=k&&!!y.iridescenceMap,de=k&&!!y.iridescenceThicknessMap,Ee=J&&!!y.sheenColorMap,Ve=J&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,ye=!!y.specularColorMap,je=!!y.specularIntensityMap,U=re&&!!y.transmissionMap,he=re&&!!y.thicknessMap,xe=!!y.gradientMap,Re=!!y.alphaMap,le=y.alphaTest>0,ie=!!y.alphaHash,De=!!y.extensions;let Ze=qi;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ze=n.toneMapping);const Rt={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:Tt,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:Ue,batchingColor:Ue&&H._colorsTexture!==null,instancing:ke,instancingColor:ke&&H.instanceColor!==null,instancingMorph:ke&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ts,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:Qt,envMap:C,envMapMode:C&&ce.mapping,envMapCubeUVHeight:W,aoMap:Et,lightMap:$e,bumpMap:Be,normalMap:Ce,displacementMap:f&&At,emissiveMap:Pe,normalMapObjectSpace:Ce&&y.normalMapType===i0,normalMapTangentSpace:Ce&&y.normalMapType===ih,metalnessMap:Y,roughnessMap:se,anisotropy:Q,anisotropyMap:$,clearcoat:T,clearcoatMap:Oe,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:k,iridescenceMap:Ne,iridescenceThicknessMap:de,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:Fe,specularColorMap:ye,specularIntensityMap:je,transmission:re,transmissionMap:U,thicknessMap:he,gradientMap:xe,opaque:y.transparent===!1&&y.blending===$o&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:ie,combine:y.combine,mapUv:rt&&g(y.map.channel),aoMapUv:Et&&g(y.aoMap.channel),lightMapUv:$e&&g(y.lightMap.channel),bumpMapUv:Be&&g(y.bumpMap.channel),normalMapUv:Ce&&g(y.normalMap.channel),displacementMapUv:At&&g(y.displacementMap.channel),emissiveMapUv:Pe&&g(y.emissiveMap.channel),metalnessMapUv:Y&&g(y.metalnessMap.channel),roughnessMapUv:se&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:Oe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:me&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(y.sheenRoughnessMap.channel),specularMapUv:Fe&&g(y.specularMap.channel),specularColorMapUv:ye&&g(y.specularColorMap.channel),specularIntensityMapUv:je&&g(y.specularIntensityMap.channel),transmissionMapUv:U&&g(y.transmissionMap.channel),thicknessMapUv:he&&g(y.thicknessMap.channel),alphaMapUv:Re&&g(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ce||Q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(rt||Re),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Pe&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(S(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=_[y.type];let I;if(M){const z=oi[M];I=Y0.clone(z.uniforms)}else I=y.uniforms;return I}function R(y,M){let I;for(let z=0,H=u.length;z<H;z++){const q=u[z];if(q.cacheKey===M){I=q,++I.usedTimes;break}}return I===void 0&&(I=new yx(n,M,y,s),u.push(I)),I}function w(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:D}}function Tx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:s}}function Ax(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rd(){const n=[];let e=0;const t=[],i=[],o=[];function s(){e=0,t.length=0,i.length=0,o.length=0}function r(d,f,h,_,g,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function a(d,f,h,_,g,m){const p=r(d,f,h,_,g,m);h.transmission>0?i.push(p):h.transparent===!0?o.push(p):t.push(p)}function l(d,f,h,_,g,m){const p=r(d,f,h,_,g,m);h.transmission>0?i.unshift(p):h.transparent===!0?o.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||Ax),i.length>1&&i.sort(f||sd),o.length>1&&o.sort(f||sd)}function u(){for(let d=e,f=n.length;d<f;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:o,init:s,push:a,unshift:l,finish:u,sort:c}}function Rx(){let n=new WeakMap;function e(i,o){const s=n.get(i);let r;return s===void 0?(r=new rd,n.set(i,[r])):o>=s.length?(r=new rd,s.push(r)):r=s[o],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Px(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Lx=0;function Dx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ix(n){const e=new Cx,t=Px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const o=new L,s=new Bt,r=new Bt;function a(c){let u=0,d=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let h=0,_=0,g=0,m=0,p=0,S=0,b=0,v=0,R=0,w=0,A=0;c.sort(Dx);for(let y=0,M=c.length;y<M;y++){const I=c[y],z=I.color,H=I.intensity,q=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=z.r*H,d+=z.g*H,f+=z.b*H;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],H);A++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ce=I.shadow,W=t.get(I);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=I.shadow.matrix,S++}i.directional[h]=X,h++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[g]=X;const ce=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,ce.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[g]=ce.matrix,I.castShadow){const W=t.get(I);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=Z,v++}g++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const ce=I.shadow,W=t.get(I);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,W.shadowCameraNear=ce.camera.near,W.shadowCameraFar=ce.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=I.shadow.matrix,b++}i.point[_]=X,_++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(H),X.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==h||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,D.directionalLength=h,D.pointLength=_,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=A,i.version=Lx++)}function l(c,u){let d=0,f=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const b=c[p];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(b.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(b.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function ad(n){const e=new Ix(n),t=[],i=[];function o(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function r(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Ux(n){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new ad(n),e.set(o,[a])):s>=r.length?(a=new ad(n),r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`;function Ox(n,e,t){let i=new pl;const o=new ot,s=new ot,r=new Vt,a=new sp({depthPacking:n0}),l=new rp,c={},u=t.maxTextureSize,d={[Ki]:wn,[wn]:Ki,[dn]:dn},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Nx,fragmentShader:Fx}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const _=new Jt;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new te(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let p=this.type;this.render=function(w,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Wi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=p!==Mi&&this.type===Mi,q=p===Mi&&this.type!==Mi;for(let Z=0,X=w.length;Z<X;Z++){const ce=w[Z],W=ce.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),s.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/F.x),o.x=s.x*F.x,W.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/F.y),o.y=s.y*F.y,W.mapSize.y=s.y)),W.map===null||H===!0||q===!0){const _e=this.type!==Mi?{minFilter:jn,magFilter:jn}:{};W.map!==null&&W.map.dispose(),W.map=new yo(o.x,o.y,_e),W.map.texture.name=ce.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const oe=W.getViewportCount();for(let _e=0;_e<oe;_e++){const qe=W.getViewport(_e);r.set(s.x*qe.x,s.y*qe.y,s.x*qe.z,s.y*qe.w),z.viewport(r),W.updateMatrices(ce,_e),i=W.getFrustum(),v(A,D,W.camera,ce,this.type)}W.isPointLightShadow!==!0&&this.type===Mi&&S(W,D),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,I)};function S(w,A){const D=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yo(o.x,o.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,D,f,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,D,h,g,null)}function b(w,A,D,y){let M=null;const I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=M.uuid,H=A.uuid;let q=c[z];q===void 0&&(q={},c[z]=q);let Z=q[H];Z===void 0&&(Z=M.clone(),q[H]=Z,A.addEventListener("dispose",R)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,y===Mi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=D}return M}function v(w,A,D,y,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const H=e.update(w),q=w.material;if(Array.isArray(q)){const Z=H.groups;for(let X=0,ce=Z.length;X<ce;X++){const W=Z[X],F=q[W.materialIndex];if(F&&F.visible){const oe=b(w,F,y,M);w.onBeforeShadow(n,w,A,D,H,oe,W),n.renderBufferDirect(D,null,H,oe,w,W),w.onAfterShadow(n,w,A,D,H,oe,W)}}}else if(q.visible){const Z=b(w,q,y,M);w.onBeforeShadow(n,w,A,D,H,Z,null),n.renderBufferDirect(D,null,H,Z,w,null),w.onAfterShadow(n,w,A,D,H,Z,null)}}const z=w.children;for(let H=0,q=z.length;H<q;H++)v(z[H],A,D,y,M)}function R(w){w.target.removeEventListener("dispose",R);for(const D in c){const y=c[D],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const zx={[sc]:rc,[ac]:uc,[cc]:dc,[Jo]:lc,[rc]:sc,[uc]:ac,[dc]:cc,[lc]:Jo};function Bx(n,e){function t(){let U=!1;const he=new Vt;let xe=null;const Re=new Vt(0,0,0,0);return{setMask:function(le){xe!==le&&!U&&(n.colorMask(le,le,le,le),xe=le)},setLocked:function(le){U=le},setClear:function(le,ie,De,Ze,Rt){Rt===!0&&(le*=Ze,ie*=Ze,De*=Ze),he.set(le,ie,De,Ze),Re.equals(he)===!1&&(n.clearColor(le,ie,De,Ze),Re.copy(he))},reset:function(){U=!1,xe=null,Re.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,xe=null,Re=null,le=null;return{setReversed:function(ie){if(he!==ie){const De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),he=ie;const Ze=le;le=null,this.setClear(Ze)}},getReversed:function(){return he},setTest:function(ie){ie?ne(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ie){xe!==ie&&!U&&(n.depthMask(ie),xe=ie)},setFunc:function(ie){if(he&&(ie=zx[ie]),Re!==ie){switch(ie){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case cc:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ie}},setLocked:function(ie){U=ie},setClear:function(ie){le!==ie&&(he&&(ie=1-ie),n.clearDepth(ie),le=ie)},reset:function(){U=!1,xe=null,Re=null,le=null,he=!1}}}function o(){let U=!1,he=null,xe=null,Re=null,le=null,ie=null,De=null,Ze=null,Rt=null;return{setTest:function(xt){U||(xt?ne(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(xt){he!==xt&&!U&&(n.stencilMask(xt),he=xt)},setFunc:function(xt,pi,ii){(xe!==xt||Re!==pi||le!==ii)&&(n.stencilFunc(xt,pi,ii),xe=xt,Re=pi,le=ii)},setOp:function(xt,pi,ii){(ie!==xt||De!==pi||Ze!==ii)&&(n.stencilOp(xt,pi,ii),ie=xt,De=pi,Ze=ii)},setLocked:function(xt){U=xt},setClear:function(xt){Rt!==xt&&(n.clearStencil(xt),Rt=xt)},reset:function(){U=!1,he=null,xe=null,Re=null,le=null,ie=null,De=null,Ze=null,Rt=null}}}const s=new t,r=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,h=[],_=null,g=!1,m=null,p=null,S=null,b=null,v=null,R=null,w=null,A=new tt(0,0,0),D=0,y=!1,M=null,I=null,z=null,H=null,q=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ce=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ce>=1):W.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ce>=2);let F=null,oe={};const _e=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),pt=new Vt().fromArray(_e),Tt=new Vt().fromArray(qe);function ht(U,he,xe,Re){const le=new Uint8Array(4),ie=n.createTexture();n.bindTexture(U,ie),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<xe;De++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(he+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ie}const K={};K[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),r.setFunc(Jo),Be(!1),Ce(ou),ne(n.CULL_FACE),Et(Wi);function ne(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function we(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function ke(U,he){return d[U]!==he?(n.bindFramebuffer(U,he),d[U]=he,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ue(U,he){let xe=h,Re=!1;if(U){xe=f.get(he),xe===void 0&&(xe=[],f.set(he,xe));const le=U.textures;if(xe.length!==le.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,De=le.length;ie<De;ie++)xe[ie]=n.COLOR_ATTACHMENT0+ie;xe.length=le.length,Re=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Re=!0);Re&&n.drawBuffers(xe)}function rt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const Qt={[mo]:n.FUNC_ADD,[Rf]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};Qt[Pf]=n.MIN,Qt[Lf]=n.MAX;const C={[Df]:n.ZERO,[If]:n.ONE,[Uf]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[zf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Gf]:n.ONE_MINUS_CONSTANT_COLOR,[Vf]:n.CONSTANT_ALPHA,[Wf]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(U,he,xe,Re,le,ie,De,Ze,Rt,xt){if(U===Wi){g===!0&&(we(n.BLEND),g=!1);return}if(g===!1&&(ne(n.BLEND),g=!0),U!==Af){if(U!==m||xt!==y){if((p!==mo||v!==mo)&&(n.blendEquation(n.FUNC_ADD),p=mo,v=mo),xt)switch(U){case $o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,R=null,w=null,A.set(0,0,0),D=0,m=U,y=xt}return}le=le||he,ie=ie||xe,De=De||Re,(he!==p||le!==v)&&(n.blendEquationSeparate(Qt[he],Qt[le]),p=he,v=le),(xe!==S||Re!==b||ie!==R||De!==w)&&(n.blendFuncSeparate(C[xe],C[Re],C[ie],C[De]),S=xe,b=Re,R=ie,w=De),(Ze.equals(A)===!1||Rt!==D)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Rt),A.copy(Ze),D=Rt),m=U,y=!1}function $e(U,he){U.side===dn?we(n.CULL_FACE):ne(n.CULL_FACE);let xe=U.side===wn;he&&(xe=!xe),Be(xe),U.blending===$o&&U.transparent===!1?Et(Wi):Et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const Re=U.stencilWrite;a.setTest(Re),Re&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Ce(U){U!==wf?(ne(n.CULL_FACE),U!==I&&(U===ou?n.cullFace(n.BACK):U===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),I=U}function At(U){U!==z&&(X&&n.lineWidth(U),z=U)}function Pe(U,he,xe){U?(ne(n.POLYGON_OFFSET_FILL),(H!==he||q!==xe)&&(n.polygonOffset(he,xe),H=he,q=xe)):we(n.POLYGON_OFFSET_FILL)}function Y(U){U?ne(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function se(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function Q(U,he,xe){xe===void 0&&(F===null?xe=n.TEXTURE0+Z-1:xe=F);let Re=oe[xe];Re===void 0&&(Re={type:void 0,texture:void 0},oe[xe]=Re),(Re.type!==U||Re.texture!==he)&&(F!==xe&&(n.activeTexture(xe),F=xe),n.bindTexture(U,he||K[U]),Re.type=U,Re.texture=he)}function T(){const U=oe[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){pt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function Ve(U){Tt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function Fe(U,he){let xe=c.get(he);xe===void 0&&(xe=new WeakMap,c.set(he,xe));let Re=xe.get(U);Re===void 0&&(Re=n.getUniformBlockIndex(he,U.name),xe.set(U,Re))}function ye(U,he){const Re=c.get(he).get(U);l.get(he)!==Re&&(n.uniformBlockBinding(he,Re,U.__bindingPointIndex),l.set(he,Re))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,oe={},d={},f=new WeakMap,h=[],_=null,g=!1,m=null,p=null,S=null,b=null,v=null,R=null,w=null,A=new tt(0,0,0),D=0,y=!1,M=null,I=null,z=null,H=null,q=null,pt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ne,disable:we,bindFramebuffer:ke,drawBuffers:Ue,useProgram:rt,setBlending:Et,setMaterial:$e,setFlipSided:Be,setCullFace:Ce,setLineWidth:At,setPolygonOffset:Pe,setScissorTest:Y,activeTexture:se,bindTexture:Q,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ne,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:ye,texStorage2D:me,texStorage3D:Ie,texSubImage2D:J,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Oe,scissor:Ee,viewport:Ve,reset:je}}function kx(n,e,t,i,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return h?new OffscreenCanvas(T,x):Or("canvas")}function g(T,x,k){let J=1;const re=Q(T);if((re.width>k||re.height>k)&&(J=k/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(J*re.width),Oe=Math.floor(J*re.height);d===void 0&&(d=_($,Oe));const me=x?_($,Oe):d;return me.width=$,me.height=Oe,me.getContext("2d").drawImage(T,0,0,$,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Oe+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,k,J,re=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Oe=re?Nr:gt.getTransfer(J);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Oe===yt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,x){let k;return T?x===null||x===Mo||x===Ns?k=n.DEPTH24_STENCIL8:x===Si?k=n.DEPTH32F_STENCIL8:x===Us&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mo||x===Ns?k=n.DEPTH_COMPONENT24:x===Si?k=n.DEPTH_COMPONENT32F:x===Us&&(k=n.DEPTH_COMPONENT16),k}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==jn&&T.minFilter!==ri?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&u.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function D(T){const x=i.get(T);if(x.__webglInit===void 0)return;const k=T.source,J=f.get(k);if(J){const re=J[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(T),Object.keys(J).length===0&&f.delete(k)}i.remove(T)}function y(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const k=T.source,J=f.get(k);delete J[x.__cacheKey],r.memory.textures--}function M(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let re=0;re<x.__webglFramebuffer[J].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[J][re]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=T.textures;for(let J=0,re=k.length;J<re;J++){const $=i.get(k[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(k[J])}i.remove(T)}let I=0;function z(){I=0}function H(){const T=I;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),I+=1,T}function q(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){const k=i.get(T);if(T.isVideoTexture&&Y(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function X(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function ce(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ne(k,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[pc]:n.REPEAT,[xo]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},oe={[jn]:n.NEAREST,[e0]:n.NEAREST_MIPMAP_NEAREST,[js]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[vo]:n.LINEAR_MIPMAP_LINEAR},_e={[o0]:n.NEVER,[u0]:n.ALWAYS,[s0]:n.LESS,[oh]:n.LEQUAL,[r0]:n.EQUAL,[l0]:n.GEQUAL,[a0]:n.GREATER,[c0]:n.NOTEQUAL};function qe(T,x){if(x.type===Si&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ri||x.magFilter===da||x.magFilter===js||x.magFilter===vo||x.minFilter===ri||x.minFilter===da||x.minFilter===js||x.minFilter===vo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,F[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===jn||x.minFilter!==js&&x.minFilter!==vo||x.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function pt(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const J=x.source;let re=f.get(J);re===void 0&&(re={},f.set(J,re));const $=q(x);if($!==T.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),re[$].usedTimes++;const Oe=re[T.__cacheKey];Oe!==void 0&&(re[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(x)),T.__cacheKey=$,T.__webglTexture=re[$].texture}return k}function Tt(T,x,k){return Math.floor(Math.floor(T/k)/x)}function ht(T,x,k,J){const $=T.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,J,x.data);else{$.sort((de,Ee)=>de.start-Ee.start);let Oe=0;for(let de=1;de<$.length;de++){const Ee=$[Oe],Ve=$[de],Fe=Ee.start+Ee.count,ye=Tt(Ve.start,x.width,4),je=Tt(Ee.start,x.width,4);Ve.start<=Fe+1&&ye===je&&Tt(Ve.start+Ve.count-1,x.width,4)===ye?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++Oe,$[Oe]=Ve)}$.length=Oe+1;const me=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let de=0,Ee=$.length;de<Ee;de++){const Ve=$[de],Fe=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),je=Fe%x.width,U=Math.floor(Fe/x.width),he=ye,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,je,U,he,xe,k,J,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function K(T,x,k){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);const re=pt(T,x),$=x.source;t.bindTexture(J,T.__webglTexture,n.TEXTURE0+k);const Oe=i.get($);if($.version!==Oe.__version||re===!0){t.activeTexture(n.TEXTURE0+k);const me=gt.getPrimaries(gt.workingColorSpace),Ie=x.colorSpace===Hi?null:gt.getPrimaries(x.colorSpace),Ne=x.colorSpace===Hi||me===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let de=g(x.image,!1,o.maxTextureSize);de=se(x,de);const Ee=s.convert(x.format,x.colorSpace),Ve=s.convert(x.type);let Fe=b(x.internalFormat,Ee,Ve,x.colorSpace,x.isVideoTexture);qe(J,x);let ye;const je=x.mipmaps,U=x.isVideoTexture!==!0,he=Oe.__version===void 0||re===!0,xe=$.dataReady,Re=R(x,de);if(x.isDepthTexture)Fe=v(x.format===Os,x.type),he&&(U?t.texStorage2D(n.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Ve,null));else if(x.isDataTexture)if(je.length>0){U&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,je[0].width,je[0].height);for(let le=0,ie=je.length;le<ie;le++)ye=je[le],U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,Ee,Ve,ye.data);x.generateMipmaps=!1}else U?(he&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,de.width,de.height),xe&&ht(x,de,Ee,Ve)):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Ve,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,je[0].width,je[0].height,de.depth);for(let le=0,ie=je.length;le<ie;le++)if(ye=je[le],x.format!==Kn)if(Ee!==null)if(U){if(xe)if(x.layerUpdates.size>0){const De=Ou(ye.width,ye.height,x.format,x.type);for(const Ze of x.layerUpdates){const Rt=ye.data.subarray(Ze*De/ye.data.BYTES_PER_ELEMENT,(Ze+1)*De/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ze,ye.width,ye.height,1,Ee,Rt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,de.depth,Ee,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Fe,ye.width,ye.height,de.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,de.depth,Ee,Ve,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Fe,ye.width,ye.height,de.depth,0,Ee,Ve,ye.data)}else{U&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,je[0].width,je[0].height);for(let le=0,ie=je.length;le<ie;le++)ye=je[le],x.format!==Kn?Ee!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,Ee,Ve,ye.data)}else if(x.isDataArrayTexture)if(U){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,de.width,de.height,de.depth),xe)if(x.layerUpdates.size>0){const le=Ou(de.width,de.height,x.format,x.type);for(const ie of x.layerUpdates){const De=de.data.subarray(ie*le/de.data.BYTES_PER_ELEMENT,(ie+1)*le/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,de.width,de.height,1,Ee,Ve,De)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Ve,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,Ee,Ve,de.data);else if(x.isData3DTexture)U?(he&&t.texStorage3D(n.TEXTURE_3D,Re,Fe,de.width,de.height,de.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Ve,de.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,Ee,Ve,de.data);else if(x.isFramebufferTexture){if(he)if(U)t.texStorage2D(n.TEXTURE_2D,Re,Fe,de.width,de.height);else{let le=de.width,ie=de.height;for(let De=0;De<Re;De++)t.texImage2D(n.TEXTURE_2D,De,Fe,le,ie,0,Ee,Ve,null),le>>=1,ie>>=1}}else if(je.length>0){if(U&&he){const le=Q(je[0]);t.texStorage2D(n.TEXTURE_2D,Re,Fe,le.width,le.height)}for(let le=0,ie=je.length;le<ie;le++)ye=je[le],U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee,Ve,ye):t.texImage2D(n.TEXTURE_2D,le,Fe,Ee,Ve,ye);x.generateMipmaps=!1}else if(U){if(he){const le=Q(de);t.texStorage2D(n.TEXTURE_2D,Re,Fe,le.width,le.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,de)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Ee,Ve,de);m(x)&&p(J),Oe.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ne(T,x,k){if(x.image.length!==6)return;const J=pt(T,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const $=i.get(re);if(re.version!==$.__version||J===!0){t.activeTexture(n.TEXTURE0+k);const Oe=gt.getPrimaries(gt.workingColorSpace),me=x.colorSpace===Hi?null:gt.getPrimaries(x.colorSpace),Ie=x.colorSpace===Hi||Oe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ne=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,Ee=[];for(let ie=0;ie<6;ie++)!Ne&&!de?Ee[ie]=g(x.image[ie],!0,o.maxCubemapSize):Ee[ie]=de?x.image[ie].image:x.image[ie],Ee[ie]=se(x,Ee[ie]);const Ve=Ee[0],Fe=s.convert(x.format,x.colorSpace),ye=s.convert(x.type),je=b(x.internalFormat,Fe,ye,x.colorSpace),U=x.isVideoTexture!==!0,he=$.__version===void 0||J===!0,xe=re.dataReady;let Re=R(x,Ve);qe(n.TEXTURE_CUBE_MAP,x);let le;if(Ne){U&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,je,Ve.width,Ve.height);for(let ie=0;ie<6;ie++){le=Ee[ie].mipmaps;for(let De=0;De<le.length;De++){const Ze=le[De];x.format!==Kn?Fe!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,Ze.width,Ze.height,Fe,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,je,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,Ze.width,Ze.height,Fe,ye,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,je,Ze.width,Ze.height,0,Fe,ye,Ze.data)}}}else{if(le=x.mipmaps,U&&he){le.length>0&&Re++;const ie=Q(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(de){U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ee[ie].width,Ee[ie].height,Fe,ye,Ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,Ee[ie].width,Ee[ie].height,0,Fe,ye,Ee[ie].data);for(let De=0;De<le.length;De++){const Rt=le[De].image[ie].image;U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Rt.width,Rt.height,Fe,ye,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,je,Rt.width,Rt.height,0,Fe,ye,Rt.data)}}else{U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Fe,ye,Ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,Fe,ye,Ee[ie]);for(let De=0;De<le.length;De++){const Ze=le[De];U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Fe,ye,Ze.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,je,Fe,ye,Ze.image[ie])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),$.__version=re.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function we(T,x,k,J,re,$){const Oe=s.convert(k.format,k.colorSpace),me=s.convert(k.type),Ie=b(k.internalFormat,Oe,me,k.colorSpace),Ne=i.get(x),de=i.get(k);if(de.__renderTarget=x,!Ne.__hasExternalTextures){const Ee=Math.max(1,x.width>>$),Ve=Math.max(1,x.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Ie,Ee,Ve,x.depth,0,Oe,me,null):t.texImage2D(re,$,Ie,Ee,Ve,0,Oe,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,re,de.__webglTexture,0,At(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,re,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const J=x.depthTexture,re=J&&J.isDepthTexture?J.type:null,$=v(x.stencilBuffer,re),Oe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=At(x);Pe(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,T)}else{const J=x.textures;for(let re=0;re<J.length;re++){const $=J[re],Oe=s.convert($.format,$.colorSpace),me=s.convert($.type),Ie=b($.internalFormat,Oe,me,$.colorSpace),Ne=At(x);k&&Pe(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ie,x.width,x.height):Pe(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,Ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const re=J.__webglTexture,$=At(x);if(x.depthTexture.format===Fs)Pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===Os)Pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function rt(T){const x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=J}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const J=T.texture.mipmaps;J&&J.length>0?Ue(x.__webglFramebuffer[0],T):Ue(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),ke(x.__webglDepthbuffer[J],T,!1);else{const re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{const J=T.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ke(x.__webglDepthbuffer,T,!1);else{const re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(T,x,k){const J=i.get(T);x!==void 0&&we(J.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&rt(T)}function C(T){const x=T.texture,k=i.get(T),J=i.get(x);T.addEventListener("dispose",A);const re=T.textures,$=T.isWebGLCubeRenderTarget===!0,Oe=re.length>1;if(Oe||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,r.memory.textures++),$){k.__webglFramebuffer=[];for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[me]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)k.__webglFramebuffer[me][Ie]=n.createFramebuffer()}else k.__webglFramebuffer[me]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let me=0;me<x.mipmaps.length;me++)k.__webglFramebuffer[me]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let me=0,Ie=re.length;me<Ie;me++){const Ne=i.get(re[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&Pe(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){const Ie=re[me];k.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[me]);const Ne=s.convert(Ie.format,Ie.colorSpace),de=s.convert(Ie.type),Ee=b(Ie.internalFormat,Ne,de,Ie.colorSpace,T.isXRRenderTarget===!0),Ve=At(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,k.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),qe(n.TEXTURE_CUBE_MAP,x);for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)we(k.__webglFramebuffer[me][Ie],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else we(k.__webglFramebuffer[me],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let me=0,Ie=re.length;me<Ie;me++){const Ne=re[me],de=i.get(Ne);let Ee=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),qe(Ee,Ne),we(k.__webglFramebuffer,T,Ne,n.COLOR_ATTACHMENT0+me,Ee,0),m(Ne)&&p(Ee)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,J.__webglTexture),qe(me,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)we(k.__webglFramebuffer[Ie],T,x,n.COLOR_ATTACHMENT0,me,Ie);else we(k.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,me,0);m(x)&&p(me),t.unbindTexture()}T.depthBuffer&&rt(T)}function Et(T){const x=T.textures;for(let k=0,J=x.length;k<J;k++){const re=x[k];if(m(re)){const $=S(T),Oe=i.get(re).__webglTexture;t.bindTexture($,Oe),p($),t.unbindTexture()}}}const $e=[],Be=[];function Ce(T){if(T.samples>0){if(Pe(T)===!1){const x=T.textures,k=T.width,J=T.height;let re=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(T),me=x.length>1;if(me)for(let Ne=0;Ne<x.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ie=T.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<x.length;Ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=i.get(x[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,re,n.NEAREST),l===!0&&($e.length=0,Be.length=0,$e.push(n.COLOR_ATTACHMENT0+Ne),T.depthBuffer&&T.resolveDepthBuffer===!1&&($e.push($),Be.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<x.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=i.get(x[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function At(T){return Math.min(o.maxSamples,T.samples)}function Pe(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Y(T){const x=r.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function se(T,x){const k=T.colorSpace,J=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==ts&&k!==Hi&&(gt.getTransfer(k)===yt?(J!==Kn||re!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ce,this.setTextureCube=W,this.rebindTextures=Qt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Pe}function Hx(n,e){function t(i,o=Hi){let s;const r=gt.getTransfer(o);if(i===ui)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===ol)return n.INT;if(i===Mo)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===qs)return n.HALF_FLOAT;if(i===Qd)return n.ALPHA;if(i===eh)return n.RGB;if(i===Kn)return n.RGBA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===al)return n.RED_INTEGER;if(i===nh)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===br||i===wr||i===Tr||i===Ar)if(r===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===_c||i===xc||i===vc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===yc||i===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mc||i===yc)return r===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ec)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===zc||i===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Oc)return r===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Hc||i===Gc||i===Vc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ph(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zi({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qx extends ss{constructor(e,t){super();const i=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Wx,p={},S=t.getContextAttributes();let b=null,v=null;const R=[],w=[],A=new ot;let D=null;const y=new zn;y.viewport=new Vt;const M=new zn;M.viewport=new Vt;const I=[y,M],z=new dp;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=R[K];return ne===void 0&&(ne=new Da,R[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=R[K];return ne===void 0&&(ne=new Da,R[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=R[K];return ne===void 0&&(ne=new Da,R[K]=ne),ne.getHandSpace()};function Z(K){const ne=w.indexOf(K.inputSource);if(ne===-1)return;const we=R[ne];we!==void 0&&(we.update(K.inputSource,K.frame,c||r),we.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",ce);for(let K=0;K<R.length;K++){const ne=w[K];ne!==null&&(w[K]=null,R[K].disconnect(ne))}H=null,q=null,m.reset();for(const K in p)delete p[K];e.setRenderTarget(b),h=null,f=null,d=null,o=null,v=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(b=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",X),o.addEventListener("inputsourceschange",ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,Ue=null;S.depth&&(Ue=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?Os:Fs,ke=S.stencil?Ns:Mo);const rt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(rt),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new yo(f.textureWidth,f.textureHeight,{format:Kn,type:ui,depthTexture:new fh(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(o,t,we),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new yo(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),ht.setContext(o),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(K){for(let ne=0;ne<K.removed.length;ne++){const we=K.removed[ne],ke=w.indexOf(we);ke>=0&&(w[ke]=null,R[ke].disconnect(we))}for(let ne=0;ne<K.added.length;ne++){const we=K.added[ne];let ke=w.indexOf(we);if(ke===-1){for(let rt=0;rt<R.length;rt++)if(rt>=w.length){w.push(we),ke=rt;break}else if(w[rt]===null){w[rt]=we,ke=rt;break}if(ke===-1)break}const Ue=R[ke];Ue&&Ue.connect(we)}}const W=new L,F=new L;function oe(K,ne,we){W.setFromMatrixPosition(ne.matrixWorld),F.setFromMatrixPosition(we.matrixWorld);const ke=W.distanceTo(F),Ue=ne.projectionMatrix.elements,rt=we.projectionMatrix.elements,Qt=Ue[14]/(Ue[10]-1),C=Ue[14]/(Ue[10]+1),Et=(Ue[9]+1)/Ue[5],$e=(Ue[9]-1)/Ue[5],Be=(Ue[8]-1)/Ue[0],Ce=(rt[8]+1)/rt[0],At=Qt*Be,Pe=Qt*Ce,Y=ke/(-Be+Ce),se=Y*-Be;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(se),K.translateZ(Y),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ue[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Q=Qt+Y,T=C+Y,x=At-se,k=Pe+(ke-se),J=Et*C/T*Q,re=$e*C/T*Q;K.projectionMatrix.makePerspective(x,k,J,re,Q,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _e(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let ne=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(we=m.depthFar)),z.near=M.near=y.near=ne,z.far=M.far=y.far=we,(H!==z.near||q!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,q=z.far),z.layers.mask=K.layers.mask|6,y.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const ke=K.parent,Ue=z.cameras;_e(z,ke);for(let rt=0;rt<Ue.length;rt++)_e(Ue[rt],ke);Ue.length===2?oe(z,y,M):z.projectionMatrix.copy(y.projectionMatrix),qe(K,z,ke)};function qe(K,ne,we){we===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=zs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return p[K]};let pt=null;function Tt(K,ne){if(u=ne.getViewerPose(c||r),_=ne,u!==null){const we=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let ke=!1;we.length!==z.cameras.length&&(z.cameras.length=0,ke=!0);for(let C=0;C<we.length;C++){const Et=we[C];let $e=null;if(h!==null)$e=h.getViewport(Et);else{const Ce=d.getViewSubImage(f,Et);$e=Ce.viewport,C===0&&(e.setRenderTargetTextures(v,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(v))}let Be=I[C];Be===void 0&&(Be=new zn,Be.layers.enable(C),Be.viewport=new Vt,I[C]=Be),Be.matrix.fromArray(Et.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Et.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set($e.x,$e.y,$e.width,$e.height),C===0&&(z.matrix.copy(Be.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ke===!0&&z.cameras.push(Be)}const Ue=o.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const C=d.getDepthInformation(we[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<we.length;C++){const Et=we[C].camera;if(Et){let $e=p[Et];$e||($e=new ph,p[Et]=$e);const Be=d.getCameraImage(Et);$e.sourceTexture=Be}}}}for(let we=0;we<R.length;we++){const ke=w[we],Ue=R[we];ke!==null&&Ue!==void 0&&Ue.update(ke,ne,c||r)}pt&&pt(K,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),_=null}const ht=new xh;ht.setAnimationLoop(Tt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const uo=new Dn,Xx=new Bt;function Yx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,S,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,v=S.envMapRotation;b&&(m.envMap.value=b,uo.copy(v),uo.x*=-1,uo.y*=-1,uo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),m.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(uo)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function $x(n,e,t,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const v=b.program;i.uniformBlockBinding(S,v)}function c(S,b){let v=o[S.id];v===void 0&&(_(S),v=u(S),o[S.id]=v,S.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(S,R);const w=e.render.frame;s[S.id]!==w&&(f(S),s[S.id]=w)}function u(S){const b=d();S.__bindingPointIndex=b;const v=n.createBuffer(),R=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=o[S.id],v=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=v.length;w<A;w++){const D=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=D.length;y<M;y++){const I=D[y];if(h(I,w,y,R)===!0){const z=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let q=0;for(let Z=0;Z<H.length;Z++){const X=H[Z],ce=g(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,z+q,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,q),q+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,b,v,R){const w=S.value,A=b+"_"+v;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const D=R[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return R[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function _(S){const b=S.uniforms;let v=0;const R=16;for(let A=0,D=b.length;A<D;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,I=y.length;M<I;M++){const z=y[M],H=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Z=H.length;q<Z;q++){const X=H[q],ce=g(X),W=v%R,F=W%ce.boundary,oe=W+F;v+=F,oe!==0&&R-oe<ce.storage&&(v+=R-oe),z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=ce.storage}}}const w=v%R;return w>0&&(v+=R-w),S.__size=v,S.__cache={},this}function g(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const v=r.indexOf(b.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete s[b.id]}function p(){for(const S in o)n.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:c,dispose:p}}class Kx{constructor(e={}){const{canvas:t=A0(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Sn;let w=0,A=0,D=null,y=-1,M=null;const I=new Vt,z=new Vt;let H=null;const q=new tt(0);let Z=0,X=t.width,ce=t.height,W=1,F=null,oe=null;const _e=new Vt(0,0,X,ce),qe=new Vt(0,0,X,ce);let pt=!1;const Tt=new pl;let ht=!1,K=!1;const ne=new Bt,we=new L,ke=new Vt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Qt(){return D===null?W:1}let C=i;function Et(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),C===null){const O="webgl2";if(C=Et(O,E),C===null)throw Et(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $e,Be,Ce,At,Pe,Y,se,Q,T,x,k,J,re,$,Oe,me,Ie,Ne,de,Ee,Ve,Fe,ye,je;function U(){$e=new s_(C),$e.init(),Fe=new Hx(C,$e),Be=new Jg(C,$e,e,Fe),Ce=new Bx(C,$e),Be.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),At=new c_(C),Pe=new Tx,Y=new kx(C,$e,Ce,Pe,Be,Fe,At),se=new e_(v),Q=new o_(v),T=new pp(C),ye=new Zg(C,T),x=new r_(C,T,At,ye),k=new u_(C,x,T,At),de=new l_(C,Be,Y),me=new Qg(Pe),J=new wx(v,se,Q,$e,Be,ye,me),re=new Yx(v,Pe),$=new Rx,Oe=new Ux($e),Ne=new Kg(v,se,Q,Ce,k,h,l),Ie=new Ox(v,k,Be),je=new $x(C,At,Be,Ce),Ee=new jg(C,$e,At),Ve=new a_(C,$e,At),At.programs=J.programs,v.capabilities=Be,v.extensions=$e,v.properties=Pe,v.renderLists=$,v.shadowMap=Ie,v.state=Ce,v.info=At}U();const he=new qx(v,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=$e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(X,ce,!1))},this.getSize=function(E){return E.set(X,ce)},this.setSize=function(E,O,G=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,ce=O,t.width=Math.floor(E*W),t.height=Math.floor(O*W),G===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(X*W,ce*W).floor()},this.setDrawingBufferSize=function(E,O,G){X=E,ce=O,W=G,t.width=Math.floor(E*G),t.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,O,G,V){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,O,G,V),Ce.viewport(I.copy(_e).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,O,G,V){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,O,G,V),Ce.scissor(z.copy(qe).multiplyScalar(W).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){Ce.setScissorTest(pt=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,G=!0){let V=0;if(E){let B=!1;if(D!==null){const ue=D.texture.format;B=ue===ll||ue===cl||ue===al}if(B){const ue=D.texture.type,Se=ue===ui||ue===Mo||ue===Us||ue===Ns||ue===sl||ue===rl,Le=Ne.getClearColor(),Ae=Ne.getClearAlpha(),Ge=Le.r,We=Le.g,ze=Le.b;Se?(_[0]=Ge,_[1]=We,_[2]=ze,_[3]=Ae,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Ge,g[1]=We,g[2]=ze,g[3]=Ae,C.clearBufferiv(C.COLOR,0,g))}else V|=C.COLOR_BUFFER_BIT}O&&(V|=C.DEPTH_BUFFER_BIT),G&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),$.dispose(),Oe.dispose(),Pe.dispose(),se.dispose(),Q.dispose(),k.dispose(),ye.dispose(),je.dispose(),J.dispose(),he.dispose(),he.removeEventListener("sessionstart",ii),he.removeEventListener("sessionend",Jl),io.stop()};function xe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=At.autoReset,O=Ie.enabled,G=Ie.autoUpdate,V=Ie.needsUpdate,B=Ie.type;U(),At.autoReset=E,Ie.enabled=O,Ie.autoUpdate=G,Ie.needsUpdate=V,Ie.type=B}function le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){const O=E.target;O.removeEventListener("dispose",ie),De(O)}function De(E){Ze(E),Pe.remove(E)}function Ze(E){const O=Pe.get(E).programs;O!==void 0&&(O.forEach(function(G){J.releaseProgram(G)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,V,B,ue){O===null&&(O=Ue);const Se=B.isMesh&&B.matrixWorld.determinant()<0,Le=vf(E,O,G,V,B);Ce.setMaterial(V,Se);let Ae=G.index,Ge=1;if(V.wireframe===!0){if(Ae=x.getWireframeAttribute(G),Ae===void 0)return;Ge=2}const We=G.drawRange,ze=G.attributes.position;let at=We.start*Ge,Mt=(We.start+We.count)*Ge;ue!==null&&(at=Math.max(at,ue.start*Ge),Mt=Math.min(Mt,(ue.start+ue.count)*Ge)),Ae!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Ae.count)):ze!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,ze.count));const Ht=Mt-at;if(Ht<0||Ht===1/0)return;ye.setup(B,V,Le,G,Ae);let Dt,bt=Ee;if(Ae!==null&&(Dt=T.get(Ae),bt=Ve,bt.setIndex(Dt)),B.isMesh)V.wireframe===!0?(Ce.setLineWidth(V.wireframeLinewidth*Qt()),bt.setMode(C.LINES)):bt.setMode(C.TRIANGLES);else if(B.isLine){let He=V.linewidth;He===void 0&&(He=1),Ce.setLineWidth(He*Qt()),B.isLineSegments?bt.setMode(C.LINES):B.isLineLoop?bt.setMode(C.LINE_LOOP):bt.setMode(C.LINE_STRIP)}else B.isPoints?bt.setMode(C.POINTS):B.isSprite&&bt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))bt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const He=B._multiDrawStarts,Ot=B._multiDrawCounts,mt=B._multiDrawCount,Tn=Ae?T.get(Ae).bytesPerElement:1,wo=Pe.get(V).currentProgram.getUniforms();for(let An=0;An<mt;An++)wo.setValue(C,"_gl_DrawID",An),bt.render(He[An]/Tn,Ot[An])}else if(B.isInstancedMesh)bt.renderInstances(at,Ht,B.count);else if(G.isInstancedBufferGeometry){const He=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ot=Math.min(G.instanceCount,He);bt.renderInstances(at,Ht,Ot)}else bt.render(at,Ht)};function Rt(E,O,G){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Zs(E,O,G),E.side=Ki,E.needsUpdate=!0,Zs(E,O,G),E.side=dn):Zs(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=Oe.get(G),p.init(O),b.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==G&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const V=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){const Le=ue[Se];Rt(Le,G,B),V.add(Le)}else Rt(ue,G,B),V.add(ue)}),p=b.pop(),V},this.compileAsync=function(E,O,G=null){const V=this.compile(E,O,G);return new Promise(B=>{function ue(){if(V.forEach(function(Se){Pe.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){B(E);return}setTimeout(ue,10)}$e.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let xt=null;function pi(E){xt&&xt(E)}function ii(){io.stop()}function Jl(){io.start()}const io=new xh;io.setAnimationLoop(pi),typeof self<"u"&&io.setContext(self),this.setAnimationLoop=function(E){xt=E,he.setAnimationLoop(E),E===null?io.stop():io.start()},he.addEventListener("sessionstart",ii),he.addEventListener("sessionend",Jl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,D),p=Oe.get(E,b.length),p.init(O),b.push(p),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Tt.setFromProjectionMatrix(ne,ai,O.reversedDepth),K=this.localClippingEnabled,ht=me.init(this.clippingPlanes,K),m=$.get(E,S.length),m.init(),S.push(m),he.enabled===!0&&he.isPresenting===!0){const ue=v.xr.getDepthSensingMesh();ue!==null&&la(ue,O,-1/0,v.sortObjects)}la(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,oe),rt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,rt&&Ne.addToRenderList(m,E),this.info.render.frame++,ht===!0&&me.beginShadows();const G=p.state.shadowsArray;Ie.render(G,E,O),ht===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ue=O.cameras;if(B.length>0)for(let Se=0,Le=ue.length;Se<Le;Se++){const Ae=ue[Se];eu(V,B,E,Ae)}rt&&Ne.render(E);for(let Se=0,Le=ue.length;Se<Le;Se++){const Ae=ue[Se];Ql(m,E,Ae,Ae.viewport)}}else B.length>0&&eu(V,B,E,O),rt&&Ne.render(E),Ql(m,E,O);D!==null&&A===0&&(Y.updateMultisampleRenderTarget(D),Y.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,O),ye.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],ht===!0&&me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function la(E,O,G,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Tt.intersectsSprite(E)){V&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);const Se=k.update(E),Le=E.material;Le.visible&&m.push(E,Se,Le,G,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Tt.intersectsObject(E))){const Se=k.update(E),Le=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ke.copy(Se.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){const Ae=Se.groups;for(let Ge=0,We=Ae.length;Ge<We;Ge++){const ze=Ae[Ge],at=Le[ze.materialIndex];at&&at.visible&&m.push(E,Se,at,G,ke.z,ze)}}else Le.visible&&m.push(E,Se,Le,G,ke.z,null)}}const ue=E.children;for(let Se=0,Le=ue.length;Se<Le;Se++)la(ue[Se],O,G,V)}function Ql(E,O,G,V){const B=E.opaque,ue=E.transmissive,Se=E.transparent;p.setupLightsView(G),ht===!0&&me.setGlobalState(v.clippingPlanes,G),V&&Ce.viewport(I.copy(V)),B.length>0&&Ks(B,O,G),ue.length>0&&Ks(ue,O,G),Se.length>0&&Ks(Se,O,G),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function eu(E,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new yo(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?qs:ui,minFilter:vo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const ue=p.state.transmissionRenderTarget[V.id],Se=V.viewport||I;ue.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const Le=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Ne.render(G);const We=v.toneMapping;v.toneMapping=qi;const ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ht===!0&&me.setGlobalState(v.clippingPlanes,V),Ks(E,G,V),Y.updateMultisampleRenderTarget(ue),Y.updateRenderTargetMipmap(ue),$e.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Mt=0,Ht=O.length;Mt<Ht;Mt++){const Dt=O[Mt],bt=Dt.object,He=Dt.geometry,Ot=Dt.material,mt=Dt.group;if(Ot.side===dn&&bt.layers.test(V.layers)){const Tn=Ot.side;Ot.side=wn,Ot.needsUpdate=!0,tu(bt,G,V,He,Ot,mt),Ot.side=Tn,Ot.needsUpdate=!0,at=!0}}at===!0&&(Y.updateMultisampleRenderTarget(ue),Y.updateRenderTargetMipmap(ue))}v.setRenderTarget(Le,Ae,Ge),v.setClearColor(q,Z),ze!==void 0&&(V.viewport=ze),v.toneMapping=We}function Ks(E,O,G){const V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ue=E.length;B<ue;B++){const Se=E[B],Le=Se.object,Ae=Se.geometry,Ge=Se.group;let We=Se.material;We.allowOverride===!0&&V!==null&&(We=V),Le.layers.test(G.layers)&&tu(Le,O,G,Ae,We,Ge)}}function tu(E,O,G,V,B,ue){E.onBeforeRender(v,O,G,V,B,ue),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,G,V,E,ue),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=wn,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,E,ue),B.side=Ki,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,E,ue),B.side=dn):v.renderBufferDirect(G,O,V,B,E,ue),E.onAfterRender(v,O,G,V,B,ue)}function Zs(E,O,G){O.isScene!==!0&&(O=Ue);const V=Pe.get(E),B=p.state.lights,ue=p.state.shadowsArray,Se=B.state.version,Le=J.getParameters(E,B.state,ue,O,G),Ae=J.getProgramCacheKey(Le);let Ge=V.programs;V.environment=E.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(E.isMeshStandardMaterial?Q:se).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",ie),Ge=new Map,V.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(V.currentProgram===We&&V.lightsStateVersion===Se)return iu(E,Le),We}else Le.uniforms=J.getUniforms(E),E.onBeforeCompile(Le,v),We=J.acquireProgram(Le,Ae),Ge.set(Ae,We),V.uniforms=Le.uniforms;const ze=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=me.uniform),iu(E,Le),V.needsLights=yf(E),V.lightsStateVersion=Se,V.needsLights&&(ze.ambientLightColor.value=B.state.ambient,ze.lightProbe.value=B.state.probe,ze.directionalLights.value=B.state.directional,ze.directionalLightShadows.value=B.state.directionalShadow,ze.spotLights.value=B.state.spot,ze.spotLightShadows.value=B.state.spotShadow,ze.rectAreaLights.value=B.state.rectArea,ze.ltc_1.value=B.state.rectAreaLTC1,ze.ltc_2.value=B.state.rectAreaLTC2,ze.pointLights.value=B.state.point,ze.pointLightShadows.value=B.state.pointShadow,ze.hemisphereLights.value=B.state.hemi,ze.directionalShadowMap.value=B.state.directionalShadowMap,ze.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ze.spotShadowMap.value=B.state.spotShadowMap,ze.spotLightMatrix.value=B.state.spotLightMatrix,ze.spotLightMap.value=B.state.spotLightMap,ze.pointShadowMap.value=B.state.pointShadowMap,ze.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=We,V.uniformsList=null,We}function nu(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Rr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function iu(E,O){const G=Pe.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function vf(E,O,G,V,B){O.isScene!==!0&&(O=Ue),Y.resetTextureUnits();const ue=O.fog,Se=V.isMeshStandardMaterial?O.environment:null,Le=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ts,Ae=(V.isMeshStandardMaterial?Q:se).get(V.envMap||Se),Ge=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!G.morphAttributes.position,at=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color;let Ht=qi;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ht=v.toneMapping);const Dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=Dt!==void 0?Dt.length:0,He=Pe.get(V),Ot=p.state.lights;if(ht===!0&&(K===!0||E!==M)){const hn=E===M&&V.id===y;me.setState(V,E,hn)}let mt=!1;V.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ot.state.version||He.outputColorSpace!==Le||B.isBatchedMesh&&He.batching===!1||!B.isBatchedMesh&&He.batching===!0||B.isBatchedMesh&&He.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&He.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&He.instancing===!1||!B.isInstancedMesh&&He.instancing===!0||B.isSkinnedMesh&&He.skinning===!1||!B.isSkinnedMesh&&He.skinning===!0||B.isInstancedMesh&&He.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&He.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&He.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&He.instancingMorph===!1&&B.morphTexture!==null||He.envMap!==Ae||V.fog===!0&&He.fog!==ue||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==me.numPlanes||He.numIntersection!==me.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==We||He.morphTargets!==ze||He.morphNormals!==at||He.morphColors!==Mt||He.toneMapping!==Ht||He.morphTargetsCount!==bt)&&(mt=!0):(mt=!0,He.__version=V.version);let Tn=He.currentProgram;mt===!0&&(Tn=Zs(V,O,B));let wo=!1,An=!1,ps=!1;const zt=Tn.getUniforms(),Un=He.uniforms;if(Ce.useProgram(Tn.program)&&(wo=!0,An=!0,ps=!0),V.id!==y&&(y=V.id,An=!0),wo||M!==E){Ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),zt.setValue(C,"projectionMatrix",E.projectionMatrix),zt.setValue(C,"viewMatrix",E.matrixWorldInverse);const Mn=zt.map.cameraPosition;Mn!==void 0&&Mn.setValue(C,we.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&zt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&zt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,An=!0,ps=!0)}if(B.isSkinnedMesh){zt.setOptional(C,B,"bindMatrix"),zt.setOptional(C,B,"bindMatrixInverse");const hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),zt.setValue(C,"boneTexture",hn.boneTexture,Y))}B.isBatchedMesh&&(zt.setOptional(C,B,"batchingTexture"),zt.setValue(C,"batchingTexture",B._matricesTexture,Y),zt.setOptional(C,B,"batchingIdTexture"),zt.setValue(C,"batchingIdTexture",B._indirectTexture,Y),zt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&zt.setValue(C,"batchingColorTexture",B._colorsTexture,Y));const Nn=G.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&de.update(B,G,Tn),(An||He.receiveShadow!==B.receiveShadow)&&(He.receiveShadow=B.receiveShadow,zt.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Ae,Un.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Un.envMapIntensity.value=O.environmentIntensity),An&&(zt.setValue(C,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Mf(Un,ps),ue&&V.fog===!0&&re.refreshFogUniforms(Un,ue),re.refreshMaterialUniforms(Un,V,W,ce,p.state.transmissionRenderTarget[E.id]),Rr.upload(C,nu(He),Un,Y)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rr.upload(C,nu(He),Un,Y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&zt.setValue(C,"center",B.center),zt.setValue(C,"modelViewMatrix",B.modelViewMatrix),zt.setValue(C,"normalMatrix",B.normalMatrix),zt.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const hn=V.uniformsGroups;for(let Mn=0,ua=hn.length;Mn<ua;Mn++){const oo=hn[Mn];je.update(oo,Tn),je.bind(oo,Tn)}}return Tn}function Mf(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function yf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,G){const V=Pe.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=O,Pe.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const G=Pe.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const Sf=C.createFramebuffer();this.setRenderTarget=function(E,O=0,G=0){D=E,w=O,A=G;let V=!0,B=null,ue=!1,Se=!1;if(E){const Ae=Pe.get(E);if(Ae.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Ae.__webglFramebuffer===void 0)Y.setupRenderTarget(E);else if(Ae.__hasExternalTextures)Y.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ze=E.depthTexture;if(Ae.__boundDepthTexture!==ze){if(ze!==null&&Pe.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(E)}}const Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);const We=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[O])?B=We[O][G]:B=We[O],ue=!0):E.samples>0&&Y.useMultisampledRTT(E)===!1?B=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[G]:B=We,I.copy(E.viewport),z.copy(E.scissor),H=E.scissorTest}else I.copy(_e).multiplyScalar(W).floor(),z.copy(qe).multiplyScalar(W).floor(),H=pt;if(G!==0&&(B=Sf),Ce.bindFramebuffer(C.FRAMEBUFFER,B)&&V&&Ce.drawBuffers(E,B),Ce.viewport(I),Ce.scissor(z),Ce.setScissorTest(H),ue){const Ae=Pe.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,G)}else if(Se){const Ae=O;for(let Ge=0;Ge<E.textures.length;Ge++){const We=Pe.get(E.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,We.__webglTexture,G,Ae)}}else if(E!==null&&G!==0){const Ae=Pe.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ae.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(E,O,G,V,B,ue,Se,Le=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){Ce.bindFramebuffer(C.FRAMEBUFFER,Ae);try{const Ge=E.textures[Le],We=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&G>=0&&G<=E.height-B&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(O,G,V,B,Fe.convert(We),Fe.convert(ze),ue))}finally{const Ge=D!==null?Pe.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,O,G,V,B,ue,Se,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(O>=0&&O<=E.width-V&&G>=0&&G<=E.height-B){Ce.bindFramebuffer(C.FRAMEBUFFER,Ae);const Ge=E.textures[Le],We=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(O,G,V,B,Fe.convert(We),Fe.convert(ze),0);const Mt=D!==null?Pe.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,Mt);const Ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await R0(C,Ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(at),C.deleteSync(Ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,G=0){const V=Math.pow(2,-G),B=Math.floor(E.image.width*V),ue=Math.floor(E.image.height*V),Se=O!==null?O.x:0,Le=O!==null?O.y:0;Y.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,Se,Le,B,ue),Ce.unbindTexture()};const Ef=C.createFramebuffer(),bf=C.createFramebuffer();this.copyTextureToTexture=function(E,O,G=null,V=null,B=0,ue=null){ue===null&&(B!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Se,Le,Ae,Ge,We,ze,at,Mt,Ht;const Dt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(G!==null)Se=G.max.x-G.min.x,Le=G.max.y-G.min.y,Ae=G.isBox3?G.max.z-G.min.z:1,Ge=G.min.x,We=G.min.y,ze=G.isBox3?G.min.z:0;else{const Nn=Math.pow(2,-B);Se=Math.floor(Dt.width*Nn),Le=Math.floor(Dt.height*Nn),E.isDataArrayTexture?Ae=Dt.depth:E.isData3DTexture?Ae=Math.floor(Dt.depth*Nn):Ae=1,Ge=0,We=0,ze=0}V!==null?(at=V.x,Mt=V.y,Ht=V.z):(at=0,Mt=0,Ht=0);const bt=Fe.convert(O.format),He=Fe.convert(O.type);let Ot;O.isData3DTexture?(Y.setTexture3D(O,0),Ot=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Y.setTexture2DArray(O,0),Ot=C.TEXTURE_2D_ARRAY):(Y.setTexture2D(O,0),Ot=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const mt=C.getParameter(C.UNPACK_ROW_LENGTH),Tn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wo=C.getParameter(C.UNPACK_SKIP_PIXELS),An=C.getParameter(C.UNPACK_SKIP_ROWS),ps=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Dt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const zt=E.isDataArrayTexture||E.isData3DTexture,Un=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const Nn=Pe.get(E),hn=Pe.get(O),Mn=Pe.get(Nn.__renderTarget),ua=Pe.get(hn.__renderTarget);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let oo=0;oo<Ae;oo++)zt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,B,ze+oo),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.get(O).__webglTexture,ue,Ht+oo)),C.blitFramebuffer(Ge,We,Se,Le,at,Mt,Se,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Pe.has(E)){const Nn=Pe.get(E),hn=Pe.get(O);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,Ef),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,bf);for(let Mn=0;Mn<Ae;Mn++)zt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nn.__webglTexture,B,ze+Mn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nn.__webglTexture,B),Un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,hn.__webglTexture,ue,Ht+Mn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,hn.__webglTexture,ue),B!==0?C.blitFramebuffer(Ge,We,Se,Le,at,Mt,Se,Le,C.COLOR_BUFFER_BIT,C.NEAREST):Un?C.copyTexSubImage3D(Ot,ue,at,Mt,Ht+Mn,Ge,We,Se,Le):C.copyTexSubImage2D(Ot,ue,at,Mt,Ge,We,Se,Le);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ot,ue,at,Mt,Ht,Se,Le,Ae,bt,He,Dt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,ue,at,Mt,Ht,Se,Le,Ae,bt,Dt.data):C.texSubImage3D(Ot,ue,at,Mt,Ht,Se,Le,Ae,bt,He,Dt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,at,Mt,Se,Le,bt,He,Dt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,at,Mt,Dt.width,Dt.height,bt,Dt.data):C.texSubImage2D(C.TEXTURE_2D,ue,at,Mt,Se,Le,bt,He,Dt);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wo),C.pixelStorei(C.UNPACK_SKIP_ROWS,An),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ps),ue===0&&O.generateMipmaps&&C.generateMipmap(Ot),Ce.unbindTexture()},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&Y.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Y.setTextureCube(E,0):E.isData3DTexture?Y.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Y.setTexture2DArray(E,0):Y.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){w=0,A=0,D=null,Ce.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}function Zx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},r={},a=n[0].morphTargetsRelative,l=new Jt;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const h=n[f].index;for(let _=0;_<h.count;++_)d.push(h.getX(_)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in s){const d=cd(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in r){const d=r[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let g=0;g<r[u].length;++g)h.push(r[u][g][f]);const _=cd(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function cd(n){let e,t,i,o=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const r=new e(s),a=new Jn(r,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,h=u.count;f<h;f++)for(let _=0;_<t;_++){const g=u.getComponent(f,_);a.setComponent(f+d,_,g)}}else r.set(u.array,l);l+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const Ms=new L;function On(n,e,t,i,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),l=Math.PI/4;Ms.copy(e),Ms[i]=0,Ms.normalize();const c=.5*r/(r+a),u=1-Ms.angleTo(n)/l;return Math.sign(Ms[t])===1?u*c:a/(r+a)+c+c*(1-u)}class En extends st{constructor(e=1,t=1,i=1,o=2,s=.1){const r=o*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:o,radius:s},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,u=new L(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,g=new L,m=.5/r;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*s,d[p+1]=u.y*Math.sign(l.y)+c.y*s,d[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),h[S+0]=On(g,c,"z","y",s,i),h[S+1]=1-On(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),h[S+0]=1-On(g,c,"z","y",s,i),h[S+1]=1-On(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),h[S+0]=1-On(g,c,"x","z",s,e),h[S+1]=On(g,c,"z","x",s,i);break;case 3:g.set(0,-1,0),h[S+0]=1-On(g,c,"x","z",s,e),h[S+1]=1-On(g,c,"z","x",s,i);break;case 4:g.set(0,0,1),h[S+0]=1-On(g,c,"x","y",s,e),h[S+1]=1-On(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),h[S+0]=On(g,c,"x","y",s,e),h[S+1]=1-On(g,c,"y","x",s,t);break}}static fromJSON(e){return new En(e.width,e.height,e.depth,e.segments,e.radius)}}const Ga=new Map;function N(n){const e=n.join("-");return Ga.has(e)||Ga.set(e,new Te({color:n[0],metalness:n[1],roughness:n[2]})),Ga.get(e)}const _t=[2436149,.92,.3],ft=[1316893,.88,.34],Ke=[8226189,.85,.28],Zn=[9067051,.12,.62],Xi=[5978652,.1,.68],cn=[2764339,.18,.72],Ut=[13211183,.95,.26],ci=[12597803,.4,.5],ld=[7328767,.6,.15],Va=[15782579,.05,.85],Wa=new Map;function xn(n){return Wa.has(n)||Wa.set(n,new It({color:n})),Wa.get(n)}function ee(n,e,t,i){const o=new te(new st(...e),t);return o.position.set(...i),n.add(o),o}function Me(n,e,t,i,o,s,r="z"){const a=new te(new Pt(e,t,i,12),o);return r==="z"?a.rotation.x=Math.PI/2:r==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...s),n.add(a),a}function us(n,e,t,i,o=1){const s=new te(new Ct(e,10,8),t);return s.position.set(...i),s.scale.z=o,n.add(s),s}function Qn(n,e,t){const i=new te(new Ct(.008,6,5),xn(e));return i.position.set(...t),n.add(i),i}function Ri(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function So(n,e){const t=new te(new Ct(.085,8,6),new It({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function Eo(n,e,t,i){const o=new te(new st(.02,.02,.02),xn(16769658));o.position.set(e,t,i),o.visible=!1,n.add(o),n.userData.eject=o}function jx(n,e,t,i=8191851){const o=ee(n,[.014,.024,.018],N(ft),[0,.085,e]);Qn(o,i,[0,.013,0]),ee(n,[.055,.018,.02],N(ft),[0,.082,t]),Qn(n,16733525,[.014,.095,t+.006]),Qn(n,16733525,[-.014,.095,t+.006])}function na(n,e,t=0,i=.03){const o=ee(n,[.05,.19,.075],e,[t,-.115,i]);o.rotation.x=.22,ee(n,[.052,.1,.02],N(Ut),[t,-.075,i+.038]).rotation.x=.22,ee(n,[.052,.06,.015],N(Ut),[t,-.175,i-.03]).rotation.x=.22,ee(n,[.038,.02,.09],N(ft),[t,-.215,i+.005]);for(const s of[-.05,-.02,.01,.04])ee(n,[.056,.012,.01],N(ft),[t,-.13+s*.6,i+.005+s*.35]).rotation.x=.22;return ee(n,[.014,.045,.016],N(Ke),[t,-.045,i-.055]),ee(n,[.02,.065,.008],N(Ke),[t,-.05,i-.085]),ee(n,[.02,.026,.03],N(Ke),[t,-.012,i-.075]),o}function Jx(){const n=new pe,e=new pe;ee(e,[.042,.055,.3],N(cn),[0,-.01,-.02]),ee(e,[.036,.02,.34],N(ft),[0,.042,-.03]),na(n,N(cn)),Eo(e,.03,.055,.05);const t=new pe;ee(t,[.05,.055,.36],N(_t),[0,.068,-.04]),Me(t,.016,.016,.05,N(ft),[0,.062,-.24]);const i=Me(t,.011,.011,.04,xn(657930),[0,.062,-.252]);i.rotation.x=0;for(let s=0;s<5;s+=1)ee(t,[.056,.04,.006],N(ft),[0,.068,.1+s*.016]);jx(t,-.2,.09),Ri(e,"slide",t);const o=new pe;ee(o,[.034,.16,.06],N(Ke),[0,-.12,.045]),ee(o,[.04,.016,.07],N(Ut),[0,-.205,.05]);for(const s of[.02,-.01,-.04])ee(o,[.038,.012,.02],xn(2236962),[0,s,.045]);return Ri(n,"magazine",o),n.add(e),So(n,-.29),n}function Qx(){const n=new pe,e=new pe;ee(e,[.04,.055,.16],N(_t),[0,.05,-.02]),ee(e,[.03,.03,.14],N(Ke),[0,.09,-.01]),Me(e,.018,.018,.34,N(Ke),[0,.075,-.26]),Me(e,.02,.02,.3,N(_t),[0,.098,-.24]),ee(e,[.012,.026,.016],N(ft),[0,.128,-.4]),Qn(e,16733525,[0,.143,-.4]),ee(e,[.045,.014,.03],N(Ut),[0,.02,-.24]),Me(e,.008,.008,.12,N(Ke),[0,.028,-.22]),ee(e,[.014,.05,.014],N(Ke),[0,0,0]),Eo(e,.028,.06,.03);const t=new pe,i=Me(t,.05,.05,.1,N(ft),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const r=s/6*Math.PI*2,a=Me(t,.016,.016,.104,xn(526344),[0,.05+Math.cos(r)*.03,-.12+Math.sin(r)*.03],"y");a.rotation.z=Math.PI/2;const l=ee(t,[.104,.008,.012],N(Ut),[.052,.05+Math.cos(r+.5)*.03,-.12+Math.sin(r+.5)*.03]);l.rotation.x=-r}t.userData.spin=i,n.add(t),n.userData.drum=t;const o=ee(e,[.012,.05,.02],N(Ke),[0,.105,.04]);return o.rotation.x=-.3,na(n,N(Xi),0,.05),n.add(e),So(n,-.46),n}function ud(n=!1){const e=new pe,t=n?-1:1;ee(e,[.038,.05,.26],N(cn),[0,-.01,-.02]);const i=new pe;ee(i,[.046,.048,.3],N(_t),[0,.055,-.04]),Me(i,.014,.014,.05,N(ft),[0,.05,-.2]);for(let s=0;s<4;s+=1)ee(i,[.052,.034,.005],N(ft),[0,.055,.08+s*.014]);ee(i,[.012,.02,.014],N(ft),[0,.082,-.17]),Qn(i,8191851,[0,.095,-.17]),ee(i,[.05,.014,.016],N(ft),[0,.078,.08]),Qn(i,16733525,[t*.012,.088,.086]),Ri(e,"slide",i),na(e,N(cn)),Eo(e,t*.026,.045,.04);const o=new pe;return ee(o,[.03,.13,.05],N(Ke),[0,-.1,.04]),ee(o,[.036,.014,.06],N(Ut),[0,-.17,.042]),Ri(e,"magazine",o),So(e,-.24),e}function ev(){const n=new pe,e=ud(!1);e.position.set(.06,0,0);const t=ud(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function tv(){const n=new pe,e=new pe;ee(e,[.05,.075,.42],N(_t),[0,.02,-.08]),ee(e,[.054,.02,.2],N(ft),[0,.07,-.04]);for(const h of[-.028,.028])for(const _ of[-.22,-.08,.06])us(e,.006,N(Ke),[h,.02,_]);const t=ee(e,[.056,.012,.06],N(Ke),[0,.045,.04]);t.rotation.z=.15,ee(e,[.012,.03,.03],N(Ke),[.028,.045,-.12]),Ri(e,"bolt",(()=>{const h=new pe;return ee(h,[.058,.018,.1],N(Ke),[0,.075,-.02]),ee(h,[.06,.012,.03],N(ft),[0,.075,.045]),h})()),n.add(e);const i=new pe;ee(i,[.045,.09,.3],N(Xi),[0,-.005,.32]),ee(i,[.05,.1,.03],N(Ut),[0,-.005,.48]),ee(i,[.048,.05,.1],N(Xi),[0,.035,.17]),n.add(i);const o=new pe;ee(o,[.05,.05,.2],N(Zn),[0,-.005,-.36]),ee(o,[.052,.02,.2],N(Zn),[0,.045,-.36]),Me(o,.014,.014,.22,N(_t),[0,.075,-.36]),n.add(o),Me(n,.013,.013,.3,N(ft),[0,.05,-.62]);for(let h=0;h<4;h+=1)Me(n,.0135,.0135,.28,N(Ke),[.009*Math.cos(h*1.57),.05+.006*Math.sin(h*1.57),-.61]);const s=Me(n,.02,.016,.06,N(_t),[0,.05,-.78]);s.rotation.y=.12,ee(n,[.05,.02,.012],N(_t),[0,.062,-.74]);const r=new pe;ee(r,[.014,.045,.012],N(_t),[0,.1,-.72]),ee(r,[.045,.01,.012],N(_t),[0,.115,-.72]),Qn(r,16733525,[0,.126,-.716]),ee(r,[.014,.03,.012],N(_t),[0,.095,-.72]),n.add(r);const a=ee(n,[.036,.014,.03],N(ft),[0,.09,.02]);a.rotation.z=.05;const l=new pe,c=ee(l,[.042,.09,.075],N(Ut),[0,-.08,-.1]);c.rotation.x=.12;const u=ee(l,[.042,.09,.07],N(Ut),[0,-.155,-.125]);u.rotation.x=.34;const d=ee(l,[.042,.07,.062],N(Ut),[0,-.215,-.165]);d.rotation.x=.58;for(let h=0;h<4;h+=1){const _=ee(l,[.046,.012,.01],N(ft),[0,-.05-h*.045,-.095-h*.022]);_.rotation.x=.2+h*.12}ee(l,[.048,.014,.07],N(Ke),[0,-.25,-.185]).rotation.x=.6,Ri(n,"magazine",l);const f=ee(n,[.042,.13,.06],N(Zn),[0,-.1,.1]);return f.rotation.x=.3,Eo(n,.032,.05,-.02),So(n,-.84),n}function nv(){const n=new pe,e=new pe;ee(e,[.05,.08,.3],N(_t),[0,.015,-.02]),ee(e,[.054,.024,.1],N(ft),[0,.06,.02]),ee(e,[.03,.024,.14],N(Ke),[.032,.03,-.02]),n.add(e),Me(n,.024,.024,.62,N(ft),[0,.055,-.45]),Me(n,.017,.017,.5,N(Ke),[0,-.005,-.42]),Me(n,.02,.02,.05,N(_t),[0,.055,-.77]),Me(n,.009,.009,.03,xn(592137),[0,.055,-.78]),ee(n,[.014,.028,.014],N(_t),[0,.09,-.74]),Qn(n,8191851,[0,.107,-.74]);const t=new pe;ee(t,[.045,.085,.3],N(Zn),[0,-.01,.26]),ee(t,[.05,.095,.025],N(ft),[0,-.01,.42]),ee(t,[.048,.04,.14],N(Zn),[0,.03,.13]);for(const r of[-.01,.01])ee(t,[.052,.006,.22],N(Xi),[0,-.01+r,.26]);n.add(t);const i=new pe,o=Me(i,.034,.034,.2,N(Xi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const a=Me(i,.036,.036,.014,N(Zn),[0,-.005,-.42+r*.032],"y");a.rotation.z=Math.PI/2}ee(i,[.06,.02,.04],N(Xi),[0,-.02,-.26]),Ri(n,"slide",i);const s=new pe;ee(s,[.014,.02,.2],N(ft),[.033,.02,-.02]);for(let r=0;r<4;r+=1){const a=Me(s,.011,.011,.05,N(ci),[.035,.02,.05-r*.056],"z");a.rotation.x=Math.PI/2,Me(s,.0115,.0115,.014,N(Ut),[.035,.02,.076-r*.056])}return n.add(s),na(n,N(Zn),0,.09),Eo(n,.032,.06,0),So(n,-.8),n}function iv(){const n=new pe,e=new pe;ee(e,[.045,.07,.4],N(cn),[0,.015,-.04]),ee(e,[.05,.018,.28],N(ft),[0,.062,-.04]);for(const c of[-4,-2,0,2,4])ee(e,[.014,.01,.024],N(ft),[0,.075,c*.03]);ee(e,[.014,.05,.1],N(cn),[0,.05,.1]),Ri(e,"bolt",(()=>{const c=new pe;return us(c,.016,N(Ke),[.042,.03,.06]),Me(c,.008,.008,.07,N(Ke),[.03,.03,.02],"x"),c})()),n.add(e),Me(n,.017,.019,.72,N(ft),[0,.045,-.58]);for(let c=0;c<4;c+=1){const u=c*1.57;Me(n,.018,.018,.6,N(_t),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}Me(n,.022,.017,.07,N(_t),[0,.045,-.94]),Me(n,.008,.008,.03,xn(592137),[0,.045,-.955]),ee(n,[.012,.024,.01],N(_t),[0,.078,-.9]),Qn(n,8191851,[0,.093,-.9]);const t=new pe;Me(t,.032,.032,.26,N(ft),[0,.13,-.1],"y"),Me(t,.045,.034,.08,N(_t),[0,.13,-.26],"y"),Me(t,.034,.042,.05,N(_t),[0,.13,.06],"y"),Me(t,.038,.038,.006,N(ld),[0,.13,.088],"y"),Me(t,.04,.04,.005,N(ld),[0,.13,-.298],"y"),Me(t,.018,.018,.09,N(ft),[0,.105,-.08],"y"),Me(t,.018,.018,.09,N(ft),[0,.105,-.2],"y"),Me(t,.02,.02,.03,N(Ke),[.034,.13,-.02],"x"),Me(t,.016,.016,.024,N(Ke),[0,.164,-.05],"y"),Me(t,.016,.016,.024,N(Ke),[0,.164,-.13],"y"),Me(t,.016,.016,.024,N(Ke),[.032,.155,-.09],"x"),n.add(t);const i=new pe;ee(i,[.042,.08,.34],N(cn),[0,-.01,.3]),ee(i,[.048,.09,.025],N(ft),[0,-.01,.48]),ee(i,[.03,.05,.12],N(cn),[0,.045,.2]),ee(i,[.036,.026,.1],N(ft),[0,.062,.2]);for(const c of[-.02,0,.02])ee(i,[.04,.006,.09],N(cn),[0,.072+c,.2]);n.add(i);const o=new pe,s=ee(o,[.012,.14,.012],N(ft),[-.03,-.03,-.85]);s.rotation.z=1.35;const r=ee(o,[.012,.14,.012],N(ft),[.03,-.03,-.85]);r.rotation.z=-1.35,ee(o,[.02,.02,.03],N(Ke),[0,.005,-.85]),n.add(o);const a=new pe;ee(a,[.035,.11,.07],N(ft),[0,-.07,-.05]),ee(a,[.04,.012,.075],N(Ke),[0,-.13,-.05]);for(const c of[0,-.03,-.06])ee(a,[.037,.01,.02],xn(1710618),[0,c-.02,-.05]);Ri(n,"magazine",a);const l=ee(n,[.038,.12,.055],N(cn),[0,-.09,.09]);return l.rotation.x=.28,Eo(n,.03,.055,.02),So(n,-1),n}function ov(){const n=new pe,e=new pe;ee(e,[.14,.17,.5],N(cn),[0,.01,-.05]),ee(e,[.15,.03,.3],N(_t),[0,.11,-.05]),ee(e,[.16,.02,.22],N(_t),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])ee(e,[.16,.014,.024],xn(16742195),[0,.055,a]),ee(e,[.16,.014,.024],xn(16742195),[0,-.06,a]);n.add(e);const t=new pe;Me(t,.035,.04,.1,N(Ke),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const l=a/6*Math.PI*2;Me(t,.017,.017,.5,N(ft),[.045*Math.cos(l),.01+.045*Math.sin(l),-.58],"y"),Me(t,.019,.019,.03,N(Ut),[.045*Math.cos(l),.01+.045*Math.sin(l),-.82],"y")}for(const a of[-.42,-.56,-.7]){const l=Me(t,.075,.075,.02,N(Ke),[0,.01,a],"y");for(let c=0;c<6;c+=1){const u=c/6*Math.PI*2;Me(t,.019,.019,.024,xn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}l.rotation.z=Math.PI/2}const i=Me(t,.085,.085,.025,N(Ut),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const l=Me(n,.008,.008,.03,N(Ut),[.085,-.02-a*.038,-.14+a%2*.01],"z"),c=Me(n,.011,.011,.05,N(Ut),[.085,-.002-a*.038,-.11+a%2*.01],"z");l.visible=!0,c.visible=!0}ee(n,[.016,.2,.02],N(Ke),[.1,-.13,-.11]);const o=ee(n,[.05,.02,.16],N(_t),[0,.14,.08]);o.rotation.x=-.15;const s=ee(n,[.05,.02,.16],N(_t),[0,.08,.24]);s.rotation.x=.5;const r=ee(n,[.05,.14,.06],N(cn),[0,-.13,.12]);return r.rotation.x=.3,ee(n,[.06,.03,.14],N(Ke),[0,-.04,.2]),ee(n,[.05,.05,.05],N(Ke),[0,-.05,-.3]),Eo(n,.09,.04,-.02),So(n,-.88),n}function sv(){const n=new pe,e=ee(n,[.22,.24,.36],N(Va),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])ee(n,[.245,.045,.385],N(ci),[0,t,-.015]);ee(n,[.2,.06,.1],N(Va),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])ee(n,[.05,.05,.14],N(Va),[t,.14,.06]).rotation.x=.5;return ee(n,[.19,.1,.28],N(ci),[0,-.14,.08]),n}function rv(){const n=new pe;Me(n,.028,.032,.34,N(Xi),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])Me(n,.036,.036,.028,N(cn),[0,-.14+e*.4,.22-e*.36],"z");return Me(n,.032,.05,.1,N(Zn),[0,.02,-.02],"z"),Me(n,.05,.075,.42,N(Zn),[0,.18,-.28],"z"),Me(n,.075,.08,.18,N(Zn),[0,.4,-.56],"z"),Me(n,.08,.06,.05,N(Zn),[0,.5,-.67],"z"),Me(n,.062,.062,.014,N(Ut),[0,.53,-.7],"z"),ee(n,[.016,.05,.016],N(Ut),[0,.51,-.7]),n}function av(){const n=new pe;Me(n,.03,.03,.5,N(Ke),[0,-.1,.16],"z"),Me(n,.034,.034,.06,N(Ke),[0,-.02,-.06],"z");const e=Me(n,.034,.034,.09,N(Ke),[0,.04,-.11],"x");e.rotation.z=.35,Me(n,.034,.034,.24,N(Ke),[0,.14,-.18],"z"),Me(n,.042,.042,.045,N(_t),[0,.23,-.28],"z"),Me(n,.038,.038,.045,N(Ke),[0,-.28,.3],"z");const t=Me(n,.03,.03,.05,N(ci),[.04,0,-.06],"x");t.rotation.z=1.1,us(n,.026,N(ci),[.07,.03,-.06]);for(const i of[-.19,-.16])Me(n,.032,.032,.016,N(_t),[0,.14,-.2+i*.4],"z");return Me(n,.036,.036,.02,N(_t),[0,-.3,.31],"z"),n}function cv(){const n=new pe;ee(n,[.4,.035,.36],N(Ke),[0,.02,0]);for(const i of[-.1,0,.1])ee(n,[.42,.01,.03],N(_t),[0,.045,i]);ee(n,[.4,.3,.03],N(Ke),[0,.19,-.18]),ee(n,[.36,.02,.035],N(_t),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const s=ee(n,[.03,.34,.03],N(_t),[i,-.15,o]);s.rotation.x=o>0?.08:-.08}const e=ee(n,[.37,.02,.02],N(Ke),[0,-.3,0]);e.rotation.z=.18;const t=ee(n,[.37,.02,.02],N(Ke),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])ee(n,[.34,.02,.02],N(Ke),[0,-.3,i]);ee(n,[.02,.02,.4],N(Ke),[-.17,-.3,0]),ee(n,[.02,.02,.4],N(Ke),[.17,-.3,0]);for(const i of[-.15,0,.15])us(n,.02,N(ci),[i,.36,-.19]);return n}function lv(){const n=new pe;Me(n,.115,.13,.5,N(ci),[0,.02,-.02],"y"),Me(n,.13,.115,.06,N(ci),[0,-.23,-.02],"y"),Me(n,.06,.11,.05,N(ci),[0,.29,-.02],"y"),ee(n,[.02,.02,.02],N(Ut),[0,.02,-.02]);const e=Me(n,.035,.035,.02,N(Ut),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=ee(n,[.012,.024,.006],xn(8191851),[.078,.33,-.02]);t.rotation.z=.6,Me(n,.012,.012,.07,N(Ke),[.04,.3,-.02],"x"),ee(n,[.11,.016,.05],N(Ke),[0,.36,-.02]),ee(n,[.05,.02,.06],N(_t),[0,.37,.045]);const i=Me(n,.007,.007,.08,N(Ut),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,us(n,.016,N(ci),[.08,.4,.02]);const o=Me(n,.011,.011,.28,N(cn),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,Me(n,.013,.013,.07,N(cn),[.09,.16,-.12],"z"),Me(n,.024,.016,.05,N(cn),[.09,.15,-.16],"z");for(const s of[-.1,.02,.14])Me(n,.132,.132,.05,xn(16117990),[0,s,-.02],"y");return n}function uv(){const n=new pe;Me(n,.026,.032,.56,N(Xi),[0,-.06,.14],"z"),Me(n,.033,.033,.05,N(Ut),[0,-.28,.3],"z"),Me(n,.033,.033,.05,N(Ut),[0,.16,0],"z");for(const t of[.04,.12,.2])Me(n,.034,.034,.024,N(cn),[0,-.24+t*.5,.26-t*.32],"z");const e=ee(n,[.1,.12,.24],N(Ut),[0,.22,-.05]);return ee(e,[.104,.03,.244],N(_t),[0,0,0]),ee(e,[.13,.13,.05],N(_t),[0,0,-.11]),us(e,.055,N(Ut),[0,0,.11]),ee(e,[.12,.012,.02],xn(16773808),[0,.035,-.02]),ee(e,[.12,.012,.02],xn(16773808),[0,-.035,-.02]),Qn(e,16773808,[0,0,.12]),Qn(e,16733525,[0,0,-.14]),n}const ia=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:Jx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:Qx},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:ev},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:tv},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:nv},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:iv},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:ov},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:sv},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:rv},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:av},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:cv},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:lv},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:uv}],nn=Object.fromEntries(ia.map(n=>[n.id,n]));function Mr(n,e){const t=new pe,i=new te(new st(.72,.13,.08),new Te({color:n,metalness:.25,roughness:.5}));t.add(i);const o=new te(new st(.2,.2,.045),new Te({color:e,metalness:.72,roughness:.25}));return t.add(o),t}function dv(){const n=new pe,e=new te(new Pt(.11,.11,.16,14),new Te({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new te(new di(.115,.02,8,16),new Te({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function hv(){const n=new pe,e=new te(new Pt(.075,.075,.3,14),new Te({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new te(new Pt(.078,.078,.12,14),new Te({color:16769611,roughness:.5}));n.add(t);const i=new te(new di(.03,.012,6,10),new Te({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function fv(){const n=new pe,e=new te(new st(.3,.22,.14),new Te({color:15922423,roughness:.5}));n.add(e);const t=new Te({color:14826299,roughness:.4}),i=new te(new st(.06,.16,.02),t);i.position.z=.075,n.add(i);const o=new te(new st(.16,.06,.02),t);return o.position.z=.075,n.add(o),n}function pv(){const n=new pe,e=new te(new Pt(.075,.075,.42,12),new Te({color:12859180,roughness:.55}));n.add(e);const t=new te(new Pt(.05,.05,.08,10),new Te({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new te(new Pt(.016,.016,.16,8),new Te({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new te(new Pt(.082,.082,.06,12),new Te({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function mv(){const n=new pe,e=new te(new Ct(.085,14,12),new Te({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const s of[-.03,0,.03]){const r=new te(new di(.082,.008,6,18),new Te({color:2900523,roughness:.6}));r.rotation.x=Math.PI/2,r.position.y=s,n.add(r)}const t=new te(new st(.03,.09,.02),new Te({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new te(new di(.028,.007,6,12),new Te({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new te(new Pt(.016,.016,.07,8),new Te({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function gv(){const n=new pe,e=new te(new Pt(.06,.075,.24,12),new Te({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new te(new Pt(.055,.07,.15,12),new Te({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new te(new Pt(.028,.045,.1,10),new Te({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new te(new Ct(.045,8,6),new Te({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const s=new te(new ea(.025,.09,8),new It({color:16753981}));s.position.set(.01,.31,0),s.rotation.z=.2,n.add(s);for(const r of[-.06,.02]){const a=new te(new Pt(.062,.062,.02,12),new Te({color:12859180,roughness:.6}));a.position.y=r,n.add(a)}return n}function _v(){const n=new pe,e=new te(new st(.22,.1,.14),new Te({color:14209981,roughness:.7}));n.add(e);const t=new te(new st(.224,.034,.144),new Te({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new te(new st(.05,.05,.05),new Te({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new te(new Ct(.012,8,6),new It({color:16723245}));o.position.set(.08,.1,0),n.add(o);const s=new te(new Pt(.004,.004,.1,6),new Te({color:10134187,metalness:.7,roughness:.35}));return s.position.set(-.08,.09,0),s.rotation.z=-.25,n.add(s),n}function xv(){const n=new pe,e=new te(new st(.36,.4,.12),new Te({color:3955263,roughness:.6}));n.add(e);const t=new te(new st(.22,.07,.13),new Te({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new te(new st(.12,.12,.02),new Te({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Ji=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>Mr(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>Mr(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>Mr(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>Mr(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:dv},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:hv},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:fv},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:mv},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:pv},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:gv},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:_v},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:xv}],kn=Object.fromEntries(Ji.map(n=>[n.id,n]));let _o=null,Pn=!1,yr=null,si=null,Ps=1,Bi=null,Wo=1;function Ml(n){return(!si||si.context!==n)&&(si=n.createGain(),si.gain.value=Pn?0:Ps,si.connect(n.destination)),si}function Eh(n){const e=Ml(n);return(!Bi||Bi.context!==n)&&(Bi=n.createGain(),Bi.gain.value=Pn?0:Wo,Bi.connect(e)),Bi}function vv(n){return Wo=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Wo)&&(Wo=1),Bi&&(Bi.gain.value=Pn?0:Wo),Wo}function to(){if(typeof window>"u")return null;if(!_o){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;_o=new n}return _o.state==="suspended"&&_o.resume(),_o}function Mv(){try{to()}catch{}}function yl(n){if(!yr){yr=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=yr.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return yr}function St({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:o=null,delay:s=0,q:r=1}={}){const a=to();if(!a||Pn)return;const l=a.currentTime+s,c=a.createBufferSource();c.buffer=yl(a),c.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=r,u.frequency.setValueAtTime(i,l),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),l+n);const d=a.createGain();d.gain.setValueAtTime(e,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),c.connect(u).connect(d).connect(Ml(a)),c.start(l),c.stop(l+n+.02)}function ut({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:o=.2,delay:s=0}={}){const r=to();if(!r||Pn)return;const a=r.currentTime+s,l=r.createOscillator();l.type=n,l.frequency.setValueAtTime(e,a),t!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const c=r.createGain();c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(8e-4,a+i),l.connect(c).connect(Ml(r)),l.start(a),l.stop(a+i+.02)}function yv(){return Pn=!Pn,Pn||to(),si&&_o&&(si.gain.value=Pn?0:Ps),Pn}function Sv(n){const e=Number(n);return Ps=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,si&&_o&&(si.gain.value=Pn?0:Ps),Ps}function bh(n){switch(n){case"pistol":St({duration:.12,volume:.4,freq:2600,freqEnd:500}),ut({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":St({duration:.2,volume:.5,freq:1900,freqEnd:320}),ut({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":St({duration:.09,volume:.32,freq:2900,freqEnd:700}),ut({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":St({duration:.1,volume:.4,freq:2200,freqEnd:420}),ut({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":St({duration:.32,volume:.55,freq:1500,freqEnd:160}),ut({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":St({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),ut({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":St({duration:.07,volume:.34,freq:2600,freqEnd:600}),ut({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:St({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function Ev(){ut({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),St({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),ut({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),St({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),ut({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function dd(n){St({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(St({duration:.12,volume:.3,freq:700,freqEnd:180}),ut({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function bv(){ut({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),St({duration:.09,volume:.16,freq:900,freqEnd:300})}function wv(){ut({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function Tv(){St({duration:.85,volume:.65,freq:900,freqEnd:60}),ut({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),St({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function Sl(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])ut({type:"sine",freq:n,duration:1.6,volume:e,delay:t});ut({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Ys(){ut({type:"square",freq:640,duration:.08,volume:.14}),ut({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function yi(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;ut({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),St({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function Av(){St({duration:.05,volume:.18,freq:4400,q:6}),ut({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),St({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),ut({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let Ls=null;function Rv(){const n=to();if(!n||Pn||Ls)return;const e=n.createBufferSource();e.buffer=yl(n),e.loop=!0;const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(640,n.currentTime),t.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),e.connect(t).connect(i).connect(Eh(n)),e.start(),Ls={src:e,gain:i}}function hd(){if(!Ls)return;const{src:n,gain:e}=Ls;Ls=null;const t=to();if(!t){try{n.stop()}catch{}return}try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),t.currentTime),e.gain.exponentialRampToValueAtTime(8e-4,t.currentTime+.5),n.stop(t.currentTime+.55)}catch{try{n.stop()}catch{}}}function Cv(){St({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),ut({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),St({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function Pv(){St({duration:1.2,volume:.7,freq:700,freqEnd:45}),ut({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),St({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),St({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),St({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function Lv(){St({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),ut({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function Dv(){St({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),ut({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function Iv(){for(const[n,e]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])ut({type:"sine",freq:n,duration:2.8,volume:e}),ut({type:"triangle",freq:n*2.002,duration:2.4,volume:e*.35,delay:.03});ut({type:"sine",freq:130.81,duration:3,volume:.2}),St({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}let Ds=null;function El(){const n=to();if(!n||Pn||Ds)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const s=n.createGain();s.gain.value=.42,o.connect(s).connect(i.gain);const r=n.createBufferSource();r.buffer=yl(n),r.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=n.createGain();l.gain.value=.12;const c=n.createGain();c.gain.setValueAtTime(1e-4,n.currentTime),c.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(c),t.connect(i),r.connect(a).connect(l).connect(c),c.connect(Eh(n)),e.start(),t.start(),o.start(),r.start(),Ds={thump:e,sub:t,chop:o,airSrc:r,master:c}}function Uv(){if(!Ds)return;const{thump:n,sub:e,chop:t,airSrc:i,master:o}=Ds;Ds=null;const s=to();if(!s){try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}return}try{o.gain.cancelScheduledValues(s.currentTime),o.gain.setValueAtTime(Math.max(1e-4,o.gain.value),s.currentTime),o.gain.exponentialRampToValueAtTime(8e-4,s.currentTime+.6),n.stop(s.currentTime+.65),e.stop(s.currentTime+.65),t.stop(s.currentTime+.65),i.stop(s.currentTime+.65)}catch{try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}}}function Nv(){ut({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),ut({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),ut({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),ut({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function Fv(){ut({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),St({duration:.07,volume:.16,freq:950,freqEnd:280})}function Ov(){ut({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),ut({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const zv=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],bl=Object.fromEntries(zv.map(n=>[n.id,n])),Bv=3e3,kv=4,wl=1+kv,wh=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],Tl=Object.fromEntries(wh.map(n=>[n.id,n]));function oa(n){return Bv+(Math.max(1,Math.min(wl,n))-1)*1e3}function Hv(n,e){return e>=wl?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Kt={x:.34,y:-.3,z:-.18},Xc=.6;function fd(n,e,t){return new L(...n).multiplyScalar(e).applyEuler(new Dn(t[0],t[1],t[2]))}const pd={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Gv=new L(0,0,-1),qa={x:-.34-.08,y:Kt.y-.1,z:Kt.z},Vv=new as().setFromAxisAngle(new L(0,0,1),-.55);function Wv(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new L(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function qv(n,e){const t=new L(qa.x,qa.y,qa.z),i=e.clone().sub(t),o=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Gv,i.normalize()),n.leftArm.quaternion.multiply(Vv);const s=n.leftArm.userData.forearm;s&&(s.scale.z=Yt.clamp(o/Xc,1,3));const r=n.leftArm.userData.fist;r&&(r.position.z=-o)}function Xn(n,e){return new te(n,e)}function Xa(n,e){if(typeof n=="number"&&Number.isFinite(n))return new tt(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new tt(`#${t}`)}return new tt(e)}function md(n,e=!1){const t=new pe,i=new Te({color:15186073,roughness:.72}),o=new Te({color:n,roughness:.78}),s=new Te({color:2377082,roughness:.7}),r=new Te({color:15186073,roughness:.68}),a=new Te({color:15920608,roughness:.9}),l=new Te({color:12597803,roughness:.6}),c=new Te({color:3108804,roughness:.6}),u=e?-1:1,d=new pe,f=Xn(new En(.2,.2,.3,3,.07),o);f.rotation.x=Math.PI/2,f.position.z=-.16,d.add(f);const h=Xn(new En(.22,.19,.12,3,.06),o);h.rotation.x=Math.PI/2,h.position.z=-.02,d.add(h);const _=Xn(new En(.21,.21,.055,3,.05),s);_.rotation.x=Math.PI/2,_.position.z=-.34,d.add(_);const g=Xn(new En(.16,.16,.2,3,.055),i);g.rotation.x=Math.PI/2,g.position.z=-.44,d.add(g);const m=Xn(new Pt(.075,.075,.07,14),a);m.rotation.x=Math.PI/2,m.position.z=-.53,d.add(m);const p=Xn(new Pt(.077,.077,.016,14),l);p.rotation.x=Math.PI/2,p.position.z=-.508,d.add(p);const S=Xn(new Pt(.077,.077,.016,14),c);S.rotation.x=Math.PI/2,S.position.z=-.552,d.add(S),t.add(d);const b=new pe;b.position.set(0,0,-.6);const v=Xn(new En(.17,.15,.19,3,.055),r);b.add(v);for(let D=0;D<4;D+=1){const y=Xn(new Ct(.022,10,8),r);y.position.set((-.046+D*.03)*(e?-1:1),.05,-.06),b.add(y)}const R=new pe;R.position.set(u*.078,.004,-.03);const w=Xn(new Jr(.028,.05,6,10),r);w.rotation.x=Math.PI/2,w.rotation.z=u*.55,R.add(w);const A=Xn(new Ct(.028,10,8),r);return A.position.set(u*.02,0,-.054),R.add(A),b.add(R),t.add(b),t.userData.forearm=d,t.userData.fist=b,t.userData.thumb=R,t.userData.mirror=e,t.userData.materials={skin:i,cloth:o,clothDark:s,glove:r},t}function Gt(n,e,t){const i=Yt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function ys(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Xv(n,e=null){const t=new pe,i=md(3235228,!0),o=md(3235228,!1);i.position.set(-.34,Kt.y,Kt.z),o.position.set(Kt.x,Kt.y,Kt.z),t.add(i,o),n.add(t);const s=r=>{const a=Xa(r?.skinColor??r?.skin,15186073),l=Xa(r?.sleeveColor??r?.shirtColor??r?.sleeve,3235228),c=r?.gloveColor!=null?Xa(r.gloveColor,15186073):a.clone(),u=l.clone().multiplyScalar(.62),d=Yt.clamp(Number(r?.armScale)||1,.8,1.3);for(const f of[i,o]){const h=f.userData.materials;if(!h)continue;h.skin.color.copy(a),h.cloth.color.copy(l),h.clothDark.color.copy(u),h.glove.color.copy(c);const _=f.userData.forearm;_&&(_.scale.x=d,_.scale.y=d);const g=f.userData.fist;g&&(g.scale.x=d,g.scale.y=d)}};return e&&s(e),{rig:t,leftArm:i,rightArm:o,setPalette:s,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Kt.y,z:Kt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(r,a="item"){const l={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...l[a]??l.item};if(r&&r.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=r,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!r,this.dualParts=null,this.hideLeftPreset=!!r&&(a==="gun1h"||a==="melee"||a==="item"),r&&r.userData.itemId&&pd[r.userData.itemId]){const d=pd[r.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Dn(...u.leftRot):new Dn(.12,-.5,.15),r){r.scale.setScalar(u.scale);const d=fd(u.grip,u.scale,u.rot),f=[Kt.x-d.x,Kt.y-d.y,Kt.z-Xc-d.z];if(r.position.set(...f),r.rotation.set(...u.rot),this.weaponBase={pos:f,rot:u.rot.slice()},u.foregrip){const h=fd(u.foregrip,u.scale,u.rot);this.leftHandHome={x:f[0]+h.x,y:f[1]+h.y,z:f[2]+h.z},this.foregripLocal=new L(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:Kt.y,z:Kt.z},this.foregripLocal=null;o.add(r),a==="duals"&&(this.dualParts=r.children.map(h=>({slide:h.userData.slide??null,slideHome:h.userData.slideHome??null,magazine:h.userData.magazine??null,magazineHome:h.userData.magazineHome??null})))}},play(r,a=performance.now()){r==="attack"&&(this.combo+=1),r==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),r==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=r,this.actionStarted=a},update(r=performance.now()){const a=Math.min(.05,Math.max(.001,(r-this.lastNow)/1e3));this.lastNow=r;const l=1e3/40;for(this.stepClock===void 0&&(this.stepClock=r-l,this.stepAccum=l),this.stepAccum=Math.min(this.stepAccum+a*1e3,l*3);this.stepAccum>=l;)this.stepAccum-=l,this.stepClock+=l;const c=this.stepClock,u=Math.max(0,(c-this.actionStarted)/1e3),f=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),h=this.action==="shoot"&&f>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,_=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(f-(this.smoothFade??0))*_,this.smoothKick=(this.smoothKick??0)+(h-(this.smoothKick??0))*_;const g=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Kt.y,Kt.z),this.rightArm.position.set(Kt.x,Kt.y,Kt.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-Xc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let p=0,S=0,b=0,v=1,R=0,w=0;const A=this.ads??0,D=Math.min(this.move??0,1.6),y=this.crouch??0,M=Math.min(1,D)*(1-.4*y),I=D>1.2?105:y>.5?220:165;this.cadence=(this.cadence??165)+(I-(this.cadence??165))*_;const z=c/this.cadence;this.action==="reload"&&(p=(Gt(0,.35,u)-Gt(1.15,1.4,u))*.55,S=Gt(.35,.7,u)*(1-Gt(.75,1.05,u)),w=Gt(1.05,1.2,u)*(1-Gt(1.25,1.38,u)),b=w,v=1-Gt(.35,.55,u)+Gt(.9,1.1,u),R=Gt(.3,.5,u)*(1-Gt(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const H=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(p/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,oe=m*.007,_e=this.action==="reload"&&S>.3&&S<.95?Math.sin(c/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*A-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*A+Math.sin(c/620)*.004,this.weapon.position.z=F.pos[2]+oe+Math.sin(z+Math.PI)*.025*M+_e,this.weapon.rotation.x=F.rot[0]+p-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-A)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?p/.55:0)*.5+H,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&g>0){const F=this.combo%2===0,oe=Math.sin(Math.min(1,u/.3)*Math.PI)*g;if(this.twoHanded&&this.weapon){const _e=oe;this.rightArm.position.z-=_e*.5,this.rightArm.position.y+=_e*.12,this.rightArm.rotation.x=-.85*_e,this.rightArm.rotation.z=-1.15*_e;const qe=this.leftArm.position;this.leftArm.position.set(qe.x,qe.y+_e*.1,qe.z-_e*.42),this.leftArm.rotation.set(-.75*_e,0,.85*_e),ys(this.rightArm,.9),ys(this.leftArm,.9)}else this.rightArm.position.z-=oe*.44,this.rightArm.rotation.y=(F?-.9:.2)*oe,this.rightArm.rotation.x=-.32*oe,this.rightArm.rotation.z=(F?-1.1:.4)*oe,this.leftArm.rotation.x=-.5*oe,this.leftArm.position.z-=.14*oe}else if(this.action==="block"&&g>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&g>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&g>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&g>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*g;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=p/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const oe=this.leftArm.position;this.leftArm.position.set(oe.x-.06*R,oe.y-.3*R-.12*(1-Gt(1.05,1.25,u))*Gt(1,1.1,u),oe.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&g>0){const F=Gt(0,.22,u)*(1-Gt(.22,.34,u)),oe=Gt(.24,.42,u);this.rightArm.position.z+=F*.28-oe*.6,this.rightArm.position.y+=F*.16-oe*.06,this.rightArm.rotation.x=.55*F-.75*oe,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&g>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&g>0){const F=Gt(0,.3,u)*(1-Gt(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),oe=1-Gt(1.55,1.8,u);this.rightArm.position.y+=.16*oe,this.rightArm.position.z+=.06*oe,this.rightArm.rotation.z=(-1.15+F*.5)*oe,this.leftArm.rotation.z=.4*oe,this.weapon&&(this.weapon.rotation.x+=.55*oe),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Gt(.08,.4,u)*(1-Gt(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Gt(0,.25,u)*(1-Gt(1.1,1.45,u)),oe=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+oe,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const q=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&q&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),ys(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),y>.01&&(this.rig.position.y=-.16*y,this.rightArm.position.y-=.05*y,this.leftArm.position.y-=.05*y);const X=A*(1-S*.9);if(X>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*X,this.rightArm.position.y+=.12*X,this.rightArm.position.z+=.08*X),M>.01){const F=Math.sin(z)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(z))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(z))*.02*M,this.leftArm.position.x+=Math.sin(z)*.045*M}this.leftArm.position.y+=Math.sin(c/900)*.006,this.rightArm.position.y+=Math.sin(c/900+.8)*.006;const ce=this.bob??0;if(this.rig.rotation.z=ce>0?Math.sin(c/190)*.012*ce:0,ce>0&&(this.leftArm.position.y+=Math.sin(c/95)*.03*ce,this.rightArm.position.y+=Math.sin(c/95+1.7)*.03*ce),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,q&&v>=1){const F=Wv(this);F&&qv(this,F)}this.action!=="attack"&&(ys(this.rightArm,this.weapon?.78:.42),ys(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const oe=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((_e,qe)=>{const pt=qe===oe;_e.magazine&&_e.magazineHome&&(_e.magazine.position.y=_e.magazineHome.y-(pt?S*.5:0),_e.magazine.position.z=_e.magazineHome.z+(pt?S*.12:0),_e.magazine.visible=!pt||S<.92),_e.slide&&_e.slideHome&&(_e.slide.position.z=_e.slideHome.z+(pt?b*.06:qe===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-S*.5,F.magazine.position.z=F.magazineHome.z+S*.12,F.magazine.visible=S<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const oe=r-this.lastShot<200?14:2;this.spin+=(oe-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=r-this.lastShot<60)}}}}function Yv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const o=Xv(n),s=76;let r=0,a=0,l=!1,c=0,u=0,d=!1,f=0,h=0,_=0,g=0,m=1;const p=v=>{l&&(r-=v.movementX*.0022*m,a=Yt.clamp(a-v.movementY*.002*m,-1.35,1.35),f+=v.movementX,h+=v.movementY,n.rotation.set(a,r,0,"YXZ"))},S=()=>{l=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",p),document.addEventListener("pointerlockchange",S),{camera:n,rig:o,get yaw(){return r},set yaw(v){r=v,n.rotation.set(a,r,0,"YXZ")},lookBy(v,R){r-=v*.004*m,a=Yt.clamp(a-R*.004*m,-1.35,1.35),f+=v*2.5,h+=R*2.5,n.rotation.set(a,r,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){c=v?1:0},setScope(v){d=!!v},getSway(){return{x:_,y:g}},updateView(v,R){u+=(c-u)*Math.min(1,v*10);const w=d?1:0,A=s-u*24-w*26+(R?5:0);Math.abs(n.fov-A)>.03&&(n.fov+=(A-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),_+=(f-_)*Math.min(1,v*14),g+=(h-g)*Math.min(1,v*14),f*=Math.max(0,1-v*8),h*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",p),document.removeEventListener("pointerlockchange",S),document.pointerLockElement===i&&document.exitPointerLock()}}}const Sr=1e3/40,gd=4e4,_d="lucha-libre:trailer-v2",qt=(n,e,t)=>new L(n,e,t),lt=Yt.lerp,Yc=n=>Math.min(1,Math.max(0,n)),Al=n=>n*n*(3-2*n),Oi=(n,e,t)=>Al(Yc((n-e)/(t-e))),ko={x:.18,y:1.3,z:.45},Ho={x:.2,y:1.28,z:.45},$v=[1800,5e3,5740,27450,27600,27750,30050,30200,30350];function xd(n,e,t){const i=new pe,o=new te(new st(.12,e,n),new Te({color:t,roughness:.45,metalness:.55}));i.add(o);const s=new te(new st(.09,.2,.1),new Te({color:2895670,roughness:.8}));return s.position.set(0,-e/2-.08,n*.28),i.add(s),i}function vd(){const n=new pe,e=new te(new Jr(.13,.46,4,10),new Te({color:3235228,roughness:.85}));e.position.y=-.26,e.castShadow=!0,n.add(e);const t=new te(new Pt(.145,.13,.09,10),new Te({color:2377082,roughness:.9}));t.position.y=-.5,n.add(t);const i=new te(new Ct(.14,12,10),new Te({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function Md(n,e,t){if(n<=e[0][0]){t.pos.set(e[0][1],e[0][2],e[0][3]),t.rx=e[0][4],t.rz=e[0][5];return}for(let o=0;o<e.length-1;o+=1){const s=e[o],r=e[o+1];if(n>=s[0]&&n<=r[0]){const a=Al((n-s[0])/(r[0]-s[0]));t.pos.set(lt(s[1],r[1],a),lt(s[2],r[2],a),lt(s[3],r[3],a)),t.rx=lt(s[4],r[4],a),t.rz=lt(s[5],r[5],a);return}}const i=e[e.length-1];t.pos.set(i[1],i[2],i[3]),t.rx=i[4],t.rz=i[5]}const Kv=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12],[7e3,-.3,1.4,.06,.4,0],[7400,-.4,1.52,.02,.35,.12]],Zv=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]],Ya=qt(3,.35,-11),$a=qt(-4.5,.35,-7);function jv({scene:n,camera:e,playerRoot:t,head:i,parachute:o,rig:s,onDone:r}){const a=document.querySelector("#cinema"),l=document.querySelector("#cinema-subtitle"),c=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,f=0,h=0,_=null,g=0,m=-1,p=null,S=e.fov,b=[],v=[];const R=xd(.34,.13,3356735),w=xd(.85,.15,4863268);R.position.set(ko.x,ko.y,ko.z),w.position.set(Ho.x,Ho.y,Ho.z),R.visible=!1,w.visible=!1,t.add(R,w);const A=vd(),D=vd();t.add(A,D);const y=new te(new Ct(.13,10,8),new Te({color:5913130,roughness:.7,metalness:.3}));y.position.set(.28,1.34,.42),y.visible=!1,t.add(y);function M(Y,se){Pv();const Q=new te(new Ct(.6,14,10),new It({color:16761963,transparent:!0,opacity:1}));Q.position.copy(Y),n.add(Q),v.push({mesh:Q,kind:"flash",born:se,growth:9,life:.45});for(let T=0;T<10;T+=1){const x=new te(new Ct(.7+Math.random()*.7,10,8),new Te({color:3948616,transparent:!0,opacity:.75,roughness:1}));x.position.copy(Y).add(qt((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(x),v.push({mesh:x,kind:"smoke",born:se+Math.random()*500,drift:qt((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}function I(Y){const se=new te(new Ct(.2,8,6),new It({color:16769696,transparent:!0,opacity:1}));se.position.copy(t.position).add(qt(.3,1.3,-.2)),n.add(se),v.push({mesh:se,kind:"flash",born:Y,growth:2.5,life:.16})}function z(Y,se,Q){const T=new Jt().setFromPoints([Y,se]),x=new ml(T,new jr({color:16765562,transparent:!0,opacity:.95}));n.add(x),v.push({mesh:x,kind:"tracer",born:Q})}function H(Y){I(Y);const se=t.position.clone().add(qt(.3,1.2,-.2)),Q=[qt(2,.7,-9),qt(5,.6,-14),qt(-3,.9,-6),qt(0,1.4,-11.5)];for(let T=0;T<3;T+=1){const x=Q[Math.floor(Math.random()*Q.length)];z(se,x,Y+T*90)}bh("ak27")}function q(Y,se){const Q=new te(new Ct(.16,10,8),new Te({color:5913130,roughness:.7,metalness:.3}));Q.position.copy(t.position).add(qt(0,1.4,0)),n.add(Q),b.push({mesh:Q,from:Q.position.clone(),to:Y,thrown:se})}const Z=[{at:120,run:()=>El()},{at:300,run:()=>{R.visible=!0,yi("mag")}},{at:1100,run:()=>yi("mag")},{at:1800,run:()=>yi("mag")},{at:2400,run:()=>{R.visible=!1,yi("holster")}},{at:3e3,run:()=>{w.visible=!0,yi("draw")}},{at:3400,run:()=>yi("mag")},{at:5e3,run:()=>yi("mag")},{at:5300,run:()=>Av()},{at:7e3,run:()=>yi("mag")},{at:19200,run:()=>Rv()},{at:24e3,run:()=>{o.visible=!0,hd(),Cv()}},{at:25500,run:()=>{y.visible=!0}},{at:26200,run:()=>{y.visible=!1,q(Ya,26200)}},{at:26850,run:()=>M(Ya,26850)},{at:27400,run:()=>H(27400)},{at:27950,run:()=>H(27950)},{at:29e3,run:()=>{y.visible=!0}},{at:29600,run:()=>{y.visible=!1,q($a,29600)}},{at:30250,run:()=>M($a,30250)},{at:30550,run:()=>H(30550)},{at:32500,run:()=>{c&&(c.textContent="🔥 ¡LA BATALLA COMIENZA AHORA! ÚNETE A TU EQUIPO, CONQUISTA EL RING Y CONVIÉRTETE EN LEYENDA 🏆"),c?.classList.add("show"),Iv()}},{at:35200,run:()=>{o.visible=!1;for(let Y=0;Y<4;Y+=1){const se=new te(new Ct(.4+Math.random()*.3,8,6),new Te({color:9078135,transparent:!0,opacity:.5,roughness:1}));se.position.copy(t.position).add(qt((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(se),v.push({mesh:se,kind:"smoke",born:35200,drift:qt((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:39200,run:()=>a?.classList.add("fade")}],X=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:10200,text:"ABORDA EL HELICÓPTERO DE DESPLIEGUE"},{at:18200,text:"SALTA, DOMINA EL CIELO Y LAS CALLES"},{at:31800,text:""}];function ce(Y,se){if(Y<1e4){se.pos.set(0,65,8),se.yaw=0;return}if(Y<13600){const Q=Oi(Y,1e4,13600);se.pos.set(lt(0,6.3,Q),65+Math.abs(Math.sin(Y/130))*.1,lt(8,2.2,Q)),se.yaw=lt(0,-Math.PI/2,Q);return}if(Y<18e3){se.pos.set(6.3,65+Math.sin(Y/420)*.03,2.2),se.yaw=-Math.PI/2;return}if(Y<19400){const Q=Al(Yc((Y-18e3)/1400));se.pos.set(lt(6.3,9.9,Q),65+Math.sin(Q*Math.PI)*.35,lt(2.2,-.9,Q)),se.yaw=-Math.PI/2;return}if(Y<24e3){const Q=(Y-19400)/4600;se.pos.set(lt(9.9,6.8,Q),65-27.5*Q*Q,lt(-.9,-7.5,Q)),se.yaw=Math.PI*.9;return}if(Y<32e3){const Q=(Y-24e3)/8e3;se.pos.set(lt(6.8,4,Q),37.5-33*Q,lt(-7.5,-12.5,Q)),se.yaw=Math.PI;return}if(Y<35200){const Q=(Y-32e3)/3200;se.pos.set(lt(4,4.4,Q),Math.max(0,4.5-4.5*Q),lt(-12.5,-13,Q)),se.yaw=Math.PI;return}se.pos.set(4.4,0,-13),se.yaw=Math.PI}function W(Y){let se=0;for(const Q of $v){const T=(Y-Q)/260;T>0&&T<1&&(se=Math.max(se,Math.sin(T*Math.PI)))}return se}const F={pos:qt(0,0,0),rx:0,rz:0},oe={pos:qt(0,0,0),rx:0,rz:0};function _e(Y){const se=Y<1e4;A.visible=se,D.visible=se,se&&(Md(Y,Kv,F),A.position.copy(F.pos),A.rotation.set(F.rx,0,F.rz),Md(Y,Zv,oe),D.position.copy(oe.pos),D.rotation.set(oe.rx,0,oe.rz))}function qe(Y){const se=W(Y);if(R.visible){const Q=Oi(Y,300,700);R.position.set(ko.x,lt(1.05,ko.y,Q)+Math.sin(Y/150)*.012,ko.z+se*.06),R.rotation.x=se*.14-(1-Q)*.5}if(w.visible){const Q=Oi(Y,3e3,3400);w.position.set(Ho.x,lt(.72,Ho.y,Q)+Math.sin(Y/170)*.014,lt(.6,Ho.z,Q)+se*.07),w.rotation.x=se*.12-(1-Q)*.6}}function pt(Y){for(const se of b){const Q=Yc((Y-se.thrown)/1100);se.mesh.position.lerpVectors(se.from,se.to,Q),se.mesh.position.y+=Math.sin(Q*Math.PI)*3,se.mesh.rotation.x+=.22}}function Tt(Y){for(let se=v.length-1;se>=0;se-=1){const Q=v[se],T=(Y-Q.born)/1e3;T<0||(Q.kind==="flash"?(Q.mesh.scale.setScalar(1+T*(Q.growth??9)),Q.mesh.material.opacity=Math.max(0,1-T/(Q.life??.45)*1.15),T>(Q.life??.45)&&(n.remove(Q.mesh),v.splice(se,1))):Q.kind==="tracer"?(Q.mesh.material.opacity=Math.max(0,.95-T*4.5),T>.22&&(n.remove(Q.mesh),Q.mesh.geometry.dispose(),Q.mesh.material.dispose(),v.splice(se,1))):(Q.mesh.position.addScaledVector(Q.drift,Sr/1e3),Q.mesh.scale.setScalar(1+T*.7),Q.mesh.material.opacity=Math.max(0,.75-T*.34),T>2.3&&(n.remove(Q.mesh),v.splice(se,1))))}}const ht={pos:qt(0,65,8),yaw:0},K=qt(0,0,0),ne=qt(0,0,0),we=qt(0,0,0),ke=qt(0,0,0),Ue=qt(0,0,0);function rt(Y){ce(Y,ht),t.position.copy(ht.pos),t.rotation.y=ht.yaw,i&&(i.visible=Y>=1e4),_e(Y),qe(Y),pt(Y),Tt(Y);let se=58;if(Y<1e4){const Q=Math.sin(Y/620)*.03;K.copy(t.position).add(we.set(.02,1.66+Q*.4,-.32)),ne.copy(t.position).add(ke.set(.12,1.18+Q,1.6)),se=64}else if(Y<14e3){const Q=Oi(Y,1e4,14e3);K.copy(t.position).add(we.set(lt(-3.1,-2.4,Q),lt(2,1.75,Q),lt(2.8,2,Q))),ne.copy(t.position).add(ke.set(0,1.15,0)),se=58}else if(Y<18e3){const Q=Oi(Y,14e3,18e3);K.set(lt(10.5,15.5,Q),lt(66.6,69.2,Q),lt(5.5,-3.5,Q)),ne.lerpVectors(Ue.set(6.3,66.3,2.2),ke.set(0,67.5,-3),Q),se=lt(58,66,Q)}else if(Y<19400){const Q=Oi(Y,18e3,19400);K.copy(t.position).add(we.set(lt(3.6,4.6,Q),lt(2.3,2,Q),lt(4.2,3.4,Q))),ne.copy(t.position).add(ke.set(0,1.2,0)),se=62}else if(Y<24e3){const Q=Oi(Y,19400,24e3);K.copy(t.position).add(we.set(lt(5.5,4,Q),lt(3.2,2.2,Q),lt(7.5,5.5,Q))),ne.copy(t.position),se=72}else if(Y<32e3)K.copy(t.position).add(we.set(4.6,2.4,6.2)),ne.copy(t.position),Y>=26500&&Y<27700?ne.lerp(Ya,.65):Y>=29300&&Y<30500&&ne.lerp($a,.65),se=68;else{const Q=Oi(Y,32e3,4e4),T=lt(2.3,3.9,Q),x=lt(6.2,7.4,Q);K.set(t.position.x+Math.sin(T)*x,t.position.y+lt(1.7,2.7,Q),t.position.z+Math.cos(T)*x),ne.copy(t.position).add(ke.set(0,1.35,0)),se=50}K.x+=Math.sin(Y/700)*.06,K.y+=Math.sin(Y/560)*.05,e.position.copy(K),e.lookAt(ne),Math.abs(e.fov-se)>.01&&(e.fov=se,e.updateProjectionMatrix())}function Qt(Y){let se=-1;for(let Q=X.length-1;Q>=0;Q-=1)if(Y>=X[Q].at){se=Q;break}if(!(se===m||!l)){if(m=se,se<0||!X[se].text){l.classList.remove("show");return}l.textContent=X[se].text,l.classList.add("show")}}function C(){for(const Y of v)n.remove(Y.mesh),Y.kind==="tracer"&&(Y.mesh.geometry.dispose(),Y.mesh.material.dispose());v=[];for(const Y of b)n.remove(Y.mesh);b=[]}function Et(){try{Uv(),hd(),C(),t.remove(R,w,y,A,D),o.visible=!1,i&&(i.visible=!1),s&&(s.visible=!0),p&&(p.add(e),e.position.set(0,1.62,0),e.rotation.set(0,0,0),e.fov=S,e.updateProjectionMatrix()),t.position.set(0,65,8),t.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),l?.classList.remove("show"),c?.classList.remove("show"),document.removeEventListener("keydown",$e),u?.removeEventListener("click",Be)}finally{try{document.body.classList.remove("cinematic-playing")}catch{}d=!1;try{r?.()}catch{}}}function $e(Y){Y.code==="Space"&&(Y.preventDefault(),Be())}function Be(){d&&Et()}function Ce(){try{return sessionStorage.getItem(_d)===null}catch{return!0}}function At(){if(!d){try{sessionStorage.setItem(_d,"1")}catch{}d=!0,f=0,h=0,_=null,g=0,m=-1;try{document.body.classList.add("cinematic-playing")}catch{}C(),S=e.fov,p=e.parent,i&&(i.visible=!0),s&&(s.visible=!1),n.attach(e),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",$e),u?.addEventListener("click",Be)}}function Pe(Y){if(d)for(_===null&&(_=Y),h+=Math.min(200,Y-_),_=Y;h>=Sr&&d;){h-=Sr,f+=1;const se=f*Sr;for(;g<Z.length&&se>=Z[g].at;)Z[g].run(),g+=1;Qt(se),rt(Math.min(se,gd)),se>=gd&&Et()}}return{get active(){return d},shouldPlay:Ce,start:At,skip:Be,update:Pe}}const Jv=650,Qv=2200,yd=9,eM=220,tM=2500,Sd=13;function nM(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Jv,n.slideReadyAt=e+Qv,!0)}function iM(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+eM,n.dashReadyAt=e+tM,!0)}const oM="lucha-libre",sM="lucha-libre:",it={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Xo=new Set,kr=new Set,rM=[],$n=new Map;let Ka={},Ed=!1,Cr=null,$c=null;const Kc=new Set,Za=new Set;function sn(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function aM(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function cM(n=4e3){const e=sn();return e||!aM()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),o=setInterval(()=>{const s=sn();(s||Date.now()-i>=n)&&(clearInterval(o),t(s))},100)})}function Qi(n){return sM+n}function Wt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function Ss(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Zc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:Ss(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:Ss(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:Ss(e.sleeveColor??e.sleeve),gloveColor:Ss(e.gloveColor??e.gloves??e.glove),pantsColor:Ss(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function bd(n){if(!n||typeof n!="object"||!n.id)return null;const e=Zc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),$n.set(n.id,{...$n.get(n.id)||{},...t}),t}function ws(n){try{n?.game?.setRoomPlayers?.(Array.from($n.values()))}catch{}}async function Th(){const n=await cM();if(n){if(!Ed)try{await n.init?.({gameSlug:oM}),Ed=!0}catch{}try{Cr=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{Cr=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(it.id=e.id??e.playerId??it.id,it.name=e.name??e.displayName??e.username??it.name,it.guest=!!(e.guest??e.isGuest??!1),it.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(it.outfit=l,await n.character?.dress?.(l))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...Zc(e),...Zc(t)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])i[l]!==null&&i[l]!==void 0&&(it[l]=i[l]);try{const l=Wt(n.api,["loadData","getData","load","get"]),c=l?await l("profile"):null;c&&typeof c=="object"&&localStorage.getItem(Qi("profile"))===null&&localStorage.setItem(Qi("profile"),JSON.stringify(c))}catch{}try{n.chat?.onMessage?.(l=>{rM.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(it.id)}catch{}try{it.env=Cr}catch{}$n.set(it.id,{id:it.id,name:it.name,outfit:it.outfit,skinColor:it.skinColor,shirtColor:it.shirtColor}),ws(n);const o=n.game??n,s=Wt(o,["onPlayerJoin","onPlayerJoined"]),r=Wt(o,["onPlayerLeave","onPlayerLeft"]),a=Wt(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(s)try{s(l=>{if(bd(l))for(const c of Xo)c(l);ws(n)})}catch{}if(r)try{r(l=>{const c=typeof l=="object"?l?.id:l;if(c&&$n.delete(c))for(const u of kr)u(l);ws(n)})}catch{}if(a)try{a(l=>{if(!Array.isArray(l))return;const c=new Set([it.id]);for(const u of l){const d=!$n.has(u?.id);if(bd(u)&&d&&u.id!==it.id)for(const f of Xo)f(u);c.add(u.id)}for(const u of[...$n.keys()])if(!c.has(u)&&$n.delete(u))for(const d of kr)d({id:u});ws(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const l of Xo)l();return it}for(const e of Xo)e();return it}function Ah(){return it}function Rl(n){return Xo.add(n),()=>Xo.delete(n)}function Cl(n){return kr.add(n),()=>kr.delete(n)}function Rh(n){if(n&&typeof n=="object"&&n.id){const e=$n.get(n.id)||{};$n.set(n.id,{...e,...n,outfit:e.outfit??it.outfit,skinColor:e.skinColor??it.skinColor,shirtColor:e.shirtColor??it.shirtColor})}return Ka={...Ka,...n},ws(sn()),Ka}function Pl(){return Array.from($n.values())}function Ch(n,e){localStorage.setItem(Qi(n),JSON.stringify(e));const t=Wt(sn()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function Ph(n,e=null){const t=localStorage.getItem(Qi(n));return t===null?e:JSON.parse(t)}function Ll(){return it.creator||!1}function Lh(n=0){const e=Wt(sn()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Qi("leaderboard"))||"[]");t.push({id:it.id,name:it.name,kills:n,at:Date.now()}),t.sort((i,o)=>o.kills-i.kills),localStorage.setItem(Qi("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function Dh(n={}){const e=Wt(sn()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Qi("deaths"))||"[]");t.push({at:Date.now(),id:it.id,...n}),localStorage.setItem(Qi("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function Dl(){try{sn()?.game?.gameplayStart?.()}catch{}}function Il(){try{sn()?.game?.gameplayStop?.()}catch{}}function lM(){return Cr}function Ih(){const n=sn(),e=Wt(n?.ui,["openMenu"])??Wt(n,["openMenu"]);if(e)try{return e(),jc(!0),!0}catch{}const t=Wt(n?.portal,["showMenu"]);if(t)try{return t(!0),jc(!0),!0}catch{}return!1}function Uh(){const n=sn(),e=Wt(n?.portal,["reportEscape","escape","onEscape"])??Wt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Nh(n=!0){const e=sn(),t=Wt(e?.portal,["showMenu"])??Wt(e?.ui,["showMenu"]);if(t)try{return t(!!n),jc(!!n),!0}catch{}return Ih()}function uM(){return it.outfit??null}function Fh(){return{skinColor:it.skinColor??null,shirtColor:it.shirtColor??null,sleeveColor:it.sleeveColor??null,gloveColor:it.gloveColor??null,pantsColor:it.pantsColor??null,armScale:it.armScale??null,outfit:it.outfit??null}}function jc(n){try{$c?.({open:n})}catch{}}function Oh(n){$c=n;const e=sn(),t=e?.ui??e,i=Wt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(s=>n?.(typeof s=="object"?s:{open:!!s}))}catch{}const o=Wt(t,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{$c=null}}function zh(n){Kc.add(n);const e=sn(),t=e?.character??e?.ui??e,i=Wt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>dM())}catch{}return()=>Kc.delete(n)}function dM(){for(const n of[...Kc])try{n()}catch{}}function Bh(n){Za.add(n);const e=sn(),t=e?.emotes??e?.character??e,i=Wt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const s of[...Za])try{s(o)}catch{}})}catch{}return()=>Za.delete(n)}function ks(n){const e=Wt(sn()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??it.outfit}function Jc(){const n=sn()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function kh(n){const e=sn(),t=e?.settings??e,i=Wt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??Jc()))}catch{}try{n?.(Jc())}catch{}return()=>{}}function Ul(n={}){const e=sn(),t=e?.stats;for(const[s,r]of Object.entries(n)){if(r==null)continue;const a=t?Wt(t,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(s,r)).catch(()=>{})}catch{}}const i=e?.leaderboard,o=i?Wt(i,["submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:Th,getPlayer:Ah,onPlayerJoin:Rl,onPlayerLeave:Cl,sendPlayerState:Rh,getRoomPlayers:Pl,saveData:Ch,loadData:Ph,isCreator:Ll,submitScore:Lh,reportDeath:Dh,gameplayStart:Dl,gameplayStop:Il,getPlatformEnv:lM,openMenu:Ih,onMenu:Oh,onReset:zh,onEmote:Bh,dressOutfit:ks,getSettings:Jc,onSettings:kh,reportStats:Ul,reportEscape:Uh,showMenu:Nh,getOutfit:uM,getAppearance:Fh});const Gi=document.createElement("div");Gi.id="death-overlay";document.body.appendChild(Gi);const vn=document.querySelector("#world"),bn=new Kx({canvas:vn,antialias:!0});bn.setPixelRatio(Math.min(window.devicePixelRatio,2));bn.shadowMap.enabled=!0;bn.shadowMap.type=Xd;bn.outputColorSpace=Sn;const Qe=new Q0;Qe.background=new tt(10213887);Qe.fog=new fl(10213887,90,260);const Xt=new zn(76,1,.1,500);Qe.add(new ap(14217983,6967612,2.15));const sa=new up(16774105,3.2);sa.position.set(-35,75,35);sa.castShadow=!0;sa.shadow.mapSize.set(2048,2048);Qe.add(sa);const Hn=(n,e=.82)=>new Te({color:n,roughness:e}),Ye=(n,e,t,i,o={})=>{const s=new te(new st(...e),Hn(t));return s.position.set(...i),s.castShadow=o.castShadow??!0,s.receiveShadow=o.receiveShadow??!0,n.add(s),s},Hh=(n,e,t,i)=>{const o=new te(new ji(...e),Hn(t));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},nt=new pe,Ft=new pe;Qe.add(nt,Ft);Hh(nt,[18,18],4871520,65);Ye(nt,[18,1.1,18],3752526,[0,64.35,0]);const no=Hn(3042776);Ye(nt,[18,3.2,.5],3752526,[0,66.6,-8.9]);Ye(nt,[.5,3.2,17.8],3752526,[-8.9,66.6,0]);Ye(nt,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Ye(nt,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Ye(nt,[18,.35,18],3752526,[0,68.35,0]);Ye(nt,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Ye(nt,[.14,1.05,12.5],10475759,[-8.6,67.15,0]);Ye(nt,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Ye(nt,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Ye(nt,[.6,4,.35],no,[8.9,66.9,-2.7]);Ye(nt,[.6,4,.35],no,[8.9,66.9,2.7]);Ye(nt,[.35,.35,5.4],16734017,[8.9,68.1,0]);Ye(nt,[.24,.5,17.4],no,[-9.1,67.5,0]);Ye(nt,[.24,.5,6],no,[9.1,67.5,-5.7]);Ye(nt,[.24,.5,6],no,[9.1,67.5,5.7]);Ye(nt,[6,2.3,2.4],3752526,[0,66.35,10.1]);Ye(nt,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Ye(nt,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Ye(nt,[.3,2.7,1.5],no,[0,68.1,-20.7]);Ye(nt,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Ye(nt,[.32,.32,13.5],5660265,[n,63.5,.4]),Ye(nt,[.16,1.3,.16],5660265,[n,64.2,3.4]),Ye(nt,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Ye(nt,[.55,1.1,.55],2304047,[0,69.05,0]);const ra=new pe;for(let n=0;n<4;n+=1){const e=new te(new st(.5,.08,11.2),Hn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,ra.add(e)}ra.position.set(0,69.65,0);nt.add(ra);const aa=new pe;for(const n of[-1,1]){const e=new te(new st(.08,2.3,.28),Hn(1909030));e.position.y=n*1.05,aa.add(e)}aa.position.set(.62,67.7,-20.7);nt.add(aa);function hM(n){const e=new pe;Ye(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),Ye(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Ye(e,[.8,.8,6.5],3752526,[0,3,-6.2]),Ye(e,[.25,2.2,1.2],n,[0,4.3,-9]),Ye(e,[.2,.45,3.4],3752526,[0,5,-8.6]),Ye(e,[.4,.9,.4],2304047,[0,4.35,0]),Ye(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Ye(e,[.18,.18,6.2],5660265,[o,.95,.2]),Ye(e,[.14,1.2,.14],5660265,[o,1.55,2.1]),Ye(e,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const t=new pe;for(let o=0;o<4;o+=1){const s=new te(new st(.36,.06,8.2),Hn(1909030)),r=o*Math.PI/2;s.position.set(Math.sin(r)*4,0,Math.cos(r)*4),s.rotation.y=r,t.add(s)}t.position.y=4.95,e.add(t);const i=new pe;for(const o of[-1,1]){const s=new te(new st(.07,1.9,.24),Hn(1909030));s.position.y=o*.9,i.add(s)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const hi=hM(3042776);hi.group.position.set(27,60.5,-6);hi.group.rotation.y=.55;hi.group.visible=!1;Qe.add(hi.group);function fM(n,e,t,i=1){const o=new pe,s=Hn(16055551);for(const[r,a,l,c]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new te(new Ct(c,14,11),s);u.position.set(r,a,l),o.add(u)}o.position.set(n,e,t),o.scale.setScalar(i),nt.add(o)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;fM(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}Ye(nt,[.32,.32,.32],4474961,[-7,65.16,5]);const Nl=new te(new Pt(.4,.46,1.85,16),Hn(9517624));Nl.position.set(-7,66.15,5);Nl.castShadow=!0;nt.add(Nl);const Gh=new te(new Ct(.4,16,10),Hn(9517624));Gh.position.set(-7,67.05,5);nt.add(Gh);Ye(nt,[1,.12,.12],7830403,[-7,67.17,5]);const Fl=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function pM(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const s=new op(t);return s.colorSpace=Sn,s}for(const n of Fl){const e=new pe;Ye(e,[2.9,1,1.9],6122322,[0,.5,0]),Ye(e,[2.9,1,1.9],6714714,[0,1.5,0]),Ye(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Ye(e,[.16,.16,.16],3094056,[i,2.98,o]);const t=new te(new ji(3.1,1),new It({map:pM(n.title,n.accent),side:dn}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),nt.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])Ye(nt,[t,.22,i],14150133,[n,66.05,e]),Ye(nt,[t,.18,i],12573162,[n,65.55,e]),Ye(nt,[t,.85,i],15923452,[n,65.85,e]);const ja=new Map;function Ol(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return ja.has(t)||ja.set(t,new Te({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),ja.get(t)}function ge(n,e,t,i,o={}){const s=new te(new st(...e),Ol(t,o));return s.position.set(...i),s.castShadow=o.castShadow??!1,s.receiveShadow=o.receiveShadow??!0,n.add(s),s}function Bn(n,e,t,i,o,s,r={}){const a=new te(new Pt(e,t,i,r.segments??10),Ol(o,r));return a.position.set(...s),a.castShadow=r.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function zi(n,e,t,i,o={}){const s=new te(new Ct(e,o.segments??9,Math.max(6,(o.segments??9)-2)),Ol(t,o));return s.position.set(...i),s.castShadow=o.castShadow??!1,s.receiveShadow=!0,n.add(s),s}Hh(Ft,[200,200],6928482,0);Ye(Ft,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])Ye(Ft,[5,.1,5],13877401,[n,.08,e]);const Nt=new pe;Nt.position.set(0,0,-25);ge(Nt,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});ge(Nt,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});ge(Nt,[2.6,.03,2.6],12729147,[0,.63,0]);ge(Nt,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])ge(Nt,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const zl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of zl){ge(Nt,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),ge(Nt,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])ge(Nt,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])ge(Nt,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])ge(Nt,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of zl)ge(Nt,[.1,.1,.26],14147043,[n,1.66,e+.26]),ge(Nt,[.26,.1,.1],14147043,[n+.26,1.66,e]);ge(Nt,[.1,1,.1],7304057,[6.3,.5,6.26]);ge(Nt,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)ge(Nt,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);ge(Nt,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);ge(Nt,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);ge(Nt,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])ge(Nt,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),ge(Nt,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),ge(Nt,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),ge(Nt,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Ft.add(Nt);const tn=new pe;tn.position.set(0,0,12);ge(tn,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});Bn(tn,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});Bn(tn,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});Bn(tn,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});Bn(tn,.62,.68,.22,12107461,[0,1.8,0],{segments:14});Bn(tn,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=Bn(tn,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)ge(tn,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])ge(tn,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])ge(tn,[.09,.44,.55],2830132,[n-.6,.22,0]),ge(tn,[.09,.44,.55],2830132,[n+.6,.22,0]),ge(tn,[1.7,.06,.16],10251069,[n,.45,-.14]),ge(tn,[1.7,.06,.16],10251069,[n,.45,.02]),ge(tn,[1.7,.06,.16],10251069,[n,.45,.18]),ge(tn,[1.7,.16,.06],10251069,[n,.72,-.24]),ge(tn,[1.7,.16,.06],10251069,[n,.92,-.24]);Ft.add(tn);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new pe;i.position.set(n,0,e),i.scale.setScalar(t),ge(i,[.3,.22,.5],6045736,[-.18,.08,.1]),ge(i,[.5,.22,.3],6045736,[.16,.08,-.12]),Bn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),Bn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),zi(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=ge(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const s=ge(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);s.rotation.x=.45;const r=ge(i,[.9,.12,.12],7031343,[.9,3.3,.15]);r.rotation.z=-.8,zi(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),zi(i,.85,5088090,[-.75,3.3,.2],{segments:9}),zi(i,.8,3504705,[.75,3.25,-.15],{segments:9}),zi(i,.5,5088090,[.15,4.4,.1],{segments:8}),zi(i,.09,15227226,[-.5,3.1,.45],{segments:6}),zi(i,.09,15905076,[.85,3.5,.4],{segments:6}),Ft.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new pe;t.position.set(n,0,e),Bn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),Bn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),ge(t,[.44,.07,.16],2830132,[.22,2.95,0]),ge(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[s,r]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])ge(t,[.2,.3,.02],16771496,[s,3.25,r],{transparent:!0,opacity:.85,roughness:.3});const i=Bn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=zi(t,.07,16774084,[0,3.22,0],{segments:8});o.material=new It({color:16771496}),Ft.add(t)}const Bl=[],wd=[16747110,16042594,6924776,12684e3,7653524,15896495],Vh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Go(n,e,t,i,o){const s=new pe;ge(s,[.95,.95,.1],15984335,[0,0,0]),ge(s,[.72,.72,.06],10216179,[0,0,.05],Vh),ge(s,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(ge(s,[.28,.82,.05],7420448,[-.66,0,.05]),ge(s,[.28,.82,.05],7420448,[.66,0,.05])),s.position.set(e,2.45,t),s.rotation.y=i,n.add(s)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,o=n%3===0?9:7,s=n%3===0?8:7,r=3.5+n%3*.25,a=new pe,l=r+.55;ge(a,[o+.35,.5,s+.35],9407364,[0,.25,0],{castShadow:!0}),ge(a,[o,r,s],wd[n%wd.length],[0,r/2+.5,0],{castShadow:!0});for(const f of[-1,1])for(const h of[-1,1])ge(a,[.3,r,.3],15984335,[f*(o/2-.15),r/2+.5,h*(s/2-.15)],{castShadow:!0});const c=s/2+.03;if(ge(a,[1.56,2.34,.14],7160867,[0,1.5,c],{castShadow:!0}),ge(a,[.68,2.12,.1],9067051,[-.37,1.45,c+.05]),ge(a,[.68,2.12,.1],9067051,[.37,1.45,c+.05]),ge(a,[.06,.22,.06],16765515,[-.13,1.4,c+.13]),ge(a,[.06,.22,.06],16765515,[.13,1.4,c+.13]),ge(a,[2.1,.16,1.1],11575434,[0,.58,c+.55],{castShadow:!0}),Go(a,-o*.31,s/2+.06,0,!0),Go(a,o*.31,s/2+.06,0,!0),Go(a,o/2+.06,s*.2,-Math.PI/2,!1),Go(a,o/2+.06,-s*.2,-Math.PI/2,!1),Go(a,-o/2-.06,s*.2,Math.PI/2,!1),Go(a,0,-s/2-.06,Math.PI,!1),n%3===0){ge(a,[1.7,.1,.9],9069112,[o*.31,1.85,s/2+.45],{castShadow:!0});for(let f=0;f<3;f+=1)ge(a,[.05,.4,.05],3948616,[o*.31-.7+f*.7,2.1,s/2+.86])}ge(a,[o+.5,.14,s+.5],10248010,[0,l-.07,0],{castShadow:!0});for(const[f,h,_,g]of[[0,(s+.5)/2-.09,o+.5,.18],[0,-((s+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,s+.5],[-((o+.5)/2-.09),0,.18,s+.5]])ge(a,[_,.34,g],8733767,[f,l+.14,h]);ge(a,[.66,1.15,.66],10571839,[o*.24,l+.5,-s*.18],{castShadow:!0}),ge(a,[.8,.14,.8],7224110,[o*.24,l+1.1,-s*.18]),ge(a,[.16,.16,.5],8211002,[o*.24,l+.72,-s*.18-.4]);const u=4,d=s/2+.05;for(let f=0;f<5;f+=1){const h=l*(5-f)/5,_=d+(f+.5)*u/5;ge(a,[2.1,h,u/5+.04],11963232,[0,h/2,_],{castShadow:f===0})}for(const f of[-1,1])ge(a,[.08,.08,u],6042668,[f*1,l*.5+.45,d+u/2]);ge(a,[.1,.5,.1],3948616,[-o*.31,2.75,s/2+.62]),ge(a,[.6,.42,.05],3027768,[-o*.31,2.52,s/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Ft.add(a),Bl.push({x:t,z:i,angle:e,width:o,depth:s,roofHeight:l,stairLength:u})}const Ja=ia.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Ja.length;n+=1){const e=n*Math.PI*2/Ja.length,t=Ja[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Ft.add(i);const o=new te(new Pt(.42,.42,.08,20),Hn(16766814));o.position.set(i.position.x,.05,i.position.z),Ft.add(o)}const kl=[];function fi(n,e){let t=0;for(const i of Bl){const o=n-i.x,s=e-i.z,r=Math.cos(i.angle),a=Math.sin(i.angle),l=o*r+s*a,c=-o*a+s*r;Math.abs(l)<=i.width/2&&Math.abs(c)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(l)<1.15&&c>=u&&c<=d){const f=(c-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-f))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of kl)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const rn=.45,In=[],ds=[];for(const n of Fl)In.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});In.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])In.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])ds.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])ds.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of zl)ds.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])ds.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});ds.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const mM=3816770;function hs(n,e,t,i){ge(Ft,[t,.06,i],mM,[n,.03,e])}function Gn(n,e,t,i){ge(Ft,[t,.1,i],11581117,[n,.05,e])}function Hl(n,e,t){for(let i=n;i<=e;i+=3.4)ge(Ft,[1.7,.02,.2],15913547,[i,.07,t])}function Gl(n,e,t){for(let i=n;i<=e;i+=3.4)ge(Ft,[.2,.02,1.7],15913547,[t,.07,i])}hs(19.9,-25,28.2,6);hs(-19.9,-25,28.2,6);hs(0,24,68,6);hs(-34,-.5,6,55);hs(34,-.5,6,55);hs(0,-14.6,6,9.6);Hl(7.4,33,-25);Hl(-33,-7.4,-25);Hl(-32,32,24);Gl(-26,25,-34);Gl(-26,25,34);Gl(-18,-11.5,0);Gn(19.9,-28.7,28.2,1.3);Gn(19.9,-21.3,28.2,1.3);Gn(-19.9,-28.7,28.2,1.3);Gn(-19.9,-21.3,28.2,1.3);Gn(0,20.7,68,1.3);Gn(0,27.3,68,1.3);Gn(-36.6,-.5,1.3,55);Gn(-30.3,-.5,1.3,55);Gn(36.6,-.5,1.3,55);Gn(30.3,-.5,1.3,55);Gn(-3.7,-14.6,1.3,9.6);Gn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])ge(Ft,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),ge(Ft,[t+.2,.25,i+.2],7224110,[n,3.12,e]),In.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function Wh(n,e,t,i,o,s){ge(Ft,[t,o,i],s,[n,o/2,e],{castShadow:!0}),ge(Ft,[t+.2,.14,i+.2],7224110,[n,o+.07,e]),In.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:o}),kl.push({x:n,z:e,hx:t/2,hz:i/2,h:o})}for(const[n,e,t,i,o,s]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])Wh(n,e,t,i,o,s);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])Wh(n,e,2.4,.55,.95,13225684);function $s(n,e,t,i=!1){const o=new pe;ge(o,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),ge(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],Vh),ge(o,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,l]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const c=Bn(o,.33,.33,.24,1909030,[a,.33,l],{segments:10});c.rotation.x=Math.PI/2}ge(o,[.1,.16,.42],16774084,[2.12,.72,.55]),ge(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),ge(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),ge(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,e),i&&(o.rotation.y=Math.PI/2),Ft.add(o);const s=i?1.05:2.2,r=i?2.2:1.05;In.push({minX:n-s,maxX:n+s,minZ:e-r,maxZ:e+r,bottom:0,top:1.4}),kl.push({x:n,z:e,hx:s,hz:r,h:1.4})}$s(24,-26.9,12729147);$s(-24,-23.1,3042776);$s(28,25.8,15315516);$s(-28,22.2,5088090);$s(2.2,-12.4,3042776,!0);function gM(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),s=i.material.uuid;e.has(s)||e.set(s,{material:i.material,geometries:[],casts:!1});const r=e.get(s);r.geometries.push(o),r.casts=r.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:s}of e.values()){const r=o.length>1?Zx(o):o[0];if(!r)continue;const a=new te(r,i);a.castShadow=s,a.receiveShadow=!0,n.add(a);for(const l of o)l!==r&&l.dispose()}}gM(Ft);function Hr(n){const e=n.y+1.7;for(const t of In){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),o=Math.max(t.minZ,Math.min(n.z,t.maxZ)),s=n.x-i,r=n.z-o,a=s*s+r*r;if(!(a>=rn*rn))if(a>1e-6){const l=Math.sqrt(a);n.x=i+s/l*rn,n.z=o+r/l*rn}else{const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,f=Math.min(l,c,u,d);f===l?n.x=t.minX-rn:f===c?n.x=t.maxX+rn:f===u?n.z=t.minZ-rn:n.z=t.maxZ+rn}}for(const t of ds){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,o=n.z-t.z,s=i*i+o*o,r=t.r+rn;if(s>=r*r||s<=1e-6)continue;const a=Math.sqrt(s);n.x=t.x+i/a*r,n.z=t.z+o/a*r}for(const t of Bl){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,o=n.z-t.z,s=Math.cos(t.angle),r=Math.sin(t.angle),a=i*s+o*r,l=-i*r+o*s,c=t.width/2,u=t.depth/2,d=Math.max(-c,Math.min(a,c)),f=Math.max(-u,Math.min(l,u)),h=a-d,_=l-f,g=h*h+_*_;if(g>=rn*rn)continue;let m=a,p=l;if(g>1e-6){const S=Math.sqrt(g);m=d+h/S*rn,p=f+_/S*rn}else{const S=c+rn-Math.abs(a),b=u+rn-Math.abs(l);S<b?m=(a<0?-1:1)*(c+rn):p=(l<0?-1:1)*(u+rn)}n.x=t.x+m*s-p*r,n.z=t.z+m*r+p*s}}function Td(n,e,t={}){return{shirt:n??3503301,skin:e??14989722,sleeve:t.sleeve??null,glove:t.glove??null,pants:t.pants??3160912,armScale:Yt.clamp(Number(t.armScale)||1,.8,1.3)}}function ca(n=3503301,e=14989722,t={}){const i=Td(n,e,t),o=new pe,s=new Te({color:i.shirt,roughness:.78}),r=new Te({color:i.skin,roughness:.72}),a=new Te({color:i.pants,roughness:.82}),l=new te(new En(.64,1.28,.36,3,.09),s);l.position.y=1.03,l.castShadow=!0,o.add(l);const c=new te(new En(.46,.46,.46,3,.1),r);c.position.y=1.8,c.castShadow=!0,o.add(c);const u=new Te({color:1843496,roughness:.4});for(const _ of[-1,1]){const g=new te(new En(.07,.09,.02,2,.01),u);g.position.set(_*.11,.04,-.23),c.add(g)}const d=i.armScale;for(const _ of[-1,1]){const g=new pe,m=new te(new En(.2*d,1,.2*d,3,.07),s);m.position.y=-.5,g.add(m);const p=new te(new En(.21*d,.08,.21*d,3,.04),s.clone());p.material.color.multiplyScalar(.62),p.position.y=-1.02,g.add(p);const S=i.glove!=null?new Te({color:i.glove,roughness:.68}):r,b=new te(new En(.18*d,.24,.18*d,3,.055),S);b.position.y=-1.18,g.add(b);const v=new te(new Pt(.085*d,.085*d,.08,12),new Te({color:15920608,roughness:.9}));v.position.y=-1.04,g.add(v),g.position.set(_*.43,1.58,0),o.add(g)}const f=[];for(const _ of[-1,1]){const g=new te(new En(.22,.72,.24,3,.07),a);g.position.set(_*.17,.36,0),o.add(g),f.push(g)}return{root:o,head:c,body:l,legs:f,setAppearance:_=>{const g=Td(_?.shirt??i.shirt,_?.skin??i.skin,{sleeve:_?.sleeve??i.sleeve,glove:_?.glove??i.glove,pants:_?.pants??i.pants,armScale:_?.armScale??i.armScale});s.color.set(g.shirt),r.color.set(g.skin),a.color.set(g.pants);for(const m of o.children)if(m.isGroup&&m.children.length>=3){const p=m.children[1],S=m.children[2];p?.material!==s&&p?.material?.color&&p.material.color.set(g.shirt).multiplyScalar(.62),S?.material!==r&&S?.material?.color&&g.glove!=null&&S.material.color.set(g.glove)}},spec:i}}function _M(){const n=new pe,e=new te(new ji(1.1,.16),new It({color:2106412,transparent:!0,opacity:.85,side:dn,depthWrite:!1}));n.add(e);const t=new te(new ji(1.02,.1),new It({color:4906624,side:dn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const wi=await Th()??Ah(),Xe=Ph("profile",{}),Is={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},Pr=["bandage","medkit"],xM=["grenade","bomb","molotov","c4"],Ad=Array.isArray(Xe.ownedWeapons)?Xe.ownedWeapons:[],P={gameMode:Xe.gameMode==="teams"?"teams":"ffa",health:Number(Xe.health)||100,maxHealth:Number(Xe.maxHealth)||100,money:Number(Xe.money)||0,kills:Number(Xe.kills)||0,rebirths:Number(Xe.rebirths)||0,strength:Number(Xe.strength)||0,weaponId:nn[Xe.weaponId]?Xe.weaponId:"fists",ownedWeapons:Array.isArray(Xe.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Xe.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Xe.ownedItems)?[...new Set(["rookie-belt",...Xe.ownedItems])]:["rookie-belt"],itemId:Xe.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Xe.supplies?.bandage??0))||0,energy:Math.max(0,Number(Xe.supplies?.energy??0))||0,medkit:Math.max(0,Number(Xe.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Xe.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Xe.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Xe.supplies?.molotov??0))||0,c4:Math.max(0,Number(Xe.supplies?.c4??0))||0,vest:Math.max(0,Number(Xe.supplies?.vest??0))||0},shield:Math.max(0,Number(Xe.shield??0))||0,abilities:Xe.abilities&&typeof Xe.abilities=="object"?{...Xe.abilities}:{},equippedAbility:Tl[Xe.equippedAbility]?Xe.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(Xe.specialty)?Xe.specialty:"scout",pistolId:nn[Xe.pistolId]?.category==="pistols"&&Ad.includes(Xe.pistolId)?Xe.pistolId:"pistol",rifleId:nn[Xe.rifleId]?.category==="rifles"&&Ad.includes(Xe.rifleId)?Xe.rifleId:"ak27",utilityId:Pr.includes(Xe.utilityId)?Xe.utilityId:"medkit",explosiveId:kn[Xe.explosiveId]?.slot==="explosive"?Xe.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Xe.slot)?Xe.slot:"gun1",ammo:Object.fromEntries(Object.entries(Is).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Xe.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(Xe.ammo?.[n]?.reserve??e.reserve))||0}]))};P.maxHealth=Math.max(100,P.maxHealth);P.health=Math.min(P.maxHealth,P.health);const is=ca(wi.shirtColor??3503301,wi.skinColor??14989722);Qe.add(is.root);const be=Yv({camera:Xt,playerRoot:is.root,head:is.head,canvas:vn});function qh(n={}){return{shirt:n.shirtColor??wi.shirtColor??3503301,skin:n.skinColor??wi.skinColor??14989722,sleeve:n.sleeveColor??null,glove:n.gloveColor??null,pants:n.pantsColor??3160912,armScale:n.armScale??1}}function vM(){const n=Fh?.()??{},e=qh(n);wi.skinColor=e.skin,wi.shirtColor=e.shirt,is.setAppearance(e),be.rig.setPalette(e),n.outfit?ks(n.outfit):ks(wi.outfit??null)}vM();const j=is.root;j.position.set(0,65,8);const ei=new pe,MM=new te(new Ct(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new Te({color:16736109,roughness:.85,side:dn}));ei.add(MM);const Xh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;Xh.push(new L(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new L(0,-2.2,0))}ei.add(new ip(new Jt().setFromPoints(Xh),new jr({color:2830132})));ei.position.y=3.6;ei.visible=!1;j.add(ei);const Ci=new te(new di(.95,.06,10,32),new It({color:16777215,transparent:!0,opacity:.85}));Ci.rotation.x=-Math.PI/2;Ci.position.y=.18;Ci.visible=!1;j.add(Ci);const Lt=[];let wt="sky",mn=0,an=!1,Rd=!1,Cd=0,Pd=0,Ld=0,Dd=0,Vl=!1,po=!1,Yo=null,Id=0,Wl=!1,Vi=65,ki=!1,gn=null,Qa=0,Yh=0,Es="pistols",ql=0,Ti=1,ti=!1,fs=!1,Gr=!1,$h=0,ni=new Map,bo=!1,Kh=0,Yi=!1,Qc=0,li=!1,Ts=0;const yM=24e4,ae={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},SM={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of ae.hotbarSlots)n.addEventListener("click",()=>Wr(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Wr(n.dataset.slot)},{passive:!1});ae.mute&&ae.mute.addEventListener("click",()=>{ae.mute.textContent=yv()?"🔇":"🔊"});ae.modeFfa&&ae.modeFfa.addEventListener("click",()=>Jh("ffa"));ae.modeTeams&&ae.modeTeams.addEventListener("click",()=>Jh("teams"));ae.podiumNext&&ae.podiumNext.addEventListener("click",Qh);ae.modeFfa&&ae.modeFfa.classList.toggle("active",P.gameMode==="ffa");ae.modeTeams&&ae.modeTeams.classList.toggle("active",P.gameMode==="teams");function Ud(n){const e=P.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function EM(){const n={melee:{id:P.weaponId,count:""},gun1:{id:P.pistolId,count:Ud(P.pistolId)},gun2:{id:P.rifleId,count:Ud(P.rifleId)},explosive:{id:P.explosiveId,count:`x${P.supplies[P.explosiveId]??0}`},heal:{id:P.utilityId,count:`x${P.supplies[P.utilityId]??0}`}};for(const e of ae.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),o=e.querySelector(".slot-count");i&&(i.textContent=SM[t.id]??i.textContent),o&&(o.textContent=t.count),e.classList.toggle("active",P.slot===e.dataset.slot)}}function fe(n){ae.toast.textContent=n,ae.toast.classList.add("visible"),clearTimeout(Dd),Dd=setTimeout(()=>ae.toast.classList.remove("visible"),1800)}const Vr={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},Nd={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Zh=Array.from(document.querySelectorAll(".spec-card"));let Lr=0,Fd=0,Od=0;const $i=[],ec=new _h;function bM(){return P.gameMode!=="teams"?[]:Lt.filter(n=>n.alive&&n.team==="red")}function el(n){!Vr[n]||P.specialty===n||(P.specialty=n,kt(),yi("draw"),dt())}function wM(){const n=performance.now();if(li||gn||bo||Ei.active)return;if(wt!=="town"||!ti&&!fs){fe("📡 Las especialidades se usan en combate (pueblo).");return}if(P.specialty==="scout"){fe("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<Lr){fe(`⏳ Especialidad lista en ${Math.ceil((Lr-n)/1e3)}s`);return}Lr=n+Vr[P.specialty].cooldown;const e=fi(j.position.x,j.position.z);P.specialty==="ammo"?TM(n,e):P.specialty==="medic"?AM(n,e):RM(n),Fv(),dt()}function TM(n,e){const t=new pe,i=new te(new st(.92,.56,.62),new Te({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,t.add(i);const o=new te(new st(.98,.09,.68),new Te({color:2903847,roughness:.6}));o.position.y=.6,t.add(o);const s=new te(new st(.96,.58,.16),new Te({color:14266954,metalness:.5,roughness:.4}));s.position.y=.29,t.add(s),t.position.set(j.position.x,e,j.position.z),Qe.add(t),$i.push({kind:"ammo",group:t,until:n+18e3,tickAt:n,paid:new Set}),fe("🎖️ Caja de Munición desplegada (18s)")}function AM(n,e){const t=new pe,i=new te(new di(2.6,.1,10,42),new Te({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,t.add(i);const o=new te(new st(.56,.36,.42),new Te({color:15265522,roughness:.5}));o.position.y=.18,t.add(o);const s=new te(new st(.3,.37,.44),new Te({color:3056732,roughness:.5}));s.position.y=.18,t.add(s),t.position.set(j.position.x,e,j.position.z),Qe.add(t),$i.push({kind:"medic",group:t,aura:i,until:n+15e3,tickAt:n,paid:new Set}),fe("🏥 Botiquín de Área desplegado (15s)")}function RM(n){const e=new pe,t=new te(new st(2.7,1.35,.18),new Te({color:4872816,roughness:.55,metalness:.6}));t.position.y=.68,t.castShadow=!0,e.add(t);const i=new te(new st(2.82,.12,.28),new Te({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,e.add(i);const o=i.clone();o.position.y=.06,e.add(o);for(const f of[-1.28,1.28]){const h=new te(new st(.14,.12,.7),new Te({color:2568253,metalness:.6,roughness:.5}));h.position.set(f,.06,.12),e.add(h)}const s=be.yaw,r=new L(-Math.sin(s),0,-Math.cos(s)),a=j.position.clone().addScaledVector(r,1.9),l=fi(a.x,a.z);e.position.set(a.x,l,a.z),e.rotation.y=s,Qe.add(e);const c=Math.abs(Math.cos(s))*1.42+Math.abs(Math.sin(s))*.2,u=Math.abs(Math.sin(s))*1.42+Math.abs(Math.cos(s))*.2,d={minX:a.x-c,maxX:a.x+c,minZ:a.z-u,maxZ:a.z+u,bottom:l,top:l+1.35};In.push(d),$i.push({kind:"shield",group:e,until:n+22e3,collider:d}),fe("🛡️ Escudo Portátil desplegado (22s)")}function CM(n,e){for(let t=$i.length-1;t>=0;t-=1){const i=$i[t];if(e>=i.until){if(i.kind==="shield"){const s=In.indexOf(i.collider);s>=0&&In.splice(s,1)}Qe.remove(i.group),$i.splice(t,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),e<i.tickAt)continue;i.tickAt=e+1e3;const o=[{isPlayer:!0,pos:j.position},...bM().map(s=>({isPlayer:!1,pos:s.root.position,bot:s}))];for(const s of o)if(!(Math.hypot(s.pos.x-i.group.position.x,s.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(s.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Is)){const l=P.ammo[a];l.mag=Math.max(l.mag,Is[a].mag),l.reserve+=Is[a].mag}fe("🎖️ Cargadores y reserva rellenados")}else s.bot.magLeft=nn[s.bot.weaponId]?.mag??s.bot.magLeft,i.paid.has(s.bot.id)||(i.paid.add(s.bot.id),P.money+=40,fe("🎖️ Aliado abastecido +$40"),dt());else i.kind==="medic"&&(s.isPlayer?P.health<P.maxHealth&&(P.health=Math.min(P.maxHealth,P.health+12)):(s.bot.health=Math.min(s.bot.maxHealth??100,s.bot.health+12),i.paid.has(s.bot.id)||(i.paid.add(s.bot.id),P.money+=40,fe("🏥 Aliado curado +$40"),dt())))}}function PM(n){if(n.markMesh)return n.markMesh;const e=new te(new _l(.28),new It({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return e.renderOrder=999,e.position.y=2.85,n.root.add(e),n.markMesh=e,e}function LM(n){if(P.specialty!=="scout"||wt!=="town"||!ti&&!fs||li||n<Fd)return;Fd=n+600;const e=new L(j.position.x,j.position.y+1.6,j.position.z),t=new L(-Math.sin(be.yaw),0,-Math.cos(be.yaw));for(const i of Lt){if(!i.alive||i.isPlayer||P.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-e.x,s=i.root.position.z-e.z,r=Math.hypot(o,s);if(r>65||r<2||t.dot(new L(o/r,0,s/r))<.42)continue;const a=new L(o,i.root.position.y+1.4-e.y,s).normalize();ec.set(e,a),ec.far=Math.max(1,r-.6),!ec.intersectObject(Ft,!0).length&&(i.markedUntil=n+6e3,PM(i).visible=!0,P.money+=25,Ov(),fe("📡 Enemigo marcado +$25"),dt())}}function DM(n){for(const e of Lt){if(!e.markMesh)continue;const t=e.alive&&(e.markedUntil??0)>n;e.markMesh.visible=t,t&&(e.markMesh.rotation.y+=.035,e.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function IM(n){const e=ae.minimap?.getContext("2d");if(!e||wt!=="town"||n-Od<120)return;Od=n;const t=150,i=t/2,o=(i-8)/55;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(13, 21, 38, 0.82)",e.fillRect(0,0,t,t);const s=j.position.x,r=j.position.z,a=be.yaw,l=Math.cos(a),c=Math.sin(a),u=(h,_)=>{const g=h-s,m=_-r;return[i+(g*l-m*c)*o,i+(g*c+m*l)*o]},[d,f]=u(0,-25);e.fillStyle="#fbbf24",e.fillRect(d-4,f-4,8,8),e.strokeStyle="#fbbf2466",e.strokeRect(d-6,f-6,12,12);for(const h of Lt){if(!h.alive||h.isPlayer)continue;const[_,g]=u(h.root.position.x,h.root.position.z);if(Math.hypot(_-i,g-i)>i-5)continue;if(P.gameMode==="teams"&&h.team==="red"){e.fillStyle="#4ade80",e.beginPath(),e.arc(_,g,3.2,0,Math.PI*2),e.fill();continue}const m=(h.markedUntil??0)>n,p=(h.lastShotAt??0)>n-1200;!m&&!p||(e.fillStyle=m?"#ff2f3f":"#fb923c",e.beginPath(),e.arc(_,g,m?3.8:3,0,Math.PI*2),e.fill(),m&&(e.strokeStyle="#ff2f3f88",e.beginPath(),e.arc(_,g,6.2,0,Math.PI*2),e.stroke()))}e.fillStyle="#f5f7fa",e.beginPath(),e.moveTo(i,i-6),e.lineTo(i-4.2,i+5),e.lineTo(i+4.2,i+5),e.closePath(),e.fill(),e.restore()}function UM(){for(const n of $i){if(n.kind==="shield"){const e=In.indexOf(n.collider);e>=0&&In.splice(e,1)}Qe.remove(n.group)}$i.length=0,Lr=0;for(const n of Lt)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Zh)n.addEventListener("click",()=>el(n.dataset.spec)),n.addEventListener("touchstart",e=>{e.preventDefault(),el(n.dataset.spec)},{passive:!1});function jh(){const n=nn[P.weaponId],e=Ji.find(t=>t.id===P.itemId)??Ji[0];return Math.round((n.damage+P.strength+(e.damage??0))*(1+P.rebirths*.2))}function NM(){return nn[P.weaponId]??nn.fists}function Jh(n){P.gameMode=n,kt(),ae.modeFfa&&ae.modeFfa.classList.toggle("active",n==="ffa"),ae.modeTeams&&ae.modeTeams.classList.toggle("active",n==="teams"),hi&&(hi.group.visible=n==="teams"),no.color.setHex(n==="teams"?12729147:3042776),fe(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function Xl(){Gr=!0,bo=!1,UM(),ae.podium&&(ae.podium.hidden=!0),$h=performance.now()+yM,ni=new Map([["player",0]]),Lt.forEach((n,e)=>{n.team=P.gameMode==="teams"?e%2===0?"blue":"red":null,hi&&(hi.group.visible=P.gameMode==="teams"),no.color.setHex(P.gameMode==="teams"?12729147:3042776),n.displayColor=P.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),ni.set(n.id,0)}),ae.teamScore&&(ae.teamScore.hidden=P.gameMode!=="teams"),fe(P.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function FM(){let n=0,e=0;for(const[t,i]of ni)t==="player"||Lt.find(s=>s.id===t)?.team==="red"?n+=i:e+=i;ae.teamScore&&(ae.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function OM(n){Gr=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:ni.get("player")??0}];for(const o of Lt)e.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:ni.get(o.id)??0});e.sort((o,s)=>s.kills-o.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(ae.podiumList){ae.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const s=e[o];if(!s)break;const r=document.createElement("div");r.className="podium-row";const a=s.id==="player"?` · +$${t[o]}`:"";r.textContent=`${i[o]} ${s.name} · ⚔️ ${s.kills} kills${a}`,ae.podiumList.append(r),s.id==="player"&&(P.money+=t[o])}if(P.gameMode==="teams"){const o=e.filter(l=>l.team==="red").reduce((l,c)=>l+c.kills,0),s=e.filter(l=>l.team==="blue").reduce((l,c)=>l+c.kills,0),r=o>=s?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=r==="red"?`🔴 Equipo Rojo gana ${o} vs ${s} · +$400`:`🔵 Equipo Azul gana ${s} vs ${o}`,ae.podiumList.append(a),r==="red"&&(P.money+=400)}}kt(),dt(),Sl(),bo=!0,Kh=n+9e3,ae.podium&&(ae.podium.hidden=!1)}function Qh(){bo=!1,ae.podium&&(ae.podium.hidden=!0),Xl()}function zM(n){if(!ti&&!fs){Gr=!1,ae.roundClock&&(ae.roundClock.hidden=!0),ae.teamScore&&(ae.teamScore.hidden=!0);return}if(bo){n>=Kh&&Qh();return}if(!Gr){Xl();return}const e=Math.max(0,$h-n);if(ae.roundClock){ae.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),o=String(t%60).padStart(2,"0");ae.roundClock.textContent=`⏱ ${i}:${o}`}P.gameMode==="teams"&&FM(),e<=0&&OM(n)}function BM(){let n=null,e=14;for(const t of Lt){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-j.position.x,t.root.position.z-j.position.z);i<e&&(e=i,n=t)}n&&ni.set(n.id,(ni.get(n.id)??0)+1)}function ef(){if(li)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){Qc=performance.now();return}Yi=!Yi,fe(Yi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function kt(){Ch("profile",P)}function kM(n){gn=n,ae.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",Ai(),ae.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function Yl(){gn=null,ae.shopModal.hidden=!0}function yn(n,e,t){if(P.money<t){fe("No tienes suficiente dinero.");return}P.money-=t,P.ammo[n].reserve+=e,Ys(),kt(),dt(),Ai(),fe(`Munición +${e} (reserva: ${P.ammo[n].reserve}).`)}function HM(n,e,t){if(t){fe(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(P.money<n.price){fe("No tienes suficiente dinero.");return}P.money-=n.price,P.ownedWeapons.push(n.id);const i=Is[n.id];i&&(P.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Ys()}n.type==="gun"?n.category==="pistols"?(P.pistolId=n.id,P.slot="gun1"):(P.rifleId=n.id,P.slot="gun2"):(P.weaponId=n.id,P.slot="melee"),kt(),Zo(),dt(),Ai(),fe(`${n.name} equipado.`)}function GM(n){if(n.price&&P.money<n.price){fe("No tienes suficiente dinero.");return}n.price&&(P.money-=n.price),P.abilities[n.id]=1,Ys(),P.equippedAbility=n.id,abilityState.readyAt=0,kt(),dt(),Ai(),fe(`${n.name} comprada y equipada en [F] (3.0s).`)}function VM(n){P.equippedAbility=n.id,kt(),dt(),Ai(),fe(`${n.name} equipada en [F].`)}function WM(n,e,t){if(P.money<t){fe("No tienes suficiente dinero.");return}P.money-=t,P.abilities[n.id]=e+1,Ys(),kt(),dt(),Ai(),fe(`${n.name} mejorada a Nv${e+1} (${(oa(e+1)/1e3).toFixed(1)}s).`)}function Ai(){if(ae.shopItems.replaceChildren(),!gn)return;const n=(e,t,i,o)=>{const s=document.createElement("div");s.className="catalog-item",o&&Object.assign(s.style,o);const r=document.createElement("span");r.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),s.append(r,a),ae.shopItems.append(s),s};if(gn==="guns"){ae.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",Es===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{Es=e.id,Ai()}),ae.shopTabs.append(t)}for(const e of ia.filter(t=>t.category===Es)){const t=P.ownedWeapons.includes(e.id),i=e.category==="pistols"?P.pistolId===e.id:e.category==="rifles"?P.rifleId===e.id:P.weaponId===e.id,o=!!e.requiredKills&&P.kills<e.requiredKills,s=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${s}${o?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>HM(e,t,o))}if(Es==="melee")for(const e of Ji.filter(t=>t.type==="belt")){const t=P.ownedItems.includes(e.id),i=P.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(P.money<e.price){fe("No tienes suficiente dinero.");return}P.money-=e.price,P.ownedItems.push(e.id)}P.itemId=e.id,kt(),dt(),Ai(),fe(`${e.name} equipado.`)})}else Es==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>yn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>yn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>yn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>yn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>yn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>yn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>yn("mg",200,300)))}else if(gn==="abilities")for(const e of wh){const t=P.abilities[e.id]??0,i=bl[e.rarity],o=P.equippedAbility===e.id,s=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",r=n(t?`${e.name} · ${i.name} · Nv${t} · ${(oa(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${s} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":o?"Equipada [F]":"Equipar",()=>t===0?GM(e):VM(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<wl){const l=Hv(e,t),c=document.createElement("button");c.textContent=`⬆️ Mejorar (+1s) · $${l.toLocaleString("es-ES")}`,c.addEventListener("click",()=>WM(e,t,l)),a.append(c)}else{const l=document.createElement("span");l.textContent="⬆️ MÁX 7s",l.className="ability-max",a.append(l)}r.append(a)}else if(gn==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>yn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>yn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>yn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>yn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>yn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>yn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>yn("mg",200,300));else for(const e of Ji.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${P.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(P.money<e.price){fe("No tienes suficiente dinero.");return}P.money-=e.price,t?e.id==="vest"?(P.shield=Math.min(100,P.shield+e.shield),fe(`${e.name}: escudo ${P.shield}.`)):(ql=performance.now()+e.speedBoost*1e3,fe(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(P.supplies[e.id]=(P.supplies[e.id]??0)+1,Ys(),fe(`${e.name} comprado (llevas ${P.supplies[e.id]}).`)),kt(),dt(),Ai()})}}function os(){return P.slot==="gun1"?nn[P.pistolId]??null:P.slot==="gun2"?nn[P.rifleId]??null:null}function Wr(n){if(SLOTS.includes(n)){if(P.slot===n){if(n==="heal"){const e=Pr[(Pr.indexOf(P.utilityId)+1)%Pr.length];P.utilityId=e,kt(),Zo(),be.rig.play("equip",performance.now()),dt(),fe(`Curación: ${kn[e].name}`)}if(n==="explosive"){if(jo){uf(performance.now());return}const e=xM.filter(o=>(P.supplies[o]??0)>0);if(!e.length){fe("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(P.explosiveId),i=e[(t+1)%e.length]??e[0];P.explosiveId=i,kt(),Zo(),be.rig.play("equip",performance.now()),dt(),fe(`Explosivo: ${kn[i].name}`)}return}P.slot=n,kt(),Zo(),be.rig.play("equip",performance.now()),dt()}}function Zo(){const n=os();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";be.rig.setWeapon(n.createMesh(),e)}else if(P.slot==="melee"){const e=P.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";be.rig.setWeapon(e==="fists"?null:nn[e].createMesh(),t)}else if(P.slot==="explosive"){const e=kn[P.explosiveId].createMesh();e.userData.itemId=P.explosiveId,be.rig.setWeapon(e,"item")}else if(P.slot==="heal"){const e=kn[P.utilityId].createMesh();e.userData.itemId=P.utilityId,be.rig.setWeapon(e,"item")}else be.rig.setWeapon(null,"melee")}function dt(){const n=`${Ti}/16`;ae.room.textContent=n,ae.status.textContent=ti?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${Ti}/3 mínimo para iniciar la pelea en el pueblo`,ae.health.textContent=`${Math.ceil(P.health)} / ${P.maxHealth}`,ae.damage.textContent=jh(),ae.money.textContent=`$${P.money}`,ae.kills.textContent=P.kills,ae.medkits.textContent=P.supplies[P.utilityId]??0,ae.bombs.textContent=P.supplies[P.explosiveId]??0,ae.shield.textContent=P.shield??0,ae.rebirths.textContent=P.rebirths,ae.zone.textContent=wt==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=os(),t=e?P.ammo[e.id]:null;ae.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:P.slot==="melee"?i=`${nn[P.weaponId].name} · ${Ji.find(o=>o.id===P.itemId)?.name??""}`:P.slot==="heal"?i=`${kn[P.utilityId].name} · click para usar`:P.slot==="explosive"?i=`${kn[P.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",ae.weapon.textContent=i,ae.training.hidden=wt!=="sky",document.body.classList.toggle("in-combat",wt==="town");for(const o of Zh)o.classList.toggle("active",o.dataset.spec===P.specialty);ae.specHint&&(ae.specHint.textContent=wt==="sky"?`${Vr[P.specialty].icon} ${Vr[P.specialty].hint}`:""),ae.modePanel&&(ae.modePanel.hidden=wt!=="sky"||ti),ae.portal.hidden=!0,ae.rebirth.disabled=P.money<1500,EM(),cf()}const zd=["bat","chair","pistol","ak27"];function Bd(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],o=ca(i);o.root.position.set(e.x,e.y,e.z);const s=_M();s.group.position.y=2.35,o.root.add(s.group);const r=nn[zd[n%zd.length]],a=r.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),Qe.add(o.root);const l=performance.now();Lt.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(r.damage*(r.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:r.id,ranged:r.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:s,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:l+7e3+Math.random()*6e3,band:-1,magLeft:r.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const kd=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function qM(n,e){const t=kd[e]??kd[2];return t[Math.floor(n.phase*13+e)%t.length]}function XM(n,e,t){const i=nn[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function tf(){if(!ti){ti=!0,Sl();for(let n=Lt.length-1;n>=0;n-=1)Lt[n].practice||(Qe.remove(Lt[n].root),Lt.splice(n,1));Ti>=3&&Ll()&&(Bd(0,{x:4,y:0,z:-6}),Bd(1,{x:-5,y:0,z:-8})),fe("¡Combate abierto! Usa el portal para saltar al pueblo."),dt()}}function YM(n){wt=n,ki=!1,ei.visible=!1,j.position.set(0,65,6),mn=0,an=!0,Vi=65,P.health=P.maxHealth,El(),fe("De vuelta en el helicóptero de despliegue."),dt()}function $M(){wt="town",Xl(),ki=!1,ei.visible=!1,j.position.set(0,40,0),mn=-2,an=!1,Vi=40,dt(),fe("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function KM(n=1/0){let e=null,t=n;for(const i of Lt){if(!i.alive||P.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-j.position.x,i.root.position.z-j.position.z),s=new L(i.root.position.x-j.position.x,0,i.root.position.z-j.position.z).normalize(),r=new L(-Math.sin(be.yaw),0,-Math.cos(be.yaw));o<t&&(r.dot(s)>.1||o<1.25)&&(e=i,t=o)}return e?{opponent:e,distance:t}:null}function ZM(){const n=performance.now(),e=NM(),t=Ji.find(s=>s.id===P.itemId)??Ji[0];if(n<Cd)return;Cd=n+Math.max(230,e.cooldown+(t.cooldown??0)),be.rig.play("attack",n),dd(!1);const i=KM(e.reach+t.reach);if(!i||wt!=="town")return;dd(!0),Xr(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=jh();Ln("fury")&&(o=Math.round(o*1.5)),Ln("godmode")&&(o*=2),eo(i.opponent,o,n)?(fe("¡Victoria! +$100"),dt()):(Ln("vampire")&&Kl(Math.round(o*.5)),fe(`Golpe: ${o} de daño`))}function jM(){const n=os();if(n){nf(n);return}if(P.slot==="explosive"){lf(P.explosiveId);return}if(P.slot==="heal"){sf(P.utilityId);return}ZM()}function qr(n,e){const t=new ml(new Jt().setFromPoints([n,e]),new jr({color:16769658,transparent:!0,opacity:.9}));Qe.add(t),tracers.push({line:t,expires:performance.now()+90})}const JM=new Te({color:14263361,metalness:.9,roughness:.3});function QM(n,e){const t=new te(new Pt(.018,.018,.055,8),JM);t.position.copy(n),t.rotation.z=Math.PI/2,Qe.add(t);const i=new L().crossVectors(e,new L(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new L(0,1.7,0)),spin:new L(Math.random()*14,Math.random()*14,Math.random()*14)})}function nf(n){const e=performance.now();if(e<Qa||reloading)return;const t=P.ammo[n.id];if(t.mag<=0){Qa=e+320,fe(`${n.name} sin balas: pulsa R o compra munición.`);return}Qa=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&$l(),be.rig.play("shoot",e),bh(n.id);const i=new _h;i.far=n.range;const o=Xt.getWorldPosition(new L),s=Xt.getWorldDirection(new L),r=be.rig.weapon?.userData.flash,a=r?r.getWorldPosition(new L):o;r&&(r.visible=!0,activeFlashes.push({mesh:r,until:e+60}));const l=be.rig.weapon?.userData.eject;QM(l?l.getWorldPosition(new L):a.clone(),s);const c=n.pellets??1,u=new Map;for(let d=0;d<c;d+=1){const f=s.clone(),h=n.spread*(po?.45:1);h&&d>0&&(f.x+=(Math.random()-.5)*h*2,f.y+=(Math.random()-.5)*h*2,f.z+=(Math.random()-.5)*h*2,f.normalize());const _=new Zr(o,f);let g=null,m=n.range;for(const b of Lt){if(!b.alive||P.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,_.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(f);R>0&&R<m&&(g=b,m=R)}const p=o.clone().addScaledVector(f,m);if(!g&&wt==="town"){i.set(o,f);const b=i.intersectObject(Ft,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,p.copy(b.point),Xr(b.point,16765515,6,3.2))}if(qr(a,p),!g)continue;let S=n.damage*(1+P.rebirths*.2);n.id==="shotgun"&&(S*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(S*=m>=50?1.4:m<=15?.7:1),S=Math.round(S),Ln("fury")&&(S=Math.round(S*1.5)),Ln("godmode")&&(S*=2),u.set(g,(u.get(g)??0)+S)}for(const[d,f]of u){const h=eo(d,f,e);if(Xr(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),wv(),Ln("vampire")&&Kl(Math.round(f*.5)),h?fe("¡Baja! +$100"):c===1&&fe(`Impacto: ${f} de daño`),Ln("explosive")){const _=new te(new Ct(.8,14,10),new It({color:16753981,transparent:!0,opacity:.8}));_.position.copy(d.root.position),_.position.y+=1.1,Dr(_,380,2.6);for(const g of Lt)!g.alive||g===d||Math.hypot(g.root.position.x-d.root.position.x,g.root.position.z-d.root.position.z)<=3&&eo(g,25,e)}}dt()}function $l(){const n=os();if(!n||reloading)return;const e=P.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,Yh=performance.now()+1400,be.rig.play("reload",performance.now()),Ev(),fe("🔄 Recargando..."))}function tl(){P.health=P.maxHealth,kt(),YM("sky")}function Kl(n){P.health=Math.min(P.maxHealth,P.health+n)}function Hs(n,e=null){if(!li){if(bv(),t1(),n1(e),Ln("godmode")){dt();return}if(Ln("guard")&&(n*=.2),P.shield>0){const t=Math.min(P.shield,n);P.shield-=t,n-=t}P.health=Math.max(0,P.health-n),P.health<=0&&(Dh({zone:wt,kills:P.kills}),BM(),li=!0,Ts=performance.now(),Nv(),Gi.classList.add("active"),be.rig.rig&&(be.rig.rig.visible=!1),fe("💀 ¡Noqueado! Soltando el arma...")),dt()}}function of(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(ni.set("player",(ni.get("player")??0)+1),be.rig.play("celebrate",e),P.kills+=1,P.money+=100,Lh(P.kills),Ul({kills:P.kills,money:P.money}),kt())}function eo(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&ni.set(i.id,(ni.get(i.id)??0)+1),of(n,t,!i),!0)}function sf(n){const e=kn[n];if(e){if((P.supplies[n]??0)<=0){fe(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&P.health>=P.maxHealth){fe("Ya tienes la salud completa.");return}P.supplies[n]-=1,kt(),be.rig.play("heal"),e.shield?(P.shield=Math.min(100,P.shield+e.shield),fe(`${e.name}: escudo ${P.shield}.`)):e.speedBoost?(ql=performance.now()+e.speedBoost*1e3,fe(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Kl(Math.round(P.maxHealth*e.heal)),fe(`${e.name} usado: ${Math.ceil(P.health)} / ${P.maxHealth} HP.`)),dt()}}function Ln(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function Dr(n,e,t=1){Qe.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const tc=new Map;function e1(n,e=1){const t=`${n}|${e}`;return tc.has(t)||tc.set(t,new It({color:n,transparent:e<1,opacity:e})),tc.get(t)}function Xr(n,e,t,i){for(let o=0;o<t;o+=1){const s=new te(new st(.06,.06,.06),e1(e));s.position.copy(n);const r=Math.random()*Math.PI*2;visualEffects.push({mesh:s,expires:performance.now()+380+Math.random()*280,velocity:new L(Math.cos(r)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(r)*i*Math.random()),spin:new L(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),Qe.add(s)}}function rf(n,e,t){Tv();const i=new te(new xl(.6,1,28),new It({color:16769704,transparent:!0,opacity:.75,side:dn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),Qe.add(i);for(let o=0;o<7;o+=1){const s=Math.random()*Math.PI*2,r=new te(new Ct(.32+Math.random()*.3,8,6),new It({color:5330524,transparent:!0,opacity:.55}));r.position.set(n+Math.cos(s)*.7,e+.6+Math.random()*.8,t+Math.sin(s)*.7),visualEffects.push({mesh:r,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new L(Math.cos(s)*1.6,1.4+Math.random()*1.2,Math.sin(s)*1.6),gravity:.6,fade:.7}),Qe.add(r)}Xr(new L(n,e+1,t),16753981,14,5)}function t1(){ae.damageVignette&&(ae.damageVignette.classList.add("active"),clearTimeout(ae.damageVignette._hideTimer),ae.damageVignette._hideTimer=setTimeout(()=>ae.damageVignette.classList.remove("active"),320))}function n1(n){if(!ae.damageIndicator||!n)return;const e=n.x-j.position.x,t=n.z-j.position.z,i=-Math.sin(be.yaw),o=-Math.cos(be.yaw),s=i*e+o*t,r=i*t-o*e;ae.damageIndicator.style.transform=`rotate(${Math.atan2(r,s)}rad)`,ae.damageIndicator.classList.add("visible"),clearTimeout(ae.damageIndicator._hideTimer),ae.damageIndicator._hideTimer=setTimeout(()=>ae.damageIndicator.classList.remove("visible"),650)}function i1(){return new L(-Math.sin(be.yaw),0,-Math.cos(be.yaw))}function nc(n,e,t){n.health-=e,n.health<=0&&(of(n,t),fe("¡Baja! +$100"))}function af(){const n=performance.now(),e=P.equippedAbility?Tl[P.equippedAbility]:null;if(!e){fe("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){fe("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){fe(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!P.abilities[e.id]){fe("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+oa(P.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,Ci.material.color.set(bl[e.rarity].color),Ci.visible=!0,o1(e,n),kt(),dt()}function o1(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=i1().multiplyScalar(7);j.position.add(i),j.position.x=Yt.clamp(j.position.x,-90,90),j.position.z=Yt.clamp(j.position.z,-90,90),fe("💨 ¡Embestida!");for(const o of Lt)o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=2.4&&nc(o,25,e);break}case"quake":{const i=new te(new di(1,.14,10,32),new It({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.25,j.position.z),Dr(i,600,8);for(const o of Lt){if(!o.alive)continue;const s=o.root.position.x-j.position.x,r=o.root.position.z-j.position.z,a=Math.hypot(s,r);a<=8&&(nc(o,30,e),o.root.position.x+=s/(a||1)*4,o.root.position.z+=r/(a||1)*4)}fe("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new te(new Ct(3.2,14,10),new It({color:10133928,transparent:!0,opacity:.55}));i.position.set(j.position.x,1.4,j.position.z),Dr(i,oa(P.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},fe("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Xt.getWorldDirection(new L),o=j.position.clone().addScaledVector(i,24);o.x=Yt.clamp(o.x,-90,90),o.z=Yt.clamp(o.z,-90,90),o.y=wt==="town"?Math.max(fi(o.x,o.z),o.y-6):65,qr(Xt.getWorldPosition(new L),j.position.clone().setY(j.position.y+1.4)),j.position.copy(o),fe("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=Lt.filter(o=>o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=15).sort((o,s)=>Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)-Math.hypot(s.root.position.x-j.position.x,s.root.position.z-j.position.z))[0];i&&(i.stunnedUntil=t,nc(i,25,e),qr(j.position.clone().setY(j.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),fe("⚡ Relámpago Paralizante.");break}case"decoy":{const i=ca(8308991);i.root.position.copy(j.position),i.root.position.y=fi(j.position.x,j.position.z),Qe.add(i.root),abilityState.data.decoy=i.root,fe("🪞 Clon Señuelo activo.");break}case"rocket":{mn=16,an=!1,Vi=Math.max(Vi,j.position.y),fe("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new te(new di(2,.12,10,32),new It({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.35,j.position.z),Dr(i,700,3);for(const o of Lt){if(!o.alive)continue;const s=j.position.x-o.root.position.x,r=j.position.z-o.root.position.z,a=Math.hypot(s,r);a<=15&&(o.root.position.x+=s/(a||1)*Math.max(0,a-3),o.root.position.z+=r/(a||1)*Math.max(0,a-3))}fe("🧲 ¡Vórtice de Atracción!");break}case"guard":fe("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":fe("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":fe("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":fe("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":fe("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":fe("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":fe("👑 Modo Dios del Ring: invencible + doble daño.");break}}function s1(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&Qe.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},Ci.visible=!1,dt())}function cf(n=performance.now()){if(!ae.ability)return;const e=P.equippedAbility?Tl[P.equippedAbility]:null;if(!e||!(P.abilities[e.id]>0)){ae.ability.textContent="⚡ [F] —",ae.ability.style.color="";return}const t=bl[e.rarity];Ln(e.id,n)?(ae.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,ae.ability.style.color=t.color):n<abilityState.readyAt?(ae.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,ae.ability.style.color="#94a3b8"):(ae.ability.textContent="⚡ [F] ✅",ae.ability.style.color=t.color)}let jo=null;const Ir=[],Ur=[];function lf(n){const e=kn[n];if(e){if(n==="c4"&&jo){be.rig.play("detonate"),uf(performance.now());return}if((P.supplies[n]??0)<=0){fe(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}P.supplies[n]-=1,kt(),dt(),n==="bomb"?a1(e):r1(e)}}function r1(n){be.rig.play("throw");const e=be.yaw,t=j.position.x-Math.sin(e)*.9,i=j.position.z-Math.cos(e)*.9,o=wt==="town"?fi(t,i):65,s=n.createMesh();s.position.set(t,j.position.y+1.45,i),Qe.add(s),bombs.push({mesh:s,itemId:n.id,velocity:new L(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?fe("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?fe("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):fe("📡 C4 lanzada: detona con Q o [4].")}function a1(n){be.rig.play("throw");const e=be.yaw,t=j.position.x-Math.sin(e)*1.1,i=j.position.z-Math.cos(e)*1.1,o=wt==="town"?fi(t,i):65,s=n.createMesh();s.position.set(t,j.position.y+1.45,i),Qe.add(s);const r=new te(new Qr(n.blastRadius,36),new It({color:16723245,transparent:!0,opacity:.3,side:dn,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(t,o+.04,i),Qe.add(r),bombs.push({mesh:s,itemId:n.id,velocity:new L(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:r,flash:null}),fe("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function uf(n){if(!jo)return;const e=jo;jo=null,df(e,n)}function c1(n,e,t,i,o){const s=new pe;s.position.set(n,t+.05,e);const r=new te(new Qr(i.burnRadius,30),new It({color:16743213,transparent:!0,opacity:.35,side:dn,depthWrite:!1}));r.rotation.x=-Math.PI/2,s.add(r);for(let a=0;a<7;a+=1){const l=new te(new ea(.22+Math.random()*.14,.8+Math.random()*.7,8),new It({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),c=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;l.position.set(Math.cos(c)*u,.4,Math.sin(c)*u),s.add(l)}Qe.add(s),Ir.push({mesh:s,until:o+i.burnTime*1e3,nextTick:0,config:i})}function l1(n,e){for(let t=Ir.length-1;t>=0;t-=1){const i=Ir[t];if(e>=i.until){Qe.remove(i.mesh),i.mesh.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&s.material.dispose()}),Ir.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let s=1;s<i.mesh.children.length;s+=1)i.mesh.children[s].scale.y=.8+.35*Math.sin(e/90+s*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const o=i.mesh.position;wt==="town"&&Math.hypot(j.position.x-o.x,j.position.z-o.z)<=i.config.burnRadius&&Math.abs(j.position.y-o.y)<2.2&&Hs(i.config.burnDamage,o);for(const s of Lt)s.alive&&(P.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-o.x,s.root.position.z-o.z)<=i.config.burnRadius&&eo(s,i.config.burnDamage,e))}}function df(n,e){const t=kn[n.itemId]??kn.bomb,i=(n.zoneMesh??n.mesh).position,o=new te(new Ct(1.1,20,14),new It({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),Qe.add(o),n.flash=o,rf(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const r of Lt)!r.alive||P.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-i.x,r.root.position.z-i.z)>t.blastRadius||eo(r,t.blastDamage,e);Math.hypot(j.position.x-i.x,j.position.z-i.z)<=t.blastRadius&&Hs(t.blastDamage,i),kt(),dt(),fe(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function u1(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(Qe.remove(i.flash,i.mesh),i.zoneMesh&&Qe.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){c1(i.mesh.position.x,i.mesh.position.z,i.ground,kn.molotov,e),Qe.remove(i.mesh),bombs.splice(t,1),fe("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,jo=i,fe("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&e>=i.fuseEnd&&df(i,e)}}function Zl(){const n=performance.now();if(wt==="sky"){for(const e of Fl)if(Math.hypot(j.position.x-e.x,j.position.z-e.z)<2.9){gn===e.shop?Yl():kM(e.shop);return}}if(wt==="sky"&&Math.hypot(j.position.x+7,j.position.z-5)<2.2&&n-Pd>1800){Pd=n,P.strength+=1,P.maxHealth+=5,P.health=Math.min(P.maxHealth,P.health+15),kt(),dt(),fe(`Entrenamiento: Fuerza ${P.strength} · Salud máxima ${P.maxHealth}`);return}if(wt==="sky"&&Math.hypot(j.position.x-8.4,j.position.z)<3){ti||fs?$M():fe("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(wt==="town"){const e=d1();if(e){const t=ia.find(i=>i.id===e.userData.weaponId);t&&P.ownedWeapons.includes(t.id)?(P.weaponId=t.id,P.slot="melee",kt(),Zo(),dt(),fe(`${t.name} recogido.`)):t&&fe(`Arma disponible en la armería: $${t.price}.`)}}}function d1(){let n=null,e=2.1;for(const t of Ft.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-j.position.x,t.position.z-j.position.z);i<e&&(n=t,e=i)}return n}function Pi(n,e){n==="attack"&&(Wl=e,e&&jM()),n==="aim"&&(Vl=e),n==="reload"&&e&&$l(),n==="jump"&&e&&an&&(Yi=!1,mn=7.5,an=!1),n==="interact"&&e&&Zl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),ef()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Wr(SLOTS[(SLOTS.indexOf(P.slot)+1)%SLOTS.length]),n==="ability"&&e&&af()}const Hd={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Zl(),n.code==="KeyC"&&!n.repeat&&ef(),n.code==="KeyT"&&!n.repeat&&!gn&&be.rig.weapon&&be.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!gn&&(be.rig.play("celebrate",performance.now()),Sl()),n.code==="KeyR"&&$l(),n.code==="KeyQ"&&!n.repeat&&!gn&&Pi("attack",!0),n.code==="KeyF"&&!n.repeat&&af(),n.code==="KeyH"&&!n.repeat&&wM(),Nd[n.code]&&(n.preventDefault(),el(Nd[n.code])),n.code==="Escape"&&(gn?Yl():Uh()&&Nh()&&document.pointerLockElement&&document.exitPointerLock()),Hd[n.code]&&Wr(Hd[n.code]),n.code==="Space"&&!n.repeat&&(Yi=!1,Pi("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Pi("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),Vl=!1,Wl=!1});let hf=!1;function ff(){return(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}function jl(){document.body.classList.toggle("touch-ui",hf||ff()&&window.innerWidth<=900)}window.addEventListener("touchstart",()=>{ff()&&(hf=!0,jl())},{passive:!0,capture:!0});window.addEventListener("resize",jl);jl();vn.addEventListener("contextmenu",n=>n.preventDefault());vn.addEventListener("mousedown",()=>{if(window.focus(),!(gn||bo||Ei.active||li)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});vn.addEventListener("mousedown",n=>{n.button===0&&Pi("attack",!0),n.button===2&&Pi("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Pi("attack",!1),n.button===2&&Pi("aim",!1)});const Gs=document.querySelector("#move-pad"),pf=document.querySelector("#joy-knob");let Vs=null;function Er(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function mf(n){const e=Gs.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,o=n.clientX-t,s=n.clientY-i,r=e.width/2,a=Math.hypot(o,s),l=Math.min(a,r),c=a>0?o/a:0,u=a>0?s/a:0;pf.style.transform=`translate(${c*l*.6}px, ${u*l*.6}px)`;const d=r*.22;Er("forward",u<-d),Er("back",u>d),Er("left",c<-d),Er("right",c>d)}Gs.addEventListener("pointerdown",n=>{n.preventDefault(),Vs=n.pointerId,Gs.setPointerCapture(Vs),mf(n)});Gs.addEventListener("pointermove",n=>{Vs===n.pointerId&&mf(n)});for(const n of["pointerup","pointercancel"])Gs.addEventListener(n,e=>{if(Vs===e.pointerId){Vs=null,pf.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Pi(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Pi(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?sf(P.utilityId):lf(P.explosiveId)});let Yr=null;vn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Yr=n.pointerId,Yo={x:n.clientX,y:n.clientY},vn.setPointerCapture(n.pointerId))});vn.addEventListener("pointermove",n=>{n.pointerId!==Yr||!Yo||(be.lookBy(n.clientX-Yo.x,n.clientY-Yo.y),Yo={x:n.clientX,y:n.clientY})});vn.addEventListener("pointerup",n=>{n.pointerId===Yr&&(Yr=null,Yo=null)});ae.training.addEventListener("click",Zl);ae.shopClose.addEventListener("click",Yl);ae.dev.hidden=!Ll();ae.dev.addEventListener("click",()=>{ti||(Ti=3,dt(),tf())});ae.rebirth.addEventListener("click",()=>{if(P.money<1500){fe("Necesitas $1500 para renacer.");return}P.money-=1500,P.rebirths+=1,P.maxHealth+=25,P.health=P.maxHealth,Ul({wins:P.rebirths,money:P.money}),kt(),dt(),fe("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});Rl(()=>{Ti=Math.min(16,Ti+1),Ti>=3?tf():dt()});Cl(()=>{Ti=Math.max(1,Ti-1),dt()});Oh(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),Il();else if(Dl(),!("ontouchstart"in window)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});zh(()=>{tl(),fe("🔄 Personaje reiniciado: de vuelta al Lobby.")});Bh(n=>{be.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(Pl?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&ks(e.outfit)});const Ws=new Map;function Gd(n,e){if(!n?.id||Ws.has(n.id)||n.id===wi.id)return;const t=qh({skinColor:n.skinColor,shirtColor:n.shirtColor,sleeveColor:n.sleeveColor,gloveColor:n.gloveColor,pantsColor:n.pantsColor,armScale:n.armScale}),i=ca(t.shirt,t.skin,t),o=e%12*(Math.PI/6);i.root.position.set(Math.sin(o)*4.5,65,8+Math.cos(o)*4.5),i.root.rotation.y=o+Math.PI,Qe.add(i.root),Ws.set(n.id,i)}Rl(n=>{const e=Pl?.()??[],t=e.find(i=>i.id===n?.id);if(t?.outfit&&ks(t.outfit),t)Gd(t,Ws.size+1);else for(const[i,o]of e.entries())Gd(o,i+1)});Cl(n=>{const e=typeof n=="object"?n?.id:n,t=e?Ws.get(e):null;t&&(Qe.remove(t.root),Ws.delete(e))});function h1(n={}){n.volume!==void 0&&Sv(n.volume);const e=n.music??n.musicVolume;e!==void 0&&vv(e);const t=String(n.quality??"").toLowerCase();t==="low"?(bn.setPixelRatio(1),bn.shadowMap.enabled=!1):t==="medium"?(bn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),bn.shadowMap.enabled=!0):t==="high"&&(bn.setPixelRatio(Math.min(window.devicePixelRatio,2)),bn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(be.sensitivity=Number(n.sensitivity)||1)}kh(h1);const Ei=jv({scene:Qe,camera:Xt,playerRoot:j,head:is.head,parachute:ei,rig:be.rig.rig,onDone:()=>{document.body.classList.remove("cinematic-playing"),be.yaw=0,Xt.rotation.set(0,0,0),window.focus(),Mv(),f1(),Dl()}});let nl=0;function f1(){if(window.focus(),!(gn||bo||li||Ei.active)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}}Ei.shouldPlay()&&(Il(),nl=performance.now(),Ei.start());function gf(){const n=window.innerWidth,e=window.innerHeight;bn.setSize(n,e,!1),Xt.aspect=n/e,Xt.updateProjectionMatrix()}window.addEventListener("resize",gf);gf();Zo();dt();const p1=new hp,_f=[];for(const n of In){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;_f.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+o},{x:e,z:t-o})}function Vd(n,e,t=24){let i=null,o=1/0;for(const s of _f){const r=Math.hypot(s.x-n.x,s.z-n.z);if(r>t)continue;const a=Math.hypot(s.x-e.x,s.z-e.z);if(a<5.5)continue;const l=r-Math.min(a,28)*.55;l<o&&(o=l,i=s)}return i}function As(n,e,t,i,o,s){const r=n.root.position;let a=e-r.x,l=t-r.z;const c=Math.hypot(a,l)||1,u=r.x,d=r.z;s<n.detourUntil?(a=n.detourX,l=n.detourZ):(a/=c,l/=c),r.x+=a*i*o,r.z+=l*i*o,r.x=Yt.clamp(r.x,-45,45),r.z=Yt.clamp(r.z,-45,45),Hr(r);const f=Math.hypot(r.x-u,r.z-d);if(i*o>.001&&f<i*o*.25&&s>=n.detourUntil){const h=n.strafePhase>Math.PI?1:-1,_=(e-r.x)/c,g=(t-r.z)/c;n.detourX=-g*h,n.detourZ=_*h,n.detourUntil=s+850}return r.y=fi(r.x,r.z),c}function m1(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const s=n.state==="reload"||n.state==="swap",r=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=s?.2+Math.sin(e/85)*.3:.2+r*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const l=1.12-(1-o)*.34-r*.12;n.weaponMesh.position.y+=(l-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function g1(n,e){let t=null,i=1/0;if(!Ln("ghost",e)&&!(P.gameMode==="teams"&&n.team==="red")){const o=Math.hypot(j.position.x-n.root.position.x,j.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!0,x:j.position.x,y:j.position.y,z:j.position.z})}for(const o of Lt){if(o===n||!o.alive||P.gameMode==="teams"&&o.team===n.team)continue;const s=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);s<i&&(i=s,t={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function Wd(n,e,t,i,o){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const s=nn[n.weaponId];if(n.ranged){const r=-(e.z-n.root.position.z),a=e.x-n.root.position.x,l=Math.hypot(r,a)||1,c=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Yt.clamp(n.root.position.x+r/l*c*o*2.3,-45,45),n.root.position.z=Yt.clamp(n.root.position.z+a/l*c*o*2.3,-45,45),Hr(n.root.position),n.root.position.y=fi(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,s?.fireRate??400),n.lastShotAt=i,qr(n.root.position.clone().setY(n.root.position.y+1.3),new L(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||Hs(n.damage,n.root.position):eo(e.bot,n.damage,i,n))}else t>1.75?As(n,e.x,e.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(s?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||Hs(n.damage,n.root.position):eo(e.bot,n.damage,i,n))}function _1(n,e,t){const i=n.root.position.x,o=n.root.position.z,s=n.root.position.y+1.4,r=Math.hypot(e.x-i,e.z-o),a=new te(new Ct(.16,10,8),Hn(4018752));a.position.set(i,s,o),Qe.add(a),Ur.push({mesh:a,startX:i,startY:s,startZ:o,endX:Yt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Yt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+r*45,team:n.team,thrower:n})}function x1(n,e){for(let t=Ur.length-1;t>=0;t-=1){const i=Ur[t],o=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const s=fi(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-s),i.mesh.rotation.x+=n*9,o<1)continue;Qe.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Ur.splice(t,1),rf(i.endX,s,i.endZ);const r=3.4,a=45;for(const c of Lt)!c.alive||c===i.thrower||P.gameMode==="teams"&&c.team===i.team||Math.hypot(c.root.position.x-i.endX,c.root.position.z-i.endZ)<=r&&eo(c,a,e,i.thrower);!(P.gameMode==="teams"&&i.team==="red")&&Math.hypot(j.position.x-i.endX,j.position.z-i.endZ)<=r&&Hs(a,new L(i.endX,s,i.endZ))}}function v1(n,e){if(wt!=="town"||!ti&&!fs)return;const t=abilityState.data.smokePos;for(const i of Lt){i.bar.group.lookAt(Xt.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=nn[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(m1(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const s=g1(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&As(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),s&&(i.root.rotation.y=Math.atan2(s.x-i.root.position.x,s.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=nn[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)As(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(s){const h=Math.hypot(s.x-i.root.position.x,s.z-i.root.position.z),_=nn[i.weaponId]?.range??40;h<=_&&Wd(i,s,h,e,n)}}continue}if(!s)continue;const r=Math.hypot(s.x-i.root.position.x,s.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const f=Vd(i.root.position,{x:s.x,z:s.z});if(f&&Math.hypot(f.x-i.root.position.x,f.z-i.root.position.z)>1.4){As(i,f.x,f.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=r<3.2?0:r<9?1:r<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,XM(i,qM(i,a),e);continue}const l=e-(i.lastHitAt??0)<2200,c=i.ranged&&i.magLeft<=0;if((l||c)&&e>=i.reloadUntil){const f=Vd(i.root.position,{x:s.x,z:s.z});if(f){i.coverSpot=f,c?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(c){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&r<26&&r>6){i.grenadeAt=e+9e3+Math.random()*6e3,_1(i,s,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(nn[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Ln("frost",e)&&r<=6&&(d*=.3),r>u?(As(i,s.x,s.z,d,n,e),i.root.rotation.y=Math.atan2(s.x-i.root.position.x,s.z-i.root.position.z)):Wd(i,s,r,e,n)}}function xf(){requestAnimationFrame(xf);const n=Math.min(p1.getDelta(),.05),e=performance.now();if(Ei.active){if(nl&&e-nl>46e3)try{Ei.skip?.()}catch{}else try{Ei.update(e)}catch{try{Ei.skip?.()}catch{}}bn.render(Qe,Xt);return}if(li){if(!Ts||e-Ts>3e3){li=!1,Xt.rotation.z=0,Gi.classList.remove("active"),Gi.style.opacity="0",be.rig.rig&&(be.rig.rig.visible=!0),tl();return}const w=Math.min(1,(e-Ts)/1100),A=w*w*(3-2*w);Xt.rotation.z=A*.5,Xt.position.y=Math.max(.42,Xt.position.y-n*1.15),Gi.style.opacity=String(Math.min(1,w*1.35)),bn.render(Qe,Xt),e-Ts>=1800&&(li=!1,Xt.rotation.z=0,Gi.classList.remove("active"),Gi.style.opacity="0",be.rig.rig&&(be.rig.rig.visible=!0),tl());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),s=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),r=Number(t)-Number(i),a=Number(s)-Number(o),l=os();po=(Vl||keys.has("KeyE"))&&!!l&&wt==="town"&&!gn;const c=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(r!==0||a!==0)&&!po,u=5.5*(c?1.45:1)*(e<ql?1.35:1)*(Ln("godmode",e)?1.25:1)*(Yi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(r)+Math.abs(a))*2.5+(c?4:0)+(be.rig.smoothKick??0)*9-(po?3:0)));ae.crosshair&&ae.crosshair.style.setProperty("--gap",`${d}px`);const f=Math.hypot(r,a)||1,h=be.yaw,_=(-Math.sin(h)*r+Math.cos(h)*a)/f,g=(-Math.cos(h)*r-Math.sin(h)*a)/f;e-Qc<160&&nM(mov,e,{grounded:an,sprinting:c})&&(mov.slideDir=_||g?{x:_,z:g}:{x:-Math.sin(h),z:-Math.cos(h)},Lv(),Qc=0,be.rig.dashLean=Math.sign(a||r*.2)||1);const m=e<mov.slideUntil;if(m?(j.position.x+=mov.slideDir.x*yd*n,j.position.z+=mov.slideDir.z*yd*n):(j.position.x+=_*u*n,j.position.z+=g*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&iM(mov,e)){const w=Math.hypot(r,a)||1;mov.dashDir=r||a?{x:(-Math.sin(h)*r+Math.cos(h)*a)/w,z:(-Math.cos(h)*r-Math.sin(h)*a)/w}:{x:-Math.sin(h),z:-Math.cos(h)},Dv(),be.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&(j.position.x+=mov.dashDir.x*Sd*n,j.position.z+=mov.dashDir.z*Sd*n);const p=m?.95:Yi?1.05:1.62;if(Math.abs(Xt.position.y-p)>.01&&(Xt.position.y+=(p-Xt.position.y)*Math.min(1,n*9)),wt==="town"){j.position.x=Yt.clamp(j.position.x,-90,90),j.position.z=Yt.clamp(j.position.z,-90,90),Hr(j.position);const w=fi(j.position.x,j.position.z);ki=(keys.has("KeyE")||touchKeys.has("parachute"))&&!an&&mn<0&&j.position.y>w+.5,ei.visible=ki,ki&&(ei.rotation.z=Math.sin(e/260)*.07),j.position.y>w||mn>0?(ki||(Vi=Math.max(Vi,j.position.y)),mn=ki?-4.5:mn-18*n,j.position.y+=mn*n,an=!1,j.position.y<=w&&(j.position.y=w,mn=0,an=!0,ei.visible=!1,Vi=w,ki&&fe("🪂 Aterrizaje suave y seguro: 0 de daño."))):(j.position.y=w,mn=0,an=!0,Vi=w)}else{j.position.x=Yt.clamp(j.position.x,-8.4,8.4),j.position.z=Yt.clamp(j.position.z,-8.4,8.4),Hr(j.position);const w=65;j.position.y>w||mn>0?(mn-=18*n,j.position.y+=mn*n,j.position.y<=w?(j.position.y=w,mn=0,an=!0):an=!1):(j.position.y=w,an=!0)}wt==="sky"&&(ti||fs)&&Math.hypot(j.position.x-8.4,j.position.z)<3&&e-Ld>4500&&(Ld=e,fe("🟡 [E] Saltar al Pueblo")),an&&!Rd&&be.rig.play("land",e),Rd=an,be.setAim(po),be.setScope(po&&l?.id==="sniper");const S=be.getSway();be.rig.swayX=S.x,be.rig.swayY=S.y,be.updateView(n,c),be.rig.ads+=((po?1:0)-be.rig.ads)*Math.min(1,n*10),be.rig.bob=c?1:0;const b=Math.min(1,Math.hypot(r,a)),v=an&&b>0?c?1.6:1:0;be.rig.move+=(v-be.rig.move)*Math.min(1,n*9),be.rig.crouch=(be.rig.crouch??0)+((Yi?1:0)-(be.rig.crouch??0))*Math.min(1,n*8),be.rig.air=(be.rig.air??0)+((an?0:1)-(be.rig.air??0))*Math.min(1,n*6),be.rig.update(e),wt==="sky"&&El(),ra.rotation.y+=n*26,aa.rotation.x+=n*44,hi.main.rotation.y+=n*26,hi.tail.rotation.x+=n*44,v1(n,e),x1(n,e),u1(n,e),l1(n,e),zM(e),s1(e),CM(n,e),LM(e),DM(e),IM(e),cf(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),Ci.visible&&(Ci.rotation.z+=n*1.5);const R=os();if(Wl&&R?.auto&&nf(R),reloading&&e>=Yh){reloading=!1,be.rig.play("idle",e);const w=R;if(w?.type==="gun"){const A=P.ammo[w.id],D=Math.min(w.mag-A.mag,A.reserve);A.mag+=D,A.reserve-=D,kt(),fe(`🔄 Recargada: ${A.mag} / reserva ${A.reserve}`)}}for(let w=activeFlashes.length-1;w>=0;w-=1){const A=activeFlashes[w];e>=A.until&&(A.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const A=tracers[w];e>=A.expires?(Qe.remove(A.line),A.line.geometry.dispose(),A.line.material.dispose(),tracers.splice(w,1)):A.line.material.opacity=Math.max(0,(A.expires-e)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const A=visualEffects[w];e>=A.expires?(Qe.remove(A.mesh),A.mesh.geometry.dispose(),A.sharedMaterial||A.mesh.material.dispose(),visualEffects.splice(w,1)):(A.growScale>1&&A.mesh.scale.addScalar((A.growScale-1)*n*4),A.fade&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*A.fade)),A.velocity&&(A.velocity.y-=(A.gravity??9)*n,A.mesh.position.addScaledVector(A.velocity,n),A.mesh.rotation.x+=A.spin.x*n,A.mesh.rotation.y+=A.spin.y*n,A.mesh.rotation.z+=A.spin.z*n),A.mesh.material.transparent&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*1.4)))}e-Id>100&&(Rh({id:wi?.id,position:{x:j.position.x,y:j.position.y,z:j.position.z},health:P.health,zone:wt}),Id=e),bn.render(Qe,Xt)}xf();
