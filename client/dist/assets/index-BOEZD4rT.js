(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const $c="180",pf=0,ql=1,mf=2,Pd=1,Ld=2,Mi=3,Xi=0,En=1,ln=2,Hi=0,Go=1,Yl=2,$l=3,Kl=4,gf=5,lo=100,_f=101,xf=102,vf=103,Mf=104,yf=200,Sf=201,Ef=202,bf=203,Ka=204,Za=205,wf=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,Lf=212,Df=213,If=214,ja=0,Ja=1,Qa=2,Yo=3,ec=4,tc=5,nc=6,ic=7,Dd=0,Uf=1,Nf=2,Gi=0,Ff=1,Of=2,zf=3,Bf=4,kf=5,Hf=6,Gf=7,Id=300,$o=301,Ko=302,oc=303,rc=304,Hs=306,sc=1e3,fo=1001,ac=1002,Zn=1003,Vf=1004,Vr=1005,si=1006,oa=1007,po=1008,di=1009,Ud=1010,Nd=1011,Ar=1012,Kc=1013,mo=1014,yi=1015,Or=1016,Zc=1017,jc=1018,Rr=1020,Fd=35902,Od=35899,zd=1021,Bd=1022,$n=1023,Cr=1026,Pr=1027,kd=1028,Jc=1029,Hd=1030,Qc=1031,el=1033,gs=33776,_s=33777,xs=33778,vs=33779,cc=35840,lc=35841,uc=35842,dc=35843,hc=36196,fc=37492,pc=37496,mc=37808,gc=37809,_c=37810,xc=37811,vc=37812,Mc=37813,yc=37814,Sc=37815,Ec=37816,bc=37817,wc=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Lc=36495,Dc=36283,Ic=36284,Uc=36285,Nc=36286,Wf=3200,Xf=3201,Gd=0,qf=1,zi="",Mn="srgb",Zo="srgb-linear",Ts="linear",_t="srgb",So=7680,Zl=519,Yf=512,$f=513,Kf=514,Vd=515,Zf=516,jf=517,Jf=518,Qf=519,jl=35044,Jl="300 es",ai=2e3,As=2001;class Qo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ql=1234567;const Er=Math.PI/180,Lr=180/Math.PI;function er(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function tl(n,e){return(n%e+e)%e}function ep(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function tp(n,e,t){return n!==e?(t-n)/(e-n):0}function br(n,e,t){return(1-t)*n+t*e}function np(n,e,t,i){return br(n,e,1-Math.exp(-t*i))}function ip(n,e=1){return e-Math.abs(tl(n,e*2)-e)}function op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ap(n,e){return n+Math.random()*(e-n)}function cp(n){return n*(.5-Math.random())}function lp(n){n!==void 0&&(Ql=n);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(n){return n*Er}function dp(n){return n*Lr}function hp(n){return(n&n-1)===0&&n!==0}function fp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mp(n,e,t,i,o){const r=Math.cos,s=Math.sin,a=r(t/2),l=s(t/2),c=r((e+i)/2),u=s((e+i)/2),d=r((e-i)/2),p=s((e-i)/2),h=r((i-e)/2),_=s((i-e)/2);switch(o){case"XYX":n.set(a*u,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:Er,RAD2DEG:Lr,generateUUID:er,clamp:ot,euclideanModulo:tl,mapLinear:ep,inverseLerp:tp,lerp:br,damp:np,pingpong:ip,smoothstep:op,smootherstep:rp,randInt:sp,randFloat:ap,randFloatSpread:cp,seededRandom:lp,degToRad:up,radToDeg:dp,isPowerOfTwo:hp,ceilPowerOfTwo:fp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:dn,denormalize:Oo};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tr{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let l=i[o+0],c=i[o+1],u=i[o+2],d=i[o+3];const p=r[s+0],h=r[s+1],_=r[s+2],g=r[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==p||c!==h||u!==_){let m=1-a;const f=l*p+c*h+u*_+d*g,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,f*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*y;if(l=l*m+p*v,c=c*m+h*v,u=u*m+_*v,d=d*m+g*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,r,s){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],d=r[s],p=r[s+1],h=r[s+2],_=r[s+3];return e[t]=a*_+u*d+l*h-c*p,e[t+1]=l*_+u*p+c*d-a*h,e[t+2]=c*_+u*h+a*p-l*d,e[t+3]=u*_-a*d-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),d=a(r/2),p=l(i/2),h=l(o/2),_=l(r/2);switch(s){case"XYZ":this._x=p*u*d+c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d-p*h*_;break;case"YXZ":this._x=p*u*d+c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d+p*h*_;break;case"ZXY":this._x=p*u*d-c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d-p*h*_;break;case"ZYX":this._x=p*u*d-c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d+p*h*_;break;case"YZX":this._x=p*u*d+c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d-p*h*_;break;case"XZY":this._x=p*u*d-c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d+p*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(s-o)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(o+s)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(r-c)/h,this._x=(o+s)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(s-o)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+o*c-r*l,this._y=o*u+s*l+r*a-i*c,this._z=r*u+s*c+i*l-o*a,this._w=s*u-i*a-o*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*s+t*this._w,this._x=h*i+t*this._x,this._y=h*o+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=s*d+this._w*p,this._x=i*d+this._x*p,this._y=o*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*o-a*i),u=2*(a*t-r*o),d=2*(r*i-s*t);return this.x=t+l*c+s*d-a*u,this.y=i+l*u+a*c-r*d,this.z=o+l*d+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,l=t.z;return this.x=o*l-r*a,this.y=r*s-i*l,this.z=i*a-o*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ra.copy(this).projectOnVector(e),this.sub(ra)}reflect(e){return this.sub(ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new L,eu=new tr;class Ze{constructor(e,t,i,o,r,s,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c)}set(e,t,i,o,r,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],h=i[5],_=i[8],g=o[0],m=o[3],f=o[6],y=o[1],b=o[4],v=o[7],R=o[2],w=o[5],T=o[8];return r[0]=s*g+a*y+l*R,r[3]=s*m+a*b+l*w,r[6]=s*f+a*v+l*T,r[1]=c*g+u*y+d*R,r[4]=c*m+u*b+d*w,r[7]=c*f+u*v+d*T,r[2]=p*g+h*y+_*R,r[5]=p*m+h*b+_*w,r[8]=p*f+h*v+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*r*u+i*a*l+o*r*c-o*s*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,p=a*l-u*r,h=c*r-s*l,_=t*d+i*p+o*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(o*c-u*i)*g,e[2]=(a*i-o*s)*g,e[3]=p*g,e[4]=(u*t-o*l)*g,e[5]=(o*r-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-o*c,o*l,-o*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Ze;function Wd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gp(){const n=Rs("canvas");return n.style.display="block",n}const tu={};function Dr(n){n in tu||(tu[n]=!0,console.warn(n))}function _p(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const nu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const n={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===_t&&(o.r=Ei(o.r),o.g=Ei(o.g),o.b=Ei(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===_t&&(o.r=Vo(o.r),o.g=Vo(o.g),o.b=Vo(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===zi?Ts:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zo]:{primaries:e,whitePoint:i,transfer:Ts,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const ut=xp();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Eo;class vp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Eo===void 0&&(Eo=Rs("canvas")),Eo.width=e.width,Eo.height=e.height;const o=Eo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=Eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Ei(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mp=0;class nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(aa(o[s].image)):r.push(aa(o[s]))}else r=aa(o);i.url=r}return t||(e.images[this.uuid]=i),i}}function aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;const ca=new L;class mn extends Qo{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=fo,o=fo,r=si,s=po,a=$n,l=di,c=mn.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=er(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sc:e.x=e.x-Math.floor(e.x);break;case fo:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sc:e.y=e.y-Math.floor(e.y);break;case fo:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Id;mn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,i=0,o=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r;const l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],h=l[5],_=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(h+1)/2,R=(f+1)/2,w=(u+p)/4,T=(d+g)/4,I=(_+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(b),o=w/i,r=T/i):v>R?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=w/o,r=I/o):R<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(R),i=T/r,o=I/r),this.set(i,o,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(p-u)/y,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends Qo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const o={width:e,height:t,depth:i.depth},r=new mn(o);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class go extends Sp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xd extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ep extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nr{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Gn):Gn.fromBufferAttribute(r,s),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}const o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Xr.subVectors(this.max,ur),bo.subVectors(e.a,ur),wo.subVectors(e.b,ur),To.subVectors(e.c,ur),Ci.subVectors(wo,bo),Pi.subVectors(To,wo),eo.subVectors(bo,To);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-eo.z,eo.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,eo.z,0,-eo.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-eo.y,eo.x,0];return!la(t,bo,wo,To,Xr)||(t=[1,0,0,0,1,0,0,0,1],!la(t,bo,wo,To,Xr))?!1:(qr.crossVectors(Ci,Pi),t=[qr.x,qr.y,qr.z],la(t,bo,wo,To,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mi=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,Wr=new nr,bo=new L,wo=new L,To=new L,Ci=new L,Pi=new L,eo=new L,ur=new L,Xr=new L,qr=new L,to=new L;function la(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){to.fromArray(n,r);const a=o.x*Math.abs(to.x)+o.y*Math.abs(to.y)+o.z*Math.abs(to.z),l=e.dot(to),c=t.dot(to),u=i.dot(to);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const bp=new nr,dr=new L,ua=new L;class Gs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bp.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);const t=dr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(dr,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(ua)),this.expandByPoint(dr.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const gi=new L,da=new L,Yr=new L,Li=new L,ha=new L,$r=new L,fa=new L;class Vs{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){da.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(da);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Yr),a=Li.dot(this.direction),l=-Li.dot(Yr),c=Li.lengthSq(),u=Math.abs(1-s*s);let d,p,h,_;if(u>0)if(d=s*l-a,p=s*a-l,_=r*u,d>=0)if(p>=-_)if(p<=_){const g=1/u;d*=g,p*=g,h=d*(d+s*p+2*a)+p*(s*d+p+2*l)+c}else p=r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;else p<=-_?(d=Math.max(0,-(-s*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c):p<=_?(d=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(d=Math.max(0,-(s*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c);else p=s>0?-r:r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(da).addScaledVector(Yr,p),h}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const i=gi.dot(this.direction),o=gi.dot(gi)-i*i,r=e.radius*e.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,o=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,o=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,o,r){ha.subVectors(t,e),$r.subVectors(i,e),fa.crossVectors(ha,$r);let s=this.direction.dot(fa),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Li.subVectors(this.origin,e);const l=a*this.direction.dot($r.crossVectors(Li,$r));if(l<0)return null;const c=a*this.direction.dot(ha.cross(Li));if(c<0||l+c>s)return null;const u=-a*Li.dot(fa);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m)}set(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=o,f[1]=r,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Ao.setFromMatrixColumn(e,0).length(),r=1/Ao.setFromMatrixColumn(e,1).length(),s=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const p=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+_*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=_+h*c,t[10]=s*l}else if(e.order==="YXZ"){const p=l*u,h=l*d,_=c*u,g=c*d;t[0]=p+g*a,t[4]=_*a-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=h*a-_,t[6]=g+p*a,t[10]=s*l}else if(e.order==="ZXY"){const p=l*u,h=l*d,_=c*u,g=c*d;t[0]=p-g*a,t[4]=-s*d,t[8]=_+h*a,t[1]=h+_*a,t[5]=s*u,t[9]=g-p*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){const p=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=_*c-h,t[8]=p*c+g,t[1]=l*d,t[5]=g*c+p,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){const p=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-p*d,t[8]=_*d+h,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+_,t[10]=p-g*d}else if(e.order==="XZY"){const p=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+g,t[5]=s*u,t[9]=h*d-_,t[2]=_*d-h,t[6]=a*u,t[10]=g*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Tp)}lookAt(e,t,i){const o=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Di.crossVectors(i,An),Di.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Di.crossVectors(i,An)),Di.normalize(),Kr.crossVectors(An,Di),o[0]=Di.x,o[4]=Kr.x,o[8]=An.x,o[1]=Di.y,o[5]=Kr.y,o[9]=An.y,o[2]=Di.z,o[6]=Kr.z,o[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],h=i[13],_=i[2],g=i[6],m=i[10],f=i[14],y=i[3],b=i[7],v=i[11],R=i[15],w=o[0],T=o[4],I=o[8],S=o[12],M=o[1],D=o[5],z=o[9],G=o[13],X=o[2],Z=o[6],q=o[10],se=o[14],W=o[3],F=o[7],oe=o[11],me=o[15];return r[0]=s*w+a*M+l*X+c*W,r[4]=s*T+a*D+l*Z+c*F,r[8]=s*I+a*z+l*q+c*oe,r[12]=s*S+a*G+l*se+c*me,r[1]=u*w+d*M+p*X+h*W,r[5]=u*T+d*D+p*Z+h*F,r[9]=u*I+d*z+p*q+h*oe,r[13]=u*S+d*G+p*se+h*me,r[2]=_*w+g*M+m*X+f*W,r[6]=_*T+g*D+m*Z+f*F,r[10]=_*I+g*z+m*q+f*oe,r[14]=_*S+g*G+m*se+f*me,r[3]=y*w+b*M+v*X+R*W,r[7]=y*T+b*D+v*Z+R*F,r[11]=y*I+b*z+v*q+R*oe,r[15]=y*S+b*G+v*se+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],h=e[14],_=e[3],g=e[7],m=e[11],f=e[15];return _*(+r*l*d-o*c*d-r*a*p+i*c*p+o*a*h-i*l*h)+g*(+t*l*h-t*c*p+r*s*p-o*s*h+o*c*u-r*l*u)+m*(+t*c*d-t*a*h-r*s*d+i*s*h+r*a*u-i*c*u)+f*(-o*a*u-t*l*d+t*a*p+o*s*d-i*s*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],h=e[11],_=e[12],g=e[13],m=e[14],f=e[15],y=d*m*c-g*p*c+g*l*h-a*m*h-d*l*f+a*p*f,b=_*p*c-u*m*c-_*l*h+s*m*h+u*l*f-s*p*f,v=u*g*c-_*d*c+_*a*h-s*g*h-u*a*f+s*d*f,R=_*d*l-u*g*l-_*a*p+s*g*p+u*a*m-s*d*m,w=t*y+i*b+o*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(g*p*r-d*m*r-g*o*h+i*m*h+d*o*f-i*p*f)*T,e[2]=(a*m*r-g*l*r+g*o*c-i*m*c-a*o*f+i*l*f)*T,e[3]=(d*l*r-a*p*r-d*o*c+i*p*c+a*o*h-i*l*h)*T,e[4]=b*T,e[5]=(u*m*r-_*p*r+_*o*h-t*m*h-u*o*f+t*p*f)*T,e[6]=(_*l*r-s*m*r-_*o*c+t*m*c+s*o*f-t*l*f)*T,e[7]=(s*p*r-u*l*r+u*o*c-t*p*c-s*o*h+t*l*h)*T,e[8]=v*T,e[9]=(_*d*r-u*g*r-_*i*h+t*g*h+u*i*f-t*d*f)*T,e[10]=(s*g*r-_*a*r+_*i*c-t*g*c-s*i*f+t*a*f)*T,e[11]=(u*a*r-s*d*r-u*i*c+t*d*c+s*i*h-t*a*h)*T,e[12]=R*T,e[13]=(u*g*o-_*d*o+_*i*p-t*g*p-u*i*m+t*d*m)*T,e[14]=(_*a*o-s*g*o-_*i*l+t*g*l+s*i*m-t*a*m)*T,e[15]=(s*d*o-u*a*o+u*i*l-t*d*l-s*i*p+t*a*p)*T,this}scale(e){const t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,l=e.z,c=r*s,u=r*a;return this.set(c*s+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*s,0,c*l-o*a,u*l+o*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,r=t._x,s=t._y,a=t._z,l=t._w,c=r+r,u=s+s,d=a+a,p=r*c,h=r*u,_=r*d,g=s*u,m=s*d,f=a*d,y=l*c,b=l*u,v=l*d,R=i.x,w=i.y,T=i.z;return o[0]=(1-(g+f))*R,o[1]=(h+v)*R,o[2]=(_-b)*R,o[3]=0,o[4]=(h-v)*w,o[5]=(1-(p+f))*w,o[6]=(m+y)*w,o[7]=0,o[8]=(_+b)*T,o[9]=(m-y)*T,o[10]=(1-(p+g))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let r=Ao.set(o[0],o[1],o[2]).length();const s=Ao.set(o[4],o[5],o[6]).length(),a=Ao.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],Vn.copy(this);const c=1/r,u=1/s,d=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=ai,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-o),p=(t+e)/(t-e),h=(i+o)/(i-o);let _,g;if(l)_=r/(s-r),g=s*r/(s-r);else if(a===ai)_=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(a===As)_=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=ai,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-o),p=-(t+e)/(t-e),h=-(i+o)/(i-o);let _,g;if(l)_=1/(s-r),g=s/(s-r);else if(a===ai)_=-2/(s-r),g=-(s+r)/(s-r);else if(a===As)_=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ao=new L,Vn=new Nt,wp=new L(0,0,0),Tp=new L(1,1,1),Di=new L,Kr=new L,An=new L,ou=new Nt,ru=new tr;class Pn{constructor(e=0,t=0,i=0,o=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,r=o[0],s=o[4],a=o[8],l=o[1],c=o[5],u=o[9],d=o[2],p=o[6],h=o[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ap=0;const su=new L,Ro=new tr,_i=new Nt,Zr=new L,hr=new L,Rp=new L,Cp=new tr,au=new L(1,0,0),cu=new L(0,1,0),lu=new L(0,0,1),uu={type:"added"},Pp={type:"removed"},Co={type:"childadded",child:null},pa={type:"childremoved",child:null};class en extends Qo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new L,t=new Pn,i=new tr,o=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ze}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ro.setFromAxisAngle(e,t),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(e,t){return Ro.setFromAxisAngle(e,t),this.quaternion.premultiply(Ro),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zr.copy(e):Zr.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(hr,Zr,this.up):_i.lookAt(Zr,hr,this.up),this.quaternion.setFromRotationMatrix(_i),o&&(_i.extractRotation(o.matrixWorld),Ro.setFromRotationMatrix(_i),this.quaternion.premultiply(Ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Co.child=e,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(r(e.animations,l))}}if(t){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),p=s(e.skeletons),h=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=o,i;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new L,xi=new L,ma=new L,vi=new L,Po=new L,Lo=new L,du=new L,ga=new L,_a=new L,xa=new L,va=new kt,Ma=new kt,ya=new kt;class qn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Wn.subVectors(e,t),o.cross(Wn);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){Wn.subVectors(o,t),xi.subVectors(i,t),ma.subVectors(e,t);const s=Wn.dot(Wn),a=Wn.dot(xi),l=Wn.dot(ma),c=xi.dot(xi),u=xi.dot(ma),d=s*c-a*a;if(d===0)return r.set(0,0,0),null;const p=1/d,h=(c*l-a*u)*p,_=(s*u-a*l)*p;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,o,r,s,a,l){return this.getBarycoord(e,t,i,o,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(s,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,o,r,s){return va.setScalar(0),Ma.setScalar(0),ya.setScalar(0),va.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,i),ya.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(va,r.x),s.addScaledVector(Ma,r.y),s.addScaledVector(ya,r.z),s}static isFrontFacing(e,t,i,o){return Wn.subVectors(i,t),xi.subVectors(e,t),Wn.cross(xi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Wn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,r=this.c;let s,a;Po.subVectors(o,i),Lo.subVectors(r,i),ga.subVectors(e,i);const l=Po.dot(ga),c=Lo.dot(ga);if(l<=0&&c<=0)return t.copy(i);_a.subVectors(e,o);const u=Po.dot(_a),d=Lo.dot(_a);if(u>=0&&d<=u)return t.copy(o);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Po,s);xa.subVectors(e,r);const h=Po.dot(xa),_=Lo.dot(xa);if(_>=0&&h<=_)return t.copy(r);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Lo,a);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return du.subVectors(r,o),a=(d-u)/(d-u+(h-_)),t.copy(o).addScaledVector(du,a);const f=1/(m+g+p);return s=g*f,a=p*f,t.copy(i).addScaledVector(Po,s).addScaledVector(Lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=ut.workingColorSpace){if(e=tl(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Sa(s,r,e+1/3),this.g=Sa(s,r,e),this.b=Sa(s,r,e-1/3)}return ut.colorSpaceToWorking(this,o),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ut.workingToColorSpace(cn.copy(this),e),Math.round(ot(cn.r*255,0,255))*65536+Math.round(ot(cn.g*255,0,255))*256+Math.round(ot(cn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);const i=cn.r,o=cn.g,r=cn.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case i:l=(o-r)/d+(o<r?6:0);break;case o:l=(r-i)/d+2;break;case r:l=(i-o)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Mn){ut.workingToColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,o=cn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(jr);const i=br(Ii.h,jr.h,t),o=br(Ii.s,jr.s,t),r=br(Ii.l,jr.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new tt;tt.NAMES=qd;let Lp=0;class ir extends Qo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Go,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Za,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==lo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==So&&(i.stencilFail=this.stencilFail),this.stencilZFail!==So&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==So&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const l=r[a];delete l.metadata,s.push(l)}return s}if(t){const r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ft extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new L,Jr=new nt;let Dp=0;class jn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}}class Yd extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class $d extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ip=0;const Un=new Nt,Ea=new en,Do=new L,Rn=new nr,fr=new nr,jt=new L;class tn extends Qo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?$d:Yd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,r=e.length;o<r;o++){const s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Rn.min,fr.min),Rn.expandByPoint(jt),jt.addVectors(Rn.max,fr.max),Rn.expandByPoint(jt)):(Rn.expandByPoint(fr.min),Rn.expandByPoint(fr.max))}Rn.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)jt.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(jt));if(t)for(let r=0,s=t.length;r<s;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(Do.fromBufferAttribute(e,c),jt.add(Do)),o=Math.max(o,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new L,l[I]=new L;const c=new L,u=new L,d=new L,p=new nt,h=new nt,_=new nt,g=new L,m=new L;function f(I,S,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),p.fromBufferAttribute(r,I),h.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),u.sub(c),d.sub(c),h.sub(p),_.sub(p);const D=1/(h.x*_.y-_.x*h.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(D),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(D),a[I].add(g),a[S].add(g),a[M].add(g),l[I].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){const M=y[I],D=M.start,z=M.count;for(let G=D,X=D+z;G<X;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new L,v=new L,R=new L,w=new L;function T(I){R.fromBufferAttribute(o,I),w.copy(R);const S=a[I];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(w,S);const D=v.dot(l[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,D)}for(let I=0,S=y.length;I<S;++I){const M=y[I],D=M.start,z=M.count;for(let G=D,X=D+z;G<X;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);const o=new L,r=new L,s=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let p=0,h=e.count;p<h;p+=3){const _=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)o.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let f=0;f<u;f++)p[_++]=c[h++]}return new jn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const p=c[u],h=e(p,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(o[l]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hu=new Nt,no=new Vs,Qr=new Gs,fu=new L,es=new L,ts=new L,ns=new L,ba=new L,is=new L,pu=new L,os=new L;class te extends en{constructor(e=new tn,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(r&&a){is.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(ba.fromBufferAttribute(d,e),s?is.addScaledVector(ba,u):is.addScaledVector(ba.sub(t),u))}t.add(is)}return t}raycast(e,t){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),no.copy(e.ray).recast(e.near),!(Qr.containsPoint(no.origin)===!1&&(no.intersectSphere(Qr,fu)===null||no.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),no.copy(e.ray).applyMatrix4(hu),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,i){let o;const r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);o=rs(this,f,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,f=g;m<f;m+=3){const y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=rs(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=v,T=v+1,I=v+2;o=rs(this,f,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,f=g;m<f;m+=3){const y=m,b=m+1,v=m+2;o=rs(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Up(n,e,t,i,o,r,s,a){let l;if(e.side===En?l=i.intersectTriangle(s,r,o,!0,a):l=i.intersectTriangle(o,r,s,e.side===Xi,a),l===null)return null;os.copy(a),os.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(os);return c<t.near||c>t.far?null:{distance:c,point:os.clone(),object:n}}function rs(n,e,t,i,o,r,s,a,l,c){n.getVertexPosition(a,es),n.getVertexPosition(l,ts),n.getVertexPosition(c,ns);const u=Up(n,e,t,i,es,ts,ns,pu);if(u){const d=new L;qn.getBarycoord(pu,es,ts,ns,d),o&&(u.uv=qn.getInterpolatedAttribute(o,a,l,c,d,new nt)),r&&(u.uv1=qn.getInterpolatedAttribute(r,a,l,c,d,new nt)),s&&(u.normal=qn.getInterpolatedAttribute(s,a,l,c,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new L,materialIndex:0};qn.getNormal(es,ts,ns,p.normal),u.face=p,u.barycoord=d}return u}class rt extends tn{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],u=[],d=[];let p=0,h=0;_("z","y","x",-1,-1,i,t,e,s,r,0),_("z","y","x",1,-1,i,t,-e,s,r,1),_("x","z","y",1,1,e,i,t,o,s,2),_("x","z","y",1,-1,e,i,-t,o,s,3),_("x","y","z",1,-1,e,t,i,o,r,4),_("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function _(g,m,f,y,b,v,R,w,T,I,S){const M=v/T,D=R/I,z=v/2,G=R/2,X=w/2,Z=T+1,q=I+1;let se=0,W=0;const F=new L;for(let oe=0;oe<q;oe++){const me=oe*D-G;for(let Xe=0;Xe<Z;Xe++){const ht=Xe*M-z;F[g]=ht*y,F[m]=me*b,F[f]=X,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[f]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(Xe/T),d.push(1-oe/I),se+=1}}for(let oe=0;oe<I;oe++)for(let me=0;me<T;me++){const Xe=p+me+Z*oe,ht=p+me+Z*(oe+1),Tt=p+(me+1)+Z*(oe+1),ft=p+(me+1)+Z*oe;l.push(Xe,ht,ft),l.push(ht,Tt,ft),W+=6}a.addGroup(h,W,S),h+=W,p+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=jo(n[t]);for(const o in i)e[o]=i[o]}return e}function Np(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Fp={clone:jo,merge:hn};var Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=Np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zd extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new L,mu=new nt,gu=new nt;class Fn extends Zd{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*o/l,t-=s.offsetY*i/c,o*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Io=-90,Uo=1;class Bp extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Fn(Io,Uo,e,t);o.layers=this.layers,this.add(o);const r=new Fn(Io,Uo,e,t);r.layers=this.layers,this.add(r);const s=new Fn(Io,Uo,e,t);s.layers=this.layers,this.add(s);const a=new Fn(Io,Uo,e,t);a.layers=this.layers,this.add(a);const l=new Fn(Io,Uo,e,t);l.layers=this.layers,this.add(l);const c=new Fn(Io,Uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,l]=t;for(const c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(d,p,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class jd extends mn{constructor(e=[],t=$o,i,o,r,s,a,l,c,u){super(e,t,i,o,r,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kp extends go{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new jd(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new rt(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Hi});r.uniforms.tEquirect.value=t;const s=new te(o,r),a=t.minFilter;return t.minFilter===po&&(t.minFilter=si),new Bp(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}}class he extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,r=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&p>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ol{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gp extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ta=new L,Vp=new L,Wp=new Ze;class so{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Ta.subVectors(i,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ta),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wp.getNormalMatrix(e),o=this.coplanarPoint(Ta).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const io=new Gs,Xp=new nt(.5,.5),ss=new L;class rl{constructor(e=new so,t=new so,i=new so,o=new so,r=new so,s=new so){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){const o=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],h=r[7],_=r[8],g=r[9],m=r[10],f=r[11],y=r[12],b=r[13],v=r[14],R=r[15];if(o[0].setComponents(c-s,h-u,f-_,R-y).normalize(),o[1].setComponents(c+s,h+u,f+_,R+y).normalize(),o[2].setComponents(c+a,h+d,f+g,R+b).normalize(),o[3].setComponents(c-a,h-d,f-g,R-b).normalize(),i)o[4].setComponents(l,p,m,v).normalize(),o[5].setComponents(c-l,h-p,f-m,R-v).normalize();else if(o[4].setComponents(c-l,h-p,f-m,R-v).normalize(),t===ai)o[5].setComponents(c+l,h+p,f+m,R+v).normalize();else if(t===As)o[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);const t=Xp.distanceTo(e.center);return io.radius=.7071067811865476+t,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(ss.x=o.normal.x>0?e.max.x:e.min.x,ss.y=o.normal.y>0?e.max.y:e.min.y,ss.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ss)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cs=new L,Ps=new L,_u=new Nt,pr=new Vs,as=new Gs,Aa=new L,xu=new L;class Jd extends en{constructor(e=new tn,t=new sl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,r=t.count;o<r;o++)Cs.fromBufferAttribute(t,o-1),Ps.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Cs.distanceTo(Ps);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(o),as.radius+=r,e.ray.intersectsSphere(as)===!1)return;_u.copy(o).invert(),pr.copy(e.ray).applyMatrix4(_u);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const h=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const f=u.getX(g),y=u.getX(g+1),b=cs(this,e,pr,l,f,y,g);b&&t.push(b)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(h),f=cs(this,e,pr,l,g,m,_-1);f&&t.push(f)}}else{const h=Math.max(0,s.start),_=Math.min(p.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const f=cs(this,e,pr,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=cs(this,e,pr,l,_-1,h,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cs(n,e,t,i,o,r,s){const a=n.geometry.attributes.position;if(Cs.fromBufferAttribute(a,o),Ps.fromBufferAttribute(a,r),t.distanceSqToSegment(Cs,Ps,Aa,xu)>i)return;Aa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Aa);if(!(c<e.near||c>e.far))return{distance:c,point:xu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const vu=new L,Mu=new L;class qp extends Jd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,r=t.count;o<r;o+=2)vu.fromBufferAttribute(t,o),Mu.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+vu.distanceTo(Mu);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yp extends mn{constructor(e,t,i,o,r,s,a,l,c){super(e,t,i,o,r,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qd extends mn{constructor(e,t,i=mo,o,r,s,a=Zn,l=Zn,c,u=Cr,d=1){if(u!==Cr&&u!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,o,r,s,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class eh extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class al extends tn{constructor(e=1,t=1,i=4,o=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),r=Math.max(1,Math.floor(r));const s=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,p=t,h=2*d+p,_=i*2+r,g=o+1,m=new L,f=new L;for(let y=0;y<=_;y++){let b=0,v=0,R=0,w=0;if(y<=i){const S=y/i,M=S*Math.PI/2;v=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),b=S*d}else if(y<=i+r){const S=(y-i)/r;v=-u+S*t,R=e,w=0,b=d+S*p}else{const S=(y-i-r)/i,M=S*Math.PI/2;v=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),b=d+p+S*d}const T=Math.max(0,Math.min(1,b/h));let I=0;y===0?I=.5/o:y===_&&(I=-.5/o);for(let S=0;S<=o;S++){const M=S/o,D=M*Math.PI*2,z=Math.sin(D),G=Math.cos(D);f.x=-R*G,f.y=v,f.z=R*z,a.push(f.x,f.y,f.z),m.set(-R*G,w,R*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+I,T)}if(y>0){const S=(y-1)*g;for(let M=0;M<o;M++){const D=S+M,z=S+M+1,G=y*g+M,X=y*g+M+1;s.push(D,z,G),s.push(z,X,G)}}}this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ws extends tn{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const r=[],s=[],a=[],l=[],c=new L,u=new nt;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const h=i+d/t*o;c.x=e*Math.cos(h),c.y=e*Math.sin(h),s.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wt extends tn{constructor(e=1,t=1,i=1,o=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),r=Math.floor(r);const u=[],d=[],p=[],h=[];let _=0;const g=[],m=i/2;let f=0;y(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(p,3)),this.setAttribute("uv",new mt(h,2));function y(){const v=new L,R=new L;let w=0;const T=(t-e)/i;for(let I=0;I<=r;I++){const S=[],M=I/r,D=M*(t-e)+e;for(let z=0;z<=o;z++){const G=z/o,X=G*l+a,Z=Math.sin(X),q=Math.cos(X);R.x=D*Z,R.y=-M*i+m,R.z=D*q,d.push(R.x,R.y,R.z),v.set(Z,T,q).normalize(),p.push(v.x,v.y,v.z),h.push(G,1-M),S.push(_++)}g.push(S)}for(let I=0;I<o;I++)for(let S=0;S<r;S++){const M=g[S][I],D=g[S+1][I],z=g[S+1][I+1],G=g[S][I+1];(e>0||S!==0)&&(u.push(M,D,G),w+=3),(t>0||S!==r-1)&&(u.push(D,z,G),w+=3)}c.addGroup(f,w,0),f+=w}function b(v){const R=_,w=new nt,T=new L;let I=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=o;z++)d.push(0,m*M,0),p.push(0,M,0),h.push(.5,.5),_++;const D=_;for(let z=0;z<=o;z++){const X=z/o*l+a,Z=Math.cos(X),q=Math.sin(X);T.x=S*q,T.y=m*M,T.z=S*Z,d.push(T.x,T.y,T.z),p.push(0,M,0),w.x=Z*.5+.5,w.y=q*.5*M+.5,h.push(w.x,w.y),_++}for(let z=0;z<o;z++){const G=R+z,X=D+z;v===!0?u.push(X,X+1,G):u.push(X+1,X,G),I+=3}c.addGroup(f,I,v===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xs extends wt{constructor(e=1,t=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Xs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cl extends tn{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const r=[],s=[];a(o),c(i),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new L,v=new L,R=new L;for(let w=0;w<t.length;w+=3)h(t[w+0],b),h(t[w+1],v),h(t[w+2],R),l(b,v,R,y)}function l(y,b,v,R){const w=R+1,T=[];for(let I=0;I<=w;I++){T[I]=[];const S=y.clone().lerp(v,I/w),M=b.clone().lerp(v,I/w),D=w-I;for(let z=0;z<=D;z++)z===0&&I===w?T[I][z]=S:T[I][z]=S.clone().lerp(M,z/D)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){const M=Math.floor(S/2);S%2===0?(p(T[I][M+1]),p(T[I+1][M]),p(T[I][M])):(p(T[I][M+1]),p(T[I+1][M+1]),p(T[I+1][M]))}}function c(y){const b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const v=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;s.push(v,1-R)}_(),d()}function d(){for(let y=0;y<s.length;y+=6){const b=s[y+0],v=s[y+2],R=s[y+4],w=Math.max(b,v,R),T=Math.min(b,v,R);w>.9&&T<.1&&(b<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),R<.2&&(s[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function h(y,b){const v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function _(){const y=new L,b=new L,v=new L,R=new L,w=new nt,T=new nt,I=new nt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(s[M+0],s[M+1]),T.set(s[M+2],s[M+3]),I.set(s[M+4],s[M+5]),R.copy(y).add(b).add(v).divideScalar(3);const D=m(R);g(w,M+0,y,D),g(T,M+2,b,D),g(I,M+4,v,D)}}function g(y,b,v,R){R<0&&y.x===1&&(s[b]=y.x-1),v.x===0&&v.z===0&&(s[b]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.vertices,e.indices,e.radius,e.details)}}class ll extends cl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ll(e.radius,e.detail)}}class Yi extends tn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const r=e/2,s=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,d=e/a,p=t/l,h=[],_=[],g=[],m=[];for(let f=0;f<u;f++){const y=f*p-s;for(let b=0;b<c;b++){const v=b*d-r;_.push(v,-y,0),g.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const b=y+c*f,v=y+c*(f+1),R=y+1+c*(f+1),w=y+1+c*f;h.push(b,v,w),h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ul extends tn{constructor(e=.5,t=1,i=32,o=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:r,thetaLength:s},i=Math.max(3,i),o=Math.max(1,o);const a=[],l=[],c=[],u=[];let d=e;const p=(t-e)/o,h=new L,_=new nt;for(let g=0;g<=o;g++){for(let m=0;m<=i;m++){const f=r+m/i*s;h.x=d*Math.cos(f),h.y=d*Math.sin(f),l.push(h.x,h.y,h.z),c.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,u.push(_.x,_.y)}d+=p}for(let g=0;g<o;g++){const m=g*(i+1);for(let f=0;f<i;f++){const y=f+m,b=y,v=y+i+1,R=y+i+2,w=y+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qt extends tn{constructor(e=1,t=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const u=[],d=new L,p=new L,h=[],_=[],g=[],m=[];for(let f=0;f<=i;f++){const y=[],b=f/i;let v=0;f===0&&s===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const w=R/t;d.x=-e*Math.cos(o+w*r)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(o+w*r)*Math.sin(s+b*a),_.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(w+v,1-b),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const b=u[f][y+1],v=u[f][y],R=u[f+1][y],w=u[f+1][y+1];(f!==0||s>0)&&h.push(b,v,w),(f!==i-1||l<Math.PI)&&h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hi extends tn{constructor(e=1,t=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],l=[],c=[],u=new L,d=new L,p=new L;for(let h=0;h<=i;h++)for(let _=0;_<=o;_++){const g=_/o*r,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(_/o),c.push(h/i)}for(let h=1;h<=i;h++)for(let _=1;_<=o;_++){const g=(o+1)*h+_-1,m=(o+1)*(h-1)+_-1,f=(o+1)*(h-1)+_,y=(o+1)*h+_;s.push(g,m,y),s.push(m,f,y)}this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ie extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $p extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kp extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class th extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zp extends th{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ra=new Nt,yu=new L,Su=new L;class jp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nh extends Zd{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-e,s=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jp extends jp{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qp extends th{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Jp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class e0 extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class t0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Eu=new Nt;class ih{constructor(e,t,i=0,o=1/0){this.ray=new Vs(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,i=[]){return Fc(e,this,i,t),i.sort(bu),i}intersectObjects(e,t=!0,i=[]){for(let o=0,r=e.length;o<r;o++)Fc(e[o],this,i,t);return i.sort(bu),i}}function bu(n,e){return n.distance-e.distance}function Fc(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Fc(r[s],e,t,!0)}}function wu(n,e,t,i){const o=n0(i);switch(t){case zd:return n*e;case kd:return n*e/o.components*o.byteLength;case Jc:return n*e/o.components*o.byteLength;case Hd:return n*e*2/o.components*o.byteLength;case Qc:return n*e*2/o.components*o.byteLength;case Bd:return n*e*3/o.components*o.byteLength;case $n:return n*e*4/o.components*o.byteLength;case el:return n*e*4/o.components*o.byteLength;case gs:case _s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xs:case vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:case dc:return Math.max(n,16)*Math.max(e,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(e,8)/2;case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n0(n){switch(n){case di:case Ud:return{byteLength:1,components:1};case Ar:case Nd:case Or:return{byteLength:2,components:1};case Zc:case jc:return{byteLength:2,components:4};case mo:case Kc:case yi:return{byteLength:4,components:1};case Fd:case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$c);function oh(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function i0(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let p=0;for(let h=1;h<d.length;h++){const _=d[p],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,d[p]=g)}d.length=p+1;for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:r,update:s}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:o0,alphahash_pars_fragment:r0,alphamap_fragment:s0,alphamap_pars_fragment:a0,alphatest_fragment:c0,alphatest_pars_fragment:l0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:h0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:S0,color_fragment:E0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:T0,common:A0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:I0,colorspace_fragment:U0,colorspace_pars_fragment:N0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:z0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:k0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:V0,fog_pars_fragment:W0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:$0,lights_pars_begin:K0,lights_toon_fragment:j0,lights_toon_pars_fragment:J0,lights_phong_fragment:Q0,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:om,lights_fragment_end:rm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:lm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:_m,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:Mm,normal_fragment_begin:ym,normal_fragment_maps:Sm,normal_pars_fragment:Em,normal_pars_vertex:bm,normal_vertex:wm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Im,project_vertex:Um,dithering_fragment:Nm,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:km,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:$m,tonemapping_fragment:Km,tonemapping_pars_fragment:Zm,transmission_fragment:jm,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:og,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:ag,cube_frag:cg,depth_vert:lg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:hg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:xg,meshlambert_vert:vg,meshlambert_frag:Mg,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:Eg,meshnormal_frag:bg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ig,shadow_frag:Ug,sprite_vert:Ng,sprite_frag:Fg},ge={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},oi={basic:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:hn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:hn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:hn([ge.points,ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:hn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:hn([ge.common,ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:hn([ge.sprite,ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:hn([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:hn([ge.lights,ge.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};oi.physical={uniforms:hn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const ls={r:0,b:0,g:0},oo=new Pn,Og=new Nt;function zg(n,e,t,i,o,r,s){const a=new tt(0);let l=r===!0?0:1,c,u,d=null,p=0,h=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1;const R=_(b);R===null?f(a,l):R&&R.isColor&&(f(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=_(v);R&&(R.isCubeTexture||R.mapping===Hs)?(u===void 0&&(u=new te(new rt(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:jo(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),oo.copy(v.backgroundRotation),oo.x*=-1,oo.y*=-1,oo.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(oo)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==_t,(d!==R||p!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,p=R.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new te(new Yi(2,2),new qi({name:"BackgroundMaterial",uniforms:jo(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(R.colorSpace)!==_t,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||p!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,p=R.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(ls,Kd(n)),i.buffers.color.setClear(ls.r,ls.g,ls.b,v,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:g,addToRenderList:m,dispose:y}}function Bg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=p(null);let r=o,s=!1;function a(M,D,z,G,X){let Z=!1;const q=d(G,z,D);r!==q&&(r=q,c(r.object)),Z=h(M,G,z,X),Z&&_(M,G,z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(M,D,z,G),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,D,z){const G=z.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Z=X[D.id];Z===void 0&&(Z={},X[D.id]=Z);let q=Z[G];return q===void 0&&(q=p(l()),Z[G]=q),q}function p(M){const D=[],z=[],G=[];for(let X=0;X<t;X++)D[X]=0,z[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:G,object:M,attributes:{},index:null}}function h(M,D,z,G){const X=r.attributes,Z=D.attributes;let q=0;const se=z.getAttributes();for(const W in se)if(se[W].location>=0){const oe=X[W];let me=Z[W];if(me===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function _(M,D,z,G){const X={},Z=D.attributes;let q=0;const se=z.getAttributes();for(const W in se)if(se[W].location>=0){let oe=Z[W];oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),X[W]=me,q++}r.attributes=X,r.attributesNum=q,r.index=G}function g(){const M=r.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const z=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;z[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),X[M]!==D&&(n.vertexAttribDivisor(M,D),X[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let z=0,G=D.length;z<G;z++)D[z]!==M[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function b(M,D,z,G,X,Z,q){q===!0?n.vertexAttribIPointer(M,D,z,X,Z):n.vertexAttribPointer(M,D,z,G,X,Z)}function v(M,D,z,G){g();const X=G.attributes,Z=z.getAttributes(),q=D.defaultAttributeValues;for(const se in Z){const W=Z[se];if(W.location>=0){let F=X[se];if(F===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const oe=F.normalized,me=F.itemSize,Xe=e.get(F);if(Xe===void 0)continue;const ht=Xe.buffer,Tt=Xe.type,ft=Xe.bytesPerElement,J=Tt===n.INT||Tt===n.UNSIGNED_INT||F.gpuType===Kc;if(F.isInterleavedBufferAttribute){const ie=F.data,be=ie.stride,Ve=F.offset;if(ie.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)f(W.location+Ne,ie.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Ne=0;Ne<W.locationSize;Ne++)b(W.location+Ne,me/W.locationSize,Tt,oe,be*ft,(Ve+me/W.locationSize*Ne)*ft,J)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)f(W.location+ie,F.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ie=0;ie<W.locationSize;ie++)b(W.location+ie,me/W.locationSize,Tt,oe,me*ft,me/W.locationSize*ie*ft,J)}}else if(q!==void 0){const oe=q[se];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}y()}function R(){I();for(const M in i){const D=i[M];for(const z in D){const G=D[z];for(const X in G)u(G[X].object),delete G[X];delete D[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const z in D){const G=D[z];for(const X in G)u(G[X].object),delete G[X];delete D[z]}delete i[M.id]}function T(M){for(const D in i){const z=i[D];if(z[M.id]===void 0)continue;const G=z[M.id];for(const X in G)u(G[X].object),delete G[X];delete z[M.id]}}function I(){S(),s=!0,r!==o&&(r=o,c(r.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function kg(n,e,t){let i;function o(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let _=0;_<d;_++)h+=u[_];t.update(h,i,1)}function l(c,u,d,p){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)s(c[_],u[_],p[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*p[g];t.update(_,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hg(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(T){return!(T!==$n&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===Or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==di&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yi&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Gg(n){const e=this;let t=null,i=0,o=!1,r=!1;const s=new so,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const h=d.length!==0||p||i!==0||o;return o=p,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,h){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!o||_===null||_.length===0||r&&!m)r?u(null):c();else{const y=r?0:i,b=y*4;let v=f.clippingState||null;l.value=v,v=u(_,p,b,h);for(let R=0;R!==b;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,h,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const f=h+g*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=h;b!==g;++b,v+=4)s.copy(d[b]).applyMatrix4(y,a),s.normal.toArray(m,v),m[v+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Vg(n){let e=new WeakMap;function t(s,a){return a===oc?s.mapping=$o:a===rc&&(s.mapping=Ko),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===oc||a===rc)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new kp(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",o),t(c.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ko=4,Tu=[.125,.215,.35,.446,.526,.582],uo=20,Ca=new nh,Au=new tt;let Pa=null,La=0,Da=0,Ia=!1;const ao=(1+Math.sqrt(5))/2,No=1/ao,Ru=[new L(-ao,No,0),new L(ao,No,0),new L(-No,0,ao),new L(No,0,ao),new L(0,ao,-No),new L(0,ao,No),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Wg=new L;class Cu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,r={}){const{size:s=256,position:a=Wg}=r;Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ia,e.scissorTest=!1,us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$o||e.mapping===Ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Or,format:$n,colorSpace:Zo,depthBuffer:!1},o=Pu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(r)),this._blurMaterial=qg(r,e,t)}return o}_compileMaterial(e){const t=new te(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,o,r){const l=new Fn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,h=d.toneMapping;d.getClearColor(Au),d.toneMapping=Gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const g=new Ft({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new te(new rt,g);let f=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,f=!0):(g.color.copy(Au),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const R=this._cubeSize;us(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=p,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===$o||e.mapping===Ko;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;us(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Ca)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ru[(o-r-1)%Ru.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new te(this._lodPlanes[o],c),p=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*uo-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):uo;m>uo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${uo}`);const f=[];let y=0;for(let T=0;T<uo;++T){const I=T/g,S=Math.exp(-I*I/2);f.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-ko?o-b+ko:0),w=4*(this._cubeSize-v);us(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Ca)}}function Xg(n){const e=[],t=[],i=[];let o=n;const r=n-ko+1+Tu.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);t.push(a);let l=1/a;s>n-ko?l=Tu[s-n+ko-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,_=6,g=3,m=2,f=1,y=new Float32Array(g*_*h),b=new Float32Array(m*_*h),v=new Float32Array(f*_*h);for(let w=0;w<h;w++){const T=w%3*2/3-1,I=w>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(S,g*_*w),b.set(p,m*_*w);const M=[w,w,w,w,w,w];v.set(M,f*_*w)}const R=new tn;R.setAttribute("position",new jn(y,g)),R.setAttribute("uv",new jn(b,m)),R.setAttribute("faceIndex",new jn(v,f)),e.push(R),o>ko&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pu(n,e,t){const i=new go(n,e,t);return i.texture.mapping=Hs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function us(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function qg(n,e,t){const i=new Float32Array(uo),o=new L(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Lu(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Du(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function Yg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===oc||l===rc,u=l===$o||l===Ko;if(c||u){let d=e.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Cu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&o(h)?(t===null&&(t=new Cu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function $g(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Kg(n,e,t,i){const o={},r=new WeakMap;function s(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",s),delete o[p.id];const h=r.get(p);h&&(e.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return o[p.id]===!0||(p.addEventListener("dispose",s),o[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const h in p)e.update(p[h],n.ARRAY_BUFFER)}function c(d){const p=[],h=d.index,_=d.attributes.position;let g=0;if(h!==null){const y=h.array;g=h.version;for(let b=0,v=y.length;b<v;b+=3){const R=y[b+0],w=y[b+1],T=y[b+2];p.push(R,w,w,T,T,R)}}else if(_!==void 0){const y=_.array;g=_.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const R=b+0,w=b+1,T=b+2;p.push(R,w,w,T,T,R)}}else return;const m=new(Wd(p)?$d:Yd)(p,1);m.version=g;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){const p=r.get(d);if(p){const h=d.index;h!==null&&p.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Zg(n,e,t){let i;function o(p){i=p}let r,s;function a(p){r=p.type,s=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*s),t.update(h,i,1)}function c(p,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,p*s,_),t.update(h,i,_))}function u(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,_);let m=0;for(let f=0;f<_;f++)m+=h[f];t.update(m,i,1)}function d(p,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/s,h[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,g,0,_);let f=0;for(let y=0;y<_;y++)f+=h[y]*g[y];t.update(f,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function jg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Jg(n,e,t){const i=new WeakMap,o=new kt;function r(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==d){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*R*4*d),T=new Xd(w,v,R,d);T.type=yi,T.needsUpdate=!0;const I=b*4;for(let M=0;M<d;M++){const D=m[M],z=f[M],G=y[M],X=v*R*4*M;for(let Z=0;Z<D.count;Z++){const q=Z*I;h===!0&&(o.fromBufferAttribute(D,Z),w[X+q+0]=o.x,w[X+q+1]=o.y,w[X+q+2]=o.z,w[X+q+3]=0),_===!0&&(o.fromBufferAttribute(z,Z),w[X+q+4]=o.x,w[X+q+5]=o.y,w[X+q+6]=o.z,w[X+q+7]=0),g===!0&&(o.fromBufferAttribute(G,Z),w[X+q+8]=o.x,w[X+q+9]=o.y,w[X+q+10]=o.z,w[X+q+11]=G.itemSize===4?o.w:1)}}p={count:d,texture:T,size:new nt(v,R)},i.set(a,p),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Qg(n,e,t,i){let o=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;o.get(p)!==c&&(p.update(),o.set(p,c))}return d}function s(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}const rh=new mn,Iu=new Qd(1,1),sh=new Xd,ah=new Ep,ch=new jd,Uu=[],Nu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),zu=new Float32Array(4);function or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let r=Uu[o];if(r===void 0&&(r=new Float32Array(o),Uu[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qs(n,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function o_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;zu.set(i),n.uniformMatrix2fv(this.addr,!1,zu),$t(t,i)}}function r_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Ou.set(i),n.uniformMatrix3fv(this.addr,!1,Ou),$t(t,i)}}function s_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Fu.set(i),n.uniformMatrix4fv(this.addr,!1,Fu),$t(t,i)}}function a_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function u_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function d_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function m_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(Iu.compareFunction=Vd,r=Iu):r=rh,t.setTexture2D(e||r,o)}function g_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||ah,o)}function __(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||ch,o)}function x_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||sh,o)}function v_(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return o_;case 35675:return r_;case 35676:return s_;case 5124:case 35670:return a_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return h_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}function M_(n,e){n.uniform1fv(this.addr,e)}function y_(n,e){const t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function S_(n,e){const t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function E_(n,e){const t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function b_(n,e){const t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w_(n,e){const t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T_(n,e){const t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A_(n,e){n.uniform1iv(this.addr,e)}function R_(n,e){n.uniform2iv(this.addr,e)}function C_(n,e){n.uniform3iv(this.addr,e)}function P_(n,e){n.uniform4iv(this.addr,e)}function L_(n,e){n.uniform1uiv(this.addr,e)}function D_(n,e){n.uniform2uiv(this.addr,e)}function I_(n,e){n.uniform3uiv(this.addr,e)}function U_(n,e){n.uniform4uiv(this.addr,e)}function N_(n,e,t){const i=this.cache,o=e.length,r=qs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||rh,r[s])}function F_(n,e,t){const i=this.cache,o=e.length,r=qs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||ah,r[s])}function O_(n,e,t){const i=this.cache,o=e.length,r=qs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||ch,r[s])}function z_(n,e,t){const i=this.cache,o=e.length,r=qs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||sh,r[s])}function B_(n){switch(n){case 5126:return M_;case 35664:return y_;case 35665:return S_;case 35666:return E_;case 35674:return b_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return I_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}class k_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}}class H_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(e,t[a.id],i)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Bu(n,e){n.seq.push(e),n.map[e.id]=e}function V_(n,e,t){const i=n.name,o=i.length;for(Ua.lastIndex=0;;){const r=Ua.exec(i),s=Ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===o){Bu(t,c===void 0?new k_(a,n,e):new H_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new G_(a),Bu(t,d)),t=d}}}class Ms{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);V_(r,s,this)}}setValue(e,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,r=e.length;o!==r;++o){const s=e[o];s.id in t&&i.push(s)}return i}}function ku(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const W_=37297;let X_=0;function q_(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const Hu=new Ze;function Y_(n){ut._getMatrix(Hu,ut.workingColorSpace,n);const e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ts:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+q_(n.getShaderSource(e),a)}else return r}function $_(n,e){const t=Y_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K_(n,e){let t;switch(e){case Ff:t="Linear";break;case Of:t="Reinhard";break;case zf:t="Cineon";break;case Bf:t="ACESFilmic";break;case Hf:t="AgX";break;case Gf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ds=new L;function Z_(){ut.getLuminanceCoefficients(ds);const n=ds.x.toFixed(4),e=ds.y.toFixed(4),t=ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function J_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(e,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function vr(n){return n!==""}function Vu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(ex,nx)}const tx=new Map;function nx(n,e){let t=Qe[e];if(t===void 0){const i=tx.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oc(t)}const ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(n){return n.replace(ix,ox)}function ox(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ld?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function sx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $o:case Ko:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ko&&(e="ENVMAP_MODE_REFRACTION"),e}function cx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dd:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function lx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ux(n,e,t,i){const o=n.getContext(),r=t.defines;let s=t.vertexShader,a=t.fragmentShader;const l=rx(t),c=sx(t),u=ax(t),d=cx(t),p=lx(t),h=j_(t),_=J_(r),g=o.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vr).join(`
`),f.length>0&&(f+=`
`)):(m=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),f=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Gi?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),s=Oc(s),s=Vu(s,t),s=Wu(s,t),a=Oc(a),a=Vu(a,t),a=Wu(a,t),s=Xu(s),a=Xu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=y+m+s,v=y+f+a,R=ku(o,o.VERTEX_SHADER,b),w=ku(o,o.FRAGMENT_SHADER,v);o.attachShader(g,R),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function T(D){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(g)||"",G=o.getShaderInfoLog(R)||"",X=o.getShaderInfoLog(w)||"",Z=z.trim(),q=G.trim(),se=X.trim();let W=!0,F=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,R,w);else{const oe=Gu(o,R,"vertex"),me=Gu(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+oe+`
`+me)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||se==="")&&(F=!1);F&&(D.diagnostics={runnable:W,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:se,prefix:f}})}o.deleteShader(R),o.deleteShader(w),I=new Ms(o,g),S=Q_(o,g)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,W_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=w,this}let dx=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fx(e),t.set(e,i)),i}}class fx{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}}function px(n,e,t,i,o,r,s){const a=new il,l=new hx,c=new Set,u=[],d=o.logarithmicDepthBuffer,p=o.vertexTextures;let h=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,z,G){const X=z.fog,Z=G.geometry,q=S.isMeshStandardMaterial?z.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=se&&se.mapping===Hs?se.image.height:null,F=_[S.type];S.precision!==null&&(h=o.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,me=oe!==void 0?oe.length:0;let Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let ht,Tt,ft,J;if(F){const pt=oi[F];ht=pt.vertexShader,Tt=pt.fragmentShader}else ht=S.vertexShader,Tt=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);const ie=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ve=G.isInstancedMesh===!0,Ne=G.isBatchedMesh===!0,at=!!S.map,sn=!!S.matcap,P=!!se,At=!!S.aoMap,$e=!!S.lightMap,ke=!!S.bumpMap,Ae=!!S.normalMap,Rt=!!S.displacementMap,Re=!!S.emissiveMap,Je=!!S.metalnessMap,Zt=!!S.roughnessMap,Ht=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,ne=S.transmission>0,Y=Ht&&!!S.anisotropyMap,Ue=A&&!!S.clearcoatMap,ue=A&&!!S.clearcoatNormalMap,Pe=A&&!!S.clearcoatRoughnessMap,Le=k&&!!S.iridescenceMap,ce=k&&!!S.iridescenceThicknessMap,Me=K&&!!S.sheenColorMap,Be=K&&!!S.sheenRoughnessMap,De=!!S.specularMap,xe=!!S.specularColorMap,Ke=!!S.specularIntensityMap,U=ne&&!!S.transmissionMap,le=ne&&!!S.thicknessMap,pe=!!S.gradientMap,Ee=!!S.alphaMap,re=S.alphaTest>0,Q=!!S.alphaHash,Te=!!S.extensions;let qe=Gi;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=n.toneMapping);const yt={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Tt,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ne,batchingColor:Ne&&G._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&G.instanceColor!==null,instancingMorph:Ve&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Zo,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:sn,envMap:P,envMapMode:P&&se.mapping,envMapCubeUVHeight:W,aoMap:At,lightMap:$e,bumpMap:ke,normalMap:Ae,displacementMap:p&&Rt,emissiveMap:Re,normalMapObjectSpace:Ae&&S.normalMapType===qf,normalMapTangentSpace:Ae&&S.normalMapType===Gd,metalnessMap:Je,roughnessMap:Zt,anisotropy:Ht,anisotropyMap:Y,clearcoat:A,clearcoatMap:Ue,clearcoatNormalMap:ue,clearcoatRoughnessMap:Pe,dispersion:x,iridescence:k,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:Me,sheenRoughnessMap:Be,specularMap:De,specularColorMap:xe,specularIntensityMap:Ke,transmission:ne,transmissionMap:U,thicknessMap:le,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Go&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:Q,combine:S.combine,mapUv:at&&g(S.map.channel),aoMapUv:At&&g(S.aoMap.channel),lightMapUv:$e&&g(S.lightMap.channel),bumpMapUv:ke&&g(S.bumpMap.channel),normalMapUv:Ae&&g(S.normalMap.channel),displacementMapUv:Rt&&g(S.displacementMap.channel),emissiveMapUv:Re&&g(S.emissiveMap.channel),metalnessMapUv:Je&&g(S.metalnessMap.channel),roughnessMapUv:Zt&&g(S.roughnessMap.channel),anisotropyMapUv:Y&&g(S.anisotropyMap.channel),clearcoatMapUv:Ue&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(S.sheenRoughnessMap.channel),specularMapUv:De&&g(S.specularMap.channel),specularColorMapUv:xe&&g(S.specularColorMap.channel),specularIntensityMapUv:Ke&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:le&&g(S.thicknessMap.channel),alphaMapUv:Ee&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ae||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(at||Ee),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=_[S.type];let D;if(M){const z=oi[M];D=Fp.clone(z.uniforms)}else D=S.uniforms;return D}function R(S,M){let D;for(let z=0,G=u.length;z<G;z++){const X=u[z];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new ux(n,M,S,r),u.push(D)),D}function w(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:I}}function mx(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,l){n.get(s)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function gx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){const n=[];let e=0;const t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(d,p,h,_,g,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:h,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=h,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=g,f.group=m),e++,f}function a(d,p,h,_,g,m){const f=s(d,p,h,_,g,m);h.transmission>0?i.push(f):h.transparent===!0?o.push(f):t.push(f)}function l(d,p,h,_,g,m){const f=s(d,p,h,_,g,m);h.transmission>0?i.unshift(f):h.transparent===!0?o.unshift(f):t.unshift(f)}function c(d,p){t.length>1&&t.sort(d||gx),i.length>1&&i.sort(p||Yu),o.length>1&&o.sort(p||Yu)}function u(){for(let d=e,p=n.length;d<p;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:l,finish:u,sort:c}}function _x(){let n=new WeakMap;function e(i,o){const r=n.get(i);let s;return r===void 0?(s=new $u,n.set(i,[s])):o>=r.length?(s=new $u,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function xx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function vx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Mx=0;function yx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sx(n){const e=new xx,t=vx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const o=new L,r=new Nt,s=new Nt;function a(c){let u=0,d=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,_=0,g=0,m=0,f=0,y=0,b=0,v=0,R=0,w=0,T=0;c.sort(yx);for(let S=0,M=c.length;S<M;S++){const D=c[S],z=D.color,G=D.intensity,X=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=z.r*G,d+=z.g*G,p+=z.b*G;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],G);T++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const se=D.shadow,W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=D.shadow.matrix,y++}i.directional[h]=q,h++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(z).multiplyScalar(G),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[g]=q;const se=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,se.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[g]=se.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=Z,v++}g++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(z).multiplyScalar(G),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=q,m++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const se=D.shadow,W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=q,_++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(G),q.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[f]=q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==h||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,I.directionalLength=h,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=T,i.version=Mx++)}function l(c,u){let d=0,p=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const b=c[f];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(b.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(b.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Ku(n){const e=new Sx(n),t=[],i=[];function o(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:s}}function Ex(n){let e=new WeakMap;function t(o,r=0){const s=e.get(o);let a;return s===void 0?(a=new Ku(n),e.set(o,[a])):r>=s.length?(a=new Ku(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function Tx(n,e,t){let i=new rl;const o=new nt,r=new nt,s=new kt,a=new $p({depthPacking:Xf}),l=new Kp,c={},u=t.maxTextureSize,d={[Xi]:En,[En]:Xi,[ln]:ln},p=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const _=new tn;_.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new te(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let f=this.type;this.render=function(w,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Hi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const G=f!==Mi&&this.type===Mi,X=f===Mi&&this.type!==Mi;for(let Z=0,q=w.length;Z<q;Z++){const se=w[Z],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),r.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/F.x),o.x=r.x*F.x,W.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/F.y),o.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||G===!0||X===!0){const me=this.type!==Mi?{minFilter:Zn,magFilter:Zn}:{};W.map!==null&&W.map.dispose(),W.map=new go(o.x,o.y,me),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const oe=W.getViewportCount();for(let me=0;me<oe;me++){const Xe=W.getViewport(me);s.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),z.viewport(s),W.updateMatrices(se,me),i=W.getFrustum(),v(T,I,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===Mi&&y(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,D)};function y(w,T){const I=e.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new go(o.x,o.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,I,p,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,I,h,g,null)}function b(w,T,I,S){let M=null;const D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const z=M.uuid,G=T.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let Z=X[G];Z===void 0&&(Z=M.clone(),X[G]=Z,T.addEventListener("dispose",R)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,S===Mi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=I}return M}function v(w,T,I,S,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const G=e.update(w),X=w.material;if(Array.isArray(X)){const Z=G.groups;for(let q=0,se=Z.length;q<se;q++){const W=Z[q],F=X[W.materialIndex];if(F&&F.visible){const oe=b(w,F,S,M);w.onBeforeShadow(n,w,T,I,G,oe,W),n.renderBufferDirect(I,null,G,oe,w,W),w.onAfterShadow(n,w,T,I,G,oe,W)}}}else if(X.visible){const Z=b(w,X,S,M);w.onBeforeShadow(n,w,T,I,G,Z,null),n.renderBufferDirect(I,null,G,Z,w,null),w.onAfterShadow(n,w,T,I,G,Z,null)}}const z=w.children;for(let G=0,X=z.length;G<X;G++)v(z[G],T,I,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Ax={[ja]:Ja,[Qa]:nc,[ec]:ic,[Yo]:tc,[Ja]:ja,[nc]:Qa,[ic]:ec,[tc]:Yo};function Rx(n,e){function t(){let U=!1;const le=new kt;let pe=null;const Ee=new kt(0,0,0,0);return{setMask:function(re){pe!==re&&!U&&(n.colorMask(re,re,re,re),pe=re)},setLocked:function(re){U=re},setClear:function(re,Q,Te,qe,yt){yt===!0&&(re*=qe,Q*=qe,Te*=qe),le.set(re,Q,Te,qe),Ee.equals(le)===!1&&(n.clearColor(re,Q,Te,qe),Ee.copy(le))},reset:function(){U=!1,pe=null,Ee.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,pe=null,Ee=null,re=null;return{setReversed:function(Q){if(le!==Q){const Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=Q;const qe=re;re=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(Q){Q?ie(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Q){pe!==Q&&!U&&(n.depthMask(Q),pe=Q)},setFunc:function(Q){if(le&&(Q=Ax[Q]),Ee!==Q){switch(Q){case ja:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case Yo:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Q}},setLocked:function(Q){U=Q},setClear:function(Q){re!==Q&&(le&&(Q=1-Q),n.clearDepth(Q),re=Q)},reset:function(){U=!1,pe=null,Ee=null,re=null,le=!1}}}function o(){let U=!1,le=null,pe=null,Ee=null,re=null,Q=null,Te=null,qe=null,yt=null;return{setTest:function(pt){U||(pt?ie(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(pt){le!==pt&&!U&&(n.stencilMask(pt),le=pt)},setFunc:function(pt,pi,ii){(pe!==pt||Ee!==pi||re!==ii)&&(n.stencilFunc(pt,pi,ii),pe=pt,Ee=pi,re=ii)},setOp:function(pt,pi,ii){(Q!==pt||Te!==pi||qe!==ii)&&(n.stencilOp(pt,pi,ii),Q=pt,Te=pi,qe=ii)},setLocked:function(pt){U=pt},setClear:function(pt){yt!==pt&&(n.clearStencil(pt),yt=pt)},reset:function(){U=!1,le=null,pe=null,Ee=null,re=null,Q=null,Te=null,qe=null,yt=null}}}const r=new t,s=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},d={},p=new WeakMap,h=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,R=null,w=null,T=new tt(0,0,0),I=0,S=!1,M=null,D=null,z=null,G=null,X=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,se=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=se>=2);let F=null,oe={};const me=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ht=new kt().fromArray(me),Tt=new kt().fromArray(Xe);function ft(U,le,pe,Ee){const re=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<pe;Te++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Q}const J={};J[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),s.setFunc(Yo),ke(!1),Ae(ql),ie(n.CULL_FACE),At(Hi);function ie(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function be(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ve(U,le){return d[U]!==le?(n.bindFramebuffer(U,le),d[U]=le,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ne(U,le){let pe=h,Ee=!1;if(U){pe=p.get(le),pe===void 0&&(pe=[],p.set(le,pe));const re=U.textures;if(pe.length!==re.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Te=re.length;Q<Te;Q++)pe[Q]=n.COLOR_ATTACHMENT0+Q;pe.length=re.length,Ee=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(pe)}function at(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const sn={[lo]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};sn[vf]=n.MIN,sn[Mf]=n.MAX;const P={[yf]:n.ZERO,[Sf]:n.ONE,[Ef]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[wf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[Tf]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[Lf]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[If]:n.ONE_MINUS_CONSTANT_ALPHA};function At(U,le,pe,Ee,re,Q,Te,qe,yt,pt){if(U===Hi){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),U!==gf){if(U!==m||pt!==S){if((f!==lo||v!==lo)&&(n.blendEquation(n.FUNC_ADD),f=lo,v=lo),pt)switch(U){case Go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFunc(n.ONE,n.ONE);break;case $l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,R=null,w=null,T.set(0,0,0),I=0,m=U,S=pt}return}re=re||le,Q=Q||pe,Te=Te||Ee,(le!==f||re!==v)&&(n.blendEquationSeparate(sn[le],sn[re]),f=le,v=re),(pe!==y||Ee!==b||Q!==R||Te!==w)&&(n.blendFuncSeparate(P[pe],P[Ee],P[Q],P[Te]),y=pe,b=Ee,R=Q,w=Te),(qe.equals(T)===!1||yt!==I)&&(n.blendColor(qe.r,qe.g,qe.b,yt),T.copy(qe),I=yt),m=U,S=!1}function $e(U,le){U.side===ln?be(n.CULL_FACE):ie(n.CULL_FACE);let pe=U.side===En;le&&(pe=!pe),ke(pe),U.blending===Go&&U.transparent===!1?At(Hi):At(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Ae(U){U!==pf?(ie(n.CULL_FACE),U!==D&&(U===ql?n.cullFace(n.BACK):U===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),D=U}function Rt(U){U!==z&&(q&&n.lineWidth(U),z=U)}function Re(U,le,pe){U?(ie(n.POLYGON_OFFSET_FILL),(G!==le||X!==pe)&&(n.polygonOffset(le,pe),G=le,X=pe)):be(n.POLYGON_OFFSET_FILL)}function Je(U){U?ie(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Zt(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function Ht(U,le,pe){pe===void 0&&(F===null?pe=n.TEXTURE0+Z-1:pe=F);let Ee=oe[pe];Ee===void 0&&(Ee={type:void 0,texture:void 0},oe[pe]=Ee),(Ee.type!==U||Ee.texture!==le)&&(F!==pe&&(n.activeTexture(pe),F=pe),n.bindTexture(U,le||J[U]),Ee.type=U,Ee.texture=le)}function A(){const U=oe[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(U){ht.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function Be(U){Tt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function De(U,le){let pe=c.get(le);pe===void 0&&(pe=new WeakMap,c.set(le,pe));let Ee=pe.get(U);Ee===void 0&&(Ee=n.getUniformBlockIndex(le,U.name),pe.set(U,Ee))}function xe(U,le){const Ee=c.get(le).get(U);l.get(le)!==Ee&&(n.uniformBlockBinding(le,Ee,U.__bindingPointIndex),l.set(le,Ee))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,oe={},d={},p=new WeakMap,h=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,R=null,w=null,T=new tt(0,0,0),I=0,S=!1,M=null,D=null,z=null,G=null,X=null,ht.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ie,disable:be,bindFramebuffer:Ve,drawBuffers:Ne,useProgram:at,setBlending:At,setMaterial:$e,setFlipSided:ke,setCullFace:Ae,setLineWidth:Rt,setPolygonOffset:Re,setScissorTest:Je,activeTexture:Zt,bindTexture:Ht,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Le,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:ue,texStorage3D:Pe,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ue,scissor:Me,viewport:Be,reset:Ke}}function Cx(n,e,t,i,o,r,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap;let d;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return h?new OffscreenCanvas(A,x):Rs("canvas")}function g(A,x,k){let K=1;const ne=Ht(A);if((ne.width>k||ne.height>k)&&(K=k/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(K*ne.width),Ue=Math.floor(K*ne.height);d===void 0&&(d=_(Y,Ue));const ue=x?_(Y,Ue):d;return ue.width=Y,ue.height=Ue,ue.getContext("2d").drawImage(A,0,0,Y,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Ue+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,K,ne=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),x===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const Ue=ne?Ts:ut.getTransfer(K);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Ue===_t?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(A,x){let k;return A?x===null||x===mo||x===Rr?k=n.DEPTH24_STENCIL8:x===yi?k=n.DEPTH32F_STENCIL8:x===Ar&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mo||x===Rr?k=n.DEPTH_COMPONENT24:x===yi?k=n.DEPTH_COMPONENT32F:x===Ar&&(k=n.DEPTH_COMPONENT16),k}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zn&&A.minFilter!==si?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&u.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),M(x)}function I(A){const x=i.get(A);if(x.__webglInit===void 0)return;const k=A.source,K=p.get(k);if(K){const ne=K[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(K).length===0&&p.delete(k)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const k=A.source,K=p.get(k);delete K[x.__cacheKey],s.memory.textures--}function M(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ne=0;ne<x.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,ne=k.length;K<ne;K++){const Y=i.get(k[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),s.memory.textures--),i.remove(k[K])}i.remove(A)}let D=0;function z(){D=0}function G(){const A=D;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),D+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){const k=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function q(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function se(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(A,x){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ie(k,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[sc]:n.REPEAT,[fo]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},oe={[Zn]:n.NEAREST,[Vf]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[oa]:n.LINEAR_MIPMAP_NEAREST,[po]:n.LINEAR_MIPMAP_LINEAR},me={[Yf]:n.NEVER,[Qf]:n.ALWAYS,[$f]:n.LESS,[Vd]:n.LEQUAL,[Kf]:n.EQUAL,[Jf]:n.GEQUAL,[Zf]:n.GREATER,[jf]:n.NOTEQUAL};function Xe(A,x){if(x.type===yi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===si||x.magFilter===oa||x.magFilter===Vr||x.magFilter===po||x.minFilter===si||x.minFilter===oa||x.minFilter===Vr||x.minFilter===po)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,F[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Zn||x.minFilter!==Vr&&x.minFilter!==po||x.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ht(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let ne=p.get(K);ne===void 0&&(ne={},p.set(K,ne));const Y=X(x);if(Y!==A.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),ne[Y].usedTimes++;const Ue=ne[A.__cacheKey];Ue!==void 0&&(ne[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(x)),A.__cacheKey=Y,A.__webglTexture=ne[Y].texture}return k}function Tt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function ft(A,x,k,K){const Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,K,x.data);else{Y.sort((ce,Me)=>ce.start-Me.start);let Ue=0;for(let ce=1;ce<Y.length;ce++){const Me=Y[Ue],Be=Y[ce],De=Me.start+Me.count,xe=Tt(Be.start,x.width,4),Ke=Tt(Me.start,x.width,4);Be.start<=De+1&&xe===Ke&&Tt(Be.start+Be.count-1,x.width,4)===xe?Me.count=Math.max(Me.count,Be.start+Be.count-Me.start):(++Ue,Y[Ue]=Be)}Y.length=Ue+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ce=0,Me=Y.length;ce<Me;ce++){const Be=Y[ce],De=Math.floor(Be.start/4),xe=Math.ceil(Be.count/4),Ke=De%x.width,U=Math.floor(De/x.width),le=xe,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ke,U,le,pe,k,K,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function J(A,x,k){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const ne=ht(A,x),Y=x.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+k);const Ue=i.get(Y);if(Y.version!==Ue.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);const ue=ut.getPrimaries(ut.workingColorSpace),Pe=x.colorSpace===zi?null:ut.getPrimaries(x.colorSpace),Le=x.colorSpace===zi||ue===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=g(x.image,!1,o.maxTextureSize);ce=Zt(x,ce);const Me=r.convert(x.format,x.colorSpace),Be=r.convert(x.type);let De=b(x.internalFormat,Me,Be,x.colorSpace,x.isVideoTexture);Xe(K,x);let xe;const Ke=x.mipmaps,U=x.isVideoTexture!==!0,le=Ue.__version===void 0||ne===!0,pe=Y.dataReady,Ee=R(x,ce);if(x.isDepthTexture)De=v(x.format===Pr,x.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,Be,null));else if(x.isDataTexture)if(Ke.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Ke[0].width,Ke[0].height);for(let re=0,Q=Ke.length;re<Q;re++)xe=Ke[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,Be,xe.data):t.texImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,Me,Be,xe.data);x.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height),pe&&ft(x,ce,Me,Be)):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,Be,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,Ke[0].width,Ke[0].height,ce.depth);for(let re=0,Q=Ke.length;re<Q;re++)if(xe=Ke[re],x.format!==$n)if(Me!==null)if(U){if(pe)if(x.layerUpdates.size>0){const Te=wu(xe.width,xe.height,x.format,x.type);for(const qe of x.layerUpdates){const yt=xe.data.subarray(qe*Te/xe.data.BYTES_PER_ELEMENT,(qe+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,qe,xe.width,xe.height,1,Me,yt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ce.depth,Me,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,De,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ce.depth,Me,Be,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,De,xe.width,xe.height,ce.depth,0,Me,Be,xe.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Ke[0].width,Ke[0].height);for(let re=0,Q=Ke.length;re<Q;re++)xe=Ke[re],x.format!==$n?Me!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,Be,xe.data):t.texImage2D(n.TEXTURE_2D,re,De,xe.width,xe.height,0,Me,Be,xe.data)}else if(x.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,ce.width,ce.height,ce.depth),pe)if(x.layerUpdates.size>0){const re=wu(ce.width,ce.height,x.format,x.type);for(const Q of x.layerUpdates){const Te=ce.data.subarray(Q*re/ce.data.BYTES_PER_ELEMENT,(Q+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ce.width,ce.height,1,Me,Be,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,Be,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,Me,Be,ce.data);else if(x.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,Ee,De,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,Be,ce.data)):t.texImage3D(n.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,Me,Be,ce.data);else if(x.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height);else{let re=ce.width,Q=ce.height;for(let Te=0;Te<Ee;Te++)t.texImage2D(n.TEXTURE_2D,Te,De,re,Q,0,Me,Be,null),re>>=1,Q>>=1}}else if(Ke.length>0){if(U&&le){const re=Ht(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}for(let re=0,Q=Ke.length;re<Q;re++)xe=Ke[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Me,Be,xe):t.texImage2D(n.TEXTURE_2D,re,De,Me,Be,xe);x.generateMipmaps=!1}else if(U){if(le){const re=Ht(ce);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Be,ce)}else t.texImage2D(n.TEXTURE_2D,0,De,Me,Be,ce);m(x)&&f(K),Ue.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,k){if(x.image.length!==6)return;const K=ht(A,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const Y=i.get(ne);if(ne.version!==Y.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Ue=ut.getPrimaries(ut.workingColorSpace),ue=x.colorSpace===zi?null:ut.getPrimaries(x.colorSpace),Pe=x.colorSpace===zi||Ue===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Le&&!ce?Me[Q]=g(x.image[Q],!0,o.maxCubemapSize):Me[Q]=ce?x.image[Q].image:x.image[Q],Me[Q]=Zt(x,Me[Q]);const Be=Me[0],De=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),Ke=b(x.internalFormat,De,xe,x.colorSpace),U=x.isVideoTexture!==!0,le=Y.__version===void 0||K===!0,pe=ne.dataReady;let Ee=R(x,Be);Xe(n.TEXTURE_CUBE_MAP,x);let re;if(Le){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ke,Be.width,Be.height);for(let Q=0;Q<6;Q++){re=Me[Q].mipmaps;for(let Te=0;Te<re.length;Te++){const qe=re[Te];x.format!==$n?De!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,qe.width,qe.height,De,xe,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ke,qe.width,qe.height,0,De,xe,qe.data)}}}else{if(re=x.mipmaps,U&&le){re.length>0&&Ee++;const Q=Ht(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ce){U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,De,xe,Me[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,Me[Q].width,Me[Q].height,0,De,xe,Me[Q].data);for(let Te=0;Te<re.length;Te++){const yt=re[Te].image[Q].image;U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,yt.width,yt.height,De,xe,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ke,yt.width,yt.height,0,De,xe,yt.data)}}else{U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,xe,Me[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,De,xe,Me[Q]);for(let Te=0;Te<re.length;Te++){const qe=re[Te];U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,De,xe,qe.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ke,De,xe,qe.image[Q])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),Y.__version=ne.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,k,K,ne,Y){const Ue=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),Pe=b(k.internalFormat,Ue,ue,k.colorSpace),Le=i.get(x),ce=i.get(k);if(ce.__renderTarget=x,!Le.__hasExternalTextures){const Me=Math.max(1,x.width>>Y),Be=Math.max(1,x.height>>Y);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Pe,Me,Be,x.depth,0,Ue,ue,null):t.texImage2D(ne,Y,Pe,Me,Be,0,Ue,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,ce.__webglTexture,0,Rt(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,ce.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,ne=K&&K.isDepthTexture?K.type:null,Y=v(x.stencilBuffer,ne),Ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Rt(x);Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Y,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,A)}else{const K=x.textures;for(let ne=0;ne<K.length;ne++){const Y=K[ne],Ue=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Pe=b(Y.internalFormat,Ue,ue,Y.colorSpace),Le=Rt(x);k&&Re(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,x.width,x.height):Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const ne=K.__webglTexture,Y=Rt(x);if(x.depthTexture.format===Cr)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(x.depthTexture.format===Pr)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function at(A){const x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Ne(x.__webglFramebuffer[0],A):Ne(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[K],A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(A,x,k){const K=i.get(A);x!==void 0&&be(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&at(A)}function P(A){const x=A.texture,k=i.get(A),K=i.get(x);A.addEventListener("dispose",T);const ne=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Ue=ne.length>1;if(Ue||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,s.memory.textures++),Y){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Pe=0;Pe<x.mipmaps.length;Pe++)k.__webglFramebuffer[ue][Pe]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ue=0,Pe=ne.length;ue<Pe;ue++){const Le=i.get(ne[ue]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&Re(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const Pe=ne[ue];k.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const Le=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),Me=b(Pe.internalFormat,Le,ce,Pe.colorSpace,A.isXRRenderTarget===!0),Be=Rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0)for(let Pe=0;Pe<x.mipmaps.length;Pe++)be(k.__webglFramebuffer[ue][Pe],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe);else be(k.__webglFramebuffer[ue],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(x)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ue=0,Pe=ne.length;ue<Pe;ue++){const Le=ne[ue],ce=i.get(Le);let Me=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Me=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),Xe(Me,Le),be(k.__webglFramebuffer,A,Le,n.COLOR_ATTACHMENT0+ue,Me,0),m(Le)&&f(Me)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Xe(ue,x),x.mipmaps&&x.mipmaps.length>0)for(let Pe=0;Pe<x.mipmaps.length;Pe++)be(k.__webglFramebuffer[Pe],A,x,n.COLOR_ATTACHMENT0,ue,Pe);else be(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,ue,0);m(x)&&f(ue),t.unbindTexture()}A.depthBuffer&&at(A)}function At(A){const x=A.textures;for(let k=0,K=x.length;k<K;k++){const ne=x[k];if(m(ne)){const Y=y(A),Ue=i.get(ne).__webglTexture;t.bindTexture(Y,Ue),f(Y),t.unbindTexture()}}}const $e=[],ke=[];function Ae(A){if(A.samples>0){if(Re(A)===!1){const x=A.textures,k=A.width,K=A.height;let ne=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(A),ue=x.length>1;if(ue)for(let Le=0;Le<x.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Pe=A.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<x.length;Le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(x[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,ne,n.NEAREST),l===!0&&($e.length=0,ke.length=0,$e.push(n.COLOR_ATTACHMENT0+Le),A.depthBuffer&&A.resolveDepthBuffer===!1&&($e.push(Y),ke.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Le=0;Le<x.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(x[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Rt(A){return Math.min(o.maxSamples,A.samples)}function Re(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Je(A){const x=s.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Zt(A,x){const k=A.colorSpace,K=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Zo&&k!==zi&&(ut.getTransfer(k)===_t?(K!==$n||ne!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=sn,this.setupRenderTarget=P,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re}function Px(n,e){function t(i,o=zi){let r;const s=ut.getTransfer(o);if(i===di)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ud)return n.BYTE;if(i===Nd)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===mo)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Or)return n.HALF_FLOAT;if(i===zd)return n.ALPHA;if(i===Bd)return n.RGB;if(i===$n)return n.RGBA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===kd)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===Hd)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===gs||i===_s||i===xs||i===vs)if(s===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===lc||i===uc||i===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===fc)return s===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mc||i===gc||i===_c||i===xc||i===vc||i===Mc||i===yc||i===Sc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Pc||i===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return s===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Ic||i===Uc||i===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qi({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ux extends Qo{constructor(e,t){super();const i=this;let o=null,r=1,s=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Ix,f={},y=t.getContextAttributes();let b=null,v=null;const R=[],w=[],T=new nt;let I=null;const S=new Fn;S.viewport=new kt;const M=new Fn;M.viewport=new kt;const D=[S,M],z=new e0;let G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=R[J];return ie===void 0&&(ie=new wa,R[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=R[J];return ie===void 0&&(ie=new wa,R[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=R[J];return ie===void 0&&(ie=new wa,R[J]=ie),ie.getHandSpace()};function Z(J){const ie=w.indexOf(J.inputSource);if(ie===-1)return;const be=R[ie];be!==void 0&&(be.update(J.inputSource,J.frame,c||s),be.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",se);for(let J=0;J<R.length;J++){const ie=w[J];ie!==null&&(w[J]=null,R[J].disconnect(ie))}G=null,X=null,m.reset();for(const J in f)delete f[J];e.setRenderTarget(b),h=null,p=null,d=null,o=null,v=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(b=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",q),o.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ve=null,Ne=null;y.depth&&(Ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Pr:Cr,Ve=y.stencil?Rr:mo);const at={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(at),o.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new go(p.textureWidth,p.textureHeight,{format:$n,type:di,depthTexture:new Qd(p.textureWidth,p.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(o,t,be),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new go(h.framebufferWidth,h.framebufferHeight,{format:$n,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await o.requestReferenceSpace(a),ft.setContext(o),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let ie=0;ie<J.removed.length;ie++){const be=J.removed[ie],Ve=w.indexOf(be);Ve>=0&&(w[Ve]=null,R[Ve].disconnect(be))}for(let ie=0;ie<J.added.length;ie++){const be=J.added[ie];let Ve=w.indexOf(be);if(Ve===-1){for(let at=0;at<R.length;at++)if(at>=w.length){w.push(be),Ve=at;break}else if(w[at]===null){w[at]=be,Ve=at;break}if(Ve===-1)break}const Ne=R[Ve];Ne&&Ne.connect(be)}}const W=new L,F=new L;function oe(J,ie,be){W.setFromMatrixPosition(ie.matrixWorld),F.setFromMatrixPosition(be.matrixWorld);const Ve=W.distanceTo(F),Ne=ie.projectionMatrix.elements,at=be.projectionMatrix.elements,sn=Ne[14]/(Ne[10]-1),P=Ne[14]/(Ne[10]+1),At=(Ne[9]+1)/Ne[5],$e=(Ne[9]-1)/Ne[5],ke=(Ne[8]-1)/Ne[0],Ae=(at[8]+1)/at[0],Rt=sn*ke,Re=sn*Ae,Je=Ve/(-ke+Ae),Zt=Je*-ke;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Zt),J.translateZ(Je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ne[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ht=sn+Je,A=P+Je,x=Rt-Zt,k=Re+(Ve-Zt),K=At*P/A*Ht,ne=$e*P/A*Ht;J.projectionMatrix.makePerspective(x,k,K,ne,Ht,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function me(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let ie=J.near,be=J.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(be=m.depthFar)),z.near=M.near=S.near=ie,z.far=M.far=S.far=be,(G!==z.near||X!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,X=z.far),z.layers.mask=J.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const Ve=J.parent,Ne=z.cameras;me(z,Ve);for(let at=0;at<Ne.length;at++)me(Ne[at],Ve);Ne.length===2?oe(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Xe(J,z,Ve)};function Xe(J,ie,be){be===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return f[J]};let ht=null;function Tt(J,ie){if(u=ie.getViewerPose(c||s),_=ie,u!==null){const be=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Ve=!1;be.length!==z.cameras.length&&(z.cameras.length=0,Ve=!0);for(let P=0;P<be.length;P++){const At=be[P];let $e=null;if(h!==null)$e=h.getViewport(At);else{const Ae=d.getViewSubImage(p,At);$e=Ae.viewport,P===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let ke=D[P];ke===void 0&&(ke=new Fn,ke.layers.enable(P),ke.viewport=new kt,D[P]=ke),ke.matrix.fromArray(At.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(At.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set($e.x,$e.y,$e.width,$e.height),P===0&&(z.matrix.copy(ke.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ve===!0&&z.cameras.push(ke)}const Ne=o.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const P=d.getDepthInformation(be[0]);P&&P.isValid&&P.texture&&m.init(P,o.renderState)}if(Ne&&Ne.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let P=0;P<be.length;P++){const At=be[P].camera;if(At){let $e=f[At];$e||($e=new eh,f[At]=$e);const ke=d.getCameraImage(At);$e.sourceTexture=ke}}}}for(let be=0;be<R.length;be++){const Ve=w[be],Ne=R[be];Ve!==null&&Ne!==void 0&&Ne.update(Ve,ie,c||s)}ht&&ht(J,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const ft=new oh;ft.setAnimationLoop(Tt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}}const ro=new Pn,Nx=new Nt;function Fx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Kd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function o(m,f,y,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===En&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===En&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,ro.copy(v),ro.x*=-1,ro.y*=-1,ro.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(ro)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Ox(n,e,t,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const v=b.program;i.uniformBlockBinding(y,v)}function c(y,b){let v=o[y.id];v===void 0&&(_(y),v=u(y),o[y.id]=v,y.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(y,R);const w=e.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function u(y){const b=d();y.__bindingPointIndex=b;const v=n.createBuffer(),R=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const b=o[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,T=v.length;w<T;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=I.length;S<M;S++){const D=I[S];if(h(D,w,S,R)===!0){const z=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let Z=0;Z<G.length;Z++){const q=G[Z],se=g(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+X,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,X),X+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,v,R){const w=y.value,T=b+"_"+v;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const I=R[T];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[T]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function _(y){const b=y.uniforms;let v=0;const R=16;for(let T=0,I=b.length;T<I;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,D=S.length;M<D;M++){const z=S[M],G=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Z=G.length;X<Z;X++){const q=G[X],se=g(q),W=v%R,F=W%se.boundary,oe=W+F;v+=F,oe!==0&&R-oe<se.storage&&(v+=R-oe),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=se.storage}}}const w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function f(){for(const y in o)n.deleteBuffer(o[y]);s=[],o={},r={}}return{bind:l,update:c,dispose:f}}class zx{constructor(e={}){const{canvas:t=gp(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Mn;let w=0,T=0,I=null,S=-1,M=null;const D=new kt,z=new kt;let G=null;const X=new tt(0);let Z=0,q=t.width,se=t.height,W=1,F=null,oe=null;const me=new kt(0,0,q,se),Xe=new kt(0,0,q,se);let ht=!1;const Tt=new rl;let ft=!1,J=!1;const ie=new Nt,be=new L,Ve=new kt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function sn(){return I===null?W:1}let P=i;function At(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$c}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),P===null){const O="webgl2";if(P=At(O,E),P===null)throw At(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $e,ke,Ae,Rt,Re,Je,Zt,Ht,A,x,k,K,ne,Y,Ue,ue,Pe,Le,ce,Me,Be,De,xe,Ke;function U(){$e=new $g(P),$e.init(),De=new Px(P,$e),ke=new Hg(P,$e,e,De),Ae=new Rx(P,$e),ke.reversedDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),Rt=new jg(P),Re=new mx,Je=new Cx(P,$e,Ae,Re,ke,De,Rt),Zt=new Vg(v),Ht=new Yg(v),A=new i0(P),xe=new Bg(P,A),x=new Kg(P,A,Rt,xe),k=new Qg(P,x,A,Rt),ce=new Jg(P,ke,Je),ue=new Gg(Re),K=new px(v,Zt,Ht,$e,ke,xe,ue),ne=new Fx(v,Re),Y=new _x,Ue=new Ex($e),Le=new zg(v,Zt,Ht,Ae,k,h,l),Pe=new Tx(v,k,ke),Ke=new Ox(P,Rt,ke,Ae),Me=new kg(P,$e,Rt),Be=new Zg(P,$e,Rt),Rt.programs=K.programs,v.capabilities=ke,v.extensions=$e,v.properties=Re,v.renderLists=Y,v.shadowMap=Pe,v.state=Ae,v.info=Rt}U();const le=new Ux(v,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=$e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(q,se,!1))},this.getSize=function(E){return E.set(q,se)},this.setSize=function(E,O,H=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,se=O,t.width=Math.floor(E*W),t.height=Math.floor(O*W),H===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(q*W,se*W).floor()},this.setDrawingBufferSize=function(E,O,H){q=E,se=O,W=H,t.width=Math.floor(E*H),t.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,O,H,V){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,O,H,V),Ae.viewport(D.copy(me).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,H,V){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,H,V),Ae.scissor(z.copy(Xe).multiplyScalar(W).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){Ae.setScissorTest(ht=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,H=!0){let V=0;if(E){let B=!1;if(I!==null){const ae=I.texture.format;B=ae===el||ae===Qc||ae===Jc}if(B){const ae=I.texture.type,ve=ae===di||ae===mo||ae===Ar||ae===Rr||ae===Zc||ae===jc,we=Le.getClearColor(),Se=Le.getClearAlpha(),ze=we.r,He=we.g,Fe=we.b;ve?(_[0]=ze,_[1]=He,_[2]=Fe,_[3]=Se,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=ze,g[1]=He,g[2]=Fe,g[3]=Se,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}O&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Le.dispose(),Y.dispose(),Ue.dispose(),Re.dispose(),Zt.dispose(),Ht.dispose(),k.dispose(),xe.dispose(),Ke.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ii),le.removeEventListener("sessionend",kl),Ji.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Rt.autoReset,O=Pe.enabled,H=Pe.autoUpdate,V=Pe.needsUpdate,B=Pe.type;U(),Rt.autoReset=E,Pe.enabled=O,Pe.autoUpdate=H,Pe.needsUpdate=V,Pe.type=B}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const O=E.target;O.removeEventListener("dispose",Q),Te(O)}function Te(E){qe(E),Re.remove(E)}function qe(E){const O=Re.get(E).programs;O!==void 0&&(O.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,V,B,ae){O===null&&(O=Ne);const ve=B.isMesh&&B.matrixWorld.determinant()<0,we=cf(E,O,H,V,B);Ae.setMaterial(V,ve);let Se=H.index,ze=1;if(V.wireframe===!0){if(Se=x.getWireframeAttribute(H),Se===void 0)return;ze=2}const He=H.drawRange,Fe=H.attributes.position;let it=He.start*ze,gt=(He.start+He.count)*ze;ae!==null&&(it=Math.max(it,ae.start*ze),gt=Math.min(gt,(ae.start+ae.count)*ze)),Se!==null?(it=Math.max(it,0),gt=Math.min(gt,Se.count)):Fe!=null&&(it=Math.max(it,0),gt=Math.min(gt,Fe.count));const zt=gt-it;if(zt<0||zt===1/0)return;xe.setup(B,V,we,H,Se);let Et,vt=Me;if(Se!==null&&(Et=A.get(Se),vt=Be,vt.setIndex(Et)),B.isMesh)V.wireframe===!0?(Ae.setLineWidth(V.wireframeLinewidth*sn()),vt.setMode(P.LINES)):vt.setMode(P.TRIANGLES);else if(B.isLine){let Oe=V.linewidth;Oe===void 0&&(Oe=1),Ae.setLineWidth(Oe*sn()),B.isLineSegments?vt.setMode(P.LINES):B.isLineLoop?vt.setMode(P.LINE_LOOP):vt.setMode(P.LINE_STRIP)}else B.isPoints?vt.setMode(P.POINTS):B.isSprite&&vt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Oe=B._multiDrawStarts,It=B._multiDrawCounts,lt=B._multiDrawCount,wn=Se?A.get(Se).bytesPerElement:1,yo=Re.get(V).currentProgram.getUniforms();for(let Tn=0;Tn<lt;Tn++)yo.setValue(P,"_gl_DrawID",Tn),vt.render(Oe[Tn]/wn,It[Tn])}else if(B.isInstancedMesh)vt.renderInstances(it,zt,B.count);else if(H.isInstancedBufferGeometry){const Oe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,It=Math.min(H.instanceCount,Oe);vt.renderInstances(it,zt,It)}else vt.render(it,zt)};function yt(E,O,H){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Gr(E,O,H),E.side=Xi,E.needsUpdate=!0,Gr(E,O,H),E.side=ln):Gr(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),f=Ue.get(H),f.init(O),b.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const V=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ae=B.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){const we=ae[ve];yt(we,H,B),V.add(we)}else yt(ae,H,B),V.add(ae)}),f=b.pop(),V},this.compileAsync=function(E,O,H=null){const V=this.compile(E,O,H);return new Promise(B=>{function ae(){if(V.forEach(function(ve){Re.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){B(E);return}setTimeout(ae,10)}$e.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let pt=null;function pi(E){pt&&pt(E)}function ii(){Ji.stop()}function kl(){Ji.start()}const Ji=new oh;Ji.setAnimationLoop(pi),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){pt=E,le.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},le.addEventListener("sessionstart",ii),le.addEventListener("sessionend",kl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,I),f=Ue.get(E,b.length),f.init(O),b.push(f),ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Tt.setFromProjectionMatrix(ie,ai,O.reversedDepth),J=this.localClippingEnabled,ft=ue.init(this.clippingPlanes,J),m=Y.get(E,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&na(ae,O,-1/0,v.sortObjects)}na(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,oe),at=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,at&&Le.addToRenderList(m,E),this.info.render.frame++,ft===!0&&ue.beginShadows();const H=f.state.shadowsArray;Pe.render(H,E,O),ft===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ae=O.cameras;if(B.length>0)for(let ve=0,we=ae.length;ve<we;ve++){const Se=ae[ve];Gl(V,B,E,Se)}at&&Le.render(E);for(let ve=0,we=ae.length;ve<we;ve++){const Se=ae[ve];Hl(m,E,Se,Se.viewport)}}else B.length>0&&Gl(V,B,E,O),at&&Le.render(E),Hl(m,E,O);I!==null&&T===0&&(Je.updateMultisampleRenderTarget(I),Je.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,O),xe.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],ft===!0&&ue.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function na(E,O,H,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Tt.intersectsSprite(E)){V&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);const ve=k.update(E),we=E.material;we.visible&&m.push(E,ve,we,H,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Tt.intersectsObject(E))){const ve=k.update(E),we=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ve.copy(ve.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const Se=ve.groups;for(let ze=0,He=Se.length;ze<He;ze++){const Fe=Se[ze],it=we[Fe.materialIndex];it&&it.visible&&m.push(E,ve,it,H,Ve.z,Fe)}}else we.visible&&m.push(E,ve,we,H,Ve.z,null)}}const ae=E.children;for(let ve=0,we=ae.length;ve<we;ve++)na(ae[ve],O,H,V)}function Hl(E,O,H,V){const B=E.opaque,ae=E.transmissive,ve=E.transparent;f.setupLightsView(H),ft===!0&&ue.setGlobalState(v.clippingPlanes,H),V&&Ae.viewport(D.copy(V)),B.length>0&&Hr(B,O,H),ae.length>0&&Hr(ae,O,H),ve.length>0&&Hr(ve,O,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Gl(E,O,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new go(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Or:di,minFilter:po,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const ae=f.state.transmissionRenderTarget[V.id],ve=V.viewport||D;ae.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);const we=v.getRenderTarget(),Se=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(ae),v.getClearColor(X),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),at&&Le.render(H);const He=v.toneMapping;v.toneMapping=Gi;const Fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),ft===!0&&ue.setGlobalState(v.clippingPlanes,V),Hr(E,H,V),Je.updateMultisampleRenderTarget(ae),Je.updateRenderTargetMipmap(ae),$e.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,zt=O.length;gt<zt;gt++){const Et=O[gt],vt=Et.object,Oe=Et.geometry,It=Et.material,lt=Et.group;if(It.side===ln&&vt.layers.test(V.layers)){const wn=It.side;It.side=En,It.needsUpdate=!0,Vl(vt,H,V,Oe,It,lt),It.side=wn,It.needsUpdate=!0,it=!0}}it===!0&&(Je.updateMultisampleRenderTarget(ae),Je.updateRenderTargetMipmap(ae))}v.setRenderTarget(we,Se,ze),v.setClearColor(X,Z),Fe!==void 0&&(V.viewport=Fe),v.toneMapping=He}function Hr(E,O,H){const V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ae=E.length;B<ae;B++){const ve=E[B],we=ve.object,Se=ve.geometry,ze=ve.group;let He=ve.material;He.allowOverride===!0&&V!==null&&(He=V),we.layers.test(H.layers)&&Vl(we,O,H,Se,He,ze)}}function Vl(E,O,H,V,B,ae){E.onBeforeRender(v,O,H,V,B,ae),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,H,V,E,ae),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,v.renderBufferDirect(H,O,V,B,E,ae),B.side=Xi,B.needsUpdate=!0,v.renderBufferDirect(H,O,V,B,E,ae),B.side=ln):v.renderBufferDirect(H,O,V,B,E,ae),E.onAfterRender(v,O,H,V,B,ae)}function Gr(E,O,H){O.isScene!==!0&&(O=Ne);const V=Re.get(E),B=f.state.lights,ae=f.state.shadowsArray,ve=B.state.version,we=K.getParameters(E,B.state,ae,O,H),Se=K.getProgramCacheKey(we);let ze=V.programs;V.environment=E.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(E.isMeshStandardMaterial?Ht:Zt).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Q),ze=new Map,V.programs=ze);let He=ze.get(Se);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===ve)return Xl(E,we),He}else we.uniforms=K.getUniforms(E),E.onBeforeCompile(we,v),He=K.acquireProgram(we,Se),ze.set(Se,He),V.uniforms=we.uniforms;const Fe=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=ue.uniform),Xl(E,we),V.needsLights=uf(E),V.lightsStateVersion=ve,V.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.lightProbe.value=B.state.probe,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.directionalShadowMap.value=B.state.directionalShadowMap,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotShadowMap.value=B.state.spotShadowMap,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMap.value=B.state.pointShadowMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function Wl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Xl(E,O){const H=Re.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function cf(E,O,H,V,B){O.isScene!==!0&&(O=Ne),Je.resetTextureUnits();const ae=O.fog,ve=V.isMeshStandardMaterial?O.environment:null,we=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Zo,Se=(V.isMeshStandardMaterial?Ht:Zt).get(V.envMap||ve),ze=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,He=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!H.morphAttributes.position,it=!!H.morphAttributes.normal,gt=!!H.morphAttributes.color;let zt=Gi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=v.toneMapping);const Et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=Et!==void 0?Et.length:0,Oe=Re.get(V),It=f.state.lights;if(ft===!0&&(J===!0||E!==M)){const un=E===M&&V.id===S;ue.setState(V,E,un)}let lt=!1;V.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==we||B.isBatchedMesh&&Oe.batching===!1||!B.isBatchedMesh&&Oe.batching===!0||B.isBatchedMesh&&Oe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Oe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Oe.instancing===!1||!B.isInstancedMesh&&Oe.instancing===!0||B.isSkinnedMesh&&Oe.skinning===!1||!B.isSkinnedMesh&&Oe.skinning===!0||B.isInstancedMesh&&Oe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Oe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Oe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Oe.instancingMorph===!1&&B.morphTexture!==null||Oe.envMap!==Se||V.fog===!0&&Oe.fog!==ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ue.numPlanes||Oe.numIntersection!==ue.numIntersection)||Oe.vertexAlphas!==ze||Oe.vertexTangents!==He||Oe.morphTargets!==Fe||Oe.morphNormals!==it||Oe.morphColors!==gt||Oe.toneMapping!==zt||Oe.morphTargetsCount!==vt)&&(lt=!0):(lt=!0,Oe.__version=V.version);let wn=Oe.currentProgram;lt===!0&&(wn=Gr(V,O,B));let yo=!1,Tn=!1,lr=!1;const Ut=wn.getUniforms(),Dn=Oe.uniforms;if(Ae.useProgram(wn.program)&&(yo=!0,Tn=!0,lr=!0),V.id!==S&&(S=V.id,Tn=!0),yo||M!==E){Ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(P,"projectionMatrix",E.projectionMatrix),Ut.setValue(P,"viewMatrix",E.matrixWorldInverse);const xn=Ut.map.cameraPosition;xn!==void 0&&xn.setValue(P,be.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&Ut.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ut.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Tn=!0,lr=!0)}if(B.isSkinnedMesh){Ut.setOptional(P,B,"bindMatrix"),Ut.setOptional(P,B,"bindMatrixInverse");const un=B.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ut.setValue(P,"boneTexture",un.boneTexture,Je))}B.isBatchedMesh&&(Ut.setOptional(P,B,"batchingTexture"),Ut.setValue(P,"batchingTexture",B._matricesTexture,Je),Ut.setOptional(P,B,"batchingIdTexture"),Ut.setValue(P,"batchingIdTexture",B._indirectTexture,Je),Ut.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ut.setValue(P,"batchingColorTexture",B._colorsTexture,Je));const In=H.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ce.update(B,H,wn),(Tn||Oe.receiveShadow!==B.receiveShadow)&&(Oe.receiveShadow=B.receiveShadow,Ut.setValue(P,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Dn.envMap.value=Se,Dn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),Tn&&(Ut.setValue(P,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&lf(Dn,lr),ae&&V.fog===!0&&ne.refreshFogUniforms(Dn,ae),ne.refreshMaterialUniforms(Dn,V,W,se,f.state.transmissionRenderTarget[E.id]),Ms.upload(P,Wl(Oe),Dn,Je)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ms.upload(P,Wl(Oe),Dn,Je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ut.setValue(P,"center",B.center),Ut.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ut.setValue(P,"normalMatrix",B.normalMatrix),Ut.setValue(P,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const un=V.uniformsGroups;for(let xn=0,ia=un.length;xn<ia;xn++){const Qi=un[xn];Ke.update(Qi,wn),Ke.bind(Qi,wn)}}return wn}function lf(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function uf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,O,H){const V=Re.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=O,Re.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const H=Re.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};const df=P.createFramebuffer();this.setRenderTarget=function(E,O=0,H=0){I=E,w=O,T=H;let V=!0,B=null,ae=!1,ve=!1;if(E){const Se=Re.get(E);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(Se.__hasExternalTextures)Je.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Fe=E.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);const He=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[O])?B=He[O][H]:B=He[O],ae=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?B=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[H]:B=He,D.copy(E.viewport),z.copy(E.scissor),G=E.scissorTest}else D.copy(me).multiplyScalar(W).floor(),z.copy(Xe).multiplyScalar(W).floor(),G=ht;if(H!==0&&(B=df),Ae.bindFramebuffer(P.FRAMEBUFFER,B)&&V&&Ae.drawBuffers(E,B),Ae.viewport(D),Ae.scissor(z),Ae.setScissorTest(G),ae){const Se=Re.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,H)}else if(ve){const Se=O;for(let ze=0;ze<E.textures.length;ze++){const He=Re.get(E.textures[ze]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ze,He.__webglTexture,H,Se)}}else if(E!==null&&H!==0){const Se=Re.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(E,O,H,V,B,ae,ve,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){Ae.bindFramebuffer(P.FRAMEBUFFER,Se);try{const ze=E.textures[we],He=ze.format,Fe=ze.type;if(!ke.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&H>=0&&H<=E.height-B&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(O,H,V,B,De.convert(He),De.convert(Fe),ae))}finally{const ze=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,V,B,ae,ve,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(O>=0&&O<=E.width-V&&H>=0&&H<=E.height-B){Ae.bindFramebuffer(P.FRAMEBUFFER,Se);const ze=E.textures[we],He=ze.format,Fe=ze.type;if(!ke.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(O,H,V,B,De.convert(He),De.convert(Fe),0);const gt=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,gt);const zt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _p(P,zt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(it),P.deleteSync(zt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,H=0){const V=Math.pow(2,-H),B=Math.floor(E.image.width*V),ae=Math.floor(E.image.height*V),ve=O!==null?O.x:0,we=O!==null?O.y:0;Je.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,ve,we,B,ae),Ae.unbindTexture()};const hf=P.createFramebuffer(),ff=P.createFramebuffer();this.copyTextureToTexture=function(E,O,H=null,V=null,B=0,ae=null){ae===null&&(B!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let ve,we,Se,ze,He,Fe,it,gt,zt;const Et=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(H!==null)ve=H.max.x-H.min.x,we=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,ze=H.min.x,He=H.min.y,Fe=H.isBox3?H.min.z:0;else{const In=Math.pow(2,-B);ve=Math.floor(Et.width*In),we=Math.floor(Et.height*In),E.isDataArrayTexture?Se=Et.depth:E.isData3DTexture?Se=Math.floor(Et.depth*In):Se=1,ze=0,He=0,Fe=0}V!==null?(it=V.x,gt=V.y,zt=V.z):(it=0,gt=0,zt=0);const vt=De.convert(O.format),Oe=De.convert(O.type);let It;O.isData3DTexture?(Je.setTexture3D(O,0),It=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Je.setTexture2DArray(O,0),It=P.TEXTURE_2D_ARRAY):(Je.setTexture2D(O,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const lt=P.getParameter(P.UNPACK_ROW_LENGTH),wn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yo=P.getParameter(P.UNPACK_SKIP_PIXELS),Tn=P.getParameter(P.UNPACK_SKIP_ROWS),lr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);const Ut=E.isDataArrayTexture||E.isData3DTexture,Dn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const In=Re.get(E),un=Re.get(O),xn=Re.get(In.__renderTarget),ia=Re.get(un.__renderTarget);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let Qi=0;Qi<Se;Qi++)Ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,B,Fe+Qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,ae,zt+Qi)),P.blitFramebuffer(ze,He,ve,we,it,gt,ve,we,P.DEPTH_BUFFER_BIT,P.NEAREST);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Re.has(E)){const In=Re.get(E),un=Re.get(O);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,hf),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,ff);for(let xn=0;xn<Se;xn++)Ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,B,Fe+xn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,B),Dn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,ae,zt+xn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,ae),B!==0?P.blitFramebuffer(ze,He,ve,we,it,gt,ve,we,P.COLOR_BUFFER_BIT,P.NEAREST):Dn?P.copyTexSubImage3D(It,ae,it,gt,zt+xn,ze,He,ve,we):P.copyTexSubImage2D(It,ae,it,gt,ze,He,ve,we);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(It,ae,it,gt,zt,ve,we,Se,vt,Oe,Et.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(It,ae,it,gt,zt,ve,we,Se,vt,Et.data):P.texSubImage3D(It,ae,it,gt,zt,ve,we,Se,vt,Oe,Et):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,it,gt,ve,we,vt,Oe,Et.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,it,gt,Et.width,Et.height,vt,Et.data):P.texSubImage2D(P.TEXTURE_2D,ae,it,gt,ve,we,vt,Oe,Et);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yo),P.pixelStorei(P.UNPACK_SKIP_ROWS,Tn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,lr),ae===0&&O.generateMipmaps&&P.generateMipmap(It),Ae.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){w=0,T=0,I=null,Ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function Bx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,l=new tn;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0;const d=[];for(let p=0;p<n.length;++p){const h=n[p].index;for(let _=0;_<h.count;++_)d.push(h.getX(_)+u);u+=n[p].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Zu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){const h=[];for(let g=0;g<s[u].length;++g)h.push(s[u][g][p]);const _=Zu(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Zu(n){let e,t,i,o=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),a=new jn(s,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let p=0,h=u.count;p<h;p++)for(let _=0;_<t;_++){const g=u.getComponent(p,_);a.setComponent(p+d,_,g)}}else s.set(u.array,l);l+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const mr=new L;function Nn(n,e,t,i,o,r){const s=2*Math.PI*o/4,a=Math.max(r-2*o,0),l=Math.PI/4;mr.copy(e),mr[i]=0,mr.normalize();const c=.5*s/(s+a),u=1-mr.angleTo(n)/l;return Math.sign(mr[t])===1?u*c:a/(s+a)+c+c*(1-u)}class yn extends rt{constructor(e=1,t=1,i=1,o=2,r=.1){const s=o*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:o,radius:r},s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,u=new L(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,g=new L,m=.5/s;for(let f=0,y=0;f<d.length;f+=3,y+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=u.x*Math.sign(l.x)+c.x*r,d[f+1]=u.y*Math.sign(l.y)+c.y*r,d[f+2]=u.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/_)){case 0:g.set(1,0,0),h[y+0]=Nn(g,c,"z","y",r,i),h[y+1]=1-Nn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[y+0]=1-Nn(g,c,"z","y",r,i),h[y+1]=1-Nn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[y+0]=1-Nn(g,c,"x","z",r,e),h[y+1]=Nn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),h[y+0]=1-Nn(g,c,"x","z",r,e),h[y+1]=1-Nn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),h[y+0]=1-Nn(g,c,"x","y",r,e),h[y+1]=1-Nn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[y+0]=Nn(g,c,"x","y",r,e),h[y+1]=1-Nn(g,c,"y","x",r,t);break}}static fromJSON(e){return new yn(e.width,e.height,e.depth,e.segments,e.radius)}}const Na=new Map;function N(n){const e=n.join("-");return Na.has(e)||Na.set(e,new Ie({color:n[0],metalness:n[1],roughness:n[2]})),Na.get(e)}const dt=[2436149,.92,.3],ct=[1316893,.88,.34],We=[8226189,.85,.28],Kn=[9067051,.12,.62],Vi=[5978652,.1,.68],rn=[2764339,.18,.72],Ct=[13211183,.95,.26],ci=[12597803,.4,.5],ju=[7328767,.6,.15],Fa=[15782579,.05,.85],Oa=new Map;function gn(n){return Oa.has(n)||Oa.set(n,new Ft({color:n})),Oa.get(n)}function j(n,e,t,i){const o=new te(new rt(...e),t);return o.position.set(...i),n.add(o),o}function _e(n,e,t,i,o,r,s="z"){const a=new te(new wt(e,t,i,12),o);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...r),n.add(a),a}function rr(n,e,t,i,o=1){const r=new te(new qt(e,10,8),t);return r.position.set(...i),r.scale.z=o,n.add(r),r}function Jn(n,e,t){const i=new te(new qt(.008,6,5),gn(e));return i.position.set(...t),n.add(i),i}function Ti(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function xo(n,e){const t=new te(new qt(.085,8,6),new Ft({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function vo(n,e,t,i){const o=new te(new rt(.02,.02,.02),gn(16769658));o.position.set(e,t,i),o.visible=!1,n.add(o),n.userData.eject=o}function kx(n,e,t,i=8191851){const o=j(n,[.014,.024,.018],N(ct),[0,.085,e]);Jn(o,i,[0,.013,0]),j(n,[.055,.018,.02],N(ct),[0,.082,t]),Jn(n,16733525,[.014,.095,t+.006]),Jn(n,16733525,[-.014,.095,t+.006])}function Ys(n,e,t=0,i=.03){const o=j(n,[.05,.19,.075],e,[t,-.115,i]);o.rotation.x=.22,j(n,[.052,.1,.02],N(Ct),[t,-.075,i+.038]).rotation.x=.22,j(n,[.052,.06,.015],N(Ct),[t,-.175,i-.03]).rotation.x=.22,j(n,[.038,.02,.09],N(ct),[t,-.215,i+.005]);for(const r of[-.05,-.02,.01,.04])j(n,[.056,.012,.01],N(ct),[t,-.13+r*.6,i+.005+r*.35]).rotation.x=.22;return j(n,[.014,.045,.016],N(We),[t,-.045,i-.055]),j(n,[.02,.065,.008],N(We),[t,-.05,i-.085]),j(n,[.02,.026,.03],N(We),[t,-.012,i-.075]),o}function Hx(){const n=new he,e=new he;j(e,[.042,.055,.3],N(rn),[0,-.01,-.02]),j(e,[.036,.02,.34],N(ct),[0,.042,-.03]),Ys(n,N(rn)),vo(e,.03,.055,.05);const t=new he;j(t,[.05,.055,.36],N(dt),[0,.068,-.04]),_e(t,.016,.016,.05,N(ct),[0,.062,-.24]);const i=_e(t,.011,.011,.04,gn(657930),[0,.062,-.252]);i.rotation.x=0;for(let r=0;r<5;r+=1)j(t,[.056,.04,.006],N(ct),[0,.068,.1+r*.016]);kx(t,-.2,.09),Ti(e,"slide",t);const o=new he;j(o,[.034,.16,.06],N(We),[0,-.12,.045]),j(o,[.04,.016,.07],N(Ct),[0,-.205,.05]);for(const r of[.02,-.01,-.04])j(o,[.038,.012,.02],gn(2236962),[0,r,.045]);return Ti(n,"magazine",o),n.add(e),xo(n,-.29),n}function Gx(){const n=new he,e=new he;j(e,[.04,.055,.16],N(dt),[0,.05,-.02]),j(e,[.03,.03,.14],N(We),[0,.09,-.01]),_e(e,.018,.018,.34,N(We),[0,.075,-.26]),_e(e,.02,.02,.3,N(dt),[0,.098,-.24]),j(e,[.012,.026,.016],N(ct),[0,.128,-.4]),Jn(e,16733525,[0,.143,-.4]),j(e,[.045,.014,.03],N(Ct),[0,.02,-.24]),_e(e,.008,.008,.12,N(We),[0,.028,-.22]),j(e,[.014,.05,.014],N(We),[0,0,0]),vo(e,.028,.06,.03);const t=new he,i=_e(t,.05,.05,.1,N(ct),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const s=r/6*Math.PI*2,a=_e(t,.016,.016,.104,gn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const l=j(t,[.104,.008,.012],N(Ct),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);l.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const o=j(e,[.012,.05,.02],N(We),[0,.105,.04]);return o.rotation.x=-.3,Ys(n,N(Vi),0,.05),n.add(e),xo(n,-.46),n}function Ju(n=!1){const e=new he,t=n?-1:1;j(e,[.038,.05,.26],N(rn),[0,-.01,-.02]);const i=new he;j(i,[.046,.048,.3],N(dt),[0,.055,-.04]),_e(i,.014,.014,.05,N(ct),[0,.05,-.2]);for(let r=0;r<4;r+=1)j(i,[.052,.034,.005],N(ct),[0,.055,.08+r*.014]);j(i,[.012,.02,.014],N(ct),[0,.082,-.17]),Jn(i,8191851,[0,.095,-.17]),j(i,[.05,.014,.016],N(ct),[0,.078,.08]),Jn(i,16733525,[t*.012,.088,.086]),Ti(e,"slide",i),Ys(e,N(rn)),vo(e,t*.026,.045,.04);const o=new he;return j(o,[.03,.13,.05],N(We),[0,-.1,.04]),j(o,[.036,.014,.06],N(Ct),[0,-.17,.042]),Ti(e,"magazine",o),xo(e,-.24),e}function Vx(){const n=new he,e=Ju(!1);e.position.set(.06,0,0);const t=Ju(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function Wx(){const n=new he,e=new he;j(e,[.05,.075,.42],N(dt),[0,.02,-.08]),j(e,[.054,.02,.2],N(ct),[0,.07,-.04]);for(const h of[-.028,.028])for(const _ of[-.22,-.08,.06])rr(e,.006,N(We),[h,.02,_]);const t=j(e,[.056,.012,.06],N(We),[0,.045,.04]);t.rotation.z=.15,j(e,[.012,.03,.03],N(We),[.028,.045,-.12]),Ti(e,"bolt",(()=>{const h=new he;return j(h,[.058,.018,.1],N(We),[0,.075,-.02]),j(h,[.06,.012,.03],N(ct),[0,.075,.045]),h})()),n.add(e);const i=new he;j(i,[.045,.09,.3],N(Vi),[0,-.005,.32]),j(i,[.05,.1,.03],N(Ct),[0,-.005,.48]),j(i,[.048,.05,.1],N(Vi),[0,.035,.17]),n.add(i);const o=new he;j(o,[.05,.05,.2],N(Kn),[0,-.005,-.36]),j(o,[.052,.02,.2],N(Kn),[0,.045,-.36]),_e(o,.014,.014,.22,N(dt),[0,.075,-.36]),n.add(o),_e(n,.013,.013,.3,N(ct),[0,.05,-.62]);for(let h=0;h<4;h+=1)_e(n,.0135,.0135,.28,N(We),[.009*Math.cos(h*1.57),.05+.006*Math.sin(h*1.57),-.61]);const r=_e(n,.02,.016,.06,N(dt),[0,.05,-.78]);r.rotation.y=.12,j(n,[.05,.02,.012],N(dt),[0,.062,-.74]);const s=new he;j(s,[.014,.045,.012],N(dt),[0,.1,-.72]),j(s,[.045,.01,.012],N(dt),[0,.115,-.72]),Jn(s,16733525,[0,.126,-.716]),j(s,[.014,.03,.012],N(dt),[0,.095,-.72]),n.add(s);const a=j(n,[.036,.014,.03],N(ct),[0,.09,.02]);a.rotation.z=.05;const l=new he,c=j(l,[.042,.09,.075],N(Ct),[0,-.08,-.1]);c.rotation.x=.12;const u=j(l,[.042,.09,.07],N(Ct),[0,-.155,-.125]);u.rotation.x=.34;const d=j(l,[.042,.07,.062],N(Ct),[0,-.215,-.165]);d.rotation.x=.58;for(let h=0;h<4;h+=1){const _=j(l,[.046,.012,.01],N(ct),[0,-.05-h*.045,-.095-h*.022]);_.rotation.x=.2+h*.12}j(l,[.048,.014,.07],N(We),[0,-.25,-.185]).rotation.x=.6,Ti(n,"magazine",l);const p=j(n,[.042,.13,.06],N(Kn),[0,-.1,.1]);return p.rotation.x=.3,vo(n,.032,.05,-.02),xo(n,-.84),n}function Xx(){const n=new he,e=new he;j(e,[.05,.08,.3],N(dt),[0,.015,-.02]),j(e,[.054,.024,.1],N(ct),[0,.06,.02]),j(e,[.03,.024,.14],N(We),[.032,.03,-.02]),n.add(e),_e(n,.024,.024,.62,N(ct),[0,.055,-.45]),_e(n,.017,.017,.5,N(We),[0,-.005,-.42]),_e(n,.02,.02,.05,N(dt),[0,.055,-.77]),_e(n,.009,.009,.03,gn(592137),[0,.055,-.78]),j(n,[.014,.028,.014],N(dt),[0,.09,-.74]),Jn(n,8191851,[0,.107,-.74]);const t=new he;j(t,[.045,.085,.3],N(Kn),[0,-.01,.26]),j(t,[.05,.095,.025],N(ct),[0,-.01,.42]),j(t,[.048,.04,.14],N(Kn),[0,.03,.13]);for(const s of[-.01,.01])j(t,[.052,.006,.22],N(Vi),[0,-.01+s,.26]);n.add(t);const i=new he,o=_e(i,.034,.034,.2,N(Vi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=_e(i,.036,.036,.014,N(Kn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}j(i,[.06,.02,.04],N(Vi),[0,-.02,-.26]),Ti(n,"slide",i);const r=new he;j(r,[.014,.02,.2],N(ct),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=_e(r,.011,.011,.05,N(ci),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,_e(r,.0115,.0115,.014,N(Ct),[.035,.02,.076-s*.056])}return n.add(r),Ys(n,N(Kn),0,.09),vo(n,.032,.06,0),xo(n,-.8),n}function qx(){const n=new he,e=new he;j(e,[.045,.07,.4],N(rn),[0,.015,-.04]),j(e,[.05,.018,.28],N(ct),[0,.062,-.04]);for(const c of[-4,-2,0,2,4])j(e,[.014,.01,.024],N(ct),[0,.075,c*.03]);j(e,[.014,.05,.1],N(rn),[0,.05,.1]),Ti(e,"bolt",(()=>{const c=new he;return rr(c,.016,N(We),[.042,.03,.06]),_e(c,.008,.008,.07,N(We),[.03,.03,.02],"x"),c})()),n.add(e),_e(n,.017,.019,.72,N(ct),[0,.045,-.58]);for(let c=0;c<4;c+=1){const u=c*1.57;_e(n,.018,.018,.6,N(dt),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}_e(n,.022,.017,.07,N(dt),[0,.045,-.94]),_e(n,.008,.008,.03,gn(592137),[0,.045,-.955]),j(n,[.012,.024,.01],N(dt),[0,.078,-.9]),Jn(n,8191851,[0,.093,-.9]);const t=new he;_e(t,.032,.032,.26,N(ct),[0,.13,-.1],"y"),_e(t,.045,.034,.08,N(dt),[0,.13,-.26],"y"),_e(t,.034,.042,.05,N(dt),[0,.13,.06],"y"),_e(t,.038,.038,.006,N(ju),[0,.13,.088],"y"),_e(t,.04,.04,.005,N(ju),[0,.13,-.298],"y"),_e(t,.018,.018,.09,N(ct),[0,.105,-.08],"y"),_e(t,.018,.018,.09,N(ct),[0,.105,-.2],"y"),_e(t,.02,.02,.03,N(We),[.034,.13,-.02],"x"),_e(t,.016,.016,.024,N(We),[0,.164,-.05],"y"),_e(t,.016,.016,.024,N(We),[0,.164,-.13],"y"),_e(t,.016,.016,.024,N(We),[.032,.155,-.09],"x"),n.add(t);const i=new he;j(i,[.042,.08,.34],N(rn),[0,-.01,.3]),j(i,[.048,.09,.025],N(ct),[0,-.01,.48]),j(i,[.03,.05,.12],N(rn),[0,.045,.2]),j(i,[.036,.026,.1],N(ct),[0,.062,.2]);for(const c of[-.02,0,.02])j(i,[.04,.006,.09],N(rn),[0,.072+c,.2]);n.add(i);const o=new he,r=j(o,[.012,.14,.012],N(ct),[-.03,-.03,-.85]);r.rotation.z=1.35;const s=j(o,[.012,.14,.012],N(ct),[.03,-.03,-.85]);s.rotation.z=-1.35,j(o,[.02,.02,.03],N(We),[0,.005,-.85]),n.add(o);const a=new he;j(a,[.035,.11,.07],N(ct),[0,-.07,-.05]),j(a,[.04,.012,.075],N(We),[0,-.13,-.05]);for(const c of[0,-.03,-.06])j(a,[.037,.01,.02],gn(1710618),[0,c-.02,-.05]);Ti(n,"magazine",a);const l=j(n,[.038,.12,.055],N(rn),[0,-.09,.09]);return l.rotation.x=.28,vo(n,.03,.055,.02),xo(n,-1),n}function Yx(){const n=new he,e=new he;j(e,[.14,.17,.5],N(rn),[0,.01,-.05]),j(e,[.15,.03,.3],N(dt),[0,.11,-.05]),j(e,[.16,.02,.22],N(dt),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])j(e,[.16,.014,.024],gn(16742195),[0,.055,a]),j(e,[.16,.014,.024],gn(16742195),[0,-.06,a]);n.add(e);const t=new he;_e(t,.035,.04,.1,N(We),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const l=a/6*Math.PI*2;_e(t,.017,.017,.5,N(ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.58],"y"),_e(t,.019,.019,.03,N(Ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.82],"y")}for(const a of[-.42,-.56,-.7]){const l=_e(t,.075,.075,.02,N(We),[0,.01,a],"y");for(let c=0;c<6;c+=1){const u=c/6*Math.PI*2;_e(t,.019,.019,.024,gn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}l.rotation.z=Math.PI/2}const i=_e(t,.085,.085,.025,N(Ct),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const l=_e(n,.008,.008,.03,N(Ct),[.085,-.02-a*.038,-.14+a%2*.01],"z"),c=_e(n,.011,.011,.05,N(Ct),[.085,-.002-a*.038,-.11+a%2*.01],"z");l.visible=!0,c.visible=!0}j(n,[.016,.2,.02],N(We),[.1,-.13,-.11]);const o=j(n,[.05,.02,.16],N(dt),[0,.14,.08]);o.rotation.x=-.15;const r=j(n,[.05,.02,.16],N(dt),[0,.08,.24]);r.rotation.x=.5;const s=j(n,[.05,.14,.06],N(rn),[0,-.13,.12]);return s.rotation.x=.3,j(n,[.06,.03,.14],N(We),[0,-.04,.2]),j(n,[.05,.05,.05],N(We),[0,-.05,-.3]),vo(n,.09,.04,-.02),xo(n,-.88),n}function $x(){const n=new he,e=j(n,[.22,.24,.36],N(Fa),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])j(n,[.245,.045,.385],N(ci),[0,t,-.015]);j(n,[.2,.06,.1],N(Fa),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])j(n,[.05,.05,.14],N(Fa),[t,.14,.06]).rotation.x=.5;return j(n,[.19,.1,.28],N(ci),[0,-.14,.08]),n}function Kx(){const n=new he;_e(n,.028,.032,.34,N(Vi),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])_e(n,.036,.036,.028,N(rn),[0,-.14+e*.4,.22-e*.36],"z");return _e(n,.032,.05,.1,N(Kn),[0,.02,-.02],"z"),_e(n,.05,.075,.42,N(Kn),[0,.18,-.28],"z"),_e(n,.075,.08,.18,N(Kn),[0,.4,-.56],"z"),_e(n,.08,.06,.05,N(Kn),[0,.5,-.67],"z"),_e(n,.062,.062,.014,N(Ct),[0,.53,-.7],"z"),j(n,[.016,.05,.016],N(Ct),[0,.51,-.7]),n}function Zx(){const n=new he;_e(n,.03,.03,.5,N(We),[0,-.1,.16],"z"),_e(n,.034,.034,.06,N(We),[0,-.02,-.06],"z");const e=_e(n,.034,.034,.09,N(We),[0,.04,-.11],"x");e.rotation.z=.35,_e(n,.034,.034,.24,N(We),[0,.14,-.18],"z"),_e(n,.042,.042,.045,N(dt),[0,.23,-.28],"z"),_e(n,.038,.038,.045,N(We),[0,-.28,.3],"z");const t=_e(n,.03,.03,.05,N(ci),[.04,0,-.06],"x");t.rotation.z=1.1,rr(n,.026,N(ci),[.07,.03,-.06]);for(const i of[-.19,-.16])_e(n,.032,.032,.016,N(dt),[0,.14,-.2+i*.4],"z");return _e(n,.036,.036,.02,N(dt),[0,-.3,.31],"z"),n}function jx(){const n=new he;j(n,[.4,.035,.36],N(We),[0,.02,0]);for(const i of[-.1,0,.1])j(n,[.42,.01,.03],N(dt),[0,.045,i]);j(n,[.4,.3,.03],N(We),[0,.19,-.18]),j(n,[.36,.02,.035],N(dt),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const r=j(n,[.03,.34,.03],N(dt),[i,-.15,o]);r.rotation.x=o>0?.08:-.08}const e=j(n,[.37,.02,.02],N(We),[0,-.3,0]);e.rotation.z=.18;const t=j(n,[.37,.02,.02],N(We),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])j(n,[.34,.02,.02],N(We),[0,-.3,i]);j(n,[.02,.02,.4],N(We),[-.17,-.3,0]),j(n,[.02,.02,.4],N(We),[.17,-.3,0]);for(const i of[-.15,0,.15])rr(n,.02,N(ci),[i,.36,-.19]);return n}function Jx(){const n=new he;_e(n,.115,.13,.5,N(ci),[0,.02,-.02],"y"),_e(n,.13,.115,.06,N(ci),[0,-.23,-.02],"y"),_e(n,.06,.11,.05,N(ci),[0,.29,-.02],"y"),j(n,[.02,.02,.02],N(Ct),[0,.02,-.02]);const e=_e(n,.035,.035,.02,N(Ct),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=j(n,[.012,.024,.006],gn(8191851),[.078,.33,-.02]);t.rotation.z=.6,_e(n,.012,.012,.07,N(We),[.04,.3,-.02],"x"),j(n,[.11,.016,.05],N(We),[0,.36,-.02]),j(n,[.05,.02,.06],N(dt),[0,.37,.045]);const i=_e(n,.007,.007,.08,N(Ct),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,rr(n,.016,N(ci),[.08,.4,.02]);const o=_e(n,.011,.011,.28,N(rn),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,_e(n,.013,.013,.07,N(rn),[.09,.16,-.12],"z"),_e(n,.024,.016,.05,N(rn),[.09,.15,-.16],"z");for(const r of[-.1,.02,.14])_e(n,.132,.132,.05,gn(16117990),[0,r,-.02],"y");return n}function Qx(){const n=new he;_e(n,.026,.032,.56,N(Vi),[0,-.06,.14],"z"),_e(n,.033,.033,.05,N(Ct),[0,-.28,.3],"z"),_e(n,.033,.033,.05,N(Ct),[0,.16,0],"z");for(const t of[.04,.12,.2])_e(n,.034,.034,.024,N(rn),[0,-.24+t*.5,.26-t*.32],"z");const e=j(n,[.1,.12,.24],N(Ct),[0,.22,-.05]);return j(e,[.104,.03,.244],N(dt),[0,0,0]),j(e,[.13,.13,.05],N(dt),[0,0,-.11]),rr(e,.055,N(Ct),[0,0,.11]),j(e,[.12,.012,.02],gn(16773808),[0,.035,-.02]),j(e,[.12,.012,.02],gn(16773808),[0,-.035,-.02]),Jn(e,16773808,[0,0,.12]),Jn(e,16733525,[0,0,-.14]),n}const $s=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:Hx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:Gx},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:Vx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:Wx},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:Xx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:qx},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:Yx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:$x},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:Kx},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:Zx},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:jx},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:Jx},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:Qx}],Qt=Object.fromEntries($s.map(n=>[n.id,n]));function hs(n,e){const t=new he,i=new te(new rt(.72,.13,.08),new Ie({color:n,metalness:.25,roughness:.5}));t.add(i);const o=new te(new rt(.2,.2,.045),new Ie({color:e,metalness:.72,roughness:.25}));return t.add(o),t}function ev(){const n=new he,e=new te(new wt(.11,.11,.16,14),new Ie({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new te(new hi(.115,.02,8,16),new Ie({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function tv(){const n=new he,e=new te(new wt(.075,.075,.3,14),new Ie({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new te(new wt(.078,.078,.12,14),new Ie({color:16769611,roughness:.5}));n.add(t);const i=new te(new hi(.03,.012,6,10),new Ie({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function nv(){const n=new he,e=new te(new rt(.3,.22,.14),new Ie({color:15922423,roughness:.5}));n.add(e);const t=new Ie({color:14826299,roughness:.4}),i=new te(new rt(.06,.16,.02),t);i.position.z=.075,n.add(i);const o=new te(new rt(.16,.06,.02),t);return o.position.z=.075,n.add(o),n}function iv(){const n=new he,e=new te(new wt(.075,.075,.42,12),new Ie({color:12859180,roughness:.55}));n.add(e);const t=new te(new wt(.05,.05,.08,10),new Ie({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new te(new wt(.016,.016,.16,8),new Ie({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new te(new wt(.082,.082,.06,12),new Ie({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function ov(){const n=new he,e=new te(new qt(.085,14,12),new Ie({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const r of[-.03,0,.03]){const s=new te(new hi(.082,.008,6,18),new Ie({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=r,n.add(s)}const t=new te(new rt(.03,.09,.02),new Ie({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new te(new hi(.028,.007,6,12),new Ie({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new te(new wt(.016,.016,.07,8),new Ie({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function rv(){const n=new he,e=new te(new wt(.06,.075,.24,12),new Ie({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new te(new wt(.055,.07,.15,12),new Ie({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new te(new wt(.028,.045,.1,10),new Ie({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new te(new qt(.045,8,6),new Ie({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const r=new te(new Xs(.025,.09,8),new Ft({color:16753981}));r.position.set(.01,.31,0),r.rotation.z=.2,n.add(r);for(const s of[-.06,.02]){const a=new te(new wt(.062,.062,.02,12),new Ie({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function sv(){const n=new he,e=new te(new rt(.22,.1,.14),new Ie({color:14209981,roughness:.7}));n.add(e);const t=new te(new rt(.224,.034,.144),new Ie({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new te(new rt(.05,.05,.05),new Ie({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new te(new qt(.012,8,6),new Ft({color:16723245}));o.position.set(.08,.1,0),n.add(o);const r=new te(new wt(.004,.004,.1,6),new Ie({color:10134187,metalness:.7,roughness:.35}));return r.position.set(-.08,.09,0),r.rotation.z=-.25,n.add(r),n}function av(){const n=new he,e=new te(new rt(.36,.4,.12),new Ie({color:3955263,roughness:.6}));n.add(e);const t=new te(new rt(.22,.07,.13),new Ie({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new te(new rt(.12,.12,.02),new Ie({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const $i=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>hs(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>hs(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>hs(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>hs(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:ev},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:tv},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:nv},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:ov},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:iv},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:rv},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:sv},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:av}],Bn=Object.fromEntries($i.map(n=>[n.id,n]));let ho=null,On=!1,fs=null,ri=null,wr=1,Fi=null,zo=1;function hl(n){return(!ri||ri.context!==n)&&(ri=n.createGain(),ri.gain.value=On?0:wr,ri.connect(n.destination)),ri}function cv(n){const e=hl(n);return(!Fi||Fi.context!==n)&&(Fi=n.createGain(),Fi.gain.value=On?0:zo,Fi.connect(e)),Fi}function lv(n){return zo=Math.min(1,Math.max(0,Number(n))),Number.isNaN(zo)&&(zo=1),Fi&&(Fi.gain.value=On?0:zo),zo}function Ks(){if(typeof window>"u")return null;if(!ho){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;ho=new n}return ho.state==="suspended"&&ho.resume(),ho}function lh(n){if(!fs){fs=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=fs.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return fs}function Xt({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:o=null,delay:r=0,q:s=1}={}){const a=Ks();if(!a||On)return;const l=a.currentTime+r,c=a.createBufferSource();c.buffer=lh(a),c.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,l),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),l+n);const d=a.createGain();d.gain.setValueAtTime(e,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),c.connect(u).connect(d).connect(hl(a)),c.start(l),c.stop(l+n+.02)}function xt({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:o=.2,delay:r=0}={}){const s=Ks();if(!s||On)return;const a=s.currentTime+r,l=s.createOscillator();l.type=n,l.frequency.setValueAtTime(e,a),t!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const c=s.createGain();c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(8e-4,a+i),l.connect(c).connect(hl(s)),l.start(a),l.stop(a+i+.02)}function uv(){return On=!On,On||Ks(),ri&&ho&&(ri.gain.value=On?0:wr),On}function dv(n){const e=Number(n);return wr=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,ri&&ho&&(ri.gain.value=On?0:wr),wr}function hv(n){switch(n){case"pistol":Xt({duration:.12,volume:.4,freq:2600,freqEnd:500}),xt({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Xt({duration:.2,volume:.5,freq:1900,freqEnd:320}),xt({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Xt({duration:.09,volume:.32,freq:2900,freqEnd:700}),xt({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Xt({duration:.1,volume:.4,freq:2200,freqEnd:420}),xt({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Xt({duration:.32,volume:.55,freq:1500,freqEnd:160}),xt({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Xt({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),xt({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Xt({duration:.07,volume:.34,freq:2600,freqEnd:600}),xt({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Xt({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function fv(){xt({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Xt({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),xt({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Xt({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),xt({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function Qu(n){Xt({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Xt({duration:.12,volume:.3,freq:700,freqEnd:180}),xt({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function pv(){xt({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Xt({duration:.09,volume:.16,freq:900,freqEnd:300})}function mv(){xt({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function gv(){Xt({duration:.85,volume:.65,freq:900,freqEnd:60}),xt({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Xt({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function fl(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])xt({type:"sine",freq:n,duration:1.6,volume:e,delay:t});xt({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function zr(){xt({type:"square",freq:640,duration:.08,volume:.14}),xt({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function _v(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;xt({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Xt({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function xv(){Xt({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),xt({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function vv(){Xt({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),xt({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}let ed=null;function uh(){const n=Ks();if(!n||On||ed)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const r=n.createGain();r.gain.value=.42,o.connect(r).connect(i.gain);const s=n.createBufferSource();s.buffer=lh(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=n.createGain();l.gain.value=.12;const c=n.createGain();c.gain.setValueAtTime(1e-4,n.currentTime),c.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(c),t.connect(i),s.connect(a).connect(l).connect(c),c.connect(cv(n)),e.start(),t.start(),o.start(),s.start(),ed={thump:e,sub:t,chop:o,airSrc:s,master:c}}function Mv(){xt({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),xt({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),xt({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),xt({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function yv(){xt({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),Xt({duration:.07,volume:.16,freq:950,freqEnd:280})}function Sv(){xt({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),xt({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const Ev=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],pl=Object.fromEntries(Ev.map(n=>[n.id,n])),bv=3e3,wv=4,ml=1+wv,dh=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],gl=Object.fromEntries(dh.map(n=>[n.id,n]));function Zs(n){return bv+(Math.max(1,Math.min(ml,n))-1)*1e3}function Tv(n,e){return e>=ml?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Wt={x:.34,y:-.3,z:-.18},zc=.6;function td(n,e,t){return new L(...n).multiplyScalar(e).applyEuler(new Pn(t[0],t[1],t[2]))}const nd={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Av=new L(0,0,-1),za={x:-.34-.08,y:Wt.y-.1,z:Wt.z},Rv=new tr().setFromAxisAngle(new L(0,0,1),-.55);function Cv(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new L(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function Pv(n,e){const t=new L(za.x,za.y,za.z),i=e.clone().sub(t),o=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Av,i.normalize()),n.leftArm.quaternion.multiply(Rv);const r=n.leftArm.userData.forearm;r&&(r.scale.z=Vt.clamp(o/zc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-o)}function Xn(n,e){return new te(n,e)}function Ba(n,e){if(typeof n=="number"&&Number.isFinite(n))return new tt(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new tt(`#${t}`)}return new tt(e)}function id(n,e=!1){const t=new he,i=new Ie({color:15186073,roughness:.72}),o=new Ie({color:n,roughness:.78}),r=new Ie({color:2377082,roughness:.7}),s=new Ie({color:15186073,roughness:.68}),a=new Ie({color:15920608,roughness:.9}),l=new Ie({color:12597803,roughness:.6}),c=new Ie({color:3108804,roughness:.6}),u=e?-1:1,d=new he,p=Xn(new yn(.2,.2,.3,3,.07),o);p.rotation.x=Math.PI/2,p.position.z=-.16,d.add(p);const h=Xn(new yn(.22,.19,.12,3,.06),o);h.rotation.x=Math.PI/2,h.position.z=-.02,d.add(h);const _=Xn(new yn(.21,.21,.055,3,.05),r);_.rotation.x=Math.PI/2,_.position.z=-.34,d.add(_);const g=Xn(new yn(.16,.16,.2,3,.055),i);g.rotation.x=Math.PI/2,g.position.z=-.44,d.add(g);const m=Xn(new wt(.075,.075,.07,14),a);m.rotation.x=Math.PI/2,m.position.z=-.53,d.add(m);const f=Xn(new wt(.077,.077,.016,14),l);f.rotation.x=Math.PI/2,f.position.z=-.508,d.add(f);const y=Xn(new wt(.077,.077,.016,14),c);y.rotation.x=Math.PI/2,y.position.z=-.552,d.add(y),t.add(d);const b=new he;b.position.set(0,0,-.6);const v=Xn(new yn(.17,.15,.19,3,.055),s);b.add(v);for(let I=0;I<4;I+=1){const S=Xn(new qt(.022,10,8),s);S.position.set((-.046+I*.03)*(e?-1:1),.05,-.06),b.add(S)}const R=new he;R.position.set(u*.078,.004,-.03);const w=Xn(new al(.028,.05,6,10),s);w.rotation.x=Math.PI/2,w.rotation.z=u*.55,R.add(w);const T=Xn(new qt(.028,10,8),s);return T.position.set(u*.02,0,-.054),R.add(T),b.add(R),t.add(b),t.userData.forearm=d,t.userData.fist=b,t.userData.thumb=R,t.userData.mirror=e,t.userData.materials={skin:i,cloth:o,clothDark:r,glove:s},t}function Bt(n,e,t){const i=Vt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function gr(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Lv(n,e=null){const t=new he,i=id(3235228,!0),o=id(3235228,!1);i.position.set(-.34,Wt.y,Wt.z),o.position.set(Wt.x,Wt.y,Wt.z),t.add(i,o),n.add(t);const r=s=>{const a=Ba(s?.skinColor??s?.skin,15186073),l=Ba(s?.sleeveColor??s?.shirtColor??s?.sleeve,3235228),c=s?.gloveColor!=null?Ba(s.gloveColor,15186073):a.clone(),u=l.clone().multiplyScalar(.62),d=Vt.clamp(Number(s?.armScale)||1,.8,1.3);for(const p of[i,o]){const h=p.userData.materials;if(!h)continue;h.skin.color.copy(a),h.cloth.color.copy(l),h.clothDark.color.copy(u),h.glove.color.copy(c);const _=p.userData.forearm;_&&(_.scale.x=d,_.scale.y=d);const g=p.userData.fist;g&&(g.scale.x=d,g.scale.y=d)}};return e&&r(e),{rig:t,leftArm:i,rightArm:o,setPalette:r,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Wt.y,z:Wt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const l={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...l[a]??l.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&nd[s.userData.itemId]){const d=nd[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Pn(...u.leftRot):new Pn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=td(u.grip,u.scale,u.rot),p=[Wt.x-d.x,Wt.y-d.y,Wt.z-zc-d.z];if(s.position.set(...p),s.rotation.set(...u.rot),this.weaponBase={pos:p,rot:u.rot.slice()},u.foregrip){const h=td(u.foregrip,u.scale,u.rot);this.leftHandHome={x:p[0]+h.x,y:p[1]+h.y,z:p[2]+h.z},this.foregripLocal=new L(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:Wt.y,z:Wt.z},this.foregripLocal=null;o.add(s),a==="duals"&&(this.dualParts=s.children.map(h=>({slide:h.userData.slide??null,slideHome:h.userData.slideHome??null,magazine:h.userData.magazine??null,magazineHome:h.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const l=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-l,this.stepAccum=l),this.stepAccum=Math.min(this.stepAccum+a*1e3,l*3);this.stepAccum>=l;)this.stepAccum-=l,this.stepClock+=l;const c=this.stepClock,u=Math.max(0,(c-this.actionStarted)/1e3),p=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),h=this.action==="shoot"&&p>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,_=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(p-(this.smoothFade??0))*_,this.smoothKick=(this.smoothKick??0)+(h-(this.smoothKick??0))*_;const g=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Wt.y,Wt.z),this.rightArm.position.set(Wt.x,Wt.y,Wt.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-zc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let f=0,y=0,b=0,v=1,R=0,w=0;const T=this.ads??0,I=Math.min(this.move??0,1.6),S=this.crouch??0,M=Math.min(1,I)*(1-.4*S),D=I>1.2?105:S>.5?220:165;this.cadence=(this.cadence??165)+(D-(this.cadence??165))*_;const z=c/this.cadence;this.action==="reload"&&(f=(Bt(0,.35,u)-Bt(1.15,1.4,u))*.55,y=Bt(.35,.7,u)*(1-Bt(.75,1.05,u)),w=Bt(1.05,1.2,u)*(1-Bt(1.25,1.38,u)),b=w,v=1-Bt(.35,.55,u)+Bt(.9,1.1,u),R=Bt(.3,.5,u)*(1-Bt(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const G=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(f/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,oe=m*.007,me=this.action==="reload"&&y>.3&&y<.95?Math.sin(c/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*T-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*T+Math.sin(c/620)*.004,this.weapon.position.z=F.pos[2]+oe+Math.sin(z+Math.PI)*.025*M+me,this.weapon.rotation.x=F.rot[0]+f-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-T)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?f/.55:0)*.5+G,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&g>0){const F=this.combo%2===0,oe=Math.sin(Math.min(1,u/.3)*Math.PI)*g;if(this.twoHanded&&this.weapon){const me=oe;this.rightArm.position.z-=me*.5,this.rightArm.position.y+=me*.12,this.rightArm.rotation.x=-.85*me,this.rightArm.rotation.z=-1.15*me;const Xe=this.leftArm.position;this.leftArm.position.set(Xe.x,Xe.y+me*.1,Xe.z-me*.42),this.leftArm.rotation.set(-.75*me,0,.85*me),gr(this.rightArm,.9),gr(this.leftArm,.9)}else this.rightArm.position.z-=oe*.44,this.rightArm.rotation.y=(F?-.9:.2)*oe,this.rightArm.rotation.x=-.32*oe,this.rightArm.rotation.z=(F?-1.1:.4)*oe,this.leftArm.rotation.x=-.5*oe,this.leftArm.position.z-=.14*oe}else if(this.action==="block"&&g>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&g>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&g>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&g>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*g;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=f/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const oe=this.leftArm.position;this.leftArm.position.set(oe.x-.06*R,oe.y-.3*R-.12*(1-Bt(1.05,1.25,u))*Bt(1,1.1,u),oe.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&g>0){const F=Bt(0,.22,u)*(1-Bt(.22,.34,u)),oe=Bt(.24,.42,u);this.rightArm.position.z+=F*.28-oe*.6,this.rightArm.position.y+=F*.16-oe*.06,this.rightArm.rotation.x=.55*F-.75*oe,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&g>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&g>0){const F=Bt(0,.3,u)*(1-Bt(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),oe=1-Bt(1.55,1.8,u);this.rightArm.position.y+=.16*oe,this.rightArm.position.z+=.06*oe,this.rightArm.rotation.z=(-1.15+F*.5)*oe,this.leftArm.rotation.z=.4*oe,this.weapon&&(this.weapon.rotation.x+=.55*oe),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Bt(.08,.4,u)*(1-Bt(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Bt(0,.25,u)*(1-Bt(1.1,1.45,u)),oe=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+oe,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const X=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&X&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),gr(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),S>.01&&(this.rig.position.y=-.16*S,this.rightArm.position.y-=.05*S,this.leftArm.position.y-=.05*S);const q=T*(1-y*.9);if(q>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*q,this.rightArm.position.y+=.12*q,this.rightArm.position.z+=.08*q),M>.01){const F=Math.sin(z)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(z))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(z))*.02*M,this.leftArm.position.x+=Math.sin(z)*.045*M}this.leftArm.position.y+=Math.sin(c/900)*.006,this.rightArm.position.y+=Math.sin(c/900+.8)*.006;const se=this.bob??0;if(this.rig.rotation.z=se>0?Math.sin(c/190)*.012*se:0,se>0&&(this.leftArm.position.y+=Math.sin(c/95)*.03*se,this.rightArm.position.y+=Math.sin(c/95+1.7)*.03*se),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,X&&v>=1){const F=Cv(this);F&&Pv(this,F)}this.action!=="attack"&&(gr(this.rightArm,this.weapon?.78:.42),gr(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const oe=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((me,Xe)=>{const ht=Xe===oe;me.magazine&&me.magazineHome&&(me.magazine.position.y=me.magazineHome.y-(ht?y*.5:0),me.magazine.position.z=me.magazineHome.z+(ht?y*.12:0),me.magazine.visible=!ht||y<.92),me.slide&&me.slideHome&&(me.slide.position.z=me.slideHome.z+(ht?b*.06:Xe===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-y*.5,F.magazine.position.z=F.magazineHome.z+y*.12,F.magazine.visible=y<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const oe=s-this.lastShot<200?14:2;this.spin+=(oe-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=s-this.lastShot<60)}}}}function Dv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const o=Lv(n),r=76;let s=0,a=0,l=!1,c=0,u=0,d=!1,p=0,h=0,_=0,g=0,m=1;const f=v=>{l&&(s-=v.movementX*.0022*m,a=Vt.clamp(a-v.movementY*.002*m,-1.35,1.35),p+=v.movementX,h+=v.movementY,n.rotation.set(a,s,0,"YXZ"))},y=()=>{l=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",f),document.addEventListener("pointerlockchange",y),{camera:n,rig:o,get yaw(){return s},set yaw(v){s=v,n.rotation.set(a,s,0,"YXZ")},lookBy(v,R){s-=v*.004*m,a=Vt.clamp(a-R*.004*m,-1.35,1.35),p+=v*2.5,h+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){c=v?1:0},setScope(v){d=!!v},getSway(){return{x:_,y:g}},updateView(v,R){u+=(c-u)*Math.min(1,v*10);const w=d?1:0,T=r-u*24-w*26+(R?5:0);Math.abs(n.fov-T)>.03&&(n.fov+=(T-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),_+=(p-_)*Math.min(1,v*14),g+=(h-g)*Math.min(1,v*14),p*=Math.max(0,1-v*8),h*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",f),document.removeEventListener("pointerlockchange",y),document.pointerLockElement===i&&document.exitPointerLock()}}}const Iv=650,Uv=2200,od=9,Nv=220,Fv=2500,rd=13;function Ov(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Iv,n.slideReadyAt=e+Uv,!0)}function zv(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+Nv,n.dashReadyAt=e+Fv,!0)}const sd="lucha-libre",Bv="lucha-libre:",et={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Bc=new Set,Ls=new Set,kv=[],Yn=new Map;let ka={},ad=!1,Bo=null,kc=null;const Hc=new Set,Ha=new Set;function Kt(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Hv(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function hh(n=4e3){const e=Kt();return e||!Hv()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),o=setInterval(()=>{const r=Kt();(r||Date.now()-i>=n)&&(clearInterval(o),t(r))},100)})}function Ki(n){return Bv+n}function Pt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function _r(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Gc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:_r(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:_r(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:_r(e.sleeveColor??e.sleeve),gloveColor:_r(e.gloveColor??e.gloves??e.glove),pantsColor:_r(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function cd(n){if(!n||typeof n!="object"||!n.id)return null;const e=Gc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),Yn.set(n.id,{...Yn.get(n.id)||{},...t}),t}function Mr(n){try{n?.game?.setRoomPlayers?.(Array.from(Yn.values()))}catch{}}function ps(n){for(const e of Bc)try{e(n)}catch(t){console.warn("[Boxity] onPlayerJoin listener",t)}}async function fh(){const n=await hh();if(n){if(!ad)try{await n.init?.({gameId:sd,gameSlug:sd}),ad=!0}catch{}try{Bo=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null;const l=n.portal??{},c=typeof l.isInIframe=="function"?l.isInIframe():typeof window<"u"&&window.self!==window.top,u=typeof l.isEmbeddedInLegion=="function"?l.isEmbeddedInLegion():!!c;Bo={...Bo??{},inIframe:!!c,embeddedInLegion:!!u}}catch{Bo=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(et.id=e.id??e.playerId??et.id,et.name=e.name??e.displayName??e.username??et.name,et.guest=!!(e.guest??e.isGuest??!1),et.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(et.outfit=l,await n.character?.dress?.(l))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...Gc(e),...Gc(t)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])i[l]!==null&&i[l]!==void 0&&(et[l]=i[l]);try{const l=Pt(n.api,["loadData","getData","load","get"]),c=l?await l("profile"):null;c&&typeof c=="object"&&localStorage.getItem(Ki("profile"))===null&&localStorage.setItem(Ki("profile"),JSON.stringify(c))}catch{}try{n.chat?.onMessage?.(l=>{kv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(et.id)}catch{}try{et.env=Bo}catch{}Yn.set(et.id,{id:et.id,name:et.name,outfit:et.outfit,skinColor:et.skinColor,shirtColor:et.shirtColor}),Mr(n);const o=n.game??n,r=Pt(o,["onPlayerJoin","onPlayerJoined"]),s=Pt(o,["onPlayerLeave","onPlayerLeft"]),a=Pt(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(r)try{r(l=>{cd(l)&&ps(l),Mr(n)})}catch{}if(s)try{s(l=>{const c=typeof l=="object"?l?.id:l;if(c&&Yn.delete(c))for(const u of Ls)u(l);Mr(n)})}catch{}if(a)try{a(l=>{if(!Array.isArray(l))return;const c=new Set([et.id]);for(const u of l){const d=!Yn.has(u?.id);cd(u)&&d&&u.id!==et.id&&ps(u),c.add(u.id)}for(const u of[...Yn.keys()])if(!c.has(u)&&Yn.delete(u))for(const d of Ls)d({id:u});Mr(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}return ps(),et}return ps(),et}function ph(){return et}function _l(n){return Bc.add(n),()=>Bc.delete(n)}function xl(n){return Ls.add(n),()=>Ls.delete(n)}function mh(n){if(n&&typeof n=="object"&&n.id){const e=Yn.get(n.id)||{};Yn.set(n.id,{...e,...n,outfit:e.outfit??et.outfit,skinColor:e.skinColor??et.skinColor,shirtColor:e.shirtColor??et.shirtColor})}return ka={...ka,...n},Mr(Kt()),ka}function vl(){return Array.from(Yn.values())}function gh(n,e){localStorage.setItem(Ki(n),JSON.stringify(e));const t=Pt(Kt()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function _h(n,e=null){const t=localStorage.getItem(Ki(n));return t===null?e:JSON.parse(t)}function Ml(){return et.creator||!1}function xh(n=0){const e=Pt(Kt()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ki("leaderboard"))||"[]");t.push({id:et.id,name:et.name,kills:n,at:Date.now()}),t.sort((i,o)=>o.kills-i.kills),localStorage.setItem(Ki("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function vh(n={}){const e=Pt(Kt()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ki("deaths"))||"[]");t.push({at:Date.now(),id:et.id,...n}),localStorage.setItem(Ki("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function Mh(){try{Kt()?.game?.gameplayStart?.()}catch{}}function yh(){try{Kt()?.game?.gameplayStop?.()}catch{}}function Gv(){return Bo}function Sh(){const n=Kt(),e=Pt(n?.ui,["openMenu"])??Pt(n,["openMenu"]);if(e)try{return e(),Vc(!0),!0}catch{}const t=Pt(n?.portal,["showMenu"]);if(t)try{return t(!0),Vc(!0),!0}catch{}return!1}function Eh(){const n=Kt(),e=Pt(n?.portal,["reportEscape","escape","onEscape"])??Pt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function bh(n=!0){const e=Kt(),t=Pt(e?.portal,["showMenu"])??Pt(e?.ui,["showMenu"]);if(t)try{return t(!!n),Vc(!!n),!0}catch{}return Sh()}function Vv(){return et.outfit??null}function wh(){return{skinColor:et.skinColor??null,shirtColor:et.shirtColor??null,sleeveColor:et.sleeveColor??null,gloveColor:et.gloveColor??null,pantsColor:et.pantsColor??null,armScale:et.armScale??null,outfit:et.outfit??null}}function Vc(n){try{kc?.({open:n})}catch{}}function Th(n){kc=n;const e=Kt(),t=e?.ui??e,i=Pt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(r=>n?.(typeof r=="object"?r:{open:!!r}))}catch{}const o=Pt(t,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{kc=null}}function Ah(n){Hc.add(n);const e=Kt(),t=e?.character??e?.ui??e,i=Pt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>Wv())}catch{}return()=>Hc.delete(n)}function Wv(){for(const n of[...Hc])try{n()}catch{}}function Rh(n){Ha.add(n);const e=Kt(),t=e?.emotes??e?.character??e,i=Pt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const r of[...Ha])try{r(o)}catch{}})}catch{}return()=>Ha.delete(n)}function Ir(n){const e=Pt(Kt()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??et.outfit}async function yl(n=null){const e=Kt(),t=Pt(e?.character,["create","createCharacter","spawn","instantiate"]);if(!t)return null;const i=n??et.outfit;let o=null;try{o=await t(i?{outfit:i,outfitKey:i}:{})}catch{try{o=await t()}catch{return null}}if(o==null)return null;if(i){const r=Pt(o,["dress"]);if(r)try{await r(i)}catch{}try{await Promise.resolve(e?.character?.dress?.(i))}catch{}}return o}function Wc(){const n=Kt()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function Ch(n){const e=Kt(),t=e?.settings??e,i=Pt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??Wc()))}catch{}try{n?.(Wc())}catch{}return()=>{}}function Br(n={}){const e=Kt(),t=e?.stats;for(const[r,s]of Object.entries(n)){if(s==null)continue;const a=t?Pt(t,["report","send","increment","set","record","track"]):null;if(a)try{Promise.resolve(a(r,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,o=i?Pt(i,["submitScore","submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}const Ds=new Set;let ld=!1;function Ga(n){if(n)for(const e of Ds)try{e(n)}catch{}}async function Xv(){if(ld)return;ld=!0;const n=await hh(),e=n?.game;if(e)for(const t of["onPlayerState","onPlayerUpdate","onStateUpdate","onRemoteState"]){const i=e[t];if(typeof i=="function")try{i.call(e,o=>Ga(o))}catch{}}setInterval(()=>{if(!Ds.size)return;const t=n?.game??n?.api;for(const i of["getPlayerStates","getStates","getRoomState","getPlayersState"]){const o=t?.[i];if(typeof o=="function"){try{Promise.resolve(o.call(t)).then(r=>{if(Array.isArray(r))for(const s of r)Ga(s);else r&&typeof r=="object"&&Ga(r)}).catch(()=>{})}catch{}break}}},500)}function Ph(n){return typeof n=="function"&&Ds.add(n),Xv(),()=>Ds.delete(n)}typeof window<"u"&&(window.Boxity={init:fh,getPlayer:ph,onPlayerJoin:_l,onPlayerLeave:xl,sendPlayerState:mh,getRoomPlayers:vl,saveData:gh,loadData:_h,isCreator:Ml,submitScore:xh,reportDeath:vh,gameplayStart:Mh,gameplayStop:yh,getPlatformEnv:Gv,openMenu:Sh,onMenu:Th,onReset:Ah,onEmote:Rh,dressOutfit:Ir,createCharacter:yl,getSettings:Wc,onSettings:Ch,reportStats:Br,onPlayerState:Ph,reportEscape:Eh,showMenu:bh,getOutfit:Vv,getAppearance:wh});const Bi=document.createElement("div");Bi.id="death-overlay";document.body.appendChild(Bi);const _n=document.querySelector("#world"),Sn=new zx({canvas:_n,antialias:!0});Sn.setPixelRatio(Math.min(window.devicePixelRatio,2));Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Ld;Sn.outputColorSpace=Mn;const je=new Gp;je.background=new tt(10213887);je.fog=new ol(10213887,90,260);const bt=new Fn(76,1,.1,500);je.add(new Zp(14217983,6967612,2.15));const js=new Qp(16774105,3.2);js.position.set(-35,75,35);js.castShadow=!0;js.shadow.mapSize.set(2048,2048);je.add(js);const kn=(n,e=.82)=>new Ie({color:n,roughness:e}),Ce=(n,e,t,i,o={})=>{const r=new te(new rt(...e),kn(t));return r.position.set(...i),r.castShadow=o.castShadow??!0,r.receiveShadow=o.receiveShadow??!0,n.add(r),r},Js=(n,e,t,i)=>{const o=new te(new Yi(...e),kn(t));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},Ye=new he,Dt=new he;je.add(Ye,Dt);Js(Ye,[18,18],4871520,65);Ce(Ye,[18,1.1,18],3752526,[0,64.35,0]);const ji=kn(3042776);Ce(Ye,[18,3.2,.5],3752526,[0,66.6,-8.9]);Ce(Ye,[.5,3.2,6.9],3752526,[-8.9,66.6,-5.45]);Ce(Ye,[.5,3.2,6.9],3752526,[-8.9,66.6,5.45]);Ce(Ye,[.5,.6,3.9],3752526,[-8.9,67.9,0]);Ce(Ye,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Ce(Ye,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Ce(Ye,[18,.35,18],3752526,[0,68.35,0]);Ce(Ye,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Ce(Ye,[.14,1.05,4.3],10475759,[-8.6,67.15,-4.1]);Ce(Ye,[.14,1.05,4.3],10475759,[-8.6,67.15,4.1]);Ce(Ye,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Ce(Ye,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Ce(Ye,[.6,4,.35],ji,[8.9,66.9,-2.7]);Ce(Ye,[.6,4,.35],ji,[8.9,66.9,2.7]);Ce(Ye,[.35,.35,5.4],16734017,[8.9,68.1,0]);Ce(Ye,[.24,.5,17.4],ji,[-9.1,67.5,0]);Ce(Ye,[.24,.5,6],ji,[9.1,67.5,-5.7]);Ce(Ye,[.24,.5,6],ji,[9.1,67.5,5.7]);Ce(Ye,[6,2.3,2.4],3752526,[0,66.35,10.1]);Ce(Ye,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Ce(Ye,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Ce(Ye,[.3,2.7,1.5],ji,[0,68.1,-20.7]);Ce(Ye,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Ce(Ye,[.32,.32,13.5],5660265,[n,63.5,.4]),Ce(Ye,[.16,1.3,.16],5660265,[n,64.2,3.4]),Ce(Ye,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Ce(Ye,[.55,1.1,.55],2304047,[0,69.05,0]);const Qs=new he;for(let n=0;n<4;n+=1){const e=new te(new rt(.5,.08,11.2),kn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,Qs.add(e)}Qs.position.set(0,69.65,0);Ye.add(Qs);const ea=new he;for(const n of[-1,1]){const e=new te(new rt(.08,2.3,.28),kn(1909030));e.position.y=n*1.05,ea.add(e)}ea.position.set(.62,67.7,-20.7);Ye.add(ea);function qv(n){const e=new he;Ce(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),Ce(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Ce(e,[.8,.8,6.5],3752526,[0,3,-6.2]),Ce(e,[.25,2.2,1.2],n,[0,4.3,-9]),Ce(e,[.2,.45,3.4],3752526,[0,5,-8.6]),Ce(e,[.4,.9,.4],2304047,[0,4.35,0]),Ce(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Ce(e,[.18,.18,6.2],5660265,[o,.95,.2]),Ce(e,[.14,1.2,.14],5660265,[o,1.55,2.1]),Ce(e,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const t=new he;for(let o=0;o<4;o+=1){const r=new te(new rt(.36,.06,8.2),kn(1909030)),s=o*Math.PI/2;r.position.set(Math.sin(s)*4,0,Math.cos(s)*4),r.rotation.y=s,t.add(r)}t.position.y=4.95,e.add(t);const i=new he;for(const o of[-1,1]){const r=new te(new rt(.07,1.9,.24),kn(1909030));r.position.y=o*.9,i.add(r)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const ei=qv(3042776);ei.group.position.set(27,60.5,-6);ei.group.rotation.y=.55;ei.group.visible=!1;je.add(ei.group);function Yv(n,e,t,i=1){const o=new he,r=kn(16055551);for(const[s,a,l,c]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new te(new qt(c,14,11),r);u.position.set(s,a,l),o.add(u)}o.position.set(n,e,t),o.scale.setScalar(i),Ye.add(o)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;Yv(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}Ce(Ye,[.32,.32,.32],4474961,[-32,65.16,6]);const Sl=new te(new wt(.4,.46,1.85,16),kn(9517624));Sl.position.set(-32,66.15,6);Sl.castShadow=!0;Ye.add(Sl);const Lh=new te(new qt(.4,16,10),kn(9517624));Lh.position.set(-32,67.05,6);Ye.add(Lh);Ce(Ye,[1,.12,.12],7830403,[-32,67.17,6]);const El=[{shop:"guns",x:-46,z:-7,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:-38,z:-7,accent:"#7dffbd",title:"🎒 EQUIPAMIENTOS"}];function $v(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const r=new Yp(t);return r.colorSpace=Mn,r}for(const n of El){const e=new he;Ce(e,[2.9,1,1.9],6122322,[0,.5,0]),Ce(e,[2.9,1,1.9],6714714,[0,1.5,0]),Ce(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Ce(e,[.16,.16,.16],3094056,[i,2.98,o]);const t=new te(new Yi(3.1,1),new Ft({map:$v(n.title,n.accent),side:ln}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),Ye.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,-5.45,.24,6.9],[-8.85,5.45,.24,6.9],[8.85,0,.24,18]])Ce(Ye,[t,.22,i],14150133,[n,66.05,e]),Ce(Ye,[t,.18,i],12573162,[n,65.55,e]),Ce(Ye,[t,.85,i],15923452,[n,65.85,e]);const Ln=new he;Ye.add(Ln);const Kv=Js(Ln,[40,26],4871520,65);Kv.position.x=-38;Ce(Ln,[40,1.1,26],3752526,[-38,64.35,0]);Ce(Ln,[40,.35,26],3752526,[-38,68.35,0]);Ce(Ln,[.3,1.05,26],15923452,[-57.85,65.85,0]);Ce(Ln,[40,1.05,.3],15923452,[-38,65.85,-12.85]);Ce(Ln,[40,1.05,.3],15923452,[-38,65.85,12.85]);Ce(Ln,[.3,1.05,13.5],15923452,[-18.15,65.85,-6.25]);Ce(Ln,[.3,1.05,13.5],15923452,[-18.15,65.85,6.25]);const Zv=Js(Ln,[10,12],4542298,65);Zv.position.x=-13.5;Ce(Ln,[10,1.1,12],3752526,[-13.5,64.35,0]);Ce(Ln,[10,.9,.3],15923452,[-13.5,65.85,-6.15]);Ce(Ln,[10,.9,.3],15923452,[-13.5,65.85,6.15]);Ye.traverse(n=>{n.frustumCulled=!1});ei.group.traverse(n=>{n.frustumCulled=!1});const Va=new Map;function bl(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return Va.has(t)||Va.set(t,new Ie({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),Va.get(t)}function fe(n,e,t,i,o={}){const r=new te(new rt(...e),bl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=o.receiveShadow??!0,n.add(r),r}function zn(n,e,t,i,o,r,s={}){const a=new te(new wt(e,t,i,s.segments??10),bl(o,s));return a.position.set(...r),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Ni(n,e,t,i,o={}){const r=new te(new qt(e,o.segments??9,Math.max(6,(o.segments??9)-2)),bl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=!0,n.add(r),r}Js(Dt,[200,200],6928482,0);Ce(Dt,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])Ce(Dt,[5,.1,5],13877401,[n,.08,e]);const Lt=new he;Lt.position.set(0,0,-25);fe(Lt,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});fe(Lt,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});fe(Lt,[2.6,.03,2.6],12729147,[0,.63,0]);fe(Lt,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])fe(Lt,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const wl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of wl){fe(Lt,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),fe(Lt,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])fe(Lt,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])fe(Lt,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])fe(Lt,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of wl)fe(Lt,[.1,.1,.26],14147043,[n,1.66,e+.26]),fe(Lt,[.26,.1,.1],14147043,[n+.26,1.66,e]);fe(Lt,[.1,1,.1],7304057,[6.3,.5,6.26]);fe(Lt,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)fe(Lt,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);fe(Lt,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);fe(Lt,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);fe(Lt,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])fe(Lt,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),fe(Lt,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),fe(Lt,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),fe(Lt,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Dt.add(Lt);const Jt=new he;Jt.position.set(0,0,12);fe(Jt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});zn(Jt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});zn(Jt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});zn(Jt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});zn(Jt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});zn(Jt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=zn(Jt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)fe(Jt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])fe(Jt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])fe(Jt,[.09,.44,.55],2830132,[n-.6,.22,0]),fe(Jt,[.09,.44,.55],2830132,[n+.6,.22,0]),fe(Jt,[1.7,.06,.16],10251069,[n,.45,-.14]),fe(Jt,[1.7,.06,.16],10251069,[n,.45,.02]),fe(Jt,[1.7,.06,.16],10251069,[n,.45,.18]),fe(Jt,[1.7,.16,.06],10251069,[n,.72,-.24]),fe(Jt,[1.7,.16,.06],10251069,[n,.92,-.24]);Dt.add(Jt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new he;i.position.set(n,0,e),i.scale.setScalar(t),fe(i,[.3,.22,.5],6045736,[-.18,.08,.1]),fe(i,[.5,.22,.3],6045736,[.16,.08,-.12]),zn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),zn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Ni(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=fe(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const r=fe(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);r.rotation.x=.45;const s=fe(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Ni(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Ni(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Ni(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Ni(i,.5,5088090,[.15,4.4,.1],{segments:8}),Ni(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Ni(i,.09,15905076,[.85,3.5,.4],{segments:6}),Dt.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new he;t.position.set(n,0,e),zn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),zn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),fe(t,[.44,.07,.16],2830132,[.22,2.95,0]),fe(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[r,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])fe(t,[.2,.3,.02],16771496,[r,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=zn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=Ni(t,.07,16774084,[0,3.22,0],{segments:8});o.material=new Ft({color:16771496}),Dt.add(t)}const Tl=[],ud=[16747110,16042594,6924776,12684e3,7653524,15896495],Dh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Fo(n,e,t,i,o){const r=new he;fe(r,[.95,.95,.1],15984335,[0,0,0]),fe(r,[.72,.72,.06],10216179,[0,0,.05],Dh),fe(r,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(fe(r,[.28,.82,.05],7420448,[-.66,0,.05]),fe(r,[.28,.82,.05],7420448,[.66,0,.05])),r.position.set(e,2.45,t),r.rotation.y=i,n.add(r)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,o=n%3===0?9:7,r=n%3===0?8:7,s=3.5+n%3*.25,a=new he,l=s+.55;fe(a,[o+.35,.5,r+.35],9407364,[0,.25,0],{castShadow:!0}),fe(a,[o,s,r],ud[n%ud.length],[0,s/2+.5,0],{castShadow:!0});for(const p of[-1,1])for(const h of[-1,1])fe(a,[.3,s,.3],15984335,[p*(o/2-.15),s/2+.5,h*(r/2-.15)],{castShadow:!0});const c=r/2+.03;if(fe(a,[1.56,2.34,.14],7160867,[0,1.5,c],{castShadow:!0}),fe(a,[.68,2.12,.1],9067051,[-.37,1.45,c+.05]),fe(a,[.68,2.12,.1],9067051,[.37,1.45,c+.05]),fe(a,[.06,.22,.06],16765515,[-.13,1.4,c+.13]),fe(a,[.06,.22,.06],16765515,[.13,1.4,c+.13]),fe(a,[2.1,.16,1.1],11575434,[0,.58,c+.55],{castShadow:!0}),Fo(a,-o*.31,r/2+.06,0,!0),Fo(a,o*.31,r/2+.06,0,!0),Fo(a,o/2+.06,r*.2,-Math.PI/2,!1),Fo(a,o/2+.06,-r*.2,-Math.PI/2,!1),Fo(a,-o/2-.06,r*.2,Math.PI/2,!1),Fo(a,0,-r/2-.06,Math.PI,!1),n%3===0){fe(a,[1.7,.1,.9],9069112,[o*.31,1.85,r/2+.45],{castShadow:!0});for(let p=0;p<3;p+=1)fe(a,[.05,.4,.05],3948616,[o*.31-.7+p*.7,2.1,r/2+.86])}fe(a,[o+.5,.14,r+.5],10248010,[0,l-.07,0],{castShadow:!0});for(const[p,h,_,g]of[[0,(r+.5)/2-.09,o+.5,.18],[0,-((r+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,r+.5],[-((o+.5)/2-.09),0,.18,r+.5]])fe(a,[_,.34,g],8733767,[p,l+.14,h]);fe(a,[.66,1.15,.66],10571839,[o*.24,l+.5,-r*.18],{castShadow:!0}),fe(a,[.8,.14,.8],7224110,[o*.24,l+1.1,-r*.18]),fe(a,[.16,.16,.5],8211002,[o*.24,l+.72,-r*.18-.4]);const u=4,d=r/2+.05;for(let p=0;p<5;p+=1){const h=l*(5-p)/5,_=d+(p+.5)*u/5;fe(a,[2.1,h,u/5+.04],11963232,[0,h/2,_],{castShadow:p===0})}for(const p of[-1,1])fe(a,[.08,.08,u],6042668,[p*1,l*.5+.45,d+u/2]);fe(a,[.1,.5,.1],3948616,[-o*.31,2.75,r/2+.62]),fe(a,[.6,.42,.05],3027768,[-o*.31,2.52,r/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Dt.add(a),Tl.push({x:t,z:i,angle:e,width:o,depth:r,roofHeight:l,stairLength:u})}const Wa=$s.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Wa.length;n+=1){const e=n*Math.PI*2/Wa.length,t=Wa[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Dt.add(i);const o=new te(new wt(.42,.42,.08,20),kn(16766814));o.position.set(i.position.x,.05,i.position.z),Dt.add(o)}const Al=[];function fi(n,e){let t=0;for(const i of Tl){const o=n-i.x,r=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),l=o*s+r*a,c=-o*a+r*s;Math.abs(l)<=i.width/2&&Math.abs(c)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(l)<1.15&&c>=u&&c<=d){const p=(c-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-p))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of Al)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const nn=.45,bn=[],sr=[];for(const n of El)bn.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});bn.push({minX:-58,maxX:-57.7,minZ:-13,maxZ:13,bottom:65,top:66.4},{minX:-58,maxX:-18,minZ:-13,maxZ:-12.7,bottom:65,top:66.4},{minX:-58,maxX:-18,minZ:12.7,maxZ:13,bottom:65,top:66.4},{minX:-18.3,maxX:-18,minZ:-13,maxZ:-6,bottom:65,top:66.4},{minX:-18.3,maxX:-18,minZ:6,maxZ:13,bottom:65,top:66.4},{minX:-18.5,maxX:-8.5,minZ:-6.3,maxZ:-6,bottom:65,top:66.3},{minX:-18.5,maxX:-8.5,minZ:6,maxZ:6.3,bottom:65,top:66.3});bn.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])bn.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])sr.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])sr.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of wl)sr.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])sr.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});sr.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const jv=3816770;function ar(n,e,t,i){fe(Dt,[t,.06,i],jv,[n,.03,e])}function Hn(n,e,t,i){fe(Dt,[t,.1,i],11581117,[n,.05,e])}function Rl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Dt,[1.7,.02,.2],15913547,[i,.07,t])}function Cl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Dt,[.2,.02,1.7],15913547,[t,.07,i])}ar(19.9,-25,28.2,6);ar(-19.9,-25,28.2,6);ar(0,24,68,6);ar(-34,-.5,6,55);ar(34,-.5,6,55);ar(0,-14.6,6,9.6);Rl(7.4,33,-25);Rl(-33,-7.4,-25);Rl(-32,32,24);Cl(-26,25,-34);Cl(-26,25,34);Cl(-18,-11.5,0);Hn(19.9,-28.7,28.2,1.3);Hn(19.9,-21.3,28.2,1.3);Hn(-19.9,-28.7,28.2,1.3);Hn(-19.9,-21.3,28.2,1.3);Hn(0,20.7,68,1.3);Hn(0,27.3,68,1.3);Hn(-36.6,-.5,1.3,55);Hn(-30.3,-.5,1.3,55);Hn(36.6,-.5,1.3,55);Hn(30.3,-.5,1.3,55);Hn(-3.7,-14.6,1.3,9.6);Hn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])fe(Dt,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),fe(Dt,[t+.2,.25,i+.2],7224110,[n,3.12,e]),bn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function Ih(n,e,t,i,o,r){fe(Dt,[t,o,i],r,[n,o/2,e],{castShadow:!0}),fe(Dt,[t+.2,.14,i+.2],7224110,[n,o+.07,e]),bn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:o}),Al.push({x:n,z:e,hx:t/2,hz:i/2,h:o})}for(const[n,e,t,i,o,r]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])Ih(n,e,t,i,o,r);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])Ih(n,e,2.4,.55,.95,13225684);function kr(n,e,t,i=!1){const o=new he;fe(o,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),fe(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],Dh),fe(o,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,l]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const c=zn(o,.33,.33,.24,1909030,[a,.33,l],{segments:10});c.rotation.x=Math.PI/2}fe(o,[.1,.16,.42],16774084,[2.12,.72,.55]),fe(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,e),i&&(o.rotation.y=Math.PI/2),Dt.add(o);const r=i?1.05:2.2,s=i?2.2:1.05;bn.push({minX:n-r,maxX:n+r,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),Al.push({x:n,z:e,hx:r,hz:s,h:1.4})}kr(24,-26.9,12729147);kr(-24,-23.1,3042776);kr(28,25.8,15315516);kr(-28,22.2,5088090);kr(2.2,-12.4,3042776,!0);function Jv(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),r=i.material.uuid;e.has(r)||e.set(r,{material:i.material,geometries:[],casts:!1});const s=e.get(r);s.geometries.push(o),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:r}of e.values()){const s=o.length>1?Bx(o):o[0];if(!s)continue;const a=new te(s,i);a.castShadow=r,a.receiveShadow=!0,n.add(a);for(const l of o)l!==s&&l.dispose()}}Jv(Dt);function Is(n){const e=n.y+1.7;for(const t of bn){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),o=Math.max(t.minZ,Math.min(n.z,t.maxZ)),r=n.x-i,s=n.z-o,a=r*r+s*s;if(!(a>=nn*nn))if(a>1e-6){const l=Math.sqrt(a);n.x=i+r/l*nn,n.z=o+s/l*nn}else{const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,p=Math.min(l,c,u,d);p===l?n.x=t.minX-nn:p===c?n.x=t.maxX+nn:p===u?n.z=t.minZ-nn:n.z=t.maxZ+nn}}for(const t of sr){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,o=n.z-t.z,r=i*i+o*o,s=t.r+nn;if(r>=s*s||r<=1e-6)continue;const a=Math.sqrt(r);n.x=t.x+i/a*s,n.z=t.z+o/a*s}for(const t of Tl){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,o=n.z-t.z,r=Math.cos(t.angle),s=Math.sin(t.angle),a=i*r+o*s,l=-i*s+o*r,c=t.width/2,u=t.depth/2,d=Math.max(-c,Math.min(a,c)),p=Math.max(-u,Math.min(l,u)),h=a-d,_=l-p,g=h*h+_*_;if(g>=nn*nn)continue;let m=a,f=l;if(g>1e-6){const y=Math.sqrt(g);m=d+h/y*nn,f=p+_/y*nn}else{const y=c+nn-Math.abs(a),b=u+nn-Math.abs(l);y<b?m=(a<0?-1:1)*(c+nn):f=(l<0?-1:1)*(u+nn)}n.x=t.x+m*r-f*s,n.z=t.z+m*s+f*r}}function dd(n,e,t={}){return{shirt:n??3503301,skin:e??14989722,sleeve:t.sleeve??null,glove:t.glove??null,pants:t.pants??3160912,armScale:Vt.clamp(Number(t.armScale)||1,.8,1.3)}}function ta(n=3503301,e=14989722,t={}){const i=dd(n,e,t),o=new he,r=new Ie({color:i.shirt,roughness:.78}),s=new Ie({color:i.skin,roughness:.72}),a=new Ie({color:i.pants,roughness:.82}),l=new te(new yn(.64,1.28,.36,3,.09),r);l.position.y=1.03,l.castShadow=!0,o.add(l);const c=new te(new yn(.46,.46,.46,3,.1),s);c.position.y=1.8,c.castShadow=!0,o.add(c);const u=new Ie({color:1843496,roughness:.4});for(const _ of[-1,1]){const g=new te(new yn(.07,.09,.02,2,.01),u);g.position.set(_*.11,.04,-.23),c.add(g)}const d=i.armScale;for(const _ of[-1,1]){const g=new he,m=new te(new yn(.2*d,1,.2*d,3,.07),r);m.position.y=-.5,g.add(m);const f=new te(new yn(.21*d,.08,.21*d,3,.04),r.clone());f.material.color.multiplyScalar(.62),f.position.y=-1.02,g.add(f);const y=i.glove!=null?new Ie({color:i.glove,roughness:.68}):s,b=new te(new yn(.18*d,.24,.18*d,3,.055),y);b.position.y=-1.18,g.add(b);const v=new te(new wt(.085*d,.085*d,.08,12),new Ie({color:15920608,roughness:.9}));v.position.y=-1.04,g.add(v),g.position.set(_*.43,1.58,0),o.add(g)}const p=[];for(const _ of[-1,1]){const g=new te(new yn(.22,.72,.24,3,.07),a);g.position.set(_*.17,.36,0),o.add(g),p.push(g)}return{root:o,head:c,body:l,legs:p,setAppearance:_=>{const g=dd(_?.shirt??i.shirt,_?.skin??i.skin,{sleeve:_?.sleeve??i.sleeve,glove:_?.glove??i.glove,pants:_?.pants??i.pants,armScale:_?.armScale??i.armScale});r.color.set(g.shirt),s.color.set(g.skin),a.color.set(g.pants);for(const m of o.children)if(m.isGroup&&m.children.length>=3){const f=m.children[1],y=m.children[2];f?.material!==r&&f?.material?.color&&f.material.color.set(g.shirt).multiplyScalar(.62),y?.material!==s&&y?.material?.color&&g.glove!=null&&y.material.color.set(g.glove)}},spec:i}}function Qv(){const n=new he,e=new te(new Yi(1.1,.16),new Ft({color:2106412,transparent:!0,opacity:.85,side:ln,depthWrite:!1}));n.add(e);const t=new te(new Yi(1.02,.1),new Ft({color:4906624,side:ln,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const Qn=await fh()??ph(),Ge=_h("profile",{}),Tr={pistol:{mag:12,reserve:120},revolver:{mag:6,reserve:120},duals:{mag:24,reserve:120},ak27:{mag:30,reserve:120},shotgun:{mag:6,reserve:120},sniper:{mag:5,reserve:120},mg:{mag:100,reserve:120}},ys=["bandage","medkit"],eM=["grenade","bomb","molotov","c4"],hd=Array.isArray(Ge.ownedWeapons)?Ge.ownedWeapons:[],C={gameMode:Ge.gameMode==="teams"?"teams":"ffa",health:Number(Ge.health)||100,maxHealth:Number(Ge.maxHealth)||100,money:Number(Ge.money)||0,kills:Number(Ge.kills)||0,rebirths:Number(Ge.rebirths)||0,strength:Number(Ge.strength)||0,weaponId:Qt[Ge.weaponId]?Ge.weaponId:"fists",ownedWeapons:Array.isArray(Ge.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Ge.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Ge.ownedItems)?[...new Set(["rookie-belt",...Ge.ownedItems])]:["rookie-belt"],itemId:Ge.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Ge.supplies?.bandage??0))||0,energy:Math.max(0,Number(Ge.supplies?.energy??0))||0,medkit:Math.max(0,Number(Ge.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Ge.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Ge.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Ge.supplies?.molotov??0))||0,c4:Math.max(0,Number(Ge.supplies?.c4??0))||0,vest:Math.max(0,Number(Ge.supplies?.vest??0))||0},shield:Math.max(0,Number(Ge.shield??0))||0,abilities:Ge.abilities&&typeof Ge.abilities=="object"?{...Ge.abilities}:{},equippedAbility:gl[Ge.equippedAbility]?Ge.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(Ge.specialty)?Ge.specialty:"scout",pistolId:Qt[Ge.pistolId]?.category==="pistols"&&hd.includes(Ge.pistolId)?Ge.pistolId:"pistol",rifleId:Qt[Ge.rifleId]?.category==="rifles"&&hd.includes(Ge.rifleId)?Ge.rifleId:"ak27",utilityId:ys.includes(Ge.utilityId)?Ge.utilityId:"medkit",explosiveId:Bn[Ge.explosiveId]?.slot==="explosive"?Ge.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Ge.slot)?Ge.slot:"gun1",ammo:Object.fromEntries(Object.entries(Tr).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Ge.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(120,Math.max(0,Number(Ge.ammo?.[n]?.reserve??e.reserve))||0)}]))};C.maxHealth=Math.max(100,C.maxHealth);C.health=Math.min(C.maxHealth,C.health);const _o=ta(Qn.shirtColor??3503301,Qn.skinColor??14989722);je.add(_o.root);const ye=Dv({camera:bt,playerRoot:_o.root,head:_o.head,canvas:_n});function Uh(n={}){return{shirt:n.shirtColor??Qn.shirtColor??3503301,skin:n.skinColor??Qn.skinColor??14989722,sleeve:n.sleeveColor??null,glove:n.gloveColor??null,pants:n.pantsColor??3160912,armScale:n.armScale??1}}function tM(){const n=wh?.()??{},e=Uh(n);Qn.skinColor=e.skin,Qn.shirtColor=e.shirt,_o.setAppearance(e),ye.rig.setPalette(e),n.outfit?Ir(n.outfit):Ir(Qn.outfit??null)}tM();let $=_o.root;$.position.set(-38,65,3);let nM=null;try{const n=await yl(Qn.outfit);if(n?.isObject3D){n.updateWorldMatrix(!0,!0);const e=new nr().setFromObject(n),t=new L;e.getSize(t),t.y>.01&&n.scale.multiplyScalar(1.8/t.y),n.position.set(0,0,0),n.rotation.set(0,0,0),n.traverse(i=>{(i.isMesh||i.isSkinnedMesh)&&/head|cara|face/i.test(String(i.name||""))&&(i.visible=!1)}),_o.root.add(n);for(const i of _o.root.children)i===bt||i===n||(i.visible=!1);nM=n}}catch{}ye.yaw=0;const li=new he,iM=new te(new qt(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new Ie({color:16736109,roughness:.85,side:ln}));li.add(iM);const Nh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;Nh.push(new L(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new L(0,-2.2,0))}li.add(new qp(new tn().setFromPoints(Nh),new sl({color:2830132})));li.position.y=3.6;li.visible=!1;$.add(li);const Ai=new te(new hi(.95,.06,10,32),new Ft({color:16777215,transparent:!0,opacity:.85}));Ai.rotation.x=-Math.PI/2;Ai.position.y=.18;Ai.visible=!1;$.add(Ai);const St=[];let Mt="sky",fn=0,on=!1,fd=!1,pd=0,md=0,gd=0,_d=0,Pl=!1,co=!1,Ho=null,xd=0,Us=!1,ki=65,Oi=!1,pn=null,Xa=0,Fh=0,xr="pistols",Ll=0,bi=1,ti=!1,cr=!1,Ns=!1,Oh=0,ni=new Map,Mo=!1,zh=0,Si=!1,Xc=0,ui=!1,yr=0;const oM=24e4,ee={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),shopCrossLinks:document.querySelector("#shop-cross-links"),shopLinkAmmo:document.querySelector("#shop-link-ammo"),shopLinkAbilities:document.querySelector("#shop-link-abilities"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},rM={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of ee.hotbarSlots)n.addEventListener("click",()=>Os(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Os(n.dataset.slot)},{passive:!1});ee.mute&&ee.mute.addEventListener("click",()=>{ee.mute.textContent=uv()?"🔇":"🔊"});ee.modeFfa&&ee.modeFfa.addEventListener("click",()=>Hh("ffa"));ee.modeTeams&&ee.modeTeams.addEventListener("click",()=>Hh("teams"));ee.podiumNext&&ee.podiumNext.addEventListener("click",Gh);ee.modeFfa&&ee.modeFfa.classList.toggle("active",C.gameMode==="ffa");ee.modeTeams&&ee.modeTeams.classList.toggle("active",C.gameMode==="teams");function vd(n){const e=C.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function sM(){const n={melee:{id:C.weaponId,count:""},gun1:{id:C.pistolId,count:vd(C.pistolId)},gun2:{id:C.rifleId,count:vd(C.rifleId)},explosive:{id:C.explosiveId,count:`x${C.supplies[C.explosiveId]??0}`},heal:{id:C.utilityId,count:`x${C.supplies[C.utilityId]??0}`}};for(const e of ee.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),o=e.querySelector(".slot-count");i&&(i.textContent=rM[t.id]??i.textContent),o&&(o.textContent=t.count),e.classList.toggle("active",C.slot===e.dataset.slot)}}function de(n){ee.toast.textContent=n,ee.toast.classList.add("visible"),clearTimeout(_d),_d=setTimeout(()=>ee.toast.classList.remove("visible"),1800)}const Fs={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},Md={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Bh=Array.from(document.querySelectorAll(".spec-card"));let Ss=0,yd=0,Sd=0;const Wi=[],qa=new ih;function aM(){return C.gameMode!=="teams"?[]:St.filter(n=>n.alive&&n.team==="red")}function qc(n){!Fs[n]||C.specialty===n||(C.specialty=n,Ot(),_v("draw"),st())}function cM(){const n=performance.now();if(ui||pn||Mo)return;if(Mt!=="town"||!ti&&!cr){de("📡 Las especialidades se usan en combate (pueblo).");return}if(C.specialty==="scout"){de("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<Ss){de(`⏳ Especialidad lista en ${Math.ceil((Ss-n)/1e3)}s`);return}Ss=n+Fs[C.specialty].cooldown;const e=fi($.position.x,$.position.z);C.specialty==="ammo"?lM(n,e):C.specialty==="medic"?uM(n,e):dM(n),yv(),st()}function lM(n,e){const t=new he,i=new te(new rt(.92,.56,.62),new Ie({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,t.add(i);const o=new te(new rt(.98,.09,.68),new Ie({color:2903847,roughness:.6}));o.position.y=.6,t.add(o);const r=new te(new rt(.96,.58,.16),new Ie({color:14266954,metalness:.5,roughness:.4}));r.position.y=.29,t.add(r),t.position.set($.position.x,e,$.position.z),je.add(t),Wi.push({kind:"ammo",group:t,until:n+18e3,tickAt:n,paid:new Set}),de("🎖️ Caja de Munición desplegada (18s)")}function uM(n,e){const t=new he,i=new te(new hi(2.6,.1,10,42),new Ie({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,t.add(i);const o=new te(new rt(.56,.36,.42),new Ie({color:15265522,roughness:.5}));o.position.y=.18,t.add(o);const r=new te(new rt(.3,.37,.44),new Ie({color:3056732,roughness:.5}));r.position.y=.18,t.add(r),t.position.set($.position.x,e,$.position.z),je.add(t),Wi.push({kind:"medic",group:t,aura:i,until:n+15e3,tickAt:n,paid:new Set}),de("🏥 Botiquín de Área desplegado (15s)")}function dM(n){const e=new he,t=new te(new rt(2.7,1.35,.18),new Ie({color:4872816,roughness:.55,metalness:.6}));t.position.y=.68,t.castShadow=!0,e.add(t);const i=new te(new rt(2.82,.12,.28),new Ie({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,e.add(i);const o=i.clone();o.position.y=.06,e.add(o);for(const p of[-1.28,1.28]){const h=new te(new rt(.14,.12,.7),new Ie({color:2568253,metalness:.6,roughness:.5}));h.position.set(p,.06,.12),e.add(h)}const r=ye.yaw,s=new L(-Math.sin(r),0,-Math.cos(r)),a=$.position.clone().addScaledVector(s,1.9),l=fi(a.x,a.z);e.position.set(a.x,l,a.z),e.rotation.y=r,je.add(e);const c=Math.abs(Math.cos(r))*1.42+Math.abs(Math.sin(r))*.2,u=Math.abs(Math.sin(r))*1.42+Math.abs(Math.cos(r))*.2,d={minX:a.x-c,maxX:a.x+c,minZ:a.z-u,maxZ:a.z+u,bottom:l,top:l+1.35};bn.push(d),Wi.push({kind:"shield",group:e,until:n+22e3,collider:d}),de("🛡️ Escudo Portátil desplegado (22s)")}function hM(n,e){for(let t=Wi.length-1;t>=0;t-=1){const i=Wi[t];if(e>=i.until){if(i.kind==="shield"){const r=bn.indexOf(i.collider);r>=0&&bn.splice(r,1)}je.remove(i.group),Wi.splice(t,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),e<i.tickAt)continue;i.tickAt=e+1e3;const o=[{isPlayer:!0,pos:$.position},...aM().map(r=>({isPlayer:!1,pos:r.root.position,bot:r}))];for(const r of o)if(!(Math.hypot(r.pos.x-i.group.position.x,r.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(r.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Tr)){const l=C.ammo[a];l.mag=Math.max(l.mag,Tr[a].mag),l.reserve+=Tr[a].mag}de("🎖️ Cargadores y reserva rellenados")}else r.bot.magLeft=Qt[r.bot.weaponId]?.mag??r.bot.magLeft,i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),C.money+=40,de("🎖️ Aliado abastecido +$40"),st());else i.kind==="medic"&&(r.isPlayer?C.health<C.maxHealth&&(C.health=Math.min(C.maxHealth,C.health+12)):(r.bot.health=Math.min(r.bot.maxHealth??100,r.bot.health+12),i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),C.money+=40,de("🏥 Aliado curado +$40"),st())))}}function fM(n){if(n.markMesh)return n.markMesh;const e=new te(new ll(.28),new Ft({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return e.renderOrder=999,e.position.y=2.85,n.root.add(e),n.markMesh=e,e}function pM(n){if(C.specialty!=="scout"||Mt!=="town"||!ti&&!cr||ui||n<yd)return;yd=n+600;const e=new L($.position.x,$.position.y+1.6,$.position.z),t=new L(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw));for(const i of St){if(!i.alive||i.isPlayer||C.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-e.x,r=i.root.position.z-e.z,s=Math.hypot(o,r);if(s>65||s<2||t.dot(new L(o/s,0,r/s))<.42)continue;const a=new L(o,i.root.position.y+1.4-e.y,r).normalize();qa.set(e,a),qa.far=Math.max(1,s-.6),!qa.intersectObject(Dt,!0).length&&(i.markedUntil=n+6e3,fM(i).visible=!0,C.money+=25,Sv(),de("📡 Enemigo marcado +$25"),st())}}function mM(n){for(const e of St){if(!e.markMesh)continue;const t=e.alive&&(e.markedUntil??0)>n;e.markMesh.visible=t,t&&(e.markMesh.rotation.y+=.035,e.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function gM(n){const e=ee.minimap?.getContext("2d");if(!e||Mt!=="town"||n-Sd<120)return;Sd=n;const t=150,i=t/2,o=(i-8)/55;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(13, 21, 38, 0.82)",e.fillRect(0,0,t,t);const r=$.position.x,s=$.position.z,a=ye.yaw,l=Math.cos(a),c=Math.sin(a),u=(h,_)=>{const g=h-r,m=_-s;return[i+(g*l-m*c)*o,i+(g*c+m*l)*o]},[d,p]=u(0,-25);e.fillStyle="#fbbf24",e.fillRect(d-4,p-4,8,8),e.strokeStyle="#fbbf2466",e.strokeRect(d-6,p-6,12,12);for(const h of St){if(!h.alive||h.isPlayer)continue;const[_,g]=u(h.root.position.x,h.root.position.z);if(Math.hypot(_-i,g-i)>i-5)continue;if(C.gameMode==="teams"&&h.team==="red"){e.fillStyle="#4ade80",e.beginPath(),e.arc(_,g,3.2,0,Math.PI*2),e.fill();continue}const m=(h.markedUntil??0)>n,f=(h.lastShotAt??0)>n-1200;!m&&!f||(e.fillStyle=m?"#ff2f3f":"#fb923c",e.beginPath(),e.arc(_,g,m?3.8:3,0,Math.PI*2),e.fill(),m&&(e.strokeStyle="#ff2f3f88",e.beginPath(),e.arc(_,g,6.2,0,Math.PI*2),e.stroke()))}e.fillStyle="#f5f7fa",e.beginPath(),e.moveTo(i,i-6),e.lineTo(i-4.2,i+5),e.lineTo(i+4.2,i+5),e.closePath(),e.fill(),e.restore()}function _M(){for(const n of Wi){if(n.kind==="shield"){const e=bn.indexOf(n.collider);e>=0&&bn.splice(e,1)}je.remove(n.group)}Wi.length=0,Ss=0;for(const n of St)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Bh)n.addEventListener("click",()=>qc(n.dataset.spec)),n.addEventListener("touchstart",e=>{e.preventDefault(),qc(n.dataset.spec)},{passive:!1});function kh(){const n=Qt[C.weaponId],e=$i.find(t=>t.id===C.itemId)??$i[0];return Math.round((n.damage+C.strength+(e.damage??0))*(1+C.rebirths*.2))}function xM(){return Qt[C.weaponId]??Qt.fists}function Hh(n){C.gameMode=n,Ot(),ee.modeFfa&&ee.modeFfa.classList.toggle("active",n==="ffa"),ee.modeTeams&&ee.modeTeams.classList.toggle("active",n==="teams"),ei&&(ei.group.visible=n==="teams"),ji.color.setHex(n==="teams"?12729147:3042776),de(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function Dl(){Ns=!0,Mo=!1,_M(),ee.podium&&(ee.podium.hidden=!0),Oh=performance.now()+oM,ni=new Map([["player",0]]),St.forEach((n,e)=>{n.team=C.gameMode==="teams"?e%2===0?"blue":"red":null,ei&&(ei.group.visible=C.gameMode==="teams"),ji.color.setHex(C.gameMode==="teams"?12729147:3042776),n.displayColor=C.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),ni.set(n.id,0)}),ee.teamScore&&(ee.teamScore.hidden=C.gameMode!=="teams"),de(C.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!"),Br({kills:C.kills,money:C.money})}function vM(){let n=0,e=0;for(const[t,i]of ni)t==="player"||St.find(r=>r.id===t)?.team==="red"?n+=i:e+=i;ee.teamScore&&(ee.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function MM(n){Ns=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:ni.get("player")??0}];for(const o of St)e.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:ni.get(o.id)??0});e.sort((o,r)=>r.kills-o.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(ee.podiumList){ee.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const r=e[o];if(!r)break;const s=document.createElement("div");s.className="podium-row";const a=r.id==="player"?` · +$${t[o]}`:"";s.textContent=`${i[o]} ${r.name} · ⚔️ ${r.kills} kills${a}`,ee.podiumList.append(s),r.id==="player"&&(C.money+=t[o])}if(C.gameMode==="teams"){const o=e.filter(l=>l.team==="red").reduce((l,c)=>l+c.kills,0),r=e.filter(l=>l.team==="blue").reduce((l,c)=>l+c.kills,0),s=o>=r?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${o} vs ${r} · +$400`:`🔵 Equipo Azul gana ${r} vs ${o}`,ee.podiumList.append(a),s==="red"&&(C.money+=400)}}Ot(),st(),fl(),Mo=!0,zh=n+9e3,ee.podium&&(ee.podium.hidden=!1),Br({kills:C.kills,money:C.money,wins:C.rebirths})}function Gh(){Mo=!1,ee.podium&&(ee.podium.hidden=!0),Dl()}function yM(n){if(!ti&&!cr){Ns=!1,ee.roundClock&&(ee.roundClock.hidden=!0),ee.teamScore&&(ee.teamScore.hidden=!0);return}if(Mo){n>=zh&&Gh();return}if(!Ns){Dl();return}const e=Math.max(0,Oh-n);if(ee.roundClock){ee.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),o=String(t%60).padStart(2,"0");ee.roundClock.textContent=`⏱ ${i}:${o}`}C.gameMode==="teams"&&vM(),e<=0&&MM(n)}function SM(){let n=null,e=14;for(const t of St){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-$.position.x,t.root.position.z-$.position.z);i<e&&(e=i,n=t)}n&&ni.set(n.id,(ni.get(n.id)??0)+1)}function Vh(){if(ui)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){Xc=performance.now();return}Si=!Si,de(Si?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function Ot(){gh("profile",C)}function Il(n){pn=n,ee.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Equipamientos",ee.shopCrossLinks&&(ee.shopCrossLinks.hidden=n!=="supplies"),wi(),ee.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function Ul(){pn=null,ee.shopModal.hidden=!0}function vn(n,e,t){if(C.money<t){de("No tienes suficiente dinero.");return}C.money-=t,C.ammo[n].reserve+=e,zr(),Ot(),st(),wi(),de(`Munición +${e} (reserva: ${C.ammo[n].reserve}).`)}function EM(n,e,t){if(t){de(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(C.money<n.price){de("No tienes suficiente dinero.");return}C.money-=n.price,C.ownedWeapons.push(n.id);const i=Tr[n.id];i&&(C.ammo[n.id]={mag:i.mag,reserve:i.reserve}),zr()}n.type==="gun"?n.category==="pistols"?(C.pistolId=n.id,C.slot="gun1"):(C.rifleId=n.id,C.slot="gun2"):(C.weaponId=n.id,C.slot="melee"),Ot(),Wo(),st(),wi(),de(`${n.name} equipado.`)}function bM(n){if(n.price&&C.money<n.price){de("No tienes suficiente dinero.");return}n.price&&(C.money-=n.price),C.abilities[n.id]=1,zr(),C.equippedAbility=n.id,abilityState.readyAt=0,Ot(),st(),wi(),de(`${n.name} comprada y equipada en [F] (3.0s).`)}function wM(n){C.equippedAbility=n.id,Ot(),st(),wi(),de(`${n.name} equipada en [F].`)}function TM(n,e,t){if(C.money<t){de("No tienes suficiente dinero.");return}C.money-=t,C.abilities[n.id]=e+1,zr(),Ot(),st(),wi(),de(`${n.name} mejorada a Nv${e+1} (${(Zs(e+1)/1e3).toFixed(1)}s).`)}function wi(){if(ee.shopItems.replaceChildren(),!pn)return;const n=(e,t,i,o)=>{const r=document.createElement("div");r.className="catalog-item",o&&Object.assign(r.style,o);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),r.append(s,a),ee.shopItems.append(r),r};if(pn==="guns"){ee.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",xr===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{xr=e.id,wi()}),ee.shopTabs.append(t)}for(const e of $s.filter(t=>t.category===xr)){const t=C.ownedWeapons.includes(e.id),i=e.category==="pistols"?C.pistolId===e.id:e.category==="rifles"?C.rifleId===e.id:C.weaponId===e.id,o=!!e.requiredKills&&C.kills<e.requiredKills,r=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${r}${o?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>EM(e,t,o))}if(xr==="melee")for(const e of $i.filter(t=>t.type==="belt")){const t=C.ownedItems.includes(e.id),i=C.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(C.money<e.price){de("No tienes suficiente dinero.");return}C.money-=e.price,C.ownedItems.push(e.id)}C.itemId=e.id,Ot(),st(),wi(),de(`${e.name} equipado.`)})}else xr==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>vn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300)))}else if(pn==="abilities")for(const e of dh){const t=C.abilities[e.id]??0,i=pl[e.rarity],o=C.equippedAbility===e.id,r=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(Zs(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${r} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":o?"Equipada [F]":"Equipar",()=>t===0?bM(e):wM(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<ml){const l=Tv(e,t),c=document.createElement("button");c.textContent=`⬆️ Mejorar (+1s) · $${l.toLocaleString("es-ES")}`,c.addEventListener("click",()=>TM(e,t,l)),a.append(c)}else{const l=document.createElement("span");l.textContent="⬆️ MÁX 7s",l.className="ability-max",a.append(l)}s.append(a)}else if(pn==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>vn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300));else for(const e of $i.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${C.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(C.money<e.price){de("No tienes suficiente dinero.");return}C.money-=e.price,t?e.id==="vest"?(C.shield=Math.min(100,C.shield+e.shield),de(`${e.name}: escudo ${C.shield}.`)):(Ll=performance.now()+e.speedBoost*1e3,de(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(C.supplies[e.id]=(C.supplies[e.id]??0)+1,zr(),de(`${e.name} comprado (llevas ${C.supplies[e.id]}).`)),Ot(),st(),wi()})}}function Jo(){return C.slot==="gun1"?Qt[C.pistolId]??null:C.slot==="gun2"?Qt[C.rifleId]??null:null}function Os(n){if(SLOTS.includes(n)){if(C.slot===n){if(n==="heal"){const e=ys[(ys.indexOf(C.utilityId)+1)%ys.length];C.utilityId=e,Ot(),Wo(),ye.rig.play("equip",performance.now()),st(),de(`Curación: ${Bn[e].name}`)}if(n==="explosive"){if(Xo){Jh(performance.now());return}const e=eM.filter(o=>(C.supplies[o]??0)>0);if(!e.length){de("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(C.explosiveId),i=e[(t+1)%e.length]??e[0];C.explosiveId=i,Ot(),Wo(),ye.rig.play("equip",performance.now()),st(),de(`Explosivo: ${Bn[i].name}`)}return}C.slot=n,Ot(),Wo(),ye.rig.play("equip",performance.now()),st()}}function Wo(){const n=Jo();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";ye.rig.setWeapon(n.createMesh(),e)}else if(C.slot==="melee"){const e=C.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";ye.rig.setWeapon(e==="fists"?null:Qt[e].createMesh(),t)}else if(C.slot==="explosive"){const e=Bn[C.explosiveId].createMesh();e.userData.itemId=C.explosiveId,ye.rig.setWeapon(e,"item")}else if(C.slot==="heal"){const e=Bn[C.utilityId].createMesh();e.userData.itemId=C.utilityId,ye.rig.setWeapon(e,"item")}else ye.rig.setWeapon(null,"melee")}function st(){const n=`${bi}/16`;ee.room.textContent=n,ee.status.textContent=ti?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${bi}/3 mínimo para iniciar la pelea en el pueblo`,ee.health.textContent=`${Math.ceil(C.health)} / ${C.maxHealth}`,ee.damage.textContent=kh(),ee.money.textContent=`$${C.money}`,ee.kills.textContent=C.kills,ee.medkits.textContent=C.supplies[C.utilityId]??0,ee.bombs.textContent=C.supplies[C.explosiveId]??0,ee.shield.textContent=C.shield??0,ee.rebirths.textContent=C.rebirths,ee.zone.textContent=Mt==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=Jo(),t=e?C.ammo[e.id]:null;ee.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:C.slot==="melee"?i=`${Qt[C.weaponId].name} · ${$i.find(o=>o.id===C.itemId)?.name??""}`:C.slot==="heal"?i=`${Bn[C.utilityId].name} · click para usar`:C.slot==="explosive"?i=`${Bn[C.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",ee.weapon.textContent=i,ee.training.hidden=Mt!=="sky",document.body.classList.toggle("in-combat",Mt==="town");for(const o of Bh)o.classList.toggle("active",o.dataset.spec===C.specialty);ee.specHint&&(ee.specHint.textContent=Mt==="sky"?`${Fs[C.specialty].icon} ${Fs[C.specialty].hint}`:""),ee.modePanel&&(ee.modePanel.hidden=Mt!=="sky"||ti),ee.portal.hidden=!0,ee.rebirth.disabled=C.money<1500,sM(),Zh()}const Ed=["bat","chair","pistol","ak27"];function bd(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],o=ta(i);o.root.position.set(e.x,e.y,e.z);const r=Qv();r.group.position.y=2.35,o.root.add(r.group);const s=Qt[Ed[n%Ed.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),je.add(o.root);const l=performance.now();St.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:r,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:l+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const wd=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function AM(n,e){const t=wd[e]??wd[2];return t[Math.floor(n.phase*13+e)%t.length]}function RM(n,e,t){const i=Qt[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function Wh(){if(!ti){ti=!0,fl();for(let n=St.length-1;n>=0;n-=1)St[n].practice||(je.remove(St[n].root),St.splice(n,1));bi>=3&&Ml()&&(bd(0,{x:4,y:0,z:-6}),bd(1,{x:-5,y:0,z:-8})),de("¡Combate abierto! Usa el portal para saltar al pueblo."),st()}}function CM(n){Mt=n,Oi=!1,li.visible=!1,$.position.set(-38,65,3),ye.yaw=0,fn=0,on=!0,ki=65,C.health=C.maxHealth,uh(),de("De vuelta en el Lobby del Cielo."),st()}function PM(){Mt="town",Dl(),Oi=!1,li.visible=!1,$.position.set(0,40,0),fn=-2,on=!1,ki=40,st(),de("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function LM(n=1/0){let e=null,t=n;for(const i of St){if(!i.alive||C.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-$.position.x,i.root.position.z-$.position.z),r=new L(i.root.position.x-$.position.x,0,i.root.position.z-$.position.z).normalize(),s=new L(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw));o<t&&(s.dot(r)>.1||o<1.25)&&(e=i,t=o)}return e?{opponent:e,distance:t}:null}function DM(){const n=performance.now(),e=xM(),t=$i.find(r=>r.id===C.itemId)??$i[0];if(n<pd)return;pd=n+Math.max(230,e.cooldown+(t.cooldown??0)),ye.rig.play("attack",n),Qu(!1);const i=LM(e.reach+t.reach);if(!i||Mt!=="town")return;Qu(!0),Bs(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=kh();Cn("fury")&&(o=Math.round(o*1.5)),Cn("godmode")&&(o*=2),Zi(i.opponent,o,n)?(de("¡Victoria! +$100"),st()):(Cn("vampire")&&Fl(Math.round(o*.5)),de(`Golpe: ${o} de daño`))}function IM(){const n=Jo();if(n){Xh(n);return}if(C.slot==="explosive"){jh(C.explosiveId);return}if(C.slot==="heal"){Yh(C.utilityId);return}DM()}function zs(n,e){const t=new Jd(new tn().setFromPoints([n,e]),new sl({color:16769658,transparent:!0,opacity:.9}));je.add(t),tracers.push({line:t,expires:performance.now()+90})}const UM=new Ie({color:14263361,metalness:.9,roughness:.3});function NM(n,e){const t=new te(new wt(.018,.018,.055,8),UM);t.position.copy(n),t.rotation.z=Math.PI/2,je.add(t);const i=new L().crossVectors(e,new L(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new L(0,1.7,0)),spin:new L(Math.random()*14,Math.random()*14,Math.random()*14)})}function Xh(n){const e=performance.now();if(e<Xa||reloading)return;const t=C.ammo[n.id];if(t.mag<=0){Xa=e+320;return}Xa=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&Nl(),ye.rig.play("shoot",e),hv(n.id);const i=new ih;i.far=n.range;const o=bt.getWorldPosition(new L),r=bt.getWorldDirection(new L),s=ye.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new L):o;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const l=ye.rig.weapon?.userData.eject;NM(l?l.getWorldPosition(new L):a.clone(),r);const c=n.pellets??1,u=new Map;for(let d=0;d<c;d+=1){const p=r.clone(),h=n.spread*(co?.45:1);h&&d>0&&(p.x+=(Math.random()-.5)*h*2,p.y+=(Math.random()-.5)*h*2,p.z+=(Math.random()-.5)*h*2,p.normalize());const _=new Vs(o,p);let g=null,m=n.range;for(const b of St){if(!b.alive||C.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,_.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(p);R>0&&R<m&&(g=b,m=R)}const f=o.clone().addScaledVector(p,m);if(!g&&Mt==="town"){i.set(o,p);const b=i.intersectObject(Dt,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,f.copy(b.point),Bs(b.point,16765515,6,3.2))}if(zs(a,f),!g)continue;let y=n.damage*(1+C.rebirths*.2);n.id==="shotgun"&&(y*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(y*=m>=50?1.4:m<=15?.7:1),y=Math.round(y),Cn("fury")&&(y=Math.round(y*1.5)),Cn("godmode")&&(y*=2),u.set(g,(u.get(g)??0)+y)}for(const[d,p]of u){const h=Zi(d,p,e);if(Bs(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),mv(),Cn("vampire")&&Fl(Math.round(p*.5)),h?de("¡Baja! +$100"):c===1&&de(`Impacto: ${p} de daño`),Cn("explosive")){const _=new te(new qt(.8,14,10),new Ft({color:16753981,transparent:!0,opacity:.8}));_.position.copy(d.root.position),_.position.y+=1.1,Es(_,380,2.6);for(const g of St)!g.alive||g===d||Math.hypot(g.root.position.x-d.root.position.x,g.root.position.z-d.root.position.z)<=3&&Zi(g,25,e)}}st()}function Nl(){const n=Jo();if(!n||reloading)return;const e=C.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,Fh=performance.now()+1400,ye.rig.play("reload",performance.now()),fv())}function Yc(){C.health=C.maxHealth,Ot(),CM("sky")}function Fl(n){C.health=Math.min(C.maxHealth,C.health+n)}function Ur(n,e=null){if(!ui){if(pv(),OM(),zM(e),Cn("godmode")){st();return}if(Cn("guard")&&(n*=.2),C.shield>0){const t=Math.min(C.shield,n);C.shield-=t,n-=t}C.health=Math.max(0,C.health-n),C.health<=0&&(vh({zone:Mt,kills:C.kills}),SM(),ui=!0,yr=performance.now(),Mv(),Bi.classList.add("active"),ye.rig.rig&&(ye.rig.rig.visible=!1),de("💀 ¡Noqueado! Soltando el arma...")),st()}}function qh(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(ni.set("player",(ni.get("player")??0)+1),ye.rig.play("celebrate",e),C.kills+=1,C.money+=100,xh(C.kills),Br({kills:C.kills,money:C.money}),Ot())}function Zi(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&ni.set(i.id,(ni.get(i.id)??0)+1),qh(n,t,!i),!0)}function Yh(n){const e=Bn[n];if(e){if((C.supplies[n]??0)<=0){de(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&C.health>=C.maxHealth){de("Ya tienes la salud completa.");return}C.supplies[n]-=1,Ot(),ye.rig.play("heal"),e.shield?(C.shield=Math.min(100,C.shield+e.shield),de(`${e.name}: escudo ${C.shield}.`)):e.speedBoost?(Ll=performance.now()+e.speedBoost*1e3,de(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Fl(Math.round(C.maxHealth*e.heal)),de(`${e.name} usado: ${Math.ceil(C.health)} / ${C.maxHealth} HP.`)),st()}}function Cn(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function Es(n,e,t=1){je.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const Ya=new Map;function FM(n,e=1){const t=`${n}|${e}`;return Ya.has(t)||Ya.set(t,new Ft({color:n,transparent:e<1,opacity:e})),Ya.get(t)}function Bs(n,e,t,i){for(let o=0;o<t;o+=1){const r=new te(new rt(.06,.06,.06),FM(e));r.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:r,expires:performance.now()+380+Math.random()*280,velocity:new L(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new L(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),je.add(r)}}function $h(n,e,t){gv();const i=new te(new ul(.6,1,28),new Ft({color:16769704,transparent:!0,opacity:.75,side:ln,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),je.add(i);for(let o=0;o<7;o+=1){const r=Math.random()*Math.PI*2,s=new te(new qt(.32+Math.random()*.3,8,6),new Ft({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(r)*.7,e+.6+Math.random()*.8,t+Math.sin(r)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new L(Math.cos(r)*1.6,1.4+Math.random()*1.2,Math.sin(r)*1.6),gravity:.6,fade:.7}),je.add(s)}Bs(new L(n,e+1,t),16753981,14,5)}function OM(){ee.damageVignette&&(ee.damageVignette.classList.add("active"),clearTimeout(ee.damageVignette._hideTimer),ee.damageVignette._hideTimer=setTimeout(()=>ee.damageVignette.classList.remove("active"),320))}function zM(n){if(!ee.damageIndicator||!n)return;const e=n.x-$.position.x,t=n.z-$.position.z,i=-Math.sin(ye.yaw),o=-Math.cos(ye.yaw),r=i*e+o*t,s=i*t-o*e;ee.damageIndicator.style.transform=`rotate(${Math.atan2(s,r)}rad)`,ee.damageIndicator.classList.add("visible"),clearTimeout(ee.damageIndicator._hideTimer),ee.damageIndicator._hideTimer=setTimeout(()=>ee.damageIndicator.classList.remove("visible"),650)}function BM(){return new L(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw))}function $a(n,e,t){n.health-=e,n.health<=0&&(qh(n,t),de("¡Baja! +$100"))}function Kh(){const n=performance.now(),e=C.equippedAbility?gl[C.equippedAbility]:null;if(!e){de("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){de("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){de(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!C.abilities[e.id]){de("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+Zs(C.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,Ai.material.color.set(pl[e.rarity].color),Ai.visible=!0,kM(e,n),Ot(),st()}function kM(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=BM().multiplyScalar(7);$.position.add(i),$.position.x=Vt.clamp($.position.x,-90,90),$.position.z=Vt.clamp($.position.z,-90,90),de("💨 ¡Embestida!");for(const o of St)o.alive&&Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)<=2.4&&$a(o,25,e);break}case"quake":{const i=new te(new hi(1,.14,10,32),new Ft({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set($.position.x,.25,$.position.z),Es(i,600,8);for(const o of St){if(!o.alive)continue;const r=o.root.position.x-$.position.x,s=o.root.position.z-$.position.z,a=Math.hypot(r,s);a<=8&&($a(o,30,e),o.root.position.x+=r/(a||1)*4,o.root.position.z+=s/(a||1)*4)}de("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new te(new qt(3.2,14,10),new Ft({color:10133928,transparent:!0,opacity:.55}));i.position.set($.position.x,1.4,$.position.z),Es(i,Zs(C.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},de("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=bt.getWorldDirection(new L),o=$.position.clone().addScaledVector(i,24);o.x=Vt.clamp(o.x,-90,90),o.z=Vt.clamp(o.z,-90,90),o.y=Mt==="town"?Math.max(fi(o.x,o.z),o.y-6):65,zs(bt.getWorldPosition(new L),$.position.clone().setY($.position.y+1.4)),$.position.copy(o),de("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=St.filter(o=>o.alive&&Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)<=15).sort((o,r)=>Math.hypot(o.root.position.x-$.position.x,o.root.position.z-$.position.z)-Math.hypot(r.root.position.x-$.position.x,r.root.position.z-$.position.z))[0];i&&(i.stunnedUntil=t,$a(i,25,e),zs($.position.clone().setY($.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),de("⚡ Relámpago Paralizante.");break}case"decoy":{const i=ta(8308991);i.root.position.copy($.position),i.root.position.y=fi($.position.x,$.position.z),je.add(i.root),abilityState.data.decoy=i.root,de("🪞 Clon Señuelo activo.");break}case"rocket":{fn=16,on=!1,ki=Math.max(ki,$.position.y),de("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new te(new hi(2,.12,10,32),new Ft({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set($.position.x,.35,$.position.z),Es(i,700,3);for(const o of St){if(!o.alive)continue;const r=$.position.x-o.root.position.x,s=$.position.z-o.root.position.z,a=Math.hypot(r,s);a<=15&&(o.root.position.x+=r/(a||1)*Math.max(0,a-3),o.root.position.z+=s/(a||1)*Math.max(0,a-3))}de("🧲 ¡Vórtice de Atracción!");break}case"guard":de("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":de("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":de("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":de("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":de("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":de("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":de("👑 Modo Dios del Ring: invencible + doble daño.");break}}function HM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&je.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},Ai.visible=!1,st())}function Zh(n=performance.now()){if(!ee.ability)return;const e=C.equippedAbility?gl[C.equippedAbility]:null;if(!e||!(C.abilities[e.id]>0)){ee.ability.textContent="⚡ [F] —",ee.ability.style.color="";return}const t=pl[e.rarity];Cn(e.id,n)?(ee.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,ee.ability.style.color=t.color):n<abilityState.readyAt?(ee.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,ee.ability.style.color="#94a3b8"):(ee.ability.textContent="⚡ [F] ✅",ee.ability.style.color=t.color)}let Xo=null;const bs=[],ws=[];function jh(n){const e=Bn[n];if(e){if(n==="c4"&&Xo){ye.rig.play("detonate"),Jh(performance.now());return}if((C.supplies[n]??0)<=0){de(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}C.supplies[n]-=1,Ot(),st(),n==="bomb"?VM(e):GM(e)}}function GM(n){ye.rig.play("throw");const e=ye.yaw,t=$.position.x-Math.sin(e)*.9,i=$.position.z-Math.cos(e)*.9,o=Mt==="town"?fi(t,i):65,r=n.createMesh();r.position.set(t,$.position.y+1.45,i),je.add(r),bombs.push({mesh:r,itemId:n.id,velocity:new L(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?de("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?de("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):de("📡 C4 lanzada: detona con Q o [4].")}function VM(n){ye.rig.play("throw");const e=ye.yaw,t=$.position.x-Math.sin(e)*1.1,i=$.position.z-Math.cos(e)*1.1,o=Mt==="town"?fi(t,i):65,r=n.createMesh();r.position.set(t,$.position.y+1.45,i),je.add(r);const s=new te(new Ws(n.blastRadius,36),new Ft({color:16723245,transparent:!0,opacity:.3,side:ln,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,o+.04,i),je.add(s),bombs.push({mesh:r,itemId:n.id,velocity:new L(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),de("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function Jh(n){if(!Xo)return;const e=Xo;Xo=null,Qh(e,n)}function WM(n,e,t,i,o){const r=new he;r.position.set(n,t+.05,e);const s=new te(new Ws(i.burnRadius,30),new Ft({color:16743213,transparent:!0,opacity:.35,side:ln,depthWrite:!1}));s.rotation.x=-Math.PI/2,r.add(s);for(let a=0;a<7;a+=1){const l=new te(new Xs(.22+Math.random()*.14,.8+Math.random()*.7,8),new Ft({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),c=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;l.position.set(Math.cos(c)*u,.4,Math.sin(c)*u),r.add(l)}je.add(r),bs.push({mesh:r,until:o+i.burnTime*1e3,nextTick:0,config:i})}function XM(n,e){for(let t=bs.length-1;t>=0;t-=1){const i=bs[t];if(e>=i.until){je.remove(i.mesh),i.mesh.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()}),bs.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let r=1;r<i.mesh.children.length;r+=1)i.mesh.children[r].scale.y=.8+.35*Math.sin(e/90+r*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const o=i.mesh.position;Mt==="town"&&Math.hypot($.position.x-o.x,$.position.z-o.z)<=i.config.burnRadius&&Math.abs($.position.y-o.y)<2.2&&Ur(i.config.burnDamage,o);for(const r of St)r.alive&&(C.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<=i.config.burnRadius&&Zi(r,i.config.burnDamage,e))}}function Qh(n,e){const t=Bn[n.itemId]??Bn.bomb,i=(n.zoneMesh??n.mesh).position,o=new te(new qt(1.1,20,14),new Ft({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),je.add(o),n.flash=o,$h(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of St)!s.alive||C.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Zi(s,t.blastDamage,e);Math.hypot($.position.x-i.x,$.position.z-i.z)<=t.blastRadius&&Ur(t.blastDamage,i),Ot(),st(),de(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function qM(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(je.remove(i.flash,i.mesh),i.zoneMesh&&je.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){WM(i.mesh.position.x,i.mesh.position.z,i.ground,Bn.molotov,e),je.remove(i.mesh),bombs.splice(t,1),de("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,Xo=i,de("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&e>=i.fuseEnd&&Qh(i,e)}}function Ol(){const n=performance.now();if(Mt==="sky"){for(const e of El)if(Math.hypot($.position.x-e.x,$.position.z-e.z)<2.9){pn===e.shop?Ul():Il(e.shop);return}}if(Mt==="sky"&&Math.hypot($.position.x+32,$.position.z-6)<2.2&&n-md>1800){md=n,C.strength+=1,C.maxHealth+=5,C.health=Math.min(C.maxHealth,C.health+15),Ot(),st(),de(`Entrenamiento: Fuerza ${C.strength} · Salud máxima ${C.maxHealth}`);return}if(Mt==="sky"&&Math.hypot($.position.x-8.4,$.position.z)<3){ti||cr?PM():de("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(Mt==="town"){const e=YM();if(e){const t=$s.find(i=>i.id===e.userData.weaponId);t&&C.ownedWeapons.includes(t.id)?(C.weaponId=t.id,C.slot="melee",Ot(),Wo(),st(),de(`${t.name} recogido.`)):t&&de(`Arma disponible en la armería: $${t.price}.`)}}}function YM(){let n=null,e=2.1;for(const t of Dt.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-$.position.x,t.position.z-$.position.z);i<e&&(n=t,e=i)}return n}function Ri(n,e){n==="attack"&&(Us=e,e&&IM()),n==="aim"&&(Pl=e),n==="reload"&&e&&Nl(),n==="jump"&&e&&on&&(Si=!1,fn=7.5,on=!1),n==="interact"&&e&&Ol(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),Vh()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Os(SLOTS[(SLOTS.indexOf(C.slot)+1)%SLOTS.length]),n==="ability"&&e&&Kh()}const Td={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Ol(),n.code==="KeyC"&&!n.repeat&&Vh(),n.code==="KeyT"&&!n.repeat&&!pn&&ye.rig.weapon&&ye.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!pn&&(ye.rig.play("celebrate",performance.now()),fl()),n.code==="KeyR"&&Nl(),n.code==="KeyQ"&&!n.repeat&&!pn&&Ri("attack",!0),n.code==="KeyF"&&!n.repeat&&Kh(),n.code==="KeyH"&&!n.repeat&&cM(),Md[n.code]&&(n.preventDefault(),qc(Md[n.code])),n.code==="Escape"&&(pn?Ul():Eh()&&bh()&&document.pointerLockElement&&document.exitPointerLock()),Td[n.code]&&Os(Td[n.code]),n.code==="Space"&&!n.repeat&&(Si=!1,Ri("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Ri("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),Pl=!1,Us=!1});let ef=!1;function tf(){return(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}function zl(){document.body.classList.toggle("touch-ui",ef||tf()&&window.innerWidth<=900)}window.addEventListener("touchstart",()=>{tf()&&(ef=!0,zl())},{passive:!0,capture:!0});window.addEventListener("resize",zl);zl();_n.addEventListener("contextmenu",n=>n.preventDefault());_n.addEventListener("mousedown",()=>{if(window.focus(),!(pn||Mo||ui)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});_n.addEventListener("mousedown",n=>{n.button===0&&Ri("attack",!0),n.button===2&&Ri("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Ri("attack",!1),n.button===2&&Ri("aim",!1)});const Nr=document.querySelector("#move-pad"),nf=document.querySelector("#joy-knob");let Fr=null;function ms(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function of(n){const e=Nr.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,o=n.clientX-t,r=n.clientY-i,s=e.width/2,a=Math.hypot(o,r),l=Math.min(a,s),c=a>0?o/a:0,u=a>0?r/a:0;nf.style.transform=`translate(${c*l*.6}px, ${u*l*.6}px)`;const d=s*.22;ms("forward",u<-d),ms("back",u>d),ms("left",c<-d),ms("right",c>d)}Nr.addEventListener("pointerdown",n=>{n.preventDefault(),Fr=n.pointerId,Nr.setPointerCapture(Fr),of(n)});Nr.addEventListener("pointermove",n=>{Fr===n.pointerId&&of(n)});for(const n of["pointerup","pointercancel"])Nr.addEventListener(n,e=>{if(Fr===e.pointerId){Fr=null,nf.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Ri(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Ri(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?Yh(C.utilityId):jh(C.explosiveId)});let ks=null;_n.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(ks=n.pointerId,Ho={x:n.clientX,y:n.clientY},_n.setPointerCapture(n.pointerId))});_n.addEventListener("pointermove",n=>{n.pointerId!==ks||!Ho||(ye.lookBy(n.clientX-Ho.x,n.clientY-Ho.y),Ho={x:n.clientX,y:n.clientY})});_n.addEventListener("pointerup",n=>{n.pointerId===ks&&(ks=null,Ho=null)});ee.training.addEventListener("click",Ol);ee.shopClose.addEventListener("click",Ul);ee.shopLinkAmmo?.addEventListener("click",()=>Il("ammo"));ee.shopLinkAbilities?.addEventListener("click",()=>Il("abilities"));ee.dev.hidden=!Ml();ee.dev.addEventListener("click",()=>{ti||(bi=3,st(),Wh())});ee.rebirth.addEventListener("click",()=>{if(C.money<1500){de("Necesitas $1500 para renacer.");return}C.money-=1500,C.rebirths+=1,C.maxHealth+=25,C.health=C.maxHealth,Br({wins:C.rebirths,money:C.money}),Ot(),st(),de("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});_l(()=>{bi=Math.min(16,bi+1),bi>=3?Wh():st()});xl(()=>{bi=Math.max(1,bi-1),st()});Th(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),yh();else if(Mh(),!("ontouchstart"in window)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});Ah(()=>{Yc(),de("🔄 Personaje reiniciado: de vuelta al Lobby.")});Rh(n=>{ye.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(vl?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Ir(e.outfit)});const qo=new Map;async function Ad(n,e){if(!n?.id||qo.has(n.id)||n.id===Qn.id)return;const t=Uh({skinColor:n.skinColor,shirtColor:n.shirtColor,sleeveColor:n.sleeveColor,gloveColor:n.gloveColor,pantsColor:n.pantsColor,armScale:n.armScale}),i=ta(t.shirt,t.skin,t),o=e%12*(Math.PI/6);i.root.position.set(-38+Math.sin(o)*4.5,65,3+Math.cos(o)*4.5),i.root.rotation.y=o+Math.PI,je.add(i.root);let r=i;try{const s=await yl(n.outfit);s?.isObject3D&&(s.position.copy(i.root.position),s.rotation.copy(i.root.rotation),je.add(s),i.root.visible=!1,r={root:s,avatar:i})}catch{}qo.set(n.id,r)}try{_l(n=>{const e=vl?.()??[],t=e.find(i=>i.id===n?.id);if(t?.outfit&&Ir(t.outfit),t)Ad(t,qo.size+1);else for(const[i,o]of e.entries())Ad(o,i+1)}),xl(n=>{const e=typeof n=="object"?n?.id:n,t=e?qo.get(e):null;t&&(je.remove(t.root??t.avatar?.root??t),qo.delete(e)),Bl.delete(e)})}catch(n){console.warn("[Boxity] room listeners",n)}const Bl=new Map;try{Ph?.(n=>{const e=n?.id;if(!e||e===Qn.id)return;const t=n.position??{};Bl.set(e,{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(n.yaw)||0,crouch:!!n.crouch})})}catch(n){console.warn("[Boxity] onPlayerState",n)}function $M(n){const e=Math.min(1,n*8);for(const[t,i]of qo){const o=i.root??i.avatar?.root??i,r=Bl.get(t);if(!o||!r)continue;o.position.lerp(new L(r.x,r.y,r.z),e);let s=r.yaw-o.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),o.rotation.y+=s*e;const a=r.crouch?.7:1;o.scale.y+=(a-o.scale.y)*e}}function KM(n={}){n.volume!==void 0&&dv(n.volume);const e=n.music??n.musicVolume;e!==void 0&&lv(e);const t=String(n.quality??"").toLowerCase();t==="low"?(Sn.setPixelRatio(1),Sn.shadowMap.enabled=!1):t==="medium"?(Sn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),Sn.shadowMap.enabled=!0):t==="high"&&(Sn.setPixelRatio(Math.min(window.devicePixelRatio,2)),Sn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(ye.sensitivity=Number(n.sensitivity)||1)}try{Ch(KM)}catch(n){console.warn("[Boxity] onSettings",n)}function ZM(){if(window.focus(),!(pn||Mo||ui)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}}window.focus();ZM();function rf(){const n=window.innerWidth,e=window.innerHeight;Sn.setSize(n,e,!1),bt.aspect=n/e,bt.updateProjectionMatrix()}window.addEventListener("resize",rf);rf();Wo();st();const jM=new t0,sf=[];for(const n of bn){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;sf.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+o},{x:e,z:t-o})}function Rd(n,e,t=24){let i=null,o=1/0;for(const r of sf){const s=Math.hypot(r.x-n.x,r.z-n.z);if(s>t)continue;const a=Math.hypot(r.x-e.x,r.z-e.z);if(a<5.5)continue;const l=s-Math.min(a,28)*.55;l<o&&(o=l,i=r)}return i}function Sr(n,e,t,i,o,r){const s=n.root.position;let a=e-s.x,l=t-s.z;const c=Math.hypot(a,l)||1,u=s.x,d=s.z;r<n.detourUntil?(a=n.detourX,l=n.detourZ):(a/=c,l/=c),s.x+=a*i*o,s.z+=l*i*o,s.x=Vt.clamp(s.x,-45,45),s.z=Vt.clamp(s.z,-45,45),Is(s);const p=Math.hypot(s.x-u,s.z-d);if(i*o>.001&&p<i*o*.25&&r>=n.detourUntil){const h=n.strafePhase>Math.PI?1:-1,_=(e-s.x)/c,g=(t-s.z)/c;n.detourX=-g*h,n.detourZ=_*h,n.detourUntil=r+850}return s.y=fi(s.x,s.z),c}function JM(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const r=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=r?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const l=1.12-(1-o)*.34-s*.12;n.weaponMesh.position.y+=(l-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function QM(n,e){let t=null,i=1/0;if(!Cn("ghost",e)&&!(C.gameMode==="teams"&&n.team==="red")){const o=Math.hypot($.position.x-n.root.position.x,$.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!0,x:$.position.x,y:$.position.y,z:$.position.z})}for(const o of St){if(o===n||!o.alive||C.gameMode==="teams"&&o.team===n.team)continue;const r=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function Cd(n,e,t,i,o){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const r=Qt[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,l=Math.hypot(s,a)||1,c=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Vt.clamp(n.root.position.x+s/l*c*o*2.3,-45,45),n.root.position.z=Vt.clamp(n.root.position.z+a/l*c*o*2.3,-45,45),Is(n.root.position),n.root.position.y=fi(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,r?.fireRate??400),n.lastShotAt=i,zs(n.root.position.clone().setY(n.root.position.y+1.3),new L(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||Ur(n.damage,n.root.position):Zi(e.bot,n.damage,i,n))}else t>1.75?Sr(n,e.x,e.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(r?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||Ur(n.damage,n.root.position):Zi(e.bot,n.damage,i,n))}function ey(n,e,t){const i=n.root.position.x,o=n.root.position.z,r=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-o),a=new te(new qt(.16,10,8),kn(4018752));a.position.set(i,r,o),je.add(a),ws.push({mesh:a,startX:i,startY:r,startZ:o,endX:Vt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Vt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function ty(n,e){for(let t=ws.length-1;t>=0;t-=1){const i=ws[t],o=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const r=fi(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-r),i.mesh.rotation.x+=n*9,o<1)continue;je.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),ws.splice(t,1),$h(i.endX,r,i.endZ);const s=3.4,a=45;for(const c of St)!c.alive||c===i.thrower||C.gameMode==="teams"&&c.team===i.team||Math.hypot(c.root.position.x-i.endX,c.root.position.z-i.endZ)<=s&&Zi(c,a,e,i.thrower);!(C.gameMode==="teams"&&i.team==="red")&&Math.hypot($.position.x-i.endX,$.position.z-i.endZ)<=s&&Ur(a,new L(i.endX,r,i.endZ))}}function ny(n,e){if(Mt!=="town"||!ti&&!cr)return;const t=abilityState.data.smokePos;for(const i of St){i.bar.group.lookAt(bt.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=Qt[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(JM(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const r=QM(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&Sr(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),r&&(i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=Qt[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)Sr(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(r){const h=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z),_=Qt[i.weaponId]?.range??40;h<=_&&Cd(i,r,h,e,n)}}continue}if(!r)continue;const s=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const p=Rd(i.root.position,{x:r.x,z:r.z});if(p&&Math.hypot(p.x-i.root.position.x,p.z-i.root.position.z)>1.4){Sr(i,p.x,p.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,RM(i,AM(i,a),e);continue}const l=e-(i.lastHitAt??0)<2200,c=i.ranged&&i.magLeft<=0;if((l||c)&&e>=i.reloadUntil){const p=Rd(i.root.position,{x:r.x,z:r.z});if(p){i.coverSpot=p,c?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(c){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,ey(i,r,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(Qt[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Cn("frost",e)&&s<=6&&(d*=.3),s>u?(Sr(i,r.x,r.z,d,n,e),i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z)):Cd(i,r,s,e,n)}}function iy(){const n=Math.min(jM.getDelta(),.05),e=performance.now();if(ui){if(!yr||e-yr>3e3){ui=!1,bt.rotation.z=0,Bi.classList.remove("active"),Bi.style.opacity="0",ye.rig.rig&&(ye.rig.rig.visible=!0),Yc();return}const w=Math.min(1,(e-yr)/1100),T=w*w*(3-2*w);bt.rotation.z=T*.5,bt.position.y=Math.max(.42,bt.position.y-n*1.15),Bi.style.opacity=String(Math.min(1,w*1.35)),Sn.render(je,bt),e-yr>=1800&&(ui=!1,bt.rotation.z=0,Bi.classList.remove("active"),Bi.style.opacity="0",ye.rig.rig&&(ye.rig.rig.visible=!0),Yc());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),r=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(r)-Number(o),l=Jo();co=(Pl||keys.has("KeyE"))&&!!l&&Mt==="town"&&!pn;const c=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!co,u=5.5*(c?1.45:1)*(e<Ll?1.35:1)*(Cn("godmode",e)?1.25:1)*(Si?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(c?4:0)+(ye.rig.smoothKick??0)*9-(co?3:0)));ee.crosshair&&ee.crosshair.style.setProperty("--gap",`${d}px`);const p=Math.hypot(s,a)||1,h=ye.yaw,_=(-Math.sin(h)*s+Math.cos(h)*a)/p,g=(-Math.cos(h)*s-Math.sin(h)*a)/p;e-Xc<160&&Ov(mov,e,{grounded:on,sprinting:c})&&(mov.slideDir=_||g?{x:_,z:g}:{x:-Math.sin(h),z:-Math.cos(h)},xv(),Xc=0,ye.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?($.position.x+=mov.slideDir.x*od*n,$.position.z+=mov.slideDir.z*od*n):($.position.x+=_*u*n,$.position.z+=g*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&zv(mov,e)){const w=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(h)*s+Math.cos(h)*a)/w,z:(-Math.cos(h)*s-Math.sin(h)*a)/w}:{x:-Math.sin(h),z:-Math.cos(h)},vv(),ye.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&($.position.x+=mov.dashDir.x*rd*n,$.position.z+=mov.dashDir.z*rd*n);const f=m?.95:Si?1.05:1.62;if(Math.abs(bt.position.y-f)>.01&&(bt.position.y+=(f-bt.position.y)*Math.min(1,n*9)),Mt==="town"){$.position.x=Vt.clamp($.position.x,-90,90),$.position.z=Vt.clamp($.position.z,-90,90),Is($.position);const w=fi($.position.x,$.position.z);Oi=(keys.has("KeyE")||touchKeys.has("parachute"))&&!on&&fn<0&&$.position.y>w+.5,li.visible=Oi,Oi&&(li.rotation.z=Math.sin(e/260)*.07),$.position.y>w||fn>0?(Oi||(ki=Math.max(ki,$.position.y)),fn=Oi?-4.5:fn-18*n,$.position.y+=fn*n,on=!1,$.position.y<=w&&($.position.y=w,fn=0,on=!0,li.visible=!1,ki=w,Oi&&de("🪂 Aterrizaje suave y seguro: 0 de daño."))):($.position.y=w,fn=0,on=!0,ki=w)}else{$.position.x=Vt.clamp($.position.x,-57.2,8.4);const w=$.position.x>-8.5?8.4:12.4;$.position.z=Vt.clamp($.position.z,-w,w),Is($.position);const T=65;$.position.y>T||fn>0?(fn-=18*n,$.position.y+=fn*n,$.position.y<=T?($.position.y=T,fn=0,on=!0):on=!1):($.position.y=T,on=!0)}Mt==="sky"&&(ti||cr)&&Math.hypot($.position.x-8.4,$.position.z)<3&&e-gd>4500&&(gd=e,de("🟡 [E] Saltar al Pueblo")),on&&!fd&&ye.rig.play("land",e),fd=on,ye.setAim(co),ye.setScope(co&&l?.id==="sniper");const y=ye.getSway();ye.rig.swayX=y.x,ye.rig.swayY=y.y,ye.updateView(n,c),ye.rig.ads+=((co?1:0)-ye.rig.ads)*Math.min(1,n*10),ye.rig.bob=c?1:0;const b=Math.min(1,Math.hypot(s,a)),v=on&&b>0?c?1.6:1:0;ye.rig.move+=(v-ye.rig.move)*Math.min(1,n*9),ye.rig.crouch=(ye.rig.crouch??0)+((Si?1:0)-(ye.rig.crouch??0))*Math.min(1,n*8),ye.rig.air=(ye.rig.air??0)+((on?0:1)-(ye.rig.air??0))*Math.min(1,n*6),ye.rig.update(e),Mt==="sky"&&uh(),Qs.rotation.y+=n*26,ea.rotation.x+=n*44,ei.main.rotation.y+=n*26,ei.tail.rotation.x+=n*44,ny(n,e),ty(n,e),qM(n,e),XM(n,e),yM(e),HM(e),hM(n,e),pM(e),mM(e),gM(e),Zh(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),Ai.visible&&(Ai.rotation.z+=n*1.5);const R=Jo();if(Us&&R?.auto&&Xh(R),reloading&&e>=Fh){reloading=!1,ye.rig.play("idle",e);const w=R;if(w?.type==="gun"){const T=C.ammo[w.id],I=Math.min(w.mag-T.mag,T.reserve);T.mag+=I,T.reserve-=I,Ot()}}for(let w=activeFlashes.length-1;w>=0;w-=1){const T=activeFlashes[w];e>=T.until&&(T.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const T=tracers[w];e>=T.expires?(je.remove(T.line),T.line.geometry.dispose(),T.line.material.dispose(),tracers.splice(w,1)):T.line.material.opacity=Math.max(0,(T.expires-e)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const T=visualEffects[w];e>=T.expires?(je.remove(T.mesh),T.mesh.geometry.dispose(),T.sharedMaterial||T.mesh.material.dispose(),visualEffects.splice(w,1)):(T.growScale>1&&T.mesh.scale.addScalar((T.growScale-1)*n*4),T.fade&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*T.fade)),T.velocity&&(T.velocity.y-=(T.gravity??9)*n,T.mesh.position.addScaledVector(T.velocity,n),T.mesh.rotation.x+=T.spin.x*n,T.mesh.rotation.y+=T.spin.y*n,T.mesh.rotation.z+=T.spin.z*n),T.mesh.material.transparent&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*1.4)))}$M(n),e-xd>100&&(mh({id:Qn?.id,position:{x:$.position.x,y:$.position.y,z:$.position.z},health:C.health,zone:Mt,yaw:ye.yaw,crouch:Si,shooting:Us,weaponId:C.weaponId}),xd=e),Sn.render(je,bt)}function af(){requestAnimationFrame(af),Number.isFinite(bt.position.x+bt.position.y+bt.position.z)||(bt.position.set(0,1.62,0),bt.rotation.set(0,0,0,"YXZ"));try{iy()}catch(n){console.warn("[LuchaLibre] frame error",n);try{Sn.render(je,bt)}catch{}}}af();
