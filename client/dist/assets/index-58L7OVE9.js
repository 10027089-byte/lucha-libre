(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const il="180",Mf=0,Jl=1,yf=2,Ud=1,Nd=2,Si=3,qi=0,En=1,dn=2,Gi=0,Xo=1,Ql=2,eu=3,tu=4,Sf=5,ho=100,Ef=101,bf=102,wf=103,Tf=104,Af=200,Rf=201,Cf=202,Pf=203,ec=204,tc=205,Lf=206,Df=207,If=208,Uf=209,Nf=210,Ff=211,zf=212,Of=213,Bf=214,nc=0,ic=1,oc=2,Zo=3,rc=4,sc=5,ac=6,cc=7,Fd=0,kf=1,Hf=2,Vi=0,Gf=1,Vf=2,Wf=3,Xf=4,qf=5,Yf=6,$f=7,zd=300,jo=301,Jo=302,lc=303,uc=304,Xs=306,dc=1e3,mo=1001,hc=1002,Jn=1003,Kf=1004,$r=1005,ai=1006,la=1007,go=1008,fi=1009,Od=1010,Bd=1011,Pr=1012,ol=1013,_o=1014,Ei=1015,kr=1016,rl=1017,sl=1018,Lr=1020,kd=35902,Hd=35899,Gd=1021,Vd=1022,Zn=1023,Dr=1026,Ir=1027,Wd=1028,al=1029,Xd=1030,cl=1031,ll=1033,ys=33776,Ss=33777,Es=33778,bs=33779,fc=35840,pc=35841,mc=35842,gc=35843,_c=36196,xc=37492,vc=37496,Mc=37808,yc=37809,Sc=37810,Ec=37811,bc=37812,wc=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Dc=37820,Ic=37821,Uc=36492,Nc=36494,Fc=36495,zc=36283,Oc=36284,Bc=36285,kc=36286,Zf=3200,jf=3201,qd=0,Jf=1,ki="",Mn="srgb",Qo="srgb-linear",Ls="linear",vt="srgb",bo=7680,nu=519,Qf=512,ep=513,tp=514,Yd=515,np=516,ip=517,op=518,rp=519,iu=35044,ou="300 es",ci=2e3,Ds=2001;class or{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ru=1234567;const Tr=Math.PI/180,Ur=180/Math.PI;function rr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function ul(n,e){return(n%e+e)%e}function sp(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function ap(n,e,t){return n!==e?(t-n)/(e-n):0}function Ar(n,e,t){return(1-t)*n+t*e}function cp(n,e,t,i){return Ar(n,e,1-Math.exp(-t*i))}function lp(n,e=1){return e-Math.abs(ul(n,e*2)-e)}function up(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fp(n,e){return n+Math.random()*(e-n)}function pp(n){return n*(.5-Math.random())}function mp(n){n!==void 0&&(ru=n);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gp(n){return n*Tr}function _p(n){return n*Ur}function xp(n){return(n&n-1)===0&&n!==0}function vp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yp(n,e,t,i,o){const r=Math.cos,s=Math.sin,a=r(t/2),l=s(t/2),c=r((e+i)/2),u=s((e+i)/2),d=r((e-i)/2),p=s((e-i)/2),h=r((i-e)/2),_=s((i-e)/2);switch(o){case"XYX":n.set(a*u,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Bo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:Tr,RAD2DEG:Ur,generateUUID:rr,clamp:st,euclideanModulo:ul,mapLinear:sp,inverseLerp:ap,lerp:Ar,damp:cp,pingpong:lp,smoothstep:up,smootherstep:dp,randInt:hp,randFloat:fp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:_p,isPowerOfTwo:xp,ceilPowerOfTwo:vp,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:yp,normalize:fn,denormalize:Bo};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sr{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let l=i[o+0],c=i[o+1],u=i[o+2],d=i[o+3];const p=r[s+0],h=r[s+1],_=r[s+2],g=r[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==p||c!==h||u!==_){let m=1-a;const f=l*p+c*h+u*_+d*g,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,f*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*y;if(l=l*m+p*v,c=c*m+h*v,u=u*m+_*v,d=d*m+g*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,r,s){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],d=r[s],p=r[s+1],h=r[s+2],_=r[s+3];return e[t]=a*_+u*d+l*h-c*p,e[t+1]=l*_+u*p+c*d-a*h,e[t+2]=c*_+u*h+a*p-l*d,e[t+3]=u*_-a*d-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),d=a(r/2),p=l(i/2),h=l(o/2),_=l(r/2);switch(s){case"XYZ":this._x=p*u*d+c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d-p*h*_;break;case"YXZ":this._x=p*u*d+c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d+p*h*_;break;case"ZXY":this._x=p*u*d-c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d-p*h*_;break;case"ZYX":this._x=p*u*d-c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d+p*h*_;break;case"YZX":this._x=p*u*d+c*h*_,this._y=c*h*d+p*u*_,this._z=c*u*_-p*h*d,this._w=c*u*d-p*h*_;break;case"XZY":this._x=p*u*d-c*h*_,this._y=c*h*d-p*u*_,this._z=c*u*_+p*h*d,this._w=c*u*d+p*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(s-o)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(o+s)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(r-c)/h,this._x=(o+s)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(s-o)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+o*c-r*l,this._y=o*u+s*l+r*a-i*c,this._z=r*u+s*c+i*l-o*a,this._w=s*u-i*a-o*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*s+t*this._w,this._x=h*i+t*this._x,this._y=h*o+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=s*d+this._w*p,this._x=i*d+this._x*p,this._y=o*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*o-a*i),u=2*(a*t-r*o),d=2*(r*i-s*t);return this.x=t+l*c+s*d-a*u,this.y=i+l*u+a*c-r*d,this.z=o+l*d+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,l=t.z;return this.x=o*l-r*a,this.y=r*s-i*l,this.z=i*a-o*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new L,su=new sr;class Ze{constructor(e,t,i,o,r,s,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c)}set(e,t,i,o,r,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],h=i[5],_=i[8],g=o[0],m=o[3],f=o[6],y=o[1],b=o[4],v=o[7],R=o[2],w=o[5],T=o[8];return r[0]=s*g+a*y+l*R,r[3]=s*m+a*b+l*w,r[6]=s*f+a*v+l*T,r[1]=c*g+u*y+d*R,r[4]=c*m+u*b+d*w,r[7]=c*f+u*v+d*T,r[2]=p*g+h*y+_*R,r[5]=p*m+h*b+_*w,r[8]=p*f+h*v+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*r*u+i*a*l+o*r*c-o*s*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,p=a*l-u*r,h=c*r-s*l,_=t*d+i*p+o*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(o*c-u*i)*g,e[2]=(a*i-o*s)*g,e[3]=p*g,e[4]=(u*t-o*l)*g,e[5]=(o*r-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-o*c,o*l,-o*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(da.makeScale(e,t)),this}rotate(e){return this.premultiply(da.makeRotation(-e)),this}translate(e,t){return this.premultiply(da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const da=new Ze;function $d(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sp(){const n=Is("canvas");return n.style.display="block",n}const au={};function Nr(n){n in au||(au[n]=!0,console.warn(n))}function Ep(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const cu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){const n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===vt&&(o.r=Ti(o.r),o.g=Ti(o.g),o.b=Ti(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(o.r=qo(o.r),o.g=qo(o.g),o.b=qo(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ki?Ls:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:e,whitePoint:i,transfer:Ls,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const dt=bp();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let wo;class wp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wo===void 0&&(wo=Is("canvas")),wo.width=e.width,wo.height=e.height;const o=wo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=wo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Is("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Ti(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tp=0;class dl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(ha(o[s].image)):r.push(ha(o[s]))}else r=ha(o);i.url=r}return t||(e.images[this.uuid]=i),i}}function ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ap=0;const fa=new L;class mn extends or{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=mo,o=mo,r=ai,s=go,a=Zn,l=fi,c=mn.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=rr(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dc:e.x=e.x-Math.floor(e.x);break;case mo:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dc:e.y=e.y-Math.floor(e.y);break;case mo:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=zd;mn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,i=0,o=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r;const l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],h=l[5],_=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(h+1)/2,R=(f+1)/2,w=(u+p)/4,T=(d+g)/4,I=(_+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(b),o=w/i,r=T/i):v>R?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=w/o,r=I/o):R<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(R),i=T/r,o=I/r),this.set(i,o,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(p-u)/y,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rp extends or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const o={width:e,height:t,depth:i.depth},r=new mn(o);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new dl(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xo extends Rp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Kd extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cp extends mn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vo{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Wn):Wn.fromBufferAttribute(r,s),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Zr.subVectors(this.max,fr),To.subVectors(e.a,fr),Ao.subVectors(e.b,fr),Ro.subVectors(e.c,fr),Li.subVectors(Ao,To),Di.subVectors(Ro,Ao),no.subVectors(To,Ro);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-no.z,no.y,Li.z,0,-Li.x,Di.z,0,-Di.x,no.z,0,-no.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-no.y,no.x,0];return!pa(t,To,Ao,Ro,Zr)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,To,Ao,Ro,Zr))?!1:(jr.crossVectors(Li,Di),t=[jr.x,jr.y,jr.z],pa(t,To,Ao,Ro,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _i=[new L,new L,new L,new L,new L,new L,new L,new L],Wn=new L,Kr=new vo,To=new L,Ao=new L,Ro=new L,Li=new L,Di=new L,no=new L,fr=new L,Zr=new L,jr=new L,io=new L;function pa(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){io.fromArray(n,r);const a=o.x*Math.abs(io.x)+o.y*Math.abs(io.y)+o.z*Math.abs(io.z),l=e.dot(io),c=t.dot(io),u=i.dot(io);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Pp=new vo,pr=new L,ma=new L;class qs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pp.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(pr,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(ma)),this.expandByPoint(pr.copy(e.center).sub(ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new L,ga=new L,Jr=new L,Ii=new L,_a=new L,Qr=new L,xa=new L;class Ys{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){ga.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(ga);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Jr),a=Ii.dot(this.direction),l=-Ii.dot(Jr),c=Ii.lengthSq(),u=Math.abs(1-s*s);let d,p,h,_;if(u>0)if(d=s*l-a,p=s*a-l,_=r*u,d>=0)if(p>=-_)if(p<=_){const g=1/u;d*=g,p*=g,h=d*(d+s*p+2*a)+p*(s*d+p+2*l)+c}else p=r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;else p<=-_?(d=Math.max(0,-(-s*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c):p<=_?(d=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(d=Math.max(0,-(s*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c);else p=s>0?-r:r,d=Math.max(0,-(s*p+a)),h=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(ga).addScaledVector(Jr,p),h}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),o=xi.dot(xi)-i*i,r=e.radius*e.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,o=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,o=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,o,r){_a.subVectors(t,e),Qr.subVectors(i,e),xa.crossVectors(_a,Qr);let s=this.direction.dot(xa),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ii.subVectors(this.origin,e);const l=a*this.direction.dot(Qr.crossVectors(Ii,Qr));if(l<0)return null;const c=a*this.direction.dot(_a.cross(Ii));if(c<0||l+c>s)return null;const u=-a*Ii.dot(xa);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m)}set(e,t,i,o,r,s,a,l,c,u,d,p,h,_,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=o,f[1]=r,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Co.setFromMatrixColumn(e,0).length(),r=1/Co.setFromMatrixColumn(e,1).length(),s=1/Co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const p=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+_*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=_+h*c,t[10]=s*l}else if(e.order==="YXZ"){const p=l*u,h=l*d,_=c*u,g=c*d;t[0]=p+g*a,t[4]=_*a-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=h*a-_,t[6]=g+p*a,t[10]=s*l}else if(e.order==="ZXY"){const p=l*u,h=l*d,_=c*u,g=c*d;t[0]=p-g*a,t[4]=-s*d,t[8]=_+h*a,t[1]=h+_*a,t[5]=s*u,t[9]=g-p*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){const p=s*u,h=s*d,_=a*u,g=a*d;t[0]=l*u,t[4]=_*c-h,t[8]=p*c+g,t[1]=l*d,t[5]=g*c+p,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){const p=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-p*d,t[8]=_*d+h,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+_,t[10]=p-g*d}else if(e.order==="XZY"){const p=s*l,h=s*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+g,t[5]=s*u,t[9]=h*d-_,t[2]=_*d-h,t[6]=a*u,t[10]=g*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Dp)}lookAt(e,t,i){const o=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ui.crossVectors(i,Rn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ui.crossVectors(i,Rn)),Ui.normalize(),es.crossVectors(Rn,Ui),o[0]=Ui.x,o[4]=es.x,o[8]=Rn.x,o[1]=Ui.y,o[5]=es.y,o[9]=Rn.y,o[2]=Ui.z,o[6]=es.z,o[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],h=i[13],_=i[2],g=i[6],m=i[10],f=i[14],y=i[3],b=i[7],v=i[11],R=i[15],w=o[0],T=o[4],I=o[8],S=o[12],M=o[1],D=o[5],O=o[9],G=o[13],X=o[2],Z=o[6],q=o[10],se=o[14],W=o[3],F=o[7],oe=o[11],me=o[15];return r[0]=s*w+a*M+l*X+c*W,r[4]=s*T+a*D+l*Z+c*F,r[8]=s*I+a*O+l*q+c*oe,r[12]=s*S+a*G+l*se+c*me,r[1]=u*w+d*M+p*X+h*W,r[5]=u*T+d*D+p*Z+h*F,r[9]=u*I+d*O+p*q+h*oe,r[13]=u*S+d*G+p*se+h*me,r[2]=_*w+g*M+m*X+f*W,r[6]=_*T+g*D+m*Z+f*F,r[10]=_*I+g*O+m*q+f*oe,r[14]=_*S+g*G+m*se+f*me,r[3]=y*w+b*M+v*X+R*W,r[7]=y*T+b*D+v*Z+R*F,r[11]=y*I+b*O+v*q+R*oe,r[15]=y*S+b*G+v*se+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],h=e[14],_=e[3],g=e[7],m=e[11],f=e[15];return _*(+r*l*d-o*c*d-r*a*p+i*c*p+o*a*h-i*l*h)+g*(+t*l*h-t*c*p+r*s*p-o*s*h+o*c*u-r*l*u)+m*(+t*c*d-t*a*h-r*s*d+i*s*h+r*a*u-i*c*u)+f*(-o*a*u-t*l*d+t*a*p+o*s*d-i*s*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],h=e[11],_=e[12],g=e[13],m=e[14],f=e[15],y=d*m*c-g*p*c+g*l*h-a*m*h-d*l*f+a*p*f,b=_*p*c-u*m*c-_*l*h+s*m*h+u*l*f-s*p*f,v=u*g*c-_*d*c+_*a*h-s*g*h-u*a*f+s*d*f,R=_*d*l-u*g*l-_*a*p+s*g*p+u*a*m-s*d*m,w=t*y+i*b+o*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(g*p*r-d*m*r-g*o*h+i*m*h+d*o*f-i*p*f)*T,e[2]=(a*m*r-g*l*r+g*o*c-i*m*c-a*o*f+i*l*f)*T,e[3]=(d*l*r-a*p*r-d*o*c+i*p*c+a*o*h-i*l*h)*T,e[4]=b*T,e[5]=(u*m*r-_*p*r+_*o*h-t*m*h-u*o*f+t*p*f)*T,e[6]=(_*l*r-s*m*r-_*o*c+t*m*c+s*o*f-t*l*f)*T,e[7]=(s*p*r-u*l*r+u*o*c-t*p*c-s*o*h+t*l*h)*T,e[8]=v*T,e[9]=(_*d*r-u*g*r-_*i*h+t*g*h+u*i*f-t*d*f)*T,e[10]=(s*g*r-_*a*r+_*i*c-t*g*c-s*i*f+t*a*f)*T,e[11]=(u*a*r-s*d*r-u*i*c+t*d*c+s*i*h-t*a*h)*T,e[12]=R*T,e[13]=(u*g*o-_*d*o+_*i*p-t*g*p-u*i*m+t*d*m)*T,e[14]=(_*a*o-s*g*o-_*i*l+t*g*l+s*i*m-t*a*m)*T,e[15]=(s*d*o-u*a*o+u*i*l-t*d*l-s*i*p+t*a*p)*T,this}scale(e){const t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,l=e.z,c=r*s,u=r*a;return this.set(c*s+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*s,0,c*l-o*a,u*l+o*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,r=t._x,s=t._y,a=t._z,l=t._w,c=r+r,u=s+s,d=a+a,p=r*c,h=r*u,_=r*d,g=s*u,m=s*d,f=a*d,y=l*c,b=l*u,v=l*d,R=i.x,w=i.y,T=i.z;return o[0]=(1-(g+f))*R,o[1]=(h+v)*R,o[2]=(_-b)*R,o[3]=0,o[4]=(h-v)*w,o[5]=(1-(p+f))*w,o[6]=(m+y)*w,o[7]=0,o[8]=(_+b)*T,o[9]=(m-y)*T,o[10]=(1-(p+g))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let r=Co.set(o[0],o[1],o[2]).length();const s=Co.set(o[4],o[5],o[6]).length(),a=Co.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],Xn.copy(this);const c=1/r,u=1/s,d=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=ci,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-o),p=(t+e)/(t-e),h=(i+o)/(i-o);let _,g;if(l)_=r/(s-r),g=s*r/(s-r);else if(a===ci)_=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(a===Ds)_=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=ci,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-o),p=-(t+e)/(t-e),h=-(i+o)/(i-o);let _,g;if(l)_=1/(s-r),g=s/(s-r);else if(a===ci)_=-2/(s-r),g=-(s+r)/(s-r);else if(a===Ds)_=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Co=new L,Xn=new Nt,Lp=new L(0,0,0),Dp=new L(1,1,1),Ui=new L,es=new L,Rn=new L,uu=new Nt,du=new sr;class Dn{constructor(e=0,t=0,i=0,o=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,r=o[0],s=o[4],a=o[8],l=o[1],c=o[5],u=o[9],d=o[2],p=o[6],h=o[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ip=0;const hu=new L,Po=new sr,vi=new Nt,ts=new L,mr=new L,Up=new L,Np=new sr,fu=new L(1,0,0),pu=new L(0,1,0),mu=new L(0,0,1),gu={type:"added"},Fp={type:"removed"},Lo={type:"childadded",child:null},va={type:"childremoved",child:null};class nn extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new L,t=new Dn,i=new sr,o=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ze}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(fu,e)}rotateY(e){return this.rotateOnAxis(pu,e)}rotateZ(e){return this.rotateOnAxis(mu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fu,e)}translateY(e){return this.translateOnAxis(pu,e)}translateZ(e){return this.translateOnAxis(mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ts.copy(e):ts.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(mr,ts,this.up):vi.lookAt(ts,mr,this.up),this.quaternion.setFromRotationMatrix(vi),o&&(vi.extractRotation(o.matrixWorld),Po.setFromRotationMatrix(vi),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gu),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gu),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(r(e.animations,l))}}if(t){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),p=s(e.skeletons),h=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=o,i;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new L,Mi=new L,Ma=new L,yi=new L,Do=new L,Io=new L,_u=new L,ya=new L,Sa=new L,Ea=new L,ba=new kt,wa=new kt,Ta=new kt;class $n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),qn.subVectors(e,t),o.cross(qn);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){qn.subVectors(o,t),Mi.subVectors(i,t),Ma.subVectors(e,t);const s=qn.dot(qn),a=qn.dot(Mi),l=qn.dot(Ma),c=Mi.dot(Mi),u=Mi.dot(Ma),d=s*c-a*a;if(d===0)return r.set(0,0,0),null;const p=1/d,h=(c*l-a*u)*p,_=(s*u-a*l)*p;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,o,r,s,a,l){return this.getBarycoord(e,t,i,o,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(s,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,o,r,s){return ba.setScalar(0),wa.setScalar(0),Ta.setScalar(0),ba.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,i),Ta.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(ba,r.x),s.addScaledVector(wa,r.y),s.addScaledVector(Ta,r.z),s}static isFrontFacing(e,t,i,o){return qn.subVectors(i,t),Mi.subVectors(e,t),qn.cross(Mi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,r=this.c;let s,a;Do.subVectors(o,i),Io.subVectors(r,i),ya.subVectors(e,i);const l=Do.dot(ya),c=Io.dot(ya);if(l<=0&&c<=0)return t.copy(i);Sa.subVectors(e,o);const u=Do.dot(Sa),d=Io.dot(Sa);if(u>=0&&d<=u)return t.copy(o);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Do,s);Ea.subVectors(e,r);const h=Do.dot(Ea),_=Io.dot(Ea);if(_>=0&&h<=_)return t.copy(r);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Io,a);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return _u.subVectors(r,o),a=(d-u)/(d-u+(h-_)),t.copy(o).addScaledVector(_u,a);const f=1/(m+g+p);return s=g*f,a=p*f,t.copy(i).addScaledVector(Do,s).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=dt.workingColorSpace){if(e=ul(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Aa(s,r,e+1/3),this.g=Aa(s,r,e),this.b=Aa(s,r,e-1/3)}return dt.colorSpaceToWorking(this,o),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=Zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return dt.workingToColorSpace(ln.copy(this),e),Math.round(st(ln.r*255,0,255))*65536+Math.round(st(ln.g*255,0,255))*256+Math.round(st(ln.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(ln.copy(this),t);const i=ln.r,o=ln.g,r=ln.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case i:l=(o-r)/d+(o<r?6:0);break;case o:l=(r-i)/d+2;break;case r:l=(i-o)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Mn){dt.workingToColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,o=ln.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ns);const i=Ar(Ni.h,ns.h,t),o=Ar(Ni.s,ns.s,t),r=Ar(Ni.l,ns.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new nt;nt.NAMES=Zd;let zp=0;class ar extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Xo,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xo&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==tc&&(i.blendDst=this.blendDst),this.blendEquation!==ho&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const l=r[a];delete l.metadata,s.push(l)}return s}if(t){const r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ft extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new L,is=new it;let Op=0;class Qn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iu&&(e.usage=this.usage),e}}class jd extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jd extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Bp=0;const Fn=new Nt,Ra=new nn,Uo=new L,Cn=new vo,gr=new vo,jt=new L;class on extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?Jd:jd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,r=e.length;o<r;o++){const s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Cn.min,gr.min),Cn.expandByPoint(jt),jt.addVectors(Cn.max,gr.max),Cn.expandByPoint(jt)):(Cn.expandByPoint(gr.min),Cn.expandByPoint(gr.max))}Cn.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)jt.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(jt));if(t)for(let r=0,s=t.length;r<s;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(Uo.fromBufferAttribute(e,c),jt.add(Uo)),o=Math.max(o,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new L,l[I]=new L;const c=new L,u=new L,d=new L,p=new it,h=new it,_=new it,g=new L,m=new L;function f(I,S,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),p.fromBufferAttribute(r,I),h.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),u.sub(c),d.sub(c),h.sub(p),_.sub(p);const D=1/(h.x*_.y-_.x*h.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(D),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(D),a[I].add(g),a[S].add(g),a[M].add(g),l[I].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){const M=y[I],D=M.start,O=M.count;for(let G=D,X=D+O;G<X;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new L,v=new L,R=new L,w=new L;function T(I){R.fromBufferAttribute(o,I),w.copy(R);const S=a[I];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(w,S);const D=v.dot(l[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,D)}for(let I=0,S=y.length;I<S;++I){const M=y[I],D=M.start,O=M.count;for(let G=D,X=D+O;G<X;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);const o=new L,r=new L,s=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let p=0,h=e.count;p<h;p+=3){const _=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)o.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let f=0;f<u;f++)p[_++]=c[h++]}return new Qn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const p=c[u],h=e(p,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(o[l]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xu=new Nt,oo=new Ys,os=new qs,vu=new L,rs=new L,ss=new L,as=new L,Ca=new L,cs=new L,Mu=new L,ls=new L;class te extends nn{constructor(e=new on,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(r&&a){cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Ca.fromBufferAttribute(d,e),s?cs.addScaledVector(Ca,u):cs.addScaledVector(Ca.sub(t),u))}t.add(cs)}return t}raycast(e,t){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),os.copy(i.boundingSphere),os.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(os.containsPoint(oo.origin)===!1&&(oo.intersectSphere(os,vu)===null||oo.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(xu.copy(r).invert(),oo.copy(e.ray).applyMatrix4(xu),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,i){let o;const r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);o=us(this,f,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,f=g;m<f;m+=3){const y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=us(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=s[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,R=b;v<R;v+=3){const w=v,T=v+1,I=v+2;o=us(this,f,e,i,c,u,d,w,T,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,f=g;m<f;m+=3){const y=m,b=m+1,v=m+2;o=us(this,s,e,i,c,u,d,y,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function kp(n,e,t,i,o,r,s,a){let l;if(e.side===En?l=i.intersectTriangle(s,r,o,!0,a):l=i.intersectTriangle(o,r,s,e.side===qi,a),l===null)return null;ls.copy(a),ls.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ls);return c<t.near||c>t.far?null:{distance:c,point:ls.clone(),object:n}}function us(n,e,t,i,o,r,s,a,l,c){n.getVertexPosition(a,rs),n.getVertexPosition(l,ss),n.getVertexPosition(c,as);const u=kp(n,e,t,i,rs,ss,as,Mu);if(u){const d=new L;$n.getBarycoord(Mu,rs,ss,as,d),o&&(u.uv=$n.getInterpolatedAttribute(o,a,l,c,d,new it)),r&&(u.uv1=$n.getInterpolatedAttribute(r,a,l,c,d,new it)),s&&(u.normal=$n.getInterpolatedAttribute(s,a,l,c,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new L,materialIndex:0};$n.getNormal(rs,ss,as,p.normal),u.face=p,u.barycoord=d}return u}class at extends on{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],u=[],d=[];let p=0,h=0;_("z","y","x",-1,-1,i,t,e,s,r,0),_("z","y","x",1,-1,i,t,-e,s,r,1),_("x","z","y",1,1,e,i,t,o,s,2),_("x","z","y",1,-1,e,i,-t,o,s,3),_("x","y","z",1,-1,e,t,i,o,r,4),_("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function _(g,m,f,y,b,v,R,w,T,I,S){const M=v/T,D=R/I,O=v/2,G=R/2,X=w/2,Z=T+1,q=I+1;let se=0,W=0;const F=new L;for(let oe=0;oe<q;oe++){const me=oe*D-G;for(let Xe=0;Xe<Z;Xe++){const ft=Xe*M-O;F[g]=ft*y,F[m]=me*b,F[f]=X,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[f]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(Xe/T),d.push(1-oe/I),se+=1}}for(let oe=0;oe<I;oe++)for(let me=0;me<T;me++){const Xe=p+me+Z*oe,ft=p+me+Z*(oe+1),Tt=p+(me+1)+Z*(oe+1),pt=p+(me+1)+Z*oe;l.push(Xe,ft,pt),l.push(ft,Tt,pt),W+=6}a.addGroup(h,W,S),h+=W,p+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function er(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=er(n[t]);for(const o in i)e[o]=i[o]}return e}function Hp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Gp={clone:er,merge:pn};var Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class eh extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new L,yu=new it,Su=new it;class On extends eh{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Su),t.subVectors(Su,yu)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*o/l,t-=s.offsetY*i/c,o*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const No=-90,Fo=1;class Xp extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new On(No,Fo,e,t);o.layers=this.layers,this.add(o);const r=new On(No,Fo,e,t);r.layers=this.layers,this.add(r);const s=new On(No,Fo,e,t);s.layers=this.layers,this.add(s);const a=new On(No,Fo,e,t);a.layers=this.layers,this.add(a);const l=new On(No,Fo,e,t);l.layers=this.layers,this.add(l);const c=new On(No,Fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(d,p,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class th extends mn{constructor(e=[],t=jo,i,o,r,s,a,l,c,u){super(e,t,i,o,r,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qp extends xo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new th(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new at(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Gi});r.uniforms.tEquirect.value=t;const s=new te(o,r),a=t.minFilter;return t.minFilter===go&&(t.minFilter=ai),new Xp(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}}class he extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yp={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,r=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&p>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class fl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=i}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $p extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const La=new L,Kp=new L,Zp=new Ze;class co{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=La.subVectors(i,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(La),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zp.getNormalMatrix(e),o=this.coplanarPoint(La).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ro=new qs,jp=new it(.5,.5),ds=new L;class pl{constructor(e=new co,t=new co,i=new co,o=new co,r=new co,s=new co){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const o=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],h=r[7],_=r[8],g=r[9],m=r[10],f=r[11],y=r[12],b=r[13],v=r[14],R=r[15];if(o[0].setComponents(c-s,h-u,f-_,R-y).normalize(),o[1].setComponents(c+s,h+u,f+_,R+y).normalize(),o[2].setComponents(c+a,h+d,f+g,R+b).normalize(),o[3].setComponents(c-a,h-d,f-g,R-b).normalize(),i)o[4].setComponents(l,p,m,v).normalize(),o[5].setComponents(c-l,h-p,f-m,R-v).normalize();else if(o[4].setComponents(c-l,h-p,f-m,R-v).normalize(),t===ci)o[5].setComponents(c+l,h+p,f+m,R+v).normalize();else if(t===Ds)o[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(e){ro.center.set(0,0,0);const t=jp.distanceTo(e.center);return ro.radius=.7071067811865476+t,ro.applyMatrix4(e.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(ds.x=o.normal.x>0?e.max.x:e.min.x,ds.y=o.normal.y>0?e.max.y:e.min.y,ds.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ml extends ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Us=new L,Ns=new L,Eu=new Nt,_r=new Ys,hs=new qs,Da=new L,bu=new L;class nh extends nn{constructor(e=new on,t=new ml){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,r=t.count;o<r;o++)Us.fromBufferAttribute(t,o-1),Ns.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Us.distanceTo(Ns);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hs.copy(i.boundingSphere),hs.applyMatrix4(o),hs.radius+=r,e.ray.intersectsSphere(hs)===!1)return;Eu.copy(o).invert(),_r.copy(e.ray).applyMatrix4(Eu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const h=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const f=u.getX(g),y=u.getX(g+1),b=fs(this,e,_r,l,f,y,g);b&&t.push(b)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(h),f=fs(this,e,_r,l,g,m,_-1);f&&t.push(f)}}else{const h=Math.max(0,s.start),_=Math.min(p.count,s.start+s.count);for(let g=h,m=_-1;g<m;g+=c){const f=fs(this,e,_r,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=fs(this,e,_r,l,_-1,h,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fs(n,e,t,i,o,r,s){const a=n.geometry.attributes.position;if(Us.fromBufferAttribute(a,o),Ns.fromBufferAttribute(a,r),t.distanceSqToSegment(Us,Ns,Da,bu)>i)return;Da.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Da);if(!(c<e.near||c>e.far))return{distance:c,point:bu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const wu=new L,Tu=new L;class Jp extends nh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,r=t.count;o<r;o+=2)wu.fromBufferAttribute(t,o),Tu.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+wu.distanceTo(Tu);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qp extends mn{constructor(e,t,i,o,r,s,a,l,c){super(e,t,i,o,r,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends mn{constructor(e,t,i=_o,o,r,s,a=Jn,l=Jn,c,u=Dr,d=1){if(u!==Dr&&u!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,o,r,s,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class oh extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gl extends on{constructor(e=1,t=1,i=4,o=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),r=Math.max(1,Math.floor(r));const s=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,p=t,h=2*d+p,_=i*2+r,g=o+1,m=new L,f=new L;for(let y=0;y<=_;y++){let b=0,v=0,R=0,w=0;if(y<=i){const S=y/i,M=S*Math.PI/2;v=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),b=S*d}else if(y<=i+r){const S=(y-i)/r;v=-u+S*t,R=e,w=0,b=d+S*p}else{const S=(y-i-r)/i,M=S*Math.PI/2;v=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),b=d+p+S*d}const T=Math.max(0,Math.min(1,b/h));let I=0;y===0?I=.5/o:y===_&&(I=-.5/o);for(let S=0;S<=o;S++){const M=S/o,D=M*Math.PI*2,O=Math.sin(D),G=Math.cos(D);f.x=-R*G,f.y=v,f.z=R*O,a.push(f.x,f.y,f.z),m.set(-R*G,w,R*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+I,T)}if(y>0){const S=(y-1)*g;for(let M=0;M<o;M++){const D=S+M,O=S+M+1,G=y*g+M,X=y*g+M+1;s.push(D,O,G),s.push(O,X,G)}}}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class $s extends on{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const r=[],s=[],a=[],l=[],c=new L,u=new it;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const h=i+d/t*o;c.x=e*Math.cos(h),c.y=e*Math.sin(h),s.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wt extends on{constructor(e=1,t=1,i=1,o=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),r=Math.floor(r);const u=[],d=[],p=[],h=[];let _=0;const g=[],m=i/2;let f=0;y(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(h,2));function y(){const v=new L,R=new L;let w=0;const T=(t-e)/i;for(let I=0;I<=r;I++){const S=[],M=I/r,D=M*(t-e)+e;for(let O=0;O<=o;O++){const G=O/o,X=G*l+a,Z=Math.sin(X),q=Math.cos(X);R.x=D*Z,R.y=-M*i+m,R.z=D*q,d.push(R.x,R.y,R.z),v.set(Z,T,q).normalize(),p.push(v.x,v.y,v.z),h.push(G,1-M),S.push(_++)}g.push(S)}for(let I=0;I<o;I++)for(let S=0;S<r;S++){const M=g[S][I],D=g[S+1][I],O=g[S+1][I+1],G=g[S][I+1];(e>0||S!==0)&&(u.push(M,D,G),w+=3),(t>0||S!==r-1)&&(u.push(D,O,G),w+=3)}c.addGroup(f,w,0),f+=w}function b(v){const R=_,w=new it,T=new L;let I=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let O=1;O<=o;O++)d.push(0,m*M,0),p.push(0,M,0),h.push(.5,.5),_++;const D=_;for(let O=0;O<=o;O++){const X=O/o*l+a,Z=Math.cos(X),q=Math.sin(X);T.x=S*q,T.y=m*M,T.z=S*Z,d.push(T.x,T.y,T.z),p.push(0,M,0),w.x=Z*.5+.5,w.y=q*.5*M+.5,h.push(w.x,w.y),_++}for(let O=0;O<o;O++){const G=R+O,X=D+O;v===!0?u.push(X,X+1,G):u.push(X+1,X,G),I+=3}c.addGroup(f,I,v===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ks extends wt{constructor(e=1,t=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Ks(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _l extends on{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const r=[],s=[];a(o),c(i),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new L,v=new L,R=new L;for(let w=0;w<t.length;w+=3)h(t[w+0],b),h(t[w+1],v),h(t[w+2],R),l(b,v,R,y)}function l(y,b,v,R){const w=R+1,T=[];for(let I=0;I<=w;I++){T[I]=[];const S=y.clone().lerp(v,I/w),M=b.clone().lerp(v,I/w),D=w-I;for(let O=0;O<=D;O++)O===0&&I===w?T[I][O]=S:T[I][O]=S.clone().lerp(M,O/D)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){const M=Math.floor(S/2);S%2===0?(p(T[I][M+1]),p(T[I+1][M]),p(T[I][M])):(p(T[I][M+1]),p(T[I+1][M+1]),p(T[I+1][M]))}}function c(y){const b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const v=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;s.push(v,1-R)}_(),d()}function d(){for(let y=0;y<s.length;y+=6){const b=s[y+0],v=s[y+2],R=s[y+4],w=Math.max(b,v,R),T=Math.min(b,v,R);w>.9&&T<.1&&(b<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),R<.2&&(s[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function h(y,b){const v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function _(){const y=new L,b=new L,v=new L,R=new L,w=new it,T=new it,I=new it;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(s[M+0],s[M+1]),T.set(s[M+2],s[M+3]),I.set(s[M+4],s[M+5]),R.copy(y).add(b).add(v).divideScalar(3);const D=m(R);g(w,M+0,y,D),g(T,M+2,b,D),g(I,M+4,v,D)}}function g(y,b,v,R){R<0&&y.x===1&&(s[b]=y.x-1),v.x===0&&v.z===0&&(s[b]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.vertices,e.indices,e.radius,e.details)}}class xl extends _l{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xl(e.radius,e.detail)}}class $i extends on{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const r=e/2,s=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,d=e/a,p=t/l,h=[],_=[],g=[],m=[];for(let f=0;f<u;f++){const y=f*p-s;for(let b=0;b<c;b++){const v=b*d-r;_.push(v,-y,0),g.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const b=y+c*f,v=y+c*(f+1),R=y+1+c*(f+1),w=y+1+c*f;h.push(b,v,w),h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.widthSegments,e.heightSegments)}}class vl extends on{constructor(e=.5,t=1,i=32,o=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:r,thetaLength:s},i=Math.max(3,i),o=Math.max(1,o);const a=[],l=[],c=[],u=[];let d=e;const p=(t-e)/o,h=new L,_=new it;for(let g=0;g<=o;g++){for(let m=0;m<=i;m++){const f=r+m/i*s;h.x=d*Math.cos(f),h.y=d*Math.sin(f),l.push(h.x,h.y,h.z),c.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,u.push(_.x,_.y)}d+=p}for(let g=0;g<o;g++){const m=g*(i+1);for(let f=0;f<i;f++){const y=f+m,b=y,v=y+i+1,R=y+i+2,w=y+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qt extends on{constructor(e=1,t=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const u=[],d=new L,p=new L,h=[],_=[],g=[],m=[];for(let f=0;f<=i;f++){const y=[],b=f/i;let v=0;f===0&&s===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const w=R/t;d.x=-e*Math.cos(o+w*r)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(o+w*r)*Math.sin(s+b*a),_.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(w+v,1-b),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const b=u[f][y+1],v=u[f][y],R=u[f+1][y],w=u[f+1][y+1];(f!==0||s>0)&&h.push(b,v,w),(f!==i-1||l<Math.PI)&&h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends on{constructor(e=1,t=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],l=[],c=[],u=new L,d=new L,p=new L;for(let h=0;h<=i;h++)for(let _=0;_<=o;_++){const g=_/o*r,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(_/o),c.push(h/i)}for(let h=1;h<=i;h++)for(let _=1;_<=o;_++){const g=(o+1)*h+_-1,m=(o+1)*(h-1)+_-1,f=(o+1)*(h-1)+_,y=(o+1)*h+_;s.push(g,m,y),s.push(m,f,y)}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ie extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class e0 extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rh extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class n0 extends rh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ia=new Nt,Au=new L,Ru=new L;class i0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),Ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sh extends eh{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-e,s=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class o0 extends i0{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class r0 extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new o0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class s0 extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class a0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Cu=new Nt;class ah{constructor(e,t,i=0,o=1/0){this.ray=new Ys(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(e,t=!0,i=[]){return Hc(e,this,i,t),i.sort(Pu),i}intersectObjects(e,t=!0,i=[]){for(let o=0,r=e.length;o<r;o++)Hc(e[o],this,i,t);return i.sort(Pu),i}}function Pu(n,e){return n.distance-e.distance}function Hc(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Hc(r[s],e,t,!0)}}function Lu(n,e,t,i){const o=c0(i);switch(t){case Gd:return n*e;case Wd:return n*e/o.components*o.byteLength;case al:return n*e/o.components*o.byteLength;case Xd:return n*e*2/o.components*o.byteLength;case cl:return n*e*2/o.components*o.byteLength;case Vd:return n*e*3/o.components*o.byteLength;case Zn:return n*e*4/o.components*o.byteLength;case ll:return n*e*4/o.components*o.byteLength;case ys:case Ss:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Es:case bs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(n,8)*Math.max(e,8)/2;case _c:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(n){switch(n){case fi:case Od:return{byteLength:1,components:1};case Pr:case Bd:case kr:return{byteLength:2,components:1};case rl:case sl:return{byteLength:2,components:4};case _o:case ol:case Ei:return{byteLength:4,components:1};case kd:case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function ch(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l0(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let p=0;for(let h=1;h<d.length;h++){const _=d[p],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,d[p]=g)}d.length=p+1;for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:r,update:s}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,cm=`struct PhysicalMaterial {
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
}`,lm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vm=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Fg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:h0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:_0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:M0,beginnormal_vertex:y0,bsdfs:S0,iridescence_fragment:E0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:D0,common:I0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:F0,displacementmap_vertex:z0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:H0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:nm,envmap_vertex:q0,fog_vertex:Y0,fog_pars_vertex:$0,fog_fragment:K0,fog_pars_fragment:Z0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:J0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:om,lights_phong_fragment:rm,lights_phong_pars_fragment:sm,lights_physical_fragment:am,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:_m,map_particle_fragment:xm,map_particle_pars_fragment:vm,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:ym,morphinstance_vertex:Sm,morphcolor_vertex:Em,morphnormal_vertex:bm,morphtarget_pars_vertex:wm,morphtarget_vertex:Tm,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Lm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Fm,opaque_fragment:zm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:km,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Km,skinning_pars_vertex:Zm,skinning_vertex:jm,skinnormal_vertex:Jm,specularmap_fragment:Qm,specularmap_pars_fragment:eg,tonemapping_fragment:tg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:og,uv_pars_fragment:rg,uv_pars_vertex:sg,uv_vertex:ag,worldpos_vertex:cg,background_vert:lg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:hg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:_g,distanceRGBA_frag:xg,equirect_vert:vg,equirect_frag:Mg,linedashed_vert:yg,linedashed_frag:Sg,meshbasic_vert:Eg,meshbasic_frag:bg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ig,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:zg,points_frag:Og,shadow_vert:Bg,shadow_frag:kg,sprite_vert:Hg,sprite_frag:Gg},ge={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ri={basic:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:pn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:pn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:pn([ge.points,ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:pn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:pn([ge.common,ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:pn([ge.sprite,ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:pn([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:pn([ge.lights,ge.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ri.physical={uniforms:pn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const ps={r:0,b:0,g:0},so=new Dn,Vg=new Nt;function Wg(n,e,t,i,o,r,s){const a=new nt(0);let l=r===!0?0:1,c,u,d=null,p=0,h=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1;const R=_(b);R===null?f(a,l):R&&R.isColor&&(f(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=_(v);R&&(R.isCubeTexture||R.mapping===Xs)?(u===void 0&&(u=new te(new at(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:er(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),so.copy(v.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(so)),u.material.toneMapped=dt.getTransfer(R.colorSpace)!==vt,(d!==R||p!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,p=R.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new te(new $i(2,2),new Yi({name:"BackgroundMaterial",uniforms:er(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||p!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,p=R.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(ps,Qd(n)),i.buffers.color.setClear(ps.r,ps.g,ps.b,v,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:g,addToRenderList:m,dispose:y}}function Xg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=p(null);let r=o,s=!1;function a(M,D,O,G,X){let Z=!1;const q=d(G,O,D);r!==q&&(r=q,c(r.object)),Z=h(M,G,O,X),Z&&_(M,G,O,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(M,D,O,G),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,D,O){const G=O.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Z=X[D.id];Z===void 0&&(Z={},X[D.id]=Z);let q=Z[G];return q===void 0&&(q=p(l()),Z[G]=q),q}function p(M){const D=[],O=[],G=[];for(let X=0;X<t;X++)D[X]=0,O[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:G,object:M,attributes:{},index:null}}function h(M,D,O,G){const X=r.attributes,Z=D.attributes;let q=0;const se=O.getAttributes();for(const W in se)if(se[W].location>=0){const oe=X[W];let me=Z[W];if(me===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function _(M,D,O,G){const X={},Z=D.attributes;let q=0;const se=O.getAttributes();for(const W in se)if(se[W].location>=0){let oe=Z[W];oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),X[W]=me,q++}r.attributes=X,r.attributesNum=q,r.index=G}function g(){const M=r.newAttributes;for(let D=0,O=M.length;D<O;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const O=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;O[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),X[M]!==D&&(n.vertexAttribDivisor(M,D),X[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let O=0,G=D.length;O<G;O++)D[O]!==M[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function b(M,D,O,G,X,Z,q){q===!0?n.vertexAttribIPointer(M,D,O,X,Z):n.vertexAttribPointer(M,D,O,G,X,Z)}function v(M,D,O,G){g();const X=G.attributes,Z=O.getAttributes(),q=D.defaultAttributeValues;for(const se in Z){const W=Z[se];if(W.location>=0){let F=X[se];if(F===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const oe=F.normalized,me=F.itemSize,Xe=e.get(F);if(Xe===void 0)continue;const ft=Xe.buffer,Tt=Xe.type,pt=Xe.bytesPerElement,Q=Tt===n.INT||Tt===n.UNSIGNED_INT||F.gpuType===ol;if(F.isInterleavedBufferAttribute){const ie=F.data,be=ie.stride,Ve=F.offset;if(ie.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)f(W.location+Ne,ie.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Ne=0;Ne<W.locationSize;Ne++)b(W.location+Ne,me/W.locationSize,Tt,oe,be*pt,(Ve+me/W.locationSize*Ne)*pt,Q)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)f(W.location+ie,F.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ie=0;ie<W.locationSize;ie++)b(W.location+ie,me/W.locationSize,Tt,oe,me*pt,me/W.locationSize*ie*pt,Q)}}else if(q!==void 0){const oe=q[se];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}y()}function R(){I();for(const M in i){const D=i[M];for(const O in D){const G=D[O];for(const X in G)u(G[X].object),delete G[X];delete D[O]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const O in D){const G=D[O];for(const X in G)u(G[X].object),delete G[X];delete D[O]}delete i[M.id]}function T(M){for(const D in i){const O=i[D];if(O[M.id]===void 0)continue;const G=O[M.id];for(const X in G)u(G[X].object),delete G[X];delete O[M.id]}}function I(){S(),s=!0,r!==o&&(r=o,c(r.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function qg(n,e,t){let i;function o(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let _=0;_<d;_++)h+=u[_];t.update(h,i,1)}function l(c,u,d,p){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)s(c[_],u[_],p[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*p[g];t.update(_,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yg(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(T){return!(T!==Zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==fi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ei&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function $g(n){const e=this;let t=null,i=0,o=!1,r=!1;const s=new co,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const h=d.length!==0||p||i!==0||o;return o=p,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,h){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!o||_===null||_.length===0||r&&!m)r?u(null):c();else{const y=r?0:i,b=y*4;let v=f.clippingState||null;l.value=v,v=u(_,p,b,h);for(let R=0;R!==b;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,h,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const f=h+g*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=h;b!==g;++b,v+=4)s.copy(d[b]).applyMatrix4(y,a),s.normal.toArray(m,v),m[v+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Kg(n){let e=new WeakMap;function t(s,a){return a===lc?s.mapping=jo:a===uc&&(s.mapping=Jo),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===lc||a===uc)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new qp(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",o),t(c.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Go=4,Du=[.125,.215,.35,.446,.526,.582],fo=20,Ua=new sh,Iu=new nt;let Na=null,Fa=0,za=0,Oa=!1;const lo=(1+Math.sqrt(5))/2,zo=1/lo,Uu=[new L(-lo,zo,0),new L(lo,zo,0),new L(-zo,0,lo),new L(zo,0,lo),new L(0,lo,-zo),new L(0,lo,zo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Zg=new L;class Nu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,r={}){const{size:s=256,position:a=Zg}=r;Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Fa,za),this._renderer.xr.enabled=Oa,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jo||e.mapping===Jo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:kr,format:Zn,colorSpace:Qo,depthBuffer:!1},o=Fu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Jg(r,e,t)}return o}_compileMaterial(e){const t=new te(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,i,o,r){const l=new On(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,h=d.toneMapping;d.getClearColor(Iu),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const g=new Ft({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new te(new at,g);let f=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,f=!0):(g.color.copy(Iu),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const R=this._cubeSize;ms(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=p,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===jo||e.mapping===Jo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ms(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Ua)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uu[(o-r-1)%Uu.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new te(this._lodPlanes[o],c),p=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*fo-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):fo;m>fo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fo}`);const f=[];let y=0;for(let T=0;T<fo;++T){const I=T/g,S=Math.exp(-I*I/2);f.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-Go?o-b+Go:0),w=4*(this._cubeSize-v);ms(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Ua)}}function jg(n){const e=[],t=[],i=[];let o=n;const r=n-Go+1+Du.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);t.push(a);let l=1/a;s>n-Go?l=Du[s-n+Go-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,_=6,g=3,m=2,f=1,y=new Float32Array(g*_*h),b=new Float32Array(m*_*h),v=new Float32Array(f*_*h);for(let w=0;w<h;w++){const T=w%3*2/3-1,I=w>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(S,g*_*w),b.set(p,m*_*w);const M=[w,w,w,w,w,w];v.set(M,f*_*w)}const R=new on;R.setAttribute("position",new Qn(y,g)),R.setAttribute("uv",new Qn(b,m)),R.setAttribute("faceIndex",new Qn(v,f)),e.push(R),o>Go&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fu(n,e,t){const i=new xo(n,e,t);return i.texture.mapping=Xs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ms(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function Jg(n,e,t){const i=new Float32Array(fo),o=new L(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function zu(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ou(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Qg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===lc||l===uc,u=l===jo||l===Jo;if(c||u){let d=e.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Nu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&o(h)?(t===null&&(t=new Nu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function e_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function t_(n,e,t,i){const o={},r=new WeakMap;function s(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",s),delete o[p.id];const h=r.get(p);h&&(e.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return o[p.id]===!0||(p.addEventListener("dispose",s),o[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const h in p)e.update(p[h],n.ARRAY_BUFFER)}function c(d){const p=[],h=d.index,_=d.attributes.position;let g=0;if(h!==null){const y=h.array;g=h.version;for(let b=0,v=y.length;b<v;b+=3){const R=y[b+0],w=y[b+1],T=y[b+2];p.push(R,w,w,T,T,R)}}else if(_!==void 0){const y=_.array;g=_.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const R=b+0,w=b+1,T=b+2;p.push(R,w,w,T,T,R)}}else return;const m=new($d(p)?Jd:jd)(p,1);m.version=g;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){const p=r.get(d);if(p){const h=d.index;h!==null&&p.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function n_(n,e,t){let i;function o(p){i=p}let r,s;function a(p){r=p.type,s=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*s),t.update(h,i,1)}function c(p,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,p*s,_),t.update(h,i,_))}function u(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,_);let m=0;for(let f=0;f<_;f++)m+=h[f];t.update(m,i,1)}function d(p,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/s,h[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,g,0,_);let f=0;for(let y=0;y<_;y++)f+=h[y]*g[y];t.update(f,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function i_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function o_(n,e,t){const i=new WeakMap,o=new kt;function r(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==d){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*R*4*d),T=new Kd(w,v,R,d);T.type=Ei,T.needsUpdate=!0;const I=b*4;for(let M=0;M<d;M++){const D=m[M],O=f[M],G=y[M],X=v*R*4*M;for(let Z=0;Z<D.count;Z++){const q=Z*I;h===!0&&(o.fromBufferAttribute(D,Z),w[X+q+0]=o.x,w[X+q+1]=o.y,w[X+q+2]=o.z,w[X+q+3]=0),_===!0&&(o.fromBufferAttribute(O,Z),w[X+q+4]=o.x,w[X+q+5]=o.y,w[X+q+6]=o.z,w[X+q+7]=0),g===!0&&(o.fromBufferAttribute(G,Z),w[X+q+8]=o.x,w[X+q+9]=o.y,w[X+q+10]=o.z,w[X+q+11]=G.itemSize===4?o.w:1)}}p={count:d,texture:T,size:new it(v,R)},i.set(a,p),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function r_(n,e,t,i){let o=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;o.get(p)!==c&&(p.update(),o.set(p,c))}return d}function s(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}const lh=new mn,Bu=new ih(1,1),uh=new Kd,dh=new Cp,hh=new th,ku=[],Hu=[],Gu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let r=ku[o];if(r===void 0&&(r=new Float32Array(o),ku[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zs(n,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function s_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function u_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),$t(t,i)}}function d_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),$t(t,i)}}function h_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),$t(t,i)}}function f_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function g_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function __(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function v_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function M_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function y_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(Bu.compareFunction=Yd,r=Bu):r=lh,t.setTexture2D(e||r,o)}function S_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||dh,o)}function E_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||hh,o)}function b_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||uh,o)}function w_(n){switch(n){case 5126:return s_;case 35664:return a_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return x_;case 36295:return v_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return b_}}function T_(n,e){n.uniform1fv(this.addr,e)}function A_(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function R_(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function C_(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function P_(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function L_(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D_(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function U_(n,e){n.uniform2iv(this.addr,e)}function N_(n,e){n.uniform3iv(this.addr,e)}function F_(n,e){n.uniform4iv(this.addr,e)}function z_(n,e){n.uniform1uiv(this.addr,e)}function O_(n,e){n.uniform2uiv(this.addr,e)}function B_(n,e){n.uniform3uiv(this.addr,e)}function k_(n,e){n.uniform4uiv(this.addr,e)}function H_(n,e,t){const i=this.cache,o=e.length,r=Zs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||lh,r[s])}function G_(n,e,t){const i=this.cache,o=e.length,r=Zs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||dh,r[s])}function V_(n,e,t){const i=this.cache,o=e.length,r=Zs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||hh,r[s])}function W_(n,e,t){const i=this.cache,o=e.length,r=Zs(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||uh,r[s])}function X_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return I_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return z_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}class q_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}}class Y_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}}class $_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(e,t[a.id],i)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function Xu(n,e){n.seq.push(e),n.map[e.id]=e}function K_(n,e,t){const i=n.name,o=i.length;for(Ba.lastIndex=0;;){const r=Ba.exec(i),s=Ba.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===o){Xu(t,c===void 0?new q_(a,n,e):new Y_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new $_(a),Xu(t,d)),t=d}}}class ws{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);K_(r,s,this)}}setValue(e,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,r=e.length;o!==r;++o){const s=e[o];s.id in t&&i.push(s)}return i}}function qu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Z_=37297;let j_=0;function J_(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const Yu=new Ze;function Q_(n){dt._getMatrix(Yu,dt.workingColorSpace,n);const e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ls:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $u(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+J_(n.getShaderSource(e),a)}else return r}function ex(n,e){const t=Q_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(n,e){let t;switch(e){case Gf:t="Linear";break;case Vf:t="Reinhard";break;case Wf:t="Cineon";break;case Xf:t="ACESFilmic";break;case Yf:t="AgX";break;case $f:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gs=new L;function nx(){dt.getLuminanceCoefficients(gs);const n=gs.x.toFixed(4),e=gs.y.toFixed(4),t=gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function ox(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(e,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Sr(n){return n!==""}function Ku(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(sx,cx)}const ax=new Map;function cx(n,e){let t=Qe[e];if(t===void 0){const i=ax.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gc(t)}const lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(lx,ux)}function ux(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Ju(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function dx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jo:case Jo:e="ENVMAP_TYPE_CUBE";break;case Xs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Jo&&(e="ENVMAP_MODE_REFRACTION"),e}function px(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Hf:e="ENVMAP_BLENDING_ADD";break}return e}function mx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gx(n,e,t,i){const o=n.getContext(),r=t.defines;let s=t.vertexShader,a=t.fragmentShader;const l=dx(t),c=hx(t),u=fx(t),d=px(t),p=mx(t),h=ix(t),_=ox(r),g=o.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Sr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Sr).join(`
`),f.length>0&&(f+=`
`)):(m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),f=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Vi?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),s=Gc(s),s=Ku(s,t),s=Zu(s,t),a=Gc(a),a=Ku(a,t),a=Zu(a,t),s=ju(s),a=ju(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=y+m+s,v=y+f+a,R=qu(o,o.VERTEX_SHADER,b),w=qu(o,o.FRAGMENT_SHADER,v);o.attachShader(g,R),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function T(D){if(n.debug.checkShaderErrors){const O=o.getProgramInfoLog(g)||"",G=o.getShaderInfoLog(R)||"",X=o.getShaderInfoLog(w)||"",Z=O.trim(),q=G.trim(),se=X.trim();let W=!0,F=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,R,w);else{const oe=$u(o,R,"vertex"),me=$u(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+oe+`
`+me)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||se==="")&&(F=!1);F&&(D.diagnostics={runnable:W,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:se,prefix:f}})}o.deleteShader(R),o.deleteShader(w),I=new ws(o,g),S=rx(o,g)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,Z_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=w,this}let _x=0;class xx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vx(e),t.set(e,i)),i}}class vx{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}}function Mx(n,e,t,i,o,r,s){const a=new hl,l=new xx,c=new Set,u=[],d=o.logarithmicDepthBuffer,p=o.vertexTextures;let h=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,O,G){const X=O.fog,Z=G.geometry,q=S.isMeshStandardMaterial?O.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=se&&se.mapping===Xs?se.image.height:null,F=_[S.type];S.precision!==null&&(h=o.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,me=oe!==void 0?oe.length:0;let Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let ft,Tt,pt,Q;if(F){const mt=ri[F];ft=mt.vertexShader,Tt=mt.fragmentShader}else ft=S.vertexShader,Tt=S.fragmentShader,l.update(S),pt=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);const ie=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ve=G.isInstancedMesh===!0,Ne=G.isBatchedMesh===!0,ct=!!S.map,an=!!S.matcap,P=!!se,At=!!S.aoMap,$e=!!S.lightMap,ke=!!S.bumpMap,Ae=!!S.normalMap,Rt=!!S.displacementMap,Re=!!S.emissiveMap,Je=!!S.metalnessMap,Zt=!!S.roughnessMap,Ht=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,ne=S.transmission>0,$=Ht&&!!S.anisotropyMap,Ue=A&&!!S.clearcoatMap,de=A&&!!S.clearcoatNormalMap,Pe=A&&!!S.clearcoatRoughnessMap,Le=k&&!!S.iridescenceMap,ce=k&&!!S.iridescenceThicknessMap,ye=K&&!!S.sheenColorMap,Be=K&&!!S.sheenRoughnessMap,De=!!S.specularMap,ve=!!S.specularColorMap,Ke=!!S.specularIntensityMap,U=ne&&!!S.transmissionMap,le=ne&&!!S.thicknessMap,pe=!!S.gradientMap,Ee=!!S.alphaMap,re=S.alphaTest>0,ee=!!S.alphaHash,Te=!!S.extensions;let qe=Vi;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=n.toneMapping);const Et={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:ft,fragmentShader:Tt,defines:S.defines,customVertexShaderID:pt,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ne,batchingColor:Ne&&G._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&G.instanceColor!==null,instancingMorph:Ve&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qo,alphaToCoverage:!!S.alphaToCoverage,map:ct,matcap:an,envMap:P,envMapMode:P&&se.mapping,envMapCubeUVHeight:W,aoMap:At,lightMap:$e,bumpMap:ke,normalMap:Ae,displacementMap:p&&Rt,emissiveMap:Re,normalMapObjectSpace:Ae&&S.normalMapType===Jf,normalMapTangentSpace:Ae&&S.normalMapType===qd,metalnessMap:Je,roughnessMap:Zt,anisotropy:Ht,anisotropyMap:$,clearcoat:A,clearcoatMap:Ue,clearcoatNormalMap:de,clearcoatRoughnessMap:Pe,dispersion:x,iridescence:k,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:ye,sheenRoughnessMap:Be,specularMap:De,specularColorMap:ve,specularIntensityMap:Ke,transmission:ne,transmissionMap:U,thicknessMap:le,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Xo&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:ee,combine:S.combine,mapUv:ct&&g(S.map.channel),aoMapUv:At&&g(S.aoMap.channel),lightMapUv:$e&&g(S.lightMap.channel),bumpMapUv:ke&&g(S.bumpMap.channel),normalMapUv:Ae&&g(S.normalMap.channel),displacementMapUv:Rt&&g(S.displacementMap.channel),emissiveMapUv:Re&&g(S.emissiveMap.channel),metalnessMapUv:Je&&g(S.metalnessMap.channel),roughnessMapUv:Zt&&g(S.roughnessMap.channel),anisotropyMapUv:$&&g(S.anisotropyMap.channel),clearcoatMapUv:Ue&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(S.sheenRoughnessMap.channel),specularMapUv:De&&g(S.specularMap.channel),specularColorMapUv:ve&&g(S.specularColorMap.channel),specularIntensityMapUv:Ke&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:le&&g(S.thicknessMap.channel),alphaMapUv:Ee&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ae||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(ct||Ee),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:ct&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=_[S.type];let D;if(M){const O=ri[M];D=Gp.clone(O.uniforms)}else D=S.uniforms;return D}function R(S,M){let D;for(let O=0,G=u.length;O<G;O++){const X=u[O];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new gx(n,M,S,r),u.push(D)),D}function w(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:I}}function yx(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,l){n.get(s)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function Sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ed(){const n=[];let e=0;const t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(d,p,h,_,g,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:h,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=h,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=g,f.group=m),e++,f}function a(d,p,h,_,g,m){const f=s(d,p,h,_,g,m);h.transmission>0?i.push(f):h.transparent===!0?o.push(f):t.push(f)}function l(d,p,h,_,g,m){const f=s(d,p,h,_,g,m);h.transmission>0?i.unshift(f):h.transparent===!0?o.unshift(f):t.unshift(f)}function c(d,p){t.length>1&&t.sort(d||Sx),i.length>1&&i.sort(p||Qu),o.length>1&&o.sort(p||Qu)}function u(){for(let d=e,p=n.length;d<p;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:l,finish:u,sort:c}}function Ex(){let n=new WeakMap;function e(i,o){const r=n.get(i);let s;return r===void 0?(s=new ed,n.set(i,[s])):o>=r.length?(s=new ed,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function bx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new nt};break;case"SpotLight":t={position:new L,direction:new L,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function wx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tx=0;function Ax(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rx(n){const e=new bx,t=wx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const o=new L,r=new Nt,s=new Nt;function a(c){let u=0,d=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,_=0,g=0,m=0,f=0,y=0,b=0,v=0,R=0,w=0,T=0;c.sort(Ax);for(let S=0,M=c.length;S<M;S++){const D=c[S],O=D.color,G=D.intensity,X=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*G,d+=O.g*G,p+=O.b*G;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],G);T++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const se=D.shadow,W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=D.shadow.matrix,y++}i.directional[h]=q,h++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(G),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[g]=q;const se=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,se.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[g]=se.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=Z,v++}g++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(O).multiplyScalar(G),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=q,m++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const se=D.shadow,W=t.get(D);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=q,_++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(G),q.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[f]=q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==h||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,I.directionalLength=h,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=T,i.version=Tx++)}function l(c,u){let d=0,p=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const b=c[f];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(b.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(b.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function td(n){const e=new Rx(n),t=[],i=[];function o(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:s}}function Cx(n){let e=new WeakMap;function t(o,r=0){const s=e.get(o);let a;return s===void 0?(a=new td(n),e.set(o,[a])):r>=s.length?(a=new td(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(n,e,t){let i=new pl;const o=new it,r=new it,s=new kt,a=new e0({depthPacking:jf}),l=new t0,c={},u=t.maxTextureSize,d={[qi]:En,[En]:qi,[dn]:dn},p=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Px,fragmentShader:Lx}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new te(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let f=this.type;this.render=function(w,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Gi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=f!==Si&&this.type===Si,X=f===Si&&this.type!==Si;for(let Z=0,q=w.length;Z<q;Z++){const se=w[Z],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),r.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/F.x),o.x=r.x*F.x,W.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/F.y),o.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||G===!0||X===!0){const me=this.type!==Si?{minFilter:Jn,magFilter:Jn}:{};W.map!==null&&W.map.dispose(),W.map=new xo(o.x,o.y,me),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const oe=W.getViewportCount();for(let me=0;me<oe;me++){const Xe=W.getViewport(me);s.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),O.viewport(s),W.updateMatrices(se,me),i=W.getFrustum(),v(T,I,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===Si&&y(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,D)};function y(w,T){const I=e.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xo(o.x,o.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,I,p,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,I,h,g,null)}function b(w,T,I,S){let M=null;const D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const O=M.uuid,G=T.uuid;let X=c[O];X===void 0&&(X={},c[O]=X);let Z=X[G];Z===void 0&&(Z=M.clone(),X[G]=Z,T.addEventListener("dispose",R)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,S===Si?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=n.properties.get(M);O.light=I}return M}function v(w,T,I,S,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Si)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const G=e.update(w),X=w.material;if(Array.isArray(X)){const Z=G.groups;for(let q=0,se=Z.length;q<se;q++){const W=Z[q],F=X[W.materialIndex];if(F&&F.visible){const oe=b(w,F,S,M);w.onBeforeShadow(n,w,T,I,G,oe,W),n.renderBufferDirect(I,null,G,oe,w,W),w.onAfterShadow(n,w,T,I,G,oe,W)}}}else if(X.visible){const Z=b(w,X,S,M);w.onBeforeShadow(n,w,T,I,G,Z,null),n.renderBufferDirect(I,null,G,Z,w,null),w.onAfterShadow(n,w,T,I,G,Z,null)}}const O=w.children;for(let G=0,X=O.length;G<X;G++)v(O[G],T,I,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Ix={[nc]:ic,[oc]:ac,[rc]:cc,[Zo]:sc,[ic]:nc,[ac]:oc,[cc]:rc,[sc]:Zo};function Ux(n,e){function t(){let U=!1;const le=new kt;let pe=null;const Ee=new kt(0,0,0,0);return{setMask:function(re){pe!==re&&!U&&(n.colorMask(re,re,re,re),pe=re)},setLocked:function(re){U=re},setClear:function(re,ee,Te,qe,Et){Et===!0&&(re*=qe,ee*=qe,Te*=qe),le.set(re,ee,Te,qe),Ee.equals(le)===!1&&(n.clearColor(re,ee,Te,qe),Ee.copy(le))},reset:function(){U=!1,pe=null,Ee.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,pe=null,Ee=null,re=null;return{setReversed:function(ee){if(le!==ee){const Te=e.get("EXT_clip_control");ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const qe=re;re=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(ee){ee?ie(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(ee){pe!==ee&&!U&&(n.depthMask(ee),pe=ee)},setFunc:function(ee){if(le&&(ee=Ix[ee]),Ee!==ee){switch(ee){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case Zo:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ee}},setLocked:function(ee){U=ee},setClear:function(ee){re!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),re=ee)},reset:function(){U=!1,pe=null,Ee=null,re=null,le=!1}}}function o(){let U=!1,le=null,pe=null,Ee=null,re=null,ee=null,Te=null,qe=null,Et=null;return{setTest:function(mt){U||(mt?ie(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(mt){le!==mt&&!U&&(n.stencilMask(mt),le=mt)},setFunc:function(mt,gi,oi){(pe!==mt||Ee!==gi||re!==oi)&&(n.stencilFunc(mt,gi,oi),pe=mt,Ee=gi,re=oi)},setOp:function(mt,gi,oi){(ee!==mt||Te!==gi||qe!==oi)&&(n.stencilOp(mt,gi,oi),ee=mt,Te=gi,qe=oi)},setLocked:function(mt){U=mt},setClear:function(mt){Et!==mt&&(n.clearStencil(mt),Et=mt)},reset:function(){U=!1,le=null,pe=null,Ee=null,re=null,ee=null,Te=null,qe=null,Et=null}}}const r=new t,s=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},d={},p=new WeakMap,h=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,R=null,w=null,T=new nt(0,0,0),I=0,S=!1,M=null,D=null,O=null,G=null,X=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,se=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=se>=2);let F=null,oe={};const me=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ft=new kt().fromArray(me),Tt=new kt().fromArray(Xe);function pt(U,le,pe,Ee){const re=new Uint8Array(4),ee=n.createTexture();n.bindTexture(U,ee),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<pe;Te++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ee}const Q={};Q[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),s.setFunc(Zo),ke(!1),Ae(Jl),ie(n.CULL_FACE),At(Gi);function ie(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function be(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ve(U,le){return d[U]!==le?(n.bindFramebuffer(U,le),d[U]=le,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ne(U,le){let pe=h,Ee=!1;if(U){pe=p.get(le),pe===void 0&&(pe=[],p.set(le,pe));const re=U.textures;if(pe.length!==re.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Te=re.length;ee<Te;ee++)pe[ee]=n.COLOR_ATTACHMENT0+ee;pe.length=re.length,Ee=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(pe)}function ct(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const an={[ho]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[bf]:n.FUNC_REVERSE_SUBTRACT};an[wf]=n.MIN,an[Tf]=n.MAX;const P={[Af]:n.ZERO,[Rf]:n.ONE,[Cf]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[If]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[tc]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[Df]:n.ONE_MINUS_DST_ALPHA,[Ff]:n.CONSTANT_COLOR,[zf]:n.ONE_MINUS_CONSTANT_COLOR,[Of]:n.CONSTANT_ALPHA,[Bf]:n.ONE_MINUS_CONSTANT_ALPHA};function At(U,le,pe,Ee,re,ee,Te,qe,Et,mt){if(U===Gi){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),U!==Sf){if(U!==m||mt!==S){if((f!==ho||v!==ho)&&(n.blendEquation(n.FUNC_ADD),f=ho,v=ho),mt)switch(U){case Xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,R=null,w=null,T.set(0,0,0),I=0,m=U,S=mt}return}re=re||le,ee=ee||pe,Te=Te||Ee,(le!==f||re!==v)&&(n.blendEquationSeparate(an[le],an[re]),f=le,v=re),(pe!==y||Ee!==b||ee!==R||Te!==w)&&(n.blendFuncSeparate(P[pe],P[Ee],P[ee],P[Te]),y=pe,b=Ee,R=ee,w=Te),(qe.equals(T)===!1||Et!==I)&&(n.blendColor(qe.r,qe.g,qe.b,Et),T.copy(qe),I=Et),m=U,S=!1}function $e(U,le){U.side===dn?be(n.CULL_FACE):ie(n.CULL_FACE);let pe=U.side===En;le&&(pe=!pe),ke(pe),U.blending===Xo&&U.transparent===!1?At(Gi):At(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Ae(U){U!==Mf?(ie(n.CULL_FACE),U!==D&&(U===Jl?n.cullFace(n.BACK):U===yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),D=U}function Rt(U){U!==O&&(q&&n.lineWidth(U),O=U)}function Re(U,le,pe){U?(ie(n.POLYGON_OFFSET_FILL),(G!==le||X!==pe)&&(n.polygonOffset(le,pe),G=le,X=pe)):be(n.POLYGON_OFFSET_FILL)}function Je(U){U?ie(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Zt(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function Ht(U,le,pe){pe===void 0&&(F===null?pe=n.TEXTURE0+Z-1:pe=F);let Ee=oe[pe];Ee===void 0&&(Ee={type:void 0,texture:void 0},oe[pe]=Ee),(Ee.type!==U||Ee.texture!==le)&&(F!==pe&&(n.activeTexture(pe),F=pe),n.bindTexture(U,le||Q[U]),Ee.type=U,Ee.texture=le)}function A(){const U=oe[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){ft.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ft.copy(U))}function Be(U){Tt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function De(U,le){let pe=c.get(le);pe===void 0&&(pe=new WeakMap,c.set(le,pe));let Ee=pe.get(U);Ee===void 0&&(Ee=n.getUniformBlockIndex(le,U.name),pe.set(U,Ee))}function ve(U,le){const Ee=c.get(le).get(U);l.get(le)!==Ee&&(n.uniformBlockBinding(le,Ee,U.__bindingPointIndex),l.set(le,Ee))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,oe={},d={},p=new WeakMap,h=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,R=null,w=null,T=new nt(0,0,0),I=0,S=!1,M=null,D=null,O=null,G=null,X=null,ft.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ie,disable:be,bindFramebuffer:Ve,drawBuffers:Ne,useProgram:ct,setBlending:At,setMaterial:$e,setFlipSided:ke,setCullFace:Ae,setLineWidth:Rt,setPolygonOffset:Re,setScissorTest:Je,activeTexture:Zt,bindTexture:Ht,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Le,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:ve,texStorage2D:de,texStorage3D:Pe,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Ue,scissor:ye,viewport:Be,reset:Ke}}function Nx(n,e,t,i,o,r,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let d;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return h?new OffscreenCanvas(A,x):Is("canvas")}function g(A,x,k){let K=1;const ne=Ht(A);if((ne.width>k||ne.height>k)&&(K=k/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(K*ne.width),Ue=Math.floor(K*ne.height);d===void 0&&(d=_($,Ue));const de=x?_($,Ue):d;return de.width=$,de.height=Ue,de.getContext("2d").drawImage(A,0,0,$,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Ue+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,K,ne=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Ue=ne?Ls:dt.getTransfer(K);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Ue===vt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(A,x){let k;return A?x===null||x===_o||x===Lr?k=n.DEPTH24_STENCIL8:x===Ei?k=n.DEPTH32F_STENCIL8:x===Pr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===_o||x===Lr?k=n.DEPTH_COMPONENT24:x===Ei?k=n.DEPTH_COMPONENT32F:x===Pr&&(k=n.DEPTH_COMPONENT16),k}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Jn&&A.minFilter!==ai?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&u.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),M(x)}function I(A){const x=i.get(A);if(x.__webglInit===void 0)return;const k=A.source,K=p.get(k);if(K){const ne=K[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(K).length===0&&p.delete(k)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const k=A.source,K=p.get(k);delete K[x.__cacheKey],s.memory.textures--}function M(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ne=0;ne<x.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,ne=k.length;K<ne;K++){const $=i.get(k[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(k[K])}i.remove(A)}let D=0;function O(){D=0}function G(){const A=D;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),D+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){const k=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function q(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function se(A,x){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(A,x){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ie(k,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[dc]:n.REPEAT,[mo]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},oe={[Jn]:n.NEAREST,[Kf]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[la]:n.LINEAR_MIPMAP_NEAREST,[go]:n.LINEAR_MIPMAP_LINEAR},me={[Qf]:n.NEVER,[rp]:n.ALWAYS,[ep]:n.LESS,[Yd]:n.LEQUAL,[tp]:n.EQUAL,[op]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function Xe(A,x){if(x.type===Ei&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ai||x.magFilter===la||x.magFilter===$r||x.magFilter===go||x.minFilter===ai||x.minFilter===la||x.minFilter===$r||x.minFilter===go)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,F[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Jn||x.minFilter!==$r&&x.minFilter!==go||x.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ft(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let ne=p.get(K);ne===void 0&&(ne={},p.set(K,ne));const $=X(x);if($!==A.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),ne[$].usedTimes++;const Ue=ne[A.__cacheKey];Ue!==void 0&&(ne[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(x)),A.__cacheKey=$,A.__webglTexture=ne[$].texture}return k}function Tt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function pt(A,x,k,K){const $=A.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,K,x.data);else{$.sort((ce,ye)=>ce.start-ye.start);let Ue=0;for(let ce=1;ce<$.length;ce++){const ye=$[Ue],Be=$[ce],De=ye.start+ye.count,ve=Tt(Be.start,x.width,4),Ke=Tt(ye.start,x.width,4);Be.start<=De+1&&ve===Ke&&Tt(Be.start+Be.count-1,x.width,4)===ve?ye.count=Math.max(ye.count,Be.start+Be.count-ye.start):(++Ue,$[Ue]=Be)}$.length=Ue+1;const de=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ce=0,ye=$.length;ce<ye;ce++){const Be=$[ce],De=Math.floor(Be.start/4),ve=Math.ceil(Be.count/4),Ke=De%x.width,U=Math.floor(De/x.width),le=ve,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ke,U,le,pe,k,K,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function Q(A,x,k){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const ne=ft(A,x),$=x.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+k);const Ue=i.get($);if($.version!==Ue.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);const de=dt.getPrimaries(dt.workingColorSpace),Pe=x.colorSpace===ki?null:dt.getPrimaries(x.colorSpace),Le=x.colorSpace===ki||de===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=g(x.image,!1,o.maxTextureSize);ce=Zt(x,ce);const ye=r.convert(x.format,x.colorSpace),Be=r.convert(x.type);let De=b(x.internalFormat,ye,Be,x.colorSpace,x.isVideoTexture);Xe(K,x);let ve;const Ke=x.mipmaps,U=x.isVideoTexture!==!0,le=Ue.__version===void 0||ne===!0,pe=$.dataReady,Ee=R(x,ce);if(x.isDepthTexture)De=v(x.format===Ir,x.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,ye,Be,null));else if(x.isDataTexture)if(Ke.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Ke[0].width,Ke[0].height);for(let re=0,ee=Ke.length;re<ee;re++)ve=Ke[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,ye,Be,ve.data):t.texImage2D(n.TEXTURE_2D,re,De,ve.width,ve.height,0,ye,Be,ve.data);x.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height),pe&&pt(x,ce,ye,Be)):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,ye,Be,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,Ke[0].width,Ke[0].height,ce.depth);for(let re=0,ee=Ke.length;re<ee;re++)if(ve=Ke[re],x.format!==Zn)if(ye!==null)if(U){if(pe)if(x.layerUpdates.size>0){const Te=Lu(ve.width,ve.height,x.format,x.type);for(const qe of x.layerUpdates){const Et=ve.data.subarray(qe*Te/ve.data.BYTES_PER_ELEMENT,(qe+1)*Te/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,qe,ve.width,ve.height,1,ye,Et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,ce.depth,ye,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,De,ve.width,ve.height,ce.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,ce.depth,ye,Be,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,De,ve.width,ve.height,ce.depth,0,ye,Be,ve.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Ke[0].width,Ke[0].height);for(let re=0,ee=Ke.length;re<ee;re++)ve=Ke[re],x.format!==Zn?ye!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,re,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,ye,Be,ve.data):t.texImage2D(n.TEXTURE_2D,re,De,ve.width,ve.height,0,ye,Be,ve.data)}else if(x.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,ce.width,ce.height,ce.depth),pe)if(x.layerUpdates.size>0){const re=Lu(ce.width,ce.height,x.format,x.type);for(const ee of x.layerUpdates){const Te=ce.data.subarray(ee*re/ce.data.BYTES_PER_ELEMENT,(ee+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,ye,Be,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,Be,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,ye,Be,ce.data);else if(x.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,Ee,De,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,Be,ce.data)):t.texImage3D(n.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,ye,Be,ce.data);else if(x.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,Ee,De,ce.width,ce.height);else{let re=ce.width,ee=ce.height;for(let Te=0;Te<Ee;Te++)t.texImage2D(n.TEXTURE_2D,Te,De,re,ee,0,ye,Be,null),re>>=1,ee>>=1}}else if(Ke.length>0){if(U&&le){const re=Ht(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}for(let re=0,ee=Ke.length;re<ee;re++)ve=Ke[re],U?pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ye,Be,ve):t.texImage2D(n.TEXTURE_2D,re,De,ye,Be,ve);x.generateMipmaps=!1}else if(U){if(le){const re=Ht(ce);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Be,ce)}else t.texImage2D(n.TEXTURE_2D,0,De,ye,Be,ce);m(x)&&f(K),Ue.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,k){if(x.image.length!==6)return;const K=ft(A,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const $=i.get(ne);if(ne.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Ue=dt.getPrimaries(dt.workingColorSpace),de=x.colorSpace===ki?null:dt.getPrimaries(x.colorSpace),Pe=x.colorSpace===ki||Ue===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Le&&!ce?ye[ee]=g(x.image[ee],!0,o.maxCubemapSize):ye[ee]=ce?x.image[ee].image:x.image[ee],ye[ee]=Zt(x,ye[ee]);const Be=ye[0],De=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),Ke=b(x.internalFormat,De,ve,x.colorSpace),U=x.isVideoTexture!==!0,le=$.__version===void 0||K===!0,pe=ne.dataReady;let Ee=R(x,Be);Xe(n.TEXTURE_CUBE_MAP,x);let re;if(Le){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ke,Be.width,Be.height);for(let ee=0;ee<6;ee++){re=ye[ee].mipmaps;for(let Te=0;Te<re.length;Te++){const qe=re[Te];x.format!==Zn?De!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,qe.width,qe.height,De,ve,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Ke,qe.width,qe.height,0,De,ve,qe.data)}}}else{if(re=x.mipmaps,U&&le){re.length>0&&Ee++;const ee=Ht(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,De,ve,ye[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,ye[ee].width,ye[ee].height,0,De,ve,ye[ee].data);for(let Te=0;Te<re.length;Te++){const Et=re[Te].image[ee].image;U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Et.width,Et.height,De,ve,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Ke,Et.width,Et.height,0,De,ve,Et.data)}}else{U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,De,ve,ye[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,De,ve,ye[ee]);for(let Te=0;Te<re.length;Te++){const qe=re[Te];U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,De,ve,qe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Ke,De,ve,qe.image[ee])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),$.__version=ne.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,k,K,ne,$){const Ue=r.convert(k.format,k.colorSpace),de=r.convert(k.type),Pe=b(k.internalFormat,Ue,de,k.colorSpace),Le=i.get(x),ce=i.get(k);if(ce.__renderTarget=x,!Le.__hasExternalTextures){const ye=Math.max(1,x.width>>$),Be=Math.max(1,x.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,Pe,ye,Be,x.depth,0,Ue,de,null):t.texImage2D(ne,$,Pe,ye,Be,0,Ue,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,ce.__webglTexture,0,Rt(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,ce.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,ne=K&&K.isDepthTexture?K.type:null,$=v(x.stencilBuffer,ne),Ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Rt(x);Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,A)}else{const K=x.textures;for(let ne=0;ne<K.length;ne++){const $=K[ne],Ue=r.convert($.format,$.colorSpace),de=r.convert($.type),Pe=b($.internalFormat,Ue,de,$.colorSpace),Le=Rt(x);k&&Re(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,x.width,x.height):Re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const ne=K.__webglTexture,$=Rt(x);if(x.depthTexture.format===Dr)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(x.depthTexture.format===Ir)Re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ct(A){const x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Ne(x.__webglFramebuffer[0],A):Ne(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[K],A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function an(A,x,k){const K=i.get(A);x!==void 0&&be(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ct(A)}function P(A){const x=A.texture,k=i.get(A),K=i.get(x);A.addEventListener("dispose",T);const ne=A.textures,$=A.isWebGLCubeRenderTarget===!0,Ue=ne.length>1;if(Ue||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,s.memory.textures++),$){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let Pe=0;Pe<x.mipmaps.length;Pe++)k.__webglFramebuffer[de][Pe]=n.createFramebuffer()}else k.__webglFramebuffer[de]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<x.mipmaps.length;de++)k.__webglFramebuffer[de]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let de=0,Pe=ne.length;de<Pe;de++){const Le=i.get(ne[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&Re(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){const Pe=ne[de];k.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[de]);const Le=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),ye=b(Pe.internalFormat,Le,ce,Pe.colorSpace,A.isXRRenderTarget===!0),Be=Rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,k.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,x);for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0)for(let Pe=0;Pe<x.mipmaps.length;Pe++)be(k.__webglFramebuffer[de][Pe],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe);else be(k.__webglFramebuffer[de],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(x)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let de=0,Pe=ne.length;de<Pe;de++){const Le=ne[de],ce=i.get(Le);let ye=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),Xe(ye,Le),be(k.__webglFramebuffer,A,Le,n.COLOR_ATTACHMENT0+de,ye,0),m(Le)&&f(ye)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Xe(de,x),x.mipmaps&&x.mipmaps.length>0)for(let Pe=0;Pe<x.mipmaps.length;Pe++)be(k.__webglFramebuffer[Pe],A,x,n.COLOR_ATTACHMENT0,de,Pe);else be(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,de,0);m(x)&&f(de),t.unbindTexture()}A.depthBuffer&&ct(A)}function At(A){const x=A.textures;for(let k=0,K=x.length;k<K;k++){const ne=x[k];if(m(ne)){const $=y(A),Ue=i.get(ne).__webglTexture;t.bindTexture($,Ue),f($),t.unbindTexture()}}}const $e=[],ke=[];function Ae(A){if(A.samples>0){if(Re(A)===!1){const x=A.textures,k=A.width,K=A.height;let ne=n.COLOR_BUFFER_BIT;const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(A),de=x.length>1;if(de)for(let Le=0;Le<x.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Pe=A.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<x.length;Le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(x[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,ne,n.NEAREST),l===!0&&($e.length=0,ke.length=0,$e.push(n.COLOR_ATTACHMENT0+Le),A.depthBuffer&&A.resolveDepthBuffer===!1&&($e.push($),ke.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<x.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(x[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Rt(A){return Math.min(o.maxSamples,A.samples)}function Re(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Je(A){const x=s.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Zt(A,x){const k=A.colorSpace,K=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Qo&&k!==ki&&(dt.getTransfer(k)===vt?(K!==Zn||ne!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=an,this.setupRenderTarget=P,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re}function Fx(n,e){function t(i,o=ki){let r;const s=dt.getTransfer(o);if(i===fi)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===ol)return n.INT;if(i===_o)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===Zn)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===Wd)return n.RED;if(i===al)return n.RED_INTEGER;if(i===Xd)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===ys||i===Ss||i===Es||i===bs)if(s===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ss)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Es)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===xc||i===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===xc)return s===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===yc||i===Sc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Dc||i===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Nc||i===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return s===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Oc||i===Bc||i===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`;class Bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yi({vertexShader:zx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends or{constructor(e,t){super();const i=this;let o=null,r=1,s=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Bx,f={},y=t.getContextAttributes();let b=null,v=null;const R=[],w=[],T=new it;let I=null;const S=new On;S.viewport=new kt;const M=new On;M.viewport=new kt;const D=[S,M],O=new s0;let G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ie=R[Q];return ie===void 0&&(ie=new Pa,R[Q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Q){let ie=R[Q];return ie===void 0&&(ie=new Pa,R[Q]=ie),ie.getGripSpace()},this.getHand=function(Q){let ie=R[Q];return ie===void 0&&(ie=new Pa,R[Q]=ie),ie.getHandSpace()};function Z(Q){const ie=w.indexOf(Q.inputSource);if(ie===-1)return;const be=R[ie];be!==void 0&&(be.update(Q.inputSource,Q.frame,c||s),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",se);for(let Q=0;Q<R.length;Q++){const ie=w[Q];ie!==null&&(w[Q]=null,R[Q].disconnect(ie))}G=null,X=null,m.reset();for(const Q in f)delete f[Q];e.setRenderTarget(b),h=null,p=null,d=null,o=null,v=null,pt.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(Q){if(o=Q,o!==null){if(b=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",q),o.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ve=null,Ne=null;y.depth&&(Ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Ir:Dr,Ve=y.stencil?Lr:_o);const ct={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(ct),o.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new xo(p.textureWidth,p.textureHeight,{format:Zn,type:fi,depthTexture:new ih(p.textureWidth,p.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(o,t,be),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new xo(h.framebufferWidth,h.framebufferHeight,{format:Zn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await o.requestReferenceSpace(a),pt.setContext(o),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(Q){for(let ie=0;ie<Q.removed.length;ie++){const be=Q.removed[ie],Ve=w.indexOf(be);Ve>=0&&(w[Ve]=null,R[Ve].disconnect(be))}for(let ie=0;ie<Q.added.length;ie++){const be=Q.added[ie];let Ve=w.indexOf(be);if(Ve===-1){for(let ct=0;ct<R.length;ct++)if(ct>=w.length){w.push(be),Ve=ct;break}else if(w[ct]===null){w[ct]=be,Ve=ct;break}if(Ve===-1)break}const Ne=R[Ve];Ne&&Ne.connect(be)}}const W=new L,F=new L;function oe(Q,ie,be){W.setFromMatrixPosition(ie.matrixWorld),F.setFromMatrixPosition(be.matrixWorld);const Ve=W.distanceTo(F),Ne=ie.projectionMatrix.elements,ct=be.projectionMatrix.elements,an=Ne[14]/(Ne[10]-1),P=Ne[14]/(Ne[10]+1),At=(Ne[9]+1)/Ne[5],$e=(Ne[9]-1)/Ne[5],ke=(Ne[8]-1)/Ne[0],Ae=(ct[8]+1)/ct[0],Rt=an*ke,Re=an*Ae,Je=Ve/(-ke+Ae),Zt=Je*-ke;if(ie.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ(Je),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ne[10]===-1)Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ht=an+Je,A=P+Je,x=Rt-Zt,k=Re+(Ve-Zt),K=At*P/A*Ht,ne=$e*P/A*Ht;Q.projectionMatrix.makePerspective(x,k,K,ne,Ht,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function me(Q,ie){ie===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ie.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(o===null)return;let ie=Q.near,be=Q.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(be=m.depthFar)),O.near=M.near=S.near=ie,O.far=M.far=S.far=be,(G!==O.near||X!==O.far)&&(o.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,X=O.far),O.layers.mask=Q.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;const Ve=Q.parent,Ne=O.cameras;me(O,Ve);for(let ct=0;ct<Ne.length;ct++)me(Ne[ct],Ve);Ne.length===2?oe(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Xe(Q,O,Ve)};function Xe(Q,ie,be){be===null?Q.matrix.copy(ie.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ie.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ur*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Q){return f[Q]};let ft=null;function Tt(Q,ie){if(u=ie.getViewerPose(c||s),_=ie,u!==null){const be=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Ve=!1;be.length!==O.cameras.length&&(O.cameras.length=0,Ve=!0);for(let P=0;P<be.length;P++){const At=be[P];let $e=null;if(h!==null)$e=h.getViewport(At);else{const Ae=d.getViewSubImage(p,At);$e=Ae.viewport,P===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let ke=D[P];ke===void 0&&(ke=new On,ke.layers.enable(P),ke.viewport=new kt,D[P]=ke),ke.matrix.fromArray(At.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(At.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set($e.x,$e.y,$e.width,$e.height),P===0&&(O.matrix.copy(ke.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ve===!0&&O.cameras.push(ke)}const Ne=o.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const P=d.getDepthInformation(be[0]);P&&P.isValid&&P.texture&&m.init(P,o.renderState)}if(Ne&&Ne.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let P=0;P<be.length;P++){const At=be[P].camera;if(At){let $e=f[At];$e||($e=new oh,f[At]=$e);const ke=d.getCameraImage(At);$e.sourceTexture=ke}}}}for(let be=0;be<R.length;be++){const Ve=w[be],Ne=R[be];Ve!==null&&Ne!==void 0&&Ne.update(Ve,ie,c||s)}ft&&ft(Q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const pt=new ch;pt.setAnimationLoop(Tt),this.setAnimationLoop=function(Q){ft=Q},this.dispose=function(){}}}const ao=new Dn,Hx=new Nt;function Gx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Qd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function o(m,f,y,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===En&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===En&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,ao.copy(v),ao.x*=-1,ao.y*=-1,ao.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(ao)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Vx(n,e,t,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const v=b.program;i.uniformBlockBinding(y,v)}function c(y,b){let v=o[y.id];v===void 0&&(_(y),v=u(y),o[y.id]=v,y.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(y,R);const w=e.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function u(y){const b=d();y.__bindingPointIndex=b;const v=n.createBuffer(),R=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const b=o[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,T=v.length;w<T;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=I.length;S<M;S++){const D=I[S];if(h(D,w,S,R)===!0){const O=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let Z=0;Z<G.length;Z++){const q=G[Z],se=g(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,O+X,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,X),X+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,v,R){const w=y.value,T=b+"_"+v;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const I=R[T];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[T]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function _(y){const b=y.uniforms;let v=0;const R=16;for(let T=0,I=b.length;T<I;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,D=S.length;M<D;M++){const O=S[M],G=Array.isArray(O.value)?O.value:[O.value];for(let X=0,Z=G.length;X<Z;X++){const q=G[X],se=g(q),W=v%R,F=W%se.boundary,oe=W+F;v+=F,oe!==0&&R-oe<se.storage&&(v+=R-oe),O.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=se.storage}}}const w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function f(){for(const y in o)n.deleteBuffer(o[y]);s=[],o={},r={}}return{bind:l,update:c,dispose:f}}class Wx{constructor(e={}){const{canvas:t=Sp(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Mn;let w=0,T=0,I=null,S=-1,M=null;const D=new kt,O=new kt;let G=null;const X=new nt(0);let Z=0,q=t.width,se=t.height,W=1,F=null,oe=null;const me=new kt(0,0,q,se),Xe=new kt(0,0,q,se);let ft=!1;const Tt=new pl;let pt=!1,Q=!1;const ie=new Nt,be=new L,Ve=new kt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function an(){return I===null?W:1}let P=i;function At(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),P===null){const z="webgl2";if(P=At(z,E),P===null)throw At(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $e,ke,Ae,Rt,Re,Je,Zt,Ht,A,x,k,K,ne,$,Ue,de,Pe,Le,ce,ye,Be,De,ve,Ke;function U(){$e=new e_(P),$e.init(),De=new Fx(P,$e),ke=new Yg(P,$e,e,De),Ae=new Ux(P,$e),ke.reversedDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),Rt=new i_(P),Re=new yx,Je=new Nx(P,$e,Ae,Re,ke,De,Rt),Zt=new Kg(v),Ht=new Qg(v),A=new l0(P),ve=new Xg(P,A),x=new t_(P,A,Rt,ve),k=new r_(P,x,A,Rt),ce=new o_(P,ke,Je),de=new $g(Re),K=new Mx(v,Zt,Ht,$e,ke,ve,de),ne=new Gx(v,Re),$=new Ex,Ue=new Cx($e),Le=new Wg(v,Zt,Ht,Ae,k,h,l),Pe=new Dx(v,k,ke),Ke=new Vx(P,Rt,ke,Ae),ye=new qg(P,$e,Rt),Be=new n_(P,$e,Rt),Rt.programs=K.programs,v.capabilities=ke,v.extensions=$e,v.properties=Re,v.renderLists=$,v.shadowMap=Pe,v.state=Ae,v.info=Rt}U();const le=new kx(v,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=$e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(q,se,!1))},this.getSize=function(E){return E.set(q,se)},this.setSize=function(E,z,H=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,se=z,t.width=Math.floor(E*W),t.height=Math.floor(z*W),H===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(q*W,se*W).floor()},this.setDrawingBufferSize=function(E,z,H){q=E,se=z,W=H,t.width=Math.floor(E*H),t.height=Math.floor(z*H),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,z,H,V){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,z,H,V),Ae.viewport(D.copy(me).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,z,H,V){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,z,H,V),Ae.scissor(O.copy(Xe).multiplyScalar(W).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){Ae.setScissorTest(ft=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,H=!0){let V=0;if(E){let B=!1;if(I!==null){const ae=I.texture.format;B=ae===ll||ae===cl||ae===al}if(B){const ae=I.texture.type,Me=ae===fi||ae===_o||ae===Pr||ae===Lr||ae===rl||ae===sl,we=Le.getClearColor(),Se=Le.getClearAlpha(),Oe=we.r,He=we.g,Fe=we.b;Me?(_[0]=Oe,_[1]=He,_[2]=Fe,_[3]=Se,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=Oe,g[1]=He,g[2]=Fe,g[3]=Se,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}z&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Le.dispose(),$.dispose(),Ue.dispose(),Re.dispose(),Zt.dispose(),Ht.dispose(),k.dispose(),ve.dispose(),Ke.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",oi),le.removeEventListener("sessionend",ql),eo.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Rt.autoReset,z=Pe.enabled,H=Pe.autoUpdate,V=Pe.needsUpdate,B=Pe.type;U(),Rt.autoReset=E,Pe.enabled=z,Pe.autoUpdate=H,Pe.needsUpdate=V,Pe.type=B}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){const z=E.target;z.removeEventListener("dispose",ee),Te(z)}function Te(E){qe(E),Re.remove(E)}function qe(E){const z=Re.get(E).programs;z!==void 0&&(z.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,H,V,B,ae){z===null&&(z=Ne);const Me=B.isMesh&&B.matrixWorld.determinant()<0,we=pf(E,z,H,V,B);Ae.setMaterial(V,Me);let Se=H.index,Oe=1;if(V.wireframe===!0){if(Se=x.getWireframeAttribute(H),Se===void 0)return;Oe=2}const He=H.drawRange,Fe=H.attributes.position;let rt=He.start*Oe,xt=(He.start+He.count)*Oe;ae!==null&&(rt=Math.max(rt,ae.start*Oe),xt=Math.min(xt,(ae.start+ae.count)*Oe)),Se!==null?(rt=Math.max(rt,0),xt=Math.min(xt,Se.count)):Fe!=null&&(rt=Math.max(rt,0),xt=Math.min(xt,Fe.count));const Ot=xt-rt;if(Ot<0||Ot===1/0)return;ve.setup(B,V,we,H,Se);let bt,St=ye;if(Se!==null&&(bt=A.get(Se),St=Be,St.setIndex(bt)),B.isMesh)V.wireframe===!0?(Ae.setLineWidth(V.wireframeLinewidth*an()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(B.isLine){let ze=V.linewidth;ze===void 0&&(ze=1),Ae.setLineWidth(ze*an()),B.isLineSegments?St.setMode(P.LINES):B.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else B.isPoints?St.setMode(P.POINTS):B.isSprite&&St.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))St.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ze=B._multiDrawStarts,It=B._multiDrawCounts,ut=B._multiDrawCount,Tn=Se?A.get(Se).bytesPerElement:1,Eo=Re.get(V).currentProgram.getUniforms();for(let An=0;An<ut;An++)Eo.setValue(P,"_gl_DrawID",An),St.render(ze[An]/Tn,It[An])}else if(B.isInstancedMesh)St.renderInstances(rt,Ot,B.count);else if(H.isInstancedBufferGeometry){const ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,It=Math.min(H.instanceCount,ze);St.renderInstances(rt,Ot,It)}else St.render(rt,Ot)};function Et(E,z,H){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Yr(E,z,H),E.side=qi,E.needsUpdate=!0,Yr(E,z,H),E.side=dn):Yr(E,z,H)}this.compile=function(E,z,H=null){H===null&&(H=E),f=Ue.get(H),f.init(z),b.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const V=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ae=B.material;if(ae)if(Array.isArray(ae))for(let Me=0;Me<ae.length;Me++){const we=ae[Me];Et(we,H,B),V.add(we)}else Et(ae,H,B),V.add(ae)}),f=b.pop(),V},this.compileAsync=function(E,z,H=null){const V=this.compile(E,z,H);return new Promise(B=>{function ae(){if(V.forEach(function(Me){Re.get(Me).currentProgram.isReady()&&V.delete(Me)}),V.size===0){B(E);return}setTimeout(ae,10)}$e.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let mt=null;function gi(E){mt&&mt(E)}function oi(){eo.stop()}function ql(){eo.start()}const eo=new ch;eo.setAnimationLoop(gi),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(E){mt=E,le.setAnimationLoop(E),E===null?eo.stop():eo.start()},le.addEventListener("sessionstart",oi),le.addEventListener("sessionend",ql),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,I),f=Ue.get(E,b.length),f.init(z),b.push(f),ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Tt.setFromProjectionMatrix(ie,ci,z.reversedDepth),Q=this.localClippingEnabled,pt=de.init(this.clippingPlanes,Q),m=$.get(E,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&aa(ae,z,-1/0,v.sortObjects)}aa(E,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,oe),ct=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ct&&Le.addToRenderList(m,E),this.info.render.frame++,pt===!0&&de.beginShadows();const H=f.state.shadowsArray;Pe.render(H,E,z),pt===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(f.setupLights(),z.isArrayCamera){const ae=z.cameras;if(B.length>0)for(let Me=0,we=ae.length;Me<we;Me++){const Se=ae[Me];$l(V,B,E,Se)}ct&&Le.render(E);for(let Me=0,we=ae.length;Me<we;Me++){const Se=ae[Me];Yl(m,E,Se,Se.viewport)}}else B.length>0&&$l(V,B,E,z),ct&&Le.render(E),Yl(m,E,z);I!==null&&T===0&&(Je.updateMultisampleRenderTarget(I),Je.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,z),ve.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],pt===!0&&de.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function aa(E,z,H,V){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Tt.intersectsSprite(E)){V&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);const Me=k.update(E),we=E.material;we.visible&&m.push(E,Me,we,H,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Tt.intersectsObject(E))){const Me=k.update(E),we=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ve.copy(Me.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const Se=Me.groups;for(let Oe=0,He=Se.length;Oe<He;Oe++){const Fe=Se[Oe],rt=we[Fe.materialIndex];rt&&rt.visible&&m.push(E,Me,rt,H,Ve.z,Fe)}}else we.visible&&m.push(E,Me,we,H,Ve.z,null)}}const ae=E.children;for(let Me=0,we=ae.length;Me<we;Me++)aa(ae[Me],z,H,V)}function Yl(E,z,H,V){const B=E.opaque,ae=E.transmissive,Me=E.transparent;f.setupLightsView(H),pt===!0&&de.setGlobalState(v.clippingPlanes,H),V&&Ae.viewport(D.copy(V)),B.length>0&&qr(B,z,H),ae.length>0&&qr(ae,z,H),Me.length>0&&qr(Me,z,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function $l(E,z,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new xo(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?kr:fi,minFilter:go,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ae=f.state.transmissionRenderTarget[V.id],Me=V.viewport||D;ae.setSize(Me.z*v.transmissionResolutionScale,Me.w*v.transmissionResolutionScale);const we=v.getRenderTarget(),Se=v.getActiveCubeFace(),Oe=v.getActiveMipmapLevel();v.setRenderTarget(ae),v.getClearColor(X),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),ct&&Le.render(H);const He=v.toneMapping;v.toneMapping=Vi;const Fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),pt===!0&&de.setGlobalState(v.clippingPlanes,V),qr(E,H,V),Je.updateMultisampleRenderTarget(ae),Je.updateRenderTargetMipmap(ae),$e.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let xt=0,Ot=z.length;xt<Ot;xt++){const bt=z[xt],St=bt.object,ze=bt.geometry,It=bt.material,ut=bt.group;if(It.side===dn&&St.layers.test(V.layers)){const Tn=It.side;It.side=En,It.needsUpdate=!0,Kl(St,H,V,ze,It,ut),It.side=Tn,It.needsUpdate=!0,rt=!0}}rt===!0&&(Je.updateMultisampleRenderTarget(ae),Je.updateRenderTargetMipmap(ae))}v.setRenderTarget(we,Se,Oe),v.setClearColor(X,Z),Fe!==void 0&&(V.viewport=Fe),v.toneMapping=He}function qr(E,z,H){const V=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ae=E.length;B<ae;B++){const Me=E[B],we=Me.object,Se=Me.geometry,Oe=Me.group;let He=Me.material;He.allowOverride===!0&&V!==null&&(He=V),we.layers.test(H.layers)&&Kl(we,z,H,Se,He,Oe)}}function Kl(E,z,H,V,B,ae){E.onBeforeRender(v,z,H,V,B,ae),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,z,H,V,E,ae),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,v.renderBufferDirect(H,z,V,B,E,ae),B.side=qi,B.needsUpdate=!0,v.renderBufferDirect(H,z,V,B,E,ae),B.side=dn):v.renderBufferDirect(H,z,V,B,E,ae),E.onAfterRender(v,z,H,V,B,ae)}function Yr(E,z,H){z.isScene!==!0&&(z=Ne);const V=Re.get(E),B=f.state.lights,ae=f.state.shadowsArray,Me=B.state.version,we=K.getParameters(E,B.state,ae,z,H),Se=K.getProgramCacheKey(we);let Oe=V.programs;V.environment=E.isMeshStandardMaterial?z.environment:null,V.fog=z.fog,V.envMap=(E.isMeshStandardMaterial?Ht:Zt).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",ee),Oe=new Map,V.programs=Oe);let He=Oe.get(Se);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===Me)return jl(E,we),He}else we.uniforms=K.getUniforms(E),E.onBeforeCompile(we,v),He=K.acquireProgram(we,Se),Oe.set(Se,He),V.uniforms=we.uniforms;const Fe=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=de.uniform),jl(E,we),V.needsLights=gf(E),V.lightsStateVersion=Me,V.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.lightProbe.value=B.state.probe,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.directionalShadowMap.value=B.state.directionalShadowMap,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotShadowMap.value=B.state.spotShadowMap,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMap.value=B.state.pointShadowMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function Zl(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=ws.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function jl(E,z){const H=Re.get(E);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function pf(E,z,H,V,B){z.isScene!==!0&&(z=Ne),Je.resetTextureUnits();const ae=z.fog,Me=V.isMeshStandardMaterial?z.environment:null,we=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qo,Se=(V.isMeshStandardMaterial?Ht:Zt).get(V.envMap||Me),Oe=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,He=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!H.morphAttributes.position,rt=!!H.morphAttributes.normal,xt=!!H.morphAttributes.color;let Ot=Vi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ot=v.toneMapping);const bt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=bt!==void 0?bt.length:0,ze=Re.get(V),It=f.state.lights;if(pt===!0&&(Q===!0||E!==M)){const hn=E===M&&V.id===S;de.setState(V,E,hn)}let ut=!1;V.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==It.state.version||ze.outputColorSpace!==we||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==Se||V.fog===!0&&ze.fog!==ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==de.numPlanes||ze.numIntersection!==de.numIntersection)||ze.vertexAlphas!==Oe||ze.vertexTangents!==He||ze.morphTargets!==Fe||ze.morphNormals!==rt||ze.morphColors!==xt||ze.toneMapping!==Ot||ze.morphTargetsCount!==St)&&(ut=!0):(ut=!0,ze.__version=V.version);let Tn=ze.currentProgram;ut===!0&&(Tn=Yr(V,z,B));let Eo=!1,An=!1,hr=!1;const Ut=Tn.getUniforms(),Un=ze.uniforms;if(Ae.useProgram(Tn.program)&&(Eo=!0,An=!0,hr=!0),V.id!==S&&(S=V.id,An=!0),Eo||M!==E){Ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(P,"projectionMatrix",E.projectionMatrix),Ut.setValue(P,"viewMatrix",E.matrixWorldInverse);const xn=Ut.map.cameraPosition;xn!==void 0&&xn.setValue(P,be.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&Ut.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ut.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,An=!0,hr=!0)}if(B.isSkinnedMesh){Ut.setOptional(P,B,"bindMatrix"),Ut.setOptional(P,B,"bindMatrixInverse");const hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ut.setValue(P,"boneTexture",hn.boneTexture,Je))}B.isBatchedMesh&&(Ut.setOptional(P,B,"batchingTexture"),Ut.setValue(P,"batchingTexture",B._matricesTexture,Je),Ut.setOptional(P,B,"batchingIdTexture"),Ut.setValue(P,"batchingIdTexture",B._indirectTexture,Je),Ut.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ut.setValue(P,"batchingColorTexture",B._colorsTexture,Je));const Nn=H.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(B,H,Tn),(An||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,Ut.setValue(P,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Se,Un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&z.environment!==null&&(Un.envMapIntensity.value=z.environmentIntensity),An&&(Ut.setValue(P,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&mf(Un,hr),ae&&V.fog===!0&&ne.refreshFogUniforms(Un,ae),ne.refreshMaterialUniforms(Un,V,W,se,f.state.transmissionRenderTarget[E.id]),ws.upload(P,Zl(ze),Un,Je)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ws.upload(P,Zl(ze),Un,Je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ut.setValue(P,"center",B.center),Ut.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ut.setValue(P,"normalMatrix",B.normalMatrix),Ut.setValue(P,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const hn=V.uniformsGroups;for(let xn=0,ca=hn.length;xn<ca;xn++){const to=hn[xn];Ke.update(to,Tn),Ke.bind(to,Tn)}}return Tn}function mf(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function gf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,z,H){const V=Re.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=z,Re.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const H=Re.get(E);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};const _f=P.createFramebuffer();this.setRenderTarget=function(E,z=0,H=0){I=E,w=z,T=H;let V=!0,B=null,ae=!1,Me=!1;if(E){const Se=Re.get(E);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(Se.__hasExternalTextures)Je.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Fe=E.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}const Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);const He=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[z])?B=He[z][H]:B=He[z],ae=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?B=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[H]:B=He,D.copy(E.viewport),O.copy(E.scissor),G=E.scissorTest}else D.copy(me).multiplyScalar(W).floor(),O.copy(Xe).multiplyScalar(W).floor(),G=ft;if(H!==0&&(B=_f),Ae.bindFramebuffer(P.FRAMEBUFFER,B)&&V&&Ae.drawBuffers(E,B),Ae.viewport(D),Ae.scissor(O),Ae.setScissorTest(G),ae){const Se=Re.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,H)}else if(Me){const Se=z;for(let Oe=0;Oe<E.textures.length;Oe++){const He=Re.get(E.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,He.__webglTexture,H,Se)}}else if(E!==null&&H!==0){const Se=Re.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(E,z,H,V,B,ae,Me,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me]),Se){Ae.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Oe=E.textures[we],He=Oe.format,Fe=Oe.type;if(!ke.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-V&&H>=0&&H<=E.height-B&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(z,H,V,B,De.convert(He),De.convert(Fe),ae))}finally{const Oe=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,z,H,V,B,ae,Me,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me]),Se)if(z>=0&&z<=E.width-V&&H>=0&&H<=E.height-B){Ae.bindFramebuffer(P.FRAMEBUFFER,Se);const Oe=E.textures[we],He=Oe.format,Fe=Oe.type;if(!ke.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(z,H,V,B,De.convert(He),De.convert(Fe),0);const xt=I!==null?Re.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,xt);const Ot=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ep(P,Ot,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(rt),P.deleteSync(Ot),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,H=0){const V=Math.pow(2,-H),B=Math.floor(E.image.width*V),ae=Math.floor(E.image.height*V),Me=z!==null?z.x:0,we=z!==null?z.y:0;Je.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Me,we,B,ae),Ae.unbindTexture()};const xf=P.createFramebuffer(),vf=P.createFramebuffer();this.copyTextureToTexture=function(E,z,H=null,V=null,B=0,ae=null){ae===null&&(B!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let Me,we,Se,Oe,He,Fe,rt,xt,Ot;const bt=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(H!==null)Me=H.max.x-H.min.x,we=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,Oe=H.min.x,He=H.min.y,Fe=H.isBox3?H.min.z:0;else{const Nn=Math.pow(2,-B);Me=Math.floor(bt.width*Nn),we=Math.floor(bt.height*Nn),E.isDataArrayTexture?Se=bt.depth:E.isData3DTexture?Se=Math.floor(bt.depth*Nn):Se=1,Oe=0,He=0,Fe=0}V!==null?(rt=V.x,xt=V.y,Ot=V.z):(rt=0,xt=0,Ot=0);const St=De.convert(z.format),ze=De.convert(z.type);let It;z.isData3DTexture?(Je.setTexture3D(z,0),It=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Je.setTexture2DArray(z,0),It=P.TEXTURE_2D_ARRAY):(Je.setTexture2D(z,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const ut=P.getParameter(P.UNPACK_ROW_LENGTH),Tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Eo=P.getParameter(P.UNPACK_SKIP_PIXELS),An=P.getParameter(P.UNPACK_SKIP_ROWS),hr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);const Ut=E.isDataArrayTexture||E.isData3DTexture,Un=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Nn=Re.get(E),hn=Re.get(z),xn=Re.get(Nn.__renderTarget),ca=Re.get(hn.__renderTarget);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,ca.__webglFramebuffer);for(let to=0;to<Se;to++)Ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,B,Fe+to),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,ae,Ot+to)),P.blitFramebuffer(Oe,He,Me,we,rt,xt,Me,we,P.DEPTH_BUFFER_BIT,P.NEAREST);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Re.has(E)){const Nn=Re.get(E),hn=Re.get(z);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,xf),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,vf);for(let xn=0;xn<Se;xn++)Ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nn.__webglTexture,B,Fe+xn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nn.__webglTexture,B),Un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,ae,Ot+xn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,ae),B!==0?P.blitFramebuffer(Oe,He,Me,we,rt,xt,Me,we,P.COLOR_BUFFER_BIT,P.NEAREST):Un?P.copyTexSubImage3D(It,ae,rt,xt,Ot+xn,Oe,He,Me,we):P.copyTexSubImage2D(It,ae,rt,xt,Oe,He,Me,we);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(It,ae,rt,xt,Ot,Me,we,Se,St,ze,bt.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(It,ae,rt,xt,Ot,Me,we,Se,St,bt.data):P.texSubImage3D(It,ae,rt,xt,Ot,Me,we,Se,St,ze,bt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,rt,xt,Me,we,St,ze,bt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,rt,xt,bt.width,bt.height,St,bt.data):P.texSubImage2D(P.TEXTURE_2D,ae,rt,xt,Me,we,St,ze,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Eo),P.pixelStorei(P.UNPACK_SKIP_ROWS,An),P.pixelStorei(P.UNPACK_SKIP_IMAGES,hr),ae===0&&z.generateMipmaps&&P.generateMipmap(It),Ae.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){w=0,T=0,I=null,Ae.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function Xx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,l=new on;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0;const d=[];for(let p=0;p<n.length;++p){const h=n[p].index;for(let _=0;_<h.count;++_)d.push(h.getX(_)+u);u+=n[p].attributes.position.count}l.setIndex(d)}for(const u in r){const d=nd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){const h=[];for(let g=0;g<s[u].length;++g)h.push(s[u][g][p]);const _=nd(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function nd(n){let e,t,i,o=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),a=new Qn(s,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let p=0,h=u.count;p<h;p++)for(let _=0;_<t;_++){const g=u.getComponent(p,_);a.setComponent(p+d,_,g)}}else s.set(u.array,l);l+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const xr=new L;function zn(n,e,t,i,o,r){const s=2*Math.PI*o/4,a=Math.max(r-2*o,0),l=Math.PI/4;xr.copy(e),xr[i]=0,xr.normalize();const c=.5*s/(s+a),u=1-xr.angleTo(n)/l;return Math.sign(xr[t])===1?u*c:a/(s+a)+c+c*(1-u)}class yn extends at{constructor(e=1,t=1,i=1,o=2,r=.1){const s=o*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:o,radius:r},s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,u=new L(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,g=new L,m=.5/s;for(let f=0,y=0;f<d.length;f+=3,y+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=u.x*Math.sign(l.x)+c.x*r,d[f+1]=u.y*Math.sign(l.y)+c.y*r,d[f+2]=u.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/_)){case 0:g.set(1,0,0),h[y+0]=zn(g,c,"z","y",r,i),h[y+1]=1-zn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[y+0]=1-zn(g,c,"z","y",r,i),h[y+1]=1-zn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[y+0]=1-zn(g,c,"x","z",r,e),h[y+1]=zn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),h[y+0]=1-zn(g,c,"x","z",r,e),h[y+1]=1-zn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),h[y+0]=1-zn(g,c,"x","y",r,e),h[y+1]=1-zn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[y+0]=zn(g,c,"x","y",r,e),h[y+1]=1-zn(g,c,"y","x",r,t);break}}static fromJSON(e){return new yn(e.width,e.height,e.depth,e.segments,e.radius)}}const ka=new Map;function N(n){const e=n.join("-");return ka.has(e)||ka.set(e,new Ie({color:n[0],metalness:n[1],roughness:n[2]})),ka.get(e)}const ht=[2436149,.92,.3],lt=[1316893,.88,.34],We=[8226189,.85,.28],jn=[9067051,.12,.62],Wi=[5978652,.1,.68],sn=[2764339,.18,.72],Ct=[13211183,.95,.26],li=[12597803,.4,.5],id=[7328767,.6,.15],Ha=[15782579,.05,.85],Ga=new Map;function gn(n){return Ga.has(n)||Ga.set(n,new Ft({color:n})),Ga.get(n)}function j(n,e,t,i){const o=new te(new at(...e),t);return o.position.set(...i),n.add(o),o}function xe(n,e,t,i,o,r,s="z"){const a=new te(new wt(e,t,i,12),o);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...r),n.add(a),a}function lr(n,e,t,i,o=1){const r=new te(new qt(e,10,8),t);return r.position.set(...i),r.scale.z=o,n.add(r),r}function ei(n,e,t){const i=new te(new qt(.008,6,5),gn(e));return i.position.set(...t),n.add(i),i}function Ri(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function Mo(n,e){const t=new te(new qt(.085,8,6),new Ft({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function yo(n,e,t,i){const o=new te(new at(.02,.02,.02),gn(16769658));o.position.set(e,t,i),o.visible=!1,n.add(o),n.userData.eject=o}function qx(n,e,t,i=8191851){const o=j(n,[.014,.024,.018],N(lt),[0,.085,e]);ei(o,i,[0,.013,0]),j(n,[.055,.018,.02],N(lt),[0,.082,t]),ei(n,16733525,[.014,.095,t+.006]),ei(n,16733525,[-.014,.095,t+.006])}function js(n,e,t=0,i=.03){const o=j(n,[.05,.19,.075],e,[t,-.115,i]);o.rotation.x=.22,j(n,[.052,.1,.02],N(Ct),[t,-.075,i+.038]).rotation.x=.22,j(n,[.052,.06,.015],N(Ct),[t,-.175,i-.03]).rotation.x=.22,j(n,[.038,.02,.09],N(lt),[t,-.215,i+.005]);for(const r of[-.05,-.02,.01,.04])j(n,[.056,.012,.01],N(lt),[t,-.13+r*.6,i+.005+r*.35]).rotation.x=.22;return j(n,[.014,.045,.016],N(We),[t,-.045,i-.055]),j(n,[.02,.065,.008],N(We),[t,-.05,i-.085]),j(n,[.02,.026,.03],N(We),[t,-.012,i-.075]),o}function Yx(){const n=new he,e=new he;j(e,[.042,.055,.3],N(sn),[0,-.01,-.02]),j(e,[.036,.02,.34],N(lt),[0,.042,-.03]),js(n,N(sn)),yo(e,.03,.055,.05);const t=new he;j(t,[.05,.055,.36],N(ht),[0,.068,-.04]),xe(t,.016,.016,.05,N(lt),[0,.062,-.24]);const i=xe(t,.011,.011,.04,gn(657930),[0,.062,-.252]);i.rotation.x=0;for(let r=0;r<5;r+=1)j(t,[.056,.04,.006],N(lt),[0,.068,.1+r*.016]);qx(t,-.2,.09),Ri(e,"slide",t);const o=new he;j(o,[.034,.16,.06],N(We),[0,-.12,.045]),j(o,[.04,.016,.07],N(Ct),[0,-.205,.05]);for(const r of[.02,-.01,-.04])j(o,[.038,.012,.02],gn(2236962),[0,r,.045]);return Ri(n,"magazine",o),n.add(e),Mo(n,-.29),n}function $x(){const n=new he,e=new he;j(e,[.04,.055,.16],N(ht),[0,.05,-.02]),j(e,[.03,.03,.14],N(We),[0,.09,-.01]),xe(e,.018,.018,.34,N(We),[0,.075,-.26]),xe(e,.02,.02,.3,N(ht),[0,.098,-.24]),j(e,[.012,.026,.016],N(lt),[0,.128,-.4]),ei(e,16733525,[0,.143,-.4]),j(e,[.045,.014,.03],N(Ct),[0,.02,-.24]),xe(e,.008,.008,.12,N(We),[0,.028,-.22]),j(e,[.014,.05,.014],N(We),[0,0,0]),yo(e,.028,.06,.03);const t=new he,i=xe(t,.05,.05,.1,N(lt),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const s=r/6*Math.PI*2,a=xe(t,.016,.016,.104,gn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const l=j(t,[.104,.008,.012],N(Ct),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);l.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const o=j(e,[.012,.05,.02],N(We),[0,.105,.04]);return o.rotation.x=-.3,js(n,N(Wi),0,.05),n.add(e),Mo(n,-.46),n}function od(n=!1){const e=new he,t=n?-1:1;j(e,[.038,.05,.26],N(sn),[0,-.01,-.02]);const i=new he;j(i,[.046,.048,.3],N(ht),[0,.055,-.04]),xe(i,.014,.014,.05,N(lt),[0,.05,-.2]);for(let r=0;r<4;r+=1)j(i,[.052,.034,.005],N(lt),[0,.055,.08+r*.014]);j(i,[.012,.02,.014],N(lt),[0,.082,-.17]),ei(i,8191851,[0,.095,-.17]),j(i,[.05,.014,.016],N(lt),[0,.078,.08]),ei(i,16733525,[t*.012,.088,.086]),Ri(e,"slide",i),js(e,N(sn)),yo(e,t*.026,.045,.04);const o=new he;return j(o,[.03,.13,.05],N(We),[0,-.1,.04]),j(o,[.036,.014,.06],N(Ct),[0,-.17,.042]),Ri(e,"magazine",o),Mo(e,-.24),e}function Kx(){const n=new he,e=od(!1);e.position.set(.06,0,0);const t=od(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function Zx(){const n=new he,e=new he;j(e,[.05,.075,.42],N(ht),[0,.02,-.08]),j(e,[.054,.02,.2],N(lt),[0,.07,-.04]);for(const h of[-.028,.028])for(const _ of[-.22,-.08,.06])lr(e,.006,N(We),[h,.02,_]);const t=j(e,[.056,.012,.06],N(We),[0,.045,.04]);t.rotation.z=.15,j(e,[.012,.03,.03],N(We),[.028,.045,-.12]),Ri(e,"bolt",(()=>{const h=new he;return j(h,[.058,.018,.1],N(We),[0,.075,-.02]),j(h,[.06,.012,.03],N(lt),[0,.075,.045]),h})()),n.add(e);const i=new he;j(i,[.045,.09,.3],N(Wi),[0,-.005,.32]),j(i,[.05,.1,.03],N(Ct),[0,-.005,.48]),j(i,[.048,.05,.1],N(Wi),[0,.035,.17]),n.add(i);const o=new he;j(o,[.05,.05,.2],N(jn),[0,-.005,-.36]),j(o,[.052,.02,.2],N(jn),[0,.045,-.36]),xe(o,.014,.014,.22,N(ht),[0,.075,-.36]),n.add(o),xe(n,.013,.013,.3,N(lt),[0,.05,-.62]);for(let h=0;h<4;h+=1)xe(n,.0135,.0135,.28,N(We),[.009*Math.cos(h*1.57),.05+.006*Math.sin(h*1.57),-.61]);const r=xe(n,.02,.016,.06,N(ht),[0,.05,-.78]);r.rotation.y=.12,j(n,[.05,.02,.012],N(ht),[0,.062,-.74]);const s=new he;j(s,[.014,.045,.012],N(ht),[0,.1,-.72]),j(s,[.045,.01,.012],N(ht),[0,.115,-.72]),ei(s,16733525,[0,.126,-.716]),j(s,[.014,.03,.012],N(ht),[0,.095,-.72]),n.add(s);const a=j(n,[.036,.014,.03],N(lt),[0,.09,.02]);a.rotation.z=.05;const l=new he,c=j(l,[.042,.09,.075],N(Ct),[0,-.08,-.1]);c.rotation.x=.12;const u=j(l,[.042,.09,.07],N(Ct),[0,-.155,-.125]);u.rotation.x=.34;const d=j(l,[.042,.07,.062],N(Ct),[0,-.215,-.165]);d.rotation.x=.58;for(let h=0;h<4;h+=1){const _=j(l,[.046,.012,.01],N(lt),[0,-.05-h*.045,-.095-h*.022]);_.rotation.x=.2+h*.12}j(l,[.048,.014,.07],N(We),[0,-.25,-.185]).rotation.x=.6,Ri(n,"magazine",l);const p=j(n,[.042,.13,.06],N(jn),[0,-.1,.1]);return p.rotation.x=.3,yo(n,.032,.05,-.02),Mo(n,-.84),n}function jx(){const n=new he,e=new he;j(e,[.05,.08,.3],N(ht),[0,.015,-.02]),j(e,[.054,.024,.1],N(lt),[0,.06,.02]),j(e,[.03,.024,.14],N(We),[.032,.03,-.02]),n.add(e),xe(n,.024,.024,.62,N(lt),[0,.055,-.45]),xe(n,.017,.017,.5,N(We),[0,-.005,-.42]),xe(n,.02,.02,.05,N(ht),[0,.055,-.77]),xe(n,.009,.009,.03,gn(592137),[0,.055,-.78]),j(n,[.014,.028,.014],N(ht),[0,.09,-.74]),ei(n,8191851,[0,.107,-.74]);const t=new he;j(t,[.045,.085,.3],N(jn),[0,-.01,.26]),j(t,[.05,.095,.025],N(lt),[0,-.01,.42]),j(t,[.048,.04,.14],N(jn),[0,.03,.13]);for(const s of[-.01,.01])j(t,[.052,.006,.22],N(Wi),[0,-.01+s,.26]);n.add(t);const i=new he,o=xe(i,.034,.034,.2,N(Wi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=xe(i,.036,.036,.014,N(jn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}j(i,[.06,.02,.04],N(Wi),[0,-.02,-.26]),Ri(n,"slide",i);const r=new he;j(r,[.014,.02,.2],N(lt),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=xe(r,.011,.011,.05,N(li),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,xe(r,.0115,.0115,.014,N(Ct),[.035,.02,.076-s*.056])}return n.add(r),js(n,N(jn),0,.09),yo(n,.032,.06,0),Mo(n,-.8),n}function Jx(){const n=new he,e=new he;j(e,[.045,.07,.4],N(sn),[0,.015,-.04]),j(e,[.05,.018,.28],N(lt),[0,.062,-.04]);for(const c of[-4,-2,0,2,4])j(e,[.014,.01,.024],N(lt),[0,.075,c*.03]);j(e,[.014,.05,.1],N(sn),[0,.05,.1]),Ri(e,"bolt",(()=>{const c=new he;return lr(c,.016,N(We),[.042,.03,.06]),xe(c,.008,.008,.07,N(We),[.03,.03,.02],"x"),c})()),n.add(e),xe(n,.017,.019,.72,N(lt),[0,.045,-.58]);for(let c=0;c<4;c+=1){const u=c*1.57;xe(n,.018,.018,.6,N(ht),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}xe(n,.022,.017,.07,N(ht),[0,.045,-.94]),xe(n,.008,.008,.03,gn(592137),[0,.045,-.955]),j(n,[.012,.024,.01],N(ht),[0,.078,-.9]),ei(n,8191851,[0,.093,-.9]);const t=new he;xe(t,.032,.032,.26,N(lt),[0,.13,-.1],"y"),xe(t,.045,.034,.08,N(ht),[0,.13,-.26],"y"),xe(t,.034,.042,.05,N(ht),[0,.13,.06],"y"),xe(t,.038,.038,.006,N(id),[0,.13,.088],"y"),xe(t,.04,.04,.005,N(id),[0,.13,-.298],"y"),xe(t,.018,.018,.09,N(lt),[0,.105,-.08],"y"),xe(t,.018,.018,.09,N(lt),[0,.105,-.2],"y"),xe(t,.02,.02,.03,N(We),[.034,.13,-.02],"x"),xe(t,.016,.016,.024,N(We),[0,.164,-.05],"y"),xe(t,.016,.016,.024,N(We),[0,.164,-.13],"y"),xe(t,.016,.016,.024,N(We),[.032,.155,-.09],"x"),n.add(t);const i=new he;j(i,[.042,.08,.34],N(sn),[0,-.01,.3]),j(i,[.048,.09,.025],N(lt),[0,-.01,.48]),j(i,[.03,.05,.12],N(sn),[0,.045,.2]),j(i,[.036,.026,.1],N(lt),[0,.062,.2]);for(const c of[-.02,0,.02])j(i,[.04,.006,.09],N(sn),[0,.072+c,.2]);n.add(i);const o=new he,r=j(o,[.012,.14,.012],N(lt),[-.03,-.03,-.85]);r.rotation.z=1.35;const s=j(o,[.012,.14,.012],N(lt),[.03,-.03,-.85]);s.rotation.z=-1.35,j(o,[.02,.02,.03],N(We),[0,.005,-.85]),n.add(o);const a=new he;j(a,[.035,.11,.07],N(lt),[0,-.07,-.05]),j(a,[.04,.012,.075],N(We),[0,-.13,-.05]);for(const c of[0,-.03,-.06])j(a,[.037,.01,.02],gn(1710618),[0,c-.02,-.05]);Ri(n,"magazine",a);const l=j(n,[.038,.12,.055],N(sn),[0,-.09,.09]);return l.rotation.x=.28,yo(n,.03,.055,.02),Mo(n,-1),n}function Qx(){const n=new he,e=new he;j(e,[.14,.17,.5],N(sn),[0,.01,-.05]),j(e,[.15,.03,.3],N(ht),[0,.11,-.05]),j(e,[.16,.02,.22],N(ht),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])j(e,[.16,.014,.024],gn(16742195),[0,.055,a]),j(e,[.16,.014,.024],gn(16742195),[0,-.06,a]);n.add(e);const t=new he;xe(t,.035,.04,.1,N(We),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const l=a/6*Math.PI*2;xe(t,.017,.017,.5,N(lt),[.045*Math.cos(l),.01+.045*Math.sin(l),-.58],"y"),xe(t,.019,.019,.03,N(Ct),[.045*Math.cos(l),.01+.045*Math.sin(l),-.82],"y")}for(const a of[-.42,-.56,-.7]){const l=xe(t,.075,.075,.02,N(We),[0,.01,a],"y");for(let c=0;c<6;c+=1){const u=c/6*Math.PI*2;xe(t,.019,.019,.024,gn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}l.rotation.z=Math.PI/2}const i=xe(t,.085,.085,.025,N(Ct),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const l=xe(n,.008,.008,.03,N(Ct),[.085,-.02-a*.038,-.14+a%2*.01],"z"),c=xe(n,.011,.011,.05,N(Ct),[.085,-.002-a*.038,-.11+a%2*.01],"z");l.visible=!0,c.visible=!0}j(n,[.016,.2,.02],N(We),[.1,-.13,-.11]);const o=j(n,[.05,.02,.16],N(ht),[0,.14,.08]);o.rotation.x=-.15;const r=j(n,[.05,.02,.16],N(ht),[0,.08,.24]);r.rotation.x=.5;const s=j(n,[.05,.14,.06],N(sn),[0,-.13,.12]);return s.rotation.x=.3,j(n,[.06,.03,.14],N(We),[0,-.04,.2]),j(n,[.05,.05,.05],N(We),[0,-.05,-.3]),yo(n,.09,.04,-.02),Mo(n,-.88),n}function ev(){const n=new he,e=j(n,[.22,.24,.36],N(Ha),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])j(n,[.245,.045,.385],N(li),[0,t,-.015]);j(n,[.2,.06,.1],N(Ha),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])j(n,[.05,.05,.14],N(Ha),[t,.14,.06]).rotation.x=.5;return j(n,[.19,.1,.28],N(li),[0,-.14,.08]),n}function tv(){const n=new he;xe(n,.028,.032,.34,N(Wi),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])xe(n,.036,.036,.028,N(sn),[0,-.14+e*.4,.22-e*.36],"z");return xe(n,.032,.05,.1,N(jn),[0,.02,-.02],"z"),xe(n,.05,.075,.42,N(jn),[0,.18,-.28],"z"),xe(n,.075,.08,.18,N(jn),[0,.4,-.56],"z"),xe(n,.08,.06,.05,N(jn),[0,.5,-.67],"z"),xe(n,.062,.062,.014,N(Ct),[0,.53,-.7],"z"),j(n,[.016,.05,.016],N(Ct),[0,.51,-.7]),n}function nv(){const n=new he;xe(n,.03,.03,.5,N(We),[0,-.1,.16],"z"),xe(n,.034,.034,.06,N(We),[0,-.02,-.06],"z");const e=xe(n,.034,.034,.09,N(We),[0,.04,-.11],"x");e.rotation.z=.35,xe(n,.034,.034,.24,N(We),[0,.14,-.18],"z"),xe(n,.042,.042,.045,N(ht),[0,.23,-.28],"z"),xe(n,.038,.038,.045,N(We),[0,-.28,.3],"z");const t=xe(n,.03,.03,.05,N(li),[.04,0,-.06],"x");t.rotation.z=1.1,lr(n,.026,N(li),[.07,.03,-.06]);for(const i of[-.19,-.16])xe(n,.032,.032,.016,N(ht),[0,.14,-.2+i*.4],"z");return xe(n,.036,.036,.02,N(ht),[0,-.3,.31],"z"),n}function iv(){const n=new he;j(n,[.4,.035,.36],N(We),[0,.02,0]);for(const i of[-.1,0,.1])j(n,[.42,.01,.03],N(ht),[0,.045,i]);j(n,[.4,.3,.03],N(We),[0,.19,-.18]),j(n,[.36,.02,.035],N(ht),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const r=j(n,[.03,.34,.03],N(ht),[i,-.15,o]);r.rotation.x=o>0?.08:-.08}const e=j(n,[.37,.02,.02],N(We),[0,-.3,0]);e.rotation.z=.18;const t=j(n,[.37,.02,.02],N(We),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])j(n,[.34,.02,.02],N(We),[0,-.3,i]);j(n,[.02,.02,.4],N(We),[-.17,-.3,0]),j(n,[.02,.02,.4],N(We),[.17,-.3,0]);for(const i of[-.15,0,.15])lr(n,.02,N(li),[i,.36,-.19]);return n}function ov(){const n=new he;xe(n,.115,.13,.5,N(li),[0,.02,-.02],"y"),xe(n,.13,.115,.06,N(li),[0,-.23,-.02],"y"),xe(n,.06,.11,.05,N(li),[0,.29,-.02],"y"),j(n,[.02,.02,.02],N(Ct),[0,.02,-.02]);const e=xe(n,.035,.035,.02,N(Ct),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=j(n,[.012,.024,.006],gn(8191851),[.078,.33,-.02]);t.rotation.z=.6,xe(n,.012,.012,.07,N(We),[.04,.3,-.02],"x"),j(n,[.11,.016,.05],N(We),[0,.36,-.02]),j(n,[.05,.02,.06],N(ht),[0,.37,.045]);const i=xe(n,.007,.007,.08,N(Ct),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,lr(n,.016,N(li),[.08,.4,.02]);const o=xe(n,.011,.011,.28,N(sn),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,xe(n,.013,.013,.07,N(sn),[.09,.16,-.12],"z"),xe(n,.024,.016,.05,N(sn),[.09,.15,-.16],"z");for(const r of[-.1,.02,.14])xe(n,.132,.132,.05,gn(16117990),[0,r,-.02],"y");return n}function rv(){const n=new he;xe(n,.026,.032,.56,N(Wi),[0,-.06,.14],"z"),xe(n,.033,.033,.05,N(Ct),[0,-.28,.3],"z"),xe(n,.033,.033,.05,N(Ct),[0,.16,0],"z");for(const t of[.04,.12,.2])xe(n,.034,.034,.024,N(sn),[0,-.24+t*.5,.26-t*.32],"z");const e=j(n,[.1,.12,.24],N(Ct),[0,.22,-.05]);return j(e,[.104,.03,.244],N(ht),[0,0,0]),j(e,[.13,.13,.05],N(ht),[0,0,-.11]),lr(e,.055,N(Ct),[0,0,.11]),j(e,[.12,.012,.02],gn(16773808),[0,.035,-.02]),j(e,[.12,.012,.02],gn(16773808),[0,-.035,-.02]),ei(e,16773808,[0,0,.12]),ei(e,16733525,[0,0,-.14]),n}const Js=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:Yx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:$x},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:Kx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:Zx},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:jx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:Jx},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:Qx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:ev},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:tv},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:nv},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:iv},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:ov},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:rv}],tn=Object.fromEntries(Js.map(n=>[n.id,n]));function _s(n,e){const t=new he,i=new te(new at(.72,.13,.08),new Ie({color:n,metalness:.25,roughness:.5}));t.add(i);const o=new te(new at(.2,.2,.045),new Ie({color:e,metalness:.72,roughness:.25}));return t.add(o),t}function sv(){const n=new he,e=new te(new wt(.11,.11,.16,14),new Ie({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new te(new pi(.115,.02,8,16),new Ie({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function av(){const n=new he,e=new te(new wt(.075,.075,.3,14),new Ie({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new te(new wt(.078,.078,.12,14),new Ie({color:16769611,roughness:.5}));n.add(t);const i=new te(new pi(.03,.012,6,10),new Ie({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function cv(){const n=new he,e=new te(new at(.3,.22,.14),new Ie({color:15922423,roughness:.5}));n.add(e);const t=new Ie({color:14826299,roughness:.4}),i=new te(new at(.06,.16,.02),t);i.position.z=.075,n.add(i);const o=new te(new at(.16,.06,.02),t);return o.position.z=.075,n.add(o),n}function lv(){const n=new he,e=new te(new wt(.075,.075,.42,12),new Ie({color:12859180,roughness:.55}));n.add(e);const t=new te(new wt(.05,.05,.08,10),new Ie({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new te(new wt(.016,.016,.16,8),new Ie({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new te(new wt(.082,.082,.06,12),new Ie({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function uv(){const n=new he,e=new te(new qt(.085,14,12),new Ie({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const r of[-.03,0,.03]){const s=new te(new pi(.082,.008,6,18),new Ie({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=r,n.add(s)}const t=new te(new at(.03,.09,.02),new Ie({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new te(new pi(.028,.007,6,12),new Ie({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new te(new wt(.016,.016,.07,8),new Ie({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function dv(){const n=new he,e=new te(new wt(.06,.075,.24,12),new Ie({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new te(new wt(.055,.07,.15,12),new Ie({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new te(new wt(.028,.045,.1,10),new Ie({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new te(new qt(.045,8,6),new Ie({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const r=new te(new Ks(.025,.09,8),new Ft({color:16753981}));r.position.set(.01,.31,0),r.rotation.z=.2,n.add(r);for(const s of[-.06,.02]){const a=new te(new wt(.062,.062,.02,12),new Ie({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function hv(){const n=new he,e=new te(new at(.22,.1,.14),new Ie({color:14209981,roughness:.7}));n.add(e);const t=new te(new at(.224,.034,.144),new Ie({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new te(new at(.05,.05,.05),new Ie({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new te(new qt(.012,8,6),new Ft({color:16723245}));o.position.set(.08,.1,0),n.add(o);const r=new te(new wt(.004,.004,.1,6),new Ie({color:10134187,metalness:.7,roughness:.35}));return r.position.set(-.08,.09,0),r.rotation.z=-.25,n.add(r),n}function fv(){const n=new he,e=new te(new at(.36,.4,.12),new Ie({color:3955263,roughness:.6}));n.add(e);const t=new te(new at(.22,.07,.13),new Ie({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new te(new at(.12,.12,.02),new Ie({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const Ki=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>_s(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>_s(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>_s(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>_s(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:sv},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:av},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:cv},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:uv},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:lv},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:dv},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:hv},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:fv}],Hn=Object.fromEntries(Ki.map(n=>[n.id,n]));let po=null,Bn=!1,xs=null,si=null,Rr=1,Oi=null,ko=1;function yl(n){return(!si||si.context!==n)&&(si=n.createGain(),si.gain.value=Bn?0:Rr,si.connect(n.destination)),si}function pv(n){const e=yl(n);return(!Oi||Oi.context!==n)&&(Oi=n.createGain(),Oi.gain.value=Bn?0:ko,Oi.connect(e)),Oi}function mv(n){return ko=Math.min(1,Math.max(0,Number(n))),Number.isNaN(ko)&&(ko=1),Oi&&(Oi.gain.value=Bn?0:ko),ko}function Qs(){if(typeof window>"u")return null;if(!po){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;po=new n}return po.state==="suspended"&&po.resume(),po}function fh(n){if(!xs){xs=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=xs.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return xs}function Xt({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:o=null,delay:r=0,q:s=1}={}){const a=Qs();if(!a||Bn)return;const l=a.currentTime+r,c=a.createBufferSource();c.buffer=fh(a),c.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,l),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),l+n);const d=a.createGain();d.gain.setValueAtTime(e,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),c.connect(u).connect(d).connect(yl(a)),c.start(l),c.stop(l+n+.02)}function _t({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:o=.2,delay:r=0}={}){const s=Qs();if(!s||Bn)return;const a=s.currentTime+r,l=s.createOscillator();l.type=n,l.frequency.setValueAtTime(e,a),t!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const c=s.createGain();c.gain.setValueAtTime(o,a),c.gain.exponentialRampToValueAtTime(8e-4,a+i),l.connect(c).connect(yl(s)),l.start(a),l.stop(a+i+.02)}function gv(){return Bn=!Bn,Bn||Qs(),si&&po&&(si.gain.value=Bn?0:Rr),Bn}function _v(n){const e=Number(n);return Rr=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,si&&po&&(si.gain.value=Bn?0:Rr),Rr}function xv(n){switch(n){case"pistol":Xt({duration:.12,volume:.4,freq:2600,freqEnd:500}),_t({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Xt({duration:.2,volume:.5,freq:1900,freqEnd:320}),_t({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Xt({duration:.09,volume:.32,freq:2900,freqEnd:700}),_t({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Xt({duration:.1,volume:.4,freq:2200,freqEnd:420}),_t({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Xt({duration:.32,volume:.55,freq:1500,freqEnd:160}),_t({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Xt({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),_t({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Xt({duration:.07,volume:.34,freq:2600,freqEnd:600}),_t({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Xt({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function vv(){_t({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Xt({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),_t({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Xt({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),_t({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function rd(n){Xt({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Xt({duration:.12,volume:.3,freq:700,freqEnd:180}),_t({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function Mv(){_t({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Xt({duration:.09,volume:.16,freq:900,freqEnd:300})}function yv(){_t({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function Sv(){Xt({duration:.85,volume:.65,freq:900,freqEnd:60}),_t({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Xt({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function Hr(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])_t({type:"sine",freq:n,duration:1.6,volume:e,delay:t});_t({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Gr(){_t({type:"square",freq:640,duration:.08,volume:.14}),_t({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function Ev(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;_t({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),Xt({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function bv(){Xt({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),_t({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function wv(){Xt({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),_t({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function Tv(n=!1){_t({type:"sine",freq:n?990:640,duration:.12,volume:.12})}let sd=null;function ph(){const n=Qs();if(!n||Bn||sd)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const r=n.createGain();r.gain.value=.42,o.connect(r).connect(i.gain);const s=n.createBufferSource();s.buffer=fh(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=n.createGain();l.gain.value=.12;const c=n.createGain();c.gain.setValueAtTime(1e-4,n.currentTime),c.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(c),t.connect(i),s.connect(a).connect(l).connect(c),c.connect(pv(n)),e.start(),t.start(),o.start(),s.start(),sd={thump:e,sub:t,chop:o,airSrc:s,master:c}}function Av(){_t({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),_t({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),_t({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),_t({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function Rv(){_t({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),Xt({duration:.07,volume:.16,freq:950,freqEnd:280})}function Cv(){_t({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),_t({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const Pv=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],Sl=Object.fromEntries(Pv.map(n=>[n.id,n])),Lv=3e3,Dv=4,El=1+Dv,mh=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],bl=Object.fromEntries(mh.map(n=>[n.id,n]));function ea(n){return Lv+(Math.max(1,Math.min(El,n))-1)*1e3}function Iv(n,e){return e>=El?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const Wt={x:.34,y:-.3,z:-.18},Vc=.6;function ad(n,e,t){return new L(...n).multiplyScalar(e).applyEuler(new Dn(t[0],t[1],t[2]))}const cd={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Uv=new L(0,0,-1),Va={x:-.34-.08,y:Wt.y-.1,z:Wt.z},Nv=new sr().setFromAxisAngle(new L(0,0,1),-.55);function Fv(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new L(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function zv(n,e){const t=new L(Va.x,Va.y,Va.z),i=e.clone().sub(t),o=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Uv,i.normalize()),n.leftArm.quaternion.multiply(Nv);const r=n.leftArm.userData.forearm;r&&(r.scale.z=Vt.clamp(o/Vc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-o)}function Yn(n,e){return new te(n,e)}function Wa(n,e){if(typeof n=="number"&&Number.isFinite(n))return new nt(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new nt(`#${t}`)}return new nt(e)}function ld(n,e=!1){const t=new he,i=new Ie({color:15186073,roughness:.72}),o=new Ie({color:n,roughness:.78}),r=new Ie({color:2377082,roughness:.7}),s=new Ie({color:15186073,roughness:.68}),a=new Ie({color:15920608,roughness:.9}),l=new Ie({color:12597803,roughness:.6}),c=new Ie({color:3108804,roughness:.6}),u=e?-1:1,d=new he,p=Yn(new yn(.2,.2,.3,3,.07),o);p.rotation.x=Math.PI/2,p.position.z=-.16,d.add(p);const h=Yn(new yn(.22,.19,.12,3,.06),o);h.rotation.x=Math.PI/2,h.position.z=-.02,d.add(h);const _=Yn(new yn(.21,.21,.055,3,.05),r);_.rotation.x=Math.PI/2,_.position.z=-.34,d.add(_);const g=Yn(new yn(.16,.16,.2,3,.055),i);g.rotation.x=Math.PI/2,g.position.z=-.44,d.add(g);const m=Yn(new wt(.075,.075,.07,14),a);m.rotation.x=Math.PI/2,m.position.z=-.53,d.add(m);const f=Yn(new wt(.077,.077,.016,14),l);f.rotation.x=Math.PI/2,f.position.z=-.508,d.add(f);const y=Yn(new wt(.077,.077,.016,14),c);y.rotation.x=Math.PI/2,y.position.z=-.552,d.add(y),t.add(d);const b=new he;b.position.set(0,0,-.6);const v=Yn(new yn(.17,.15,.19,3,.055),s);b.add(v);for(let I=0;I<4;I+=1){const S=Yn(new qt(.022,10,8),s);S.position.set((-.046+I*.03)*(e?-1:1),.05,-.06),b.add(S)}const R=new he;R.position.set(u*.078,.004,-.03);const w=Yn(new gl(.028,.05,6,10),s);w.rotation.x=Math.PI/2,w.rotation.z=u*.55,R.add(w);const T=Yn(new qt(.028,10,8),s);return T.position.set(u*.02,0,-.054),R.add(T),b.add(R),t.add(b),t.userData.forearm=d,t.userData.fist=b,t.userData.thumb=R,t.userData.mirror=e,t.userData.materials={skin:i,cloth:o,clothDark:r,glove:s},t}function Bt(n,e,t){const i=Vt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function vr(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Ov(n,e=null){const t=new he,i=ld(3235228,!0),o=ld(3235228,!1);i.position.set(-.34,Wt.y,Wt.z),o.position.set(Wt.x,Wt.y,Wt.z),t.add(i,o),n.add(t);const r=s=>{const a=Wa(s?.skinColor??s?.skin,15186073),l=Wa(s?.sleeveColor??s?.shirtColor??s?.sleeve,3235228),c=s?.gloveColor!=null?Wa(s.gloveColor,15186073):a.clone(),u=l.clone().multiplyScalar(.62),d=Vt.clamp(Number(s?.armScale)||1,.8,1.3);for(const p of[i,o]){const h=p.userData.materials;if(!h)continue;h.skin.color.copy(a),h.cloth.color.copy(l),h.clothDark.color.copy(u),h.glove.color.copy(c);const _=p.userData.forearm;_&&(_.scale.x=d,_.scale.y=d);const g=p.userData.fist;g&&(g.scale.x=d,g.scale.y=d)}};return e&&r(e),{rig:t,leftArm:i,rightArm:o,setPalette:r,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:Wt.y,z:Wt.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const l={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...l[a]??l.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&cd[s.userData.itemId]){const d=cd[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Dn(...u.leftRot):new Dn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=ad(u.grip,u.scale,u.rot),p=[Wt.x-d.x,Wt.y-d.y,Wt.z-Vc-d.z];if(s.position.set(...p),s.rotation.set(...u.rot),this.weaponBase={pos:p,rot:u.rot.slice()},u.foregrip){const h=ad(u.foregrip,u.scale,u.rot);this.leftHandHome={x:p[0]+h.x,y:p[1]+h.y,z:p[2]+h.z},this.foregripLocal=new L(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:Wt.y,z:Wt.z},this.foregripLocal=null;o.add(s),a==="duals"&&(this.dualParts=s.children.map(h=>({slide:h.userData.slide??null,slideHome:h.userData.slideHome??null,magazine:h.userData.magazine??null,magazineHome:h.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const l=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-l,this.stepAccum=l),this.stepAccum=Math.min(this.stepAccum+a*1e3,l*3);this.stepAccum>=l;)this.stepAccum-=l,this.stepClock+=l;const c=this.stepClock,u=Math.max(0,(c-this.actionStarted)/1e3),p=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),h=this.action==="shoot"&&p>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,_=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(p-(this.smoothFade??0))*_,this.smoothKick=(this.smoothKick??0)+(h-(this.smoothKick??0))*_;const g=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,Wt.y,Wt.z),this.rightArm.position.set(Wt.x,Wt.y,Wt.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-Vc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let f=0,y=0,b=0,v=1,R=0,w=0;const T=this.ads??0,I=Math.min(this.move??0,1.6),S=this.crouch??0,M=Math.min(1,I)*(1-.4*S),D=I>1.2?105:S>.5?220:165;this.cadence=(this.cadence??165)+(D-(this.cadence??165))*_;const O=c/this.cadence;this.action==="reload"&&(f=(Bt(0,.35,u)-Bt(1.15,1.4,u))*.55,y=Bt(.35,.7,u)*(1-Bt(.75,1.05,u)),w=Bt(1.05,1.2,u)*(1-Bt(1.25,1.38,u)),b=w,v=1-Bt(.35,.55,u)+Bt(.9,1.1,u),R=Bt(.3,.5,u)*(1-Bt(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const G=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(f/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,oe=m*.007,me=this.action==="reload"&&y>.3&&y<.95?Math.sin(c/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*T-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*T+Math.sin(c/620)*.004,this.weapon.position.z=F.pos[2]+oe+Math.sin(O+Math.PI)*.025*M+me,this.weapon.rotation.x=F.rot[0]+f-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-T)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?f/.55:0)*.5+G,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&g>0){const F=this.combo%2===0,oe=Math.sin(Math.min(1,u/.3)*Math.PI)*g;if(this.twoHanded&&this.weapon){const me=oe;this.rightArm.position.z-=me*.5,this.rightArm.position.y+=me*.12,this.rightArm.rotation.x=-.85*me,this.rightArm.rotation.z=-1.15*me;const Xe=this.leftArm.position;this.leftArm.position.set(Xe.x,Xe.y+me*.1,Xe.z-me*.42),this.leftArm.rotation.set(-.75*me,0,.85*me),vr(this.rightArm,.9),vr(this.leftArm,.9)}else this.rightArm.position.z-=oe*.44,this.rightArm.rotation.y=(F?-.9:.2)*oe,this.rightArm.rotation.x=-.32*oe,this.rightArm.rotation.z=(F?-1.1:.4)*oe,this.leftArm.rotation.x=-.5*oe,this.leftArm.position.z-=.14*oe}else if(this.action==="block"&&g>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&g>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&g>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&g>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*g;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=f/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const oe=this.leftArm.position;this.leftArm.position.set(oe.x-.06*R,oe.y-.3*R-.12*(1-Bt(1.05,1.25,u))*Bt(1,1.1,u),oe.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&g>0){const F=Bt(0,.22,u)*(1-Bt(.22,.34,u)),oe=Bt(.24,.42,u);this.rightArm.position.z+=F*.28-oe*.6,this.rightArm.position.y+=F*.16-oe*.06,this.rightArm.rotation.x=.55*F-.75*oe,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&g>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&g>0){const F=Bt(0,.3,u)*(1-Bt(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),oe=1-Bt(1.55,1.8,u);this.rightArm.position.y+=.16*oe,this.rightArm.position.z+=.06*oe,this.rightArm.rotation.z=(-1.15+F*.5)*oe,this.leftArm.rotation.z=.4*oe,this.weapon&&(this.weapon.rotation.x+=.55*oe),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Bt(.08,.4,u)*(1-Bt(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Bt(0,.25,u)*(1-Bt(1.1,1.45,u)),oe=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+oe,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const X=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&X&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),vr(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),S>.01&&(this.rig.position.y=-.16*S,this.rightArm.position.y-=.05*S,this.leftArm.position.y-=.05*S);const q=T*(1-y*.9);if(q>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*q,this.rightArm.position.y+=.12*q,this.rightArm.position.z+=.08*q),M>.01){const F=Math.sin(O)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(O))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(O))*.02*M,this.leftArm.position.x+=Math.sin(O)*.045*M}this.leftArm.position.y+=Math.sin(c/900)*.006,this.rightArm.position.y+=Math.sin(c/900+.8)*.006;const se=this.bob??0;if(this.rig.rotation.z=se>0?Math.sin(c/190)*.012*se:0,se>0&&(this.leftArm.position.y+=Math.sin(c/95)*.03*se,this.rightArm.position.y+=Math.sin(c/95+1.7)*.03*se),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,X&&v>=1){const F=Fv(this);F&&zv(this,F)}this.action!=="attack"&&(vr(this.rightArm,this.weapon?.78:.42),vr(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const oe=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((me,Xe)=>{const ft=Xe===oe;me.magazine&&me.magazineHome&&(me.magazine.position.y=me.magazineHome.y-(ft?y*.5:0),me.magazine.position.z=me.magazineHome.z+(ft?y*.12:0),me.magazine.visible=!ft||y<.92),me.slide&&me.slideHome&&(me.slide.position.z=me.slideHome.z+(ft?b*.06:Xe===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-y*.5,F.magazine.position.z=F.magazineHome.z+y*.12,F.magazine.visible=y<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const oe=s-this.lastShot<200?14:2;this.spin+=(oe-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=s-this.lastShot<60)}}}}function Bv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const o=Ov(n),r=76;let s=0,a=0,l=!1,c=0,u=0,d=!1,p=0,h=0,_=0,g=0,m=1;const f=v=>{l&&(s-=v.movementX*.0022*m,a=Vt.clamp(a-v.movementY*.002*m,-1.35,1.35),p+=v.movementX,h+=v.movementY,n.rotation.set(a,s,0,"YXZ"))},y=()=>{l=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",f),document.addEventListener("pointerlockchange",y),{camera:n,rig:o,get yaw(){return s},set yaw(v){s=v,n.rotation.set(a,s,0,"YXZ")},lookBy(v,R){s-=v*.004*m,a=Vt.clamp(a-R*.004*m,-1.35,1.35),p+=v*2.5,h+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){c=v?1:0},setScope(v){d=!!v},getSway(){return{x:_,y:g}},updateView(v,R){u+=(c-u)*Math.min(1,v*10);const w=d?1:0,T=r-u*24-w*26+(R?5:0);Math.abs(n.fov-T)>.03&&(n.fov+=(T-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),_+=(p-_)*Math.min(1,v*14),g+=(h-g)*Math.min(1,v*14),p*=Math.max(0,1-v*8),h*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",f),document.removeEventListener("pointerlockchange",y),document.pointerLockElement===i&&document.exitPointerLock()}}}const kv=650,Hv=2200,ud=9,Gv=220,Vv=2500,dd=13;function Wv(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+kv,n.slideReadyAt=e+Hv,!0)}function Xv(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+Gv,n.dashReadyAt=e+Vv,!0)}const hd="lucha-libre",qv="lucha-libre:",tt={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Wc=new Set,Fs=new Set,Yv=[],Kn=new Map;let Xa={},fd=!1,Ho=null,Xc=null;const qc=new Set,qa=new Set;function Kt(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function $v(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function gh(n=4e3){const e=Kt();return e||!$v()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),o=setInterval(()=>{const r=Kt();(r||Date.now()-i>=n)&&(clearInterval(o),t(r))},100)})}function Zi(n){return qv+n}function Pt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function Mr(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Yc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:Mr(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:Mr(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:Mr(e.sleeveColor??e.sleeve),gloveColor:Mr(e.gloveColor??e.gloves??e.glove),pantsColor:Mr(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function pd(n){if(!n||typeof n!="object"||!n.id)return null;const e=Yc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),Kn.set(n.id,{...Kn.get(n.id)||{},...t}),t}function Er(n){try{n?.game?.setRoomPlayers?.(Array.from(Kn.values()))}catch{}}function vs(n){for(const e of Wc)try{e(n)}catch(t){console.warn("[Boxity] onPlayerJoin listener",t)}}async function _h(){const n=await gh();if(n){if(!fd)try{await n.init?.({gameId:hd,gameSlug:hd}),fd=!0}catch{}try{Ho=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null;const l=n.portal??{},c=typeof l.isInIframe=="function"?l.isInIframe():typeof window<"u"&&window.self!==window.top,u=typeof l.isEmbeddedInLegion=="function"?l.isEmbeddedInLegion():!!c;Ho={...Ho??{},inIframe:!!c,embeddedInLegion:!!u}}catch{Ho=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(tt.id=e.id??e.playerId??tt.id,tt.name=e.name??e.displayName??e.username??tt.name,tt.guest=!!(e.guest??e.isGuest??!1),tt.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(tt.outfit=l,await n.character?.dress?.(l))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...Yc(e),...Yc(t)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])i[l]!==null&&i[l]!==void 0&&(tt[l]=i[l]);try{const l=Pt(n.api,["loadData","getData","load","get"]),c=l?await l("profile"):null;c&&typeof c=="object"&&localStorage.getItem(Zi("profile"))===null&&localStorage.setItem(Zi("profile"),JSON.stringify(c))}catch{}try{n.chat?.onMessage?.(l=>{Yv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(tt.id)}catch{}try{tt.env=Ho}catch{}Kn.set(tt.id,{id:tt.id,name:tt.name,outfit:tt.outfit,skinColor:tt.skinColor,shirtColor:tt.shirtColor}),Er(n);const o=n.game??n,r=Pt(o,["onPlayerJoin","onPlayerJoined"]),s=Pt(o,["onPlayerLeave","onPlayerLeft"]),a=Pt(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(r)try{r(l=>{pd(l)&&vs(l),Er(n)})}catch{}if(s)try{s(l=>{const c=typeof l=="object"?l?.id:l;if(c&&Kn.delete(c))for(const u of Fs)u(l);Er(n)})}catch{}if(a)try{a(l=>{if(!Array.isArray(l))return;const c=new Set([tt.id]);for(const u of l){const d=!Kn.has(u?.id);pd(u)&&d&&u.id!==tt.id&&vs(u),c.add(u.id)}for(const u of[...Kn.keys()])if(!c.has(u)&&Kn.delete(u))for(const d of Fs)d({id:u});Er(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}return vs(),tt}return vs(),tt}function xh(){return tt}function wl(n){return Wc.add(n),()=>Wc.delete(n)}function Tl(n){return Fs.add(n),()=>Fs.delete(n)}function vh(n){if(n&&typeof n=="object"&&n.id){const e=Kn.get(n.id)||{};Kn.set(n.id,{...e,...n,outfit:e.outfit??tt.outfit,skinColor:e.skinColor??tt.skinColor,shirtColor:e.shirtColor??tt.shirtColor})}return Xa={...Xa,...n},Er(Kt()),Xa}function Al(){return Array.from(Kn.values())}function Mh(n,e){localStorage.setItem(Zi(n),JSON.stringify(e));const t=Pt(Kt()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function yh(n,e=null){const t=localStorage.getItem(Zi(n));return t===null?e:JSON.parse(t)}function Rl(){return tt.creator||!1}function Sh(n=0){const e=Pt(Kt()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Zi("leaderboard"))||"[]");t.push({id:tt.id,name:tt.name,kills:n,at:Date.now()}),t.sort((i,o)=>o.kills-i.kills),localStorage.setItem(Zi("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function Eh(n={}){const e=Pt(Kt()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Zi("deaths"))||"[]");t.push({at:Date.now(),id:tt.id,...n}),localStorage.setItem(Zi("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function bh(){try{Kt()?.game?.gameplayStart?.()}catch{}}function wh(){try{Kt()?.game?.gameplayStop?.()}catch{}}function Kv(){return Ho}function Th(){const n=Kt(),e=Pt(n?.ui,["openMenu"])??Pt(n,["openMenu"]);if(e)try{return e(),$c(!0),!0}catch{}const t=Pt(n?.portal,["showMenu"]);if(t)try{return t(!0),$c(!0),!0}catch{}return!1}function Ah(){const n=Kt(),e=Pt(n?.portal,["reportEscape","escape","onEscape"])??Pt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Rh(n=!0){const e=Kt(),t=Pt(e?.portal,["showMenu"])??Pt(e?.ui,["showMenu"]);if(t)try{return t(!!n),$c(!!n),!0}catch{}return Th()}function Zv(){return tt.outfit??null}function Ch(){return{skinColor:tt.skinColor??null,shirtColor:tt.shirtColor??null,sleeveColor:tt.sleeveColor??null,gloveColor:tt.gloveColor??null,pantsColor:tt.pantsColor??null,armScale:tt.armScale??null,outfit:tt.outfit??null}}function $c(n){try{Xc?.({open:n})}catch{}}function Ph(n){Xc=n;const e=Kt(),t=e?.ui??e,i=Pt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(r=>n?.(typeof r=="object"?r:{open:!!r}))}catch{}const o=Pt(t,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{Xc=null}}function Lh(n){qc.add(n);const e=Kt(),t=e?.character??e?.ui??e,i=Pt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>jv())}catch{}return()=>qc.delete(n)}function jv(){for(const n of[...qc])try{n()}catch{}}function Dh(n){qa.add(n);const e=Kt(),t=e?.emotes??e?.character??e,i=Pt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const r of[...qa])try{r(o)}catch{}})}catch{}return()=>qa.delete(n)}function Fr(n){const e=Pt(Kt()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??tt.outfit}async function Cl(n=null){const e=Kt(),t=Pt(e?.character,["create","createCharacter","spawn","instantiate"]);if(!t)return null;const i=n??tt.outfit;let o=null;try{o=await t(i?{outfit:i,outfitKey:i}:{})}catch{try{o=await t()}catch{return null}}if(o==null)return null;if(i){const r=Pt(o,["dress"]);if(r)try{await r(i)}catch{}try{await Promise.resolve(e?.character?.dress?.(i))}catch{}}return o}function Kc(){const n=Kt()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function Ih(n){const e=Kt(),t=e?.settings??e,i=Pt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??Kc()))}catch{}try{n?.(Kc())}catch{}return()=>{}}function Vr(n={}){const e=Kt(),t=e?.stats;for(const[r,s]of Object.entries(n)){if(s==null)continue;const a=t?Pt(t,["report","send","increment","set","record","track"]):null;if(a)try{Promise.resolve(a(r,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,o=i?Pt(i,["submitScore","submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}const zs=new Set;let md=!1;function Ya(n){if(n)for(const e of zs)try{e(n)}catch{}}async function Jv(){if(md)return;md=!0;const n=await gh(),e=n?.game;if(e)for(const t of["onPlayerState","onPlayerUpdate","onStateUpdate","onRemoteState"]){const i=e[t];if(typeof i=="function")try{i.call(e,o=>Ya(o))}catch{}}setInterval(()=>{if(!zs.size)return;const t=n?.game??n?.api;for(const i of["getPlayerStates","getStates","getRoomState","getPlayersState"]){const o=t?.[i];if(typeof o=="function"){try{Promise.resolve(o.call(t)).then(r=>{if(Array.isArray(r))for(const s of r)Ya(s);else r&&typeof r=="object"&&Ya(r)}).catch(()=>{})}catch{}break}}},500)}function Uh(n){return typeof n=="function"&&zs.add(n),Jv(),()=>zs.delete(n)}typeof window<"u"&&(window.Boxity={init:_h,getPlayer:xh,onPlayerJoin:wl,onPlayerLeave:Tl,sendPlayerState:vh,getRoomPlayers:Al,saveData:Mh,loadData:yh,isCreator:Rl,submitScore:Sh,reportDeath:Eh,gameplayStart:bh,gameplayStop:wh,getPlatformEnv:Kv,openMenu:Th,onMenu:Ph,onReset:Lh,onEmote:Dh,dressOutfit:Fr,createCharacter:Cl,getSettings:Kc,onSettings:Ih,reportStats:Vr,onPlayerState:Uh,reportEscape:Ah,showMenu:Rh,getOutfit:Zv,getAppearance:Ch});const Hi=document.createElement("div");Hi.id="death-overlay";document.body.appendChild(Hi);const _n=document.querySelector("#world"),Sn=new Wx({canvas:_n,antialias:!0});Sn.setPixelRatio(Math.min(window.devicePixelRatio,2));Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Nd;Sn.outputColorSpace=Mn;const je=new $p;je.background=new nt(10213887);je.fog=new fl(10213887,90,260);const et=new On(76,1,.1,500);je.add(new n0(14217983,6967612,2.15));const ta=new r0(16774105,3.2);ta.position.set(-35,75,35);ta.castShadow=!0;ta.shadow.mapSize.set(2048,2048);je.add(ta);const Gn=(n,e=.82)=>new Ie({color:n,roughness:e}),Ce=(n,e,t,i,o={})=>{const r=new te(new at(...e),Gn(t));return r.position.set(...i),r.castShadow=o.castShadow??!0,r.receiveShadow=o.receiveShadow??!0,n.add(r),r},na=(n,e,t,i)=>{const o=new te(new $i(...e),Gn(t));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},Ye=new he,Dt=new he;je.add(Ye,Dt);na(Ye,[18,18],4871520,65);Ce(Ye,[18,1.1,18],3752526,[0,64.35,0]);const Qi=Gn(3042776);Ce(Ye,[18,3.2,.5],3752526,[0,66.6,-8.9]);Ce(Ye,[.5,3.2,6.9],3752526,[-8.9,66.6,-5.45]);Ce(Ye,[.5,3.2,6.9],3752526,[-8.9,66.6,5.45]);Ce(Ye,[.5,.6,3.9],3752526,[-8.9,67.9,0]);Ce(Ye,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Ce(Ye,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Ce(Ye,[18,.35,18],3752526,[0,68.35,0]);Ce(Ye,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Ce(Ye,[.14,1.05,4.3],10475759,[-8.6,67.15,-4.1]);Ce(Ye,[.14,1.05,4.3],10475759,[-8.6,67.15,4.1]);Ce(Ye,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Ce(Ye,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Ce(Ye,[.6,4,.35],Qi,[8.9,66.9,-2.7]);Ce(Ye,[.6,4,.35],Qi,[8.9,66.9,2.7]);Ce(Ye,[.35,.35,5.4],16734017,[8.9,68.1,0]);Ce(Ye,[.24,.5,17.4],Qi,[-9.1,67.5,0]);Ce(Ye,[.24,.5,6],Qi,[9.1,67.5,-5.7]);Ce(Ye,[.24,.5,6],Qi,[9.1,67.5,5.7]);Ce(Ye,[6,2.3,2.4],3752526,[0,66.35,10.1]);Ce(Ye,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Ce(Ye,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Ce(Ye,[.3,2.7,1.5],Qi,[0,68.1,-20.7]);Ce(Ye,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Ce(Ye,[.32,.32,13.5],5660265,[n,63.5,.4]),Ce(Ye,[.16,1.3,.16],5660265,[n,64.2,3.4]),Ce(Ye,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Ce(Ye,[.55,1.1,.55],2304047,[0,69.05,0]);const ia=new he;for(let n=0;n<4;n+=1){const e=new te(new at(.5,.08,11.2),Gn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,ia.add(e)}ia.position.set(0,69.65,0);Ye.add(ia);const oa=new he;for(const n of[-1,1]){const e=new te(new at(.08,2.3,.28),Gn(1909030));e.position.y=n*1.05,oa.add(e)}oa.position.set(.62,67.7,-20.7);Ye.add(oa);function Qv(n){const e=new he;Ce(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),Ce(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Ce(e,[.8,.8,6.5],3752526,[0,3,-6.2]),Ce(e,[.25,2.2,1.2],n,[0,4.3,-9]),Ce(e,[.2,.45,3.4],3752526,[0,5,-8.6]),Ce(e,[.4,.9,.4],2304047,[0,4.35,0]),Ce(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Ce(e,[.18,.18,6.2],5660265,[o,.95,.2]),Ce(e,[.14,1.2,.14],5660265,[o,1.55,2.1]),Ce(e,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const t=new he;for(let o=0;o<4;o+=1){const r=new te(new at(.36,.06,8.2),Gn(1909030)),s=o*Math.PI/2;r.position.set(Math.sin(s)*4,0,Math.cos(s)*4),r.rotation.y=s,t.add(r)}t.position.y=4.95,e.add(t);const i=new he;for(const o of[-1,1]){const r=new te(new at(.07,1.9,.24),Gn(1909030));r.position.y=o*.9,i.add(r)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const ni=Qv(3042776);ni.group.position.set(27,63.7,-6);ni.group.rotation.y=.55;ni.group.visible=!1;je.add(ni.group);function eM(n,e,t,i=1){const o=new he,r=Gn(16055551);for(const[s,a,l,c]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new te(new qt(c,14,11),r);u.position.set(s,a,l),o.add(u)}o.position.set(n,e,t),o.scale.setScalar(i),Ye.add(o)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;eM(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}Ce(Ye,[.32,.32,.32],4474961,[-32,65.16,6]);const Pl=new te(new wt(.4,.46,1.85,16),Gn(9517624));Pl.position.set(-32,66.15,6);Pl.castShadow=!0;Ye.add(Pl);const Nh=new te(new qt(.4,16,10),Gn(9517624));Nh.position.set(-32,67.05,6);Ye.add(Nh);Ce(Ye,[1,.12,.12],7830403,[-32,67.17,6]);const Ll=[{shop:"guns",x:-46,z:-7,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:-38,z:-7,accent:"#7dffbd",title:"🎒 EQUIPAMIENTOS"}];function tM(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const r=new Qp(t);return r.colorSpace=Mn,r}for(const n of Ll){const e=new he;Ce(e,[2.9,1,1.9],6122322,[0,.5,0]),Ce(e,[2.9,1,1.9],6714714,[0,1.5,0]),Ce(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Ce(e,[.16,.16,.16],3094056,[i,2.98,o]);const t=new te(new $i(3.1,1),new Ft({map:tM(n.title,n.accent),side:dn}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),Ye.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,-5.45,.24,6.9],[-8.85,5.45,.24,6.9],[8.85,0,.24,18]])Ce(Ye,[t,.22,i],14150133,[n,66.05,e]),Ce(Ye,[t,.18,i],12573162,[n,65.55,e]),Ce(Ye,[t,.85,i],15923452,[n,65.85,e]);const In=new he;Ye.add(In);const nM=na(In,[40,26],4871520,65);nM.position.x=-38;Ce(In,[40,1.1,26],3752526,[-38,64.35,0]);Ce(In,[40,.35,26],3752526,[-38,68.35,0]);Ce(In,[.3,1.05,26],15923452,[-57.85,65.85,0]);Ce(In,[40,1.05,.3],15923452,[-38,65.85,-12.85]);Ce(In,[40,1.05,.3],15923452,[-38,65.85,12.85]);Ce(In,[.3,1.05,13.5],15923452,[-18.15,65.85,-6.25]);Ce(In,[.3,1.05,13.5],15923452,[-18.15,65.85,6.25]);const iM=na(In,[10,12],4542298,65);iM.position.x=-13.5;Ce(In,[10,1.1,12],3752526,[-13.5,64.35,0]);Ce(In,[10,.9,.3],15923452,[-13.5,65.85,-6.15]);Ce(In,[10,.9,.3],15923452,[-13.5,65.85,6.15]);Ye.traverse(n=>{n.frustumCulled=!1});ni.group.traverse(n=>{n.frustumCulled=!1});const $a=new Map;function Dl(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return $a.has(t)||$a.set(t,new Ie({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),$a.get(t)}function fe(n,e,t,i,o={}){const r=new te(new at(...e),Dl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=o.receiveShadow??!0,n.add(r),r}function kn(n,e,t,i,o,r,s={}){const a=new te(new wt(e,t,i,s.segments??10),Dl(o,s));return a.position.set(...r),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function zi(n,e,t,i,o={}){const r=new te(new qt(e,o.segments??9,Math.max(6,(o.segments??9)-2)),Dl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=!0,n.add(r),r}na(Dt,[200,200],6928482,0);Ce(Dt,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])Ce(Dt,[5,.1,5],13877401,[n,.08,e]);const Lt=new he;Lt.position.set(0,0,-25);fe(Lt,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});fe(Lt,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});fe(Lt,[2.6,.03,2.6],12729147,[0,.63,0]);fe(Lt,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])fe(Lt,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const Il=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of Il){fe(Lt,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),fe(Lt,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])fe(Lt,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])fe(Lt,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])fe(Lt,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of Il)fe(Lt,[.1,.1,.26],14147043,[n,1.66,e+.26]),fe(Lt,[.26,.1,.1],14147043,[n+.26,1.66,e]);fe(Lt,[.1,1,.1],7304057,[6.3,.5,6.26]);fe(Lt,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)fe(Lt,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);fe(Lt,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);fe(Lt,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);fe(Lt,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])fe(Lt,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),fe(Lt,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),fe(Lt,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),fe(Lt,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Dt.add(Lt);const Qt=new he;Qt.position.set(0,0,12);fe(Qt,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});kn(Qt,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});kn(Qt,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});kn(Qt,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});kn(Qt,.62,.68,.22,12107461,[0,1.8,0],{segments:14});kn(Qt,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=kn(Qt,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)fe(Qt,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])fe(Qt,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])fe(Qt,[.09,.44,.55],2830132,[n-.6,.22,0]),fe(Qt,[.09,.44,.55],2830132,[n+.6,.22,0]),fe(Qt,[1.7,.06,.16],10251069,[n,.45,-.14]),fe(Qt,[1.7,.06,.16],10251069,[n,.45,.02]),fe(Qt,[1.7,.06,.16],10251069,[n,.45,.18]),fe(Qt,[1.7,.16,.06],10251069,[n,.72,-.24]),fe(Qt,[1.7,.16,.06],10251069,[n,.92,-.24]);Dt.add(Qt);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new he;i.position.set(n,0,e),i.scale.setScalar(t),fe(i,[.3,.22,.5],6045736,[-.18,.08,.1]),fe(i,[.5,.22,.3],6045736,[.16,.08,-.12]),kn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),kn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),zi(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=fe(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const r=fe(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);r.rotation.x=.45;const s=fe(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,zi(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),zi(i,.85,5088090,[-.75,3.3,.2],{segments:9}),zi(i,.8,3504705,[.75,3.25,-.15],{segments:9}),zi(i,.5,5088090,[.15,4.4,.1],{segments:8}),zi(i,.09,15227226,[-.5,3.1,.45],{segments:6}),zi(i,.09,15905076,[.85,3.5,.4],{segments:6}),Dt.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new he;t.position.set(n,0,e),kn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),kn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),fe(t,[.44,.07,.16],2830132,[.22,2.95,0]),fe(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[r,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])fe(t,[.2,.3,.02],16771496,[r,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=kn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=zi(t,.07,16774084,[0,3.22,0],{segments:8});o.material=new Ft({color:16771496}),Dt.add(t)}const Ul=[],gd=[16747110,16042594,6924776,12684e3,7653524,15896495],Fh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Oo(n,e,t,i,o){const r=new he;fe(r,[.95,.95,.1],15984335,[0,0,0]),fe(r,[.72,.72,.06],10216179,[0,0,.05],Fh),fe(r,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(fe(r,[.28,.82,.05],7420448,[-.66,0,.05]),fe(r,[.28,.82,.05],7420448,[.66,0,.05])),r.position.set(e,2.45,t),r.rotation.y=i,n.add(r)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,o=n%3===0?9:7,r=n%3===0?8:7,s=3.5+n%3*.25,a=new he,l=s+.55;fe(a,[o+.35,.5,r+.35],9407364,[0,.25,0],{castShadow:!0}),fe(a,[o,s,r],gd[n%gd.length],[0,s/2+.5,0],{castShadow:!0});for(const p of[-1,1])for(const h of[-1,1])fe(a,[.3,s,.3],15984335,[p*(o/2-.15),s/2+.5,h*(r/2-.15)],{castShadow:!0});const c=r/2+.03;if(fe(a,[1.56,2.34,.14],7160867,[0,1.5,c],{castShadow:!0}),fe(a,[.68,2.12,.1],9067051,[-.37,1.45,c+.05]),fe(a,[.68,2.12,.1],9067051,[.37,1.45,c+.05]),fe(a,[.06,.22,.06],16765515,[-.13,1.4,c+.13]),fe(a,[.06,.22,.06],16765515,[.13,1.4,c+.13]),fe(a,[2.1,.16,1.1],11575434,[0,.58,c+.55],{castShadow:!0}),Oo(a,-o*.31,r/2+.06,0,!0),Oo(a,o*.31,r/2+.06,0,!0),Oo(a,o/2+.06,r*.2,-Math.PI/2,!1),Oo(a,o/2+.06,-r*.2,-Math.PI/2,!1),Oo(a,-o/2-.06,r*.2,Math.PI/2,!1),Oo(a,0,-r/2-.06,Math.PI,!1),n%3===0){fe(a,[1.7,.1,.9],9069112,[o*.31,1.85,r/2+.45],{castShadow:!0});for(let p=0;p<3;p+=1)fe(a,[.05,.4,.05],3948616,[o*.31-.7+p*.7,2.1,r/2+.86])}fe(a,[o+.5,.14,r+.5],10248010,[0,l-.07,0],{castShadow:!0});for(const[p,h,_,g]of[[0,(r+.5)/2-.09,o+.5,.18],[0,-((r+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,r+.5],[-((o+.5)/2-.09),0,.18,r+.5]])fe(a,[_,.34,g],8733767,[p,l+.14,h]);fe(a,[.66,1.15,.66],10571839,[o*.24,l+.5,-r*.18],{castShadow:!0}),fe(a,[.8,.14,.8],7224110,[o*.24,l+1.1,-r*.18]),fe(a,[.16,.16,.5],8211002,[o*.24,l+.72,-r*.18-.4]);const u=4,d=r/2+.05;for(let p=0;p<5;p+=1){const h=l*(5-p)/5,_=d+(p+.5)*u/5;fe(a,[2.1,h,u/5+.04],11963232,[0,h/2,_],{castShadow:p===0})}for(const p of[-1,1])fe(a,[.08,.08,u],6042668,[p*1,l*.5+.45,d+u/2]);fe(a,[.1,.5,.1],3948616,[-o*.31,2.75,r/2+.62]),fe(a,[.6,.42,.05],3027768,[-o*.31,2.52,r/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Dt.add(a),Ul.push({x:t,z:i,angle:e,width:o,depth:r,roofHeight:l,stairLength:u})}const Ka=Js.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<Ka.length;n+=1){const e=n*Math.PI*2/Ka.length,t=Ka[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Dt.add(i);const o=new te(new wt(.42,.42,.08,20),Gn(16766814));o.position.set(i.position.x,.05,i.position.z),Dt.add(o)}const Nl=[];function mi(n,e){let t=0;for(const i of Ul){const o=n-i.x,r=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),l=o*s+r*a,c=-o*a+r*s;Math.abs(l)<=i.width/2&&Math.abs(c)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(l)<1.15&&c>=u&&c<=d){const p=(c-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-p))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of Nl)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const rn=.45,bn=[],ur=[];for(const n of Ll)bn.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});bn.push({minX:-58,maxX:-57.7,minZ:-13,maxZ:13,bottom:65,top:66.4},{minX:-58,maxX:-18,minZ:-13,maxZ:-12.7,bottom:65,top:66.4},{minX:-58,maxX:-18,minZ:12.7,maxZ:13,bottom:65,top:66.4},{minX:-18.3,maxX:-18,minZ:-13,maxZ:-6,bottom:65,top:66.4},{minX:-18.3,maxX:-18,minZ:6,maxZ:13,bottom:65,top:66.4},{minX:-18.5,maxX:-8.5,minZ:-6.3,maxZ:-6,bottom:65,top:66.3},{minX:-18.5,maxX:-8.5,minZ:6,maxZ:6.3,bottom:65,top:66.3});bn.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])bn.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])ur.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])ur.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of Il)ur.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])ur.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});ur.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const oM=3816770;function dr(n,e,t,i){fe(Dt,[t,.06,i],oM,[n,.03,e])}function Vn(n,e,t,i){fe(Dt,[t,.1,i],11581117,[n,.05,e])}function Fl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Dt,[1.7,.02,.2],15913547,[i,.07,t])}function zl(n,e,t){for(let i=n;i<=e;i+=3.4)fe(Dt,[.2,.02,1.7],15913547,[t,.07,i])}dr(19.9,-25,28.2,6);dr(-19.9,-25,28.2,6);dr(0,24,68,6);dr(-34,-.5,6,55);dr(34,-.5,6,55);dr(0,-14.6,6,9.6);Fl(7.4,33,-25);Fl(-33,-7.4,-25);Fl(-32,32,24);zl(-26,25,-34);zl(-26,25,34);zl(-18,-11.5,0);Vn(19.9,-28.7,28.2,1.3);Vn(19.9,-21.3,28.2,1.3);Vn(-19.9,-28.7,28.2,1.3);Vn(-19.9,-21.3,28.2,1.3);Vn(0,20.7,68,1.3);Vn(0,27.3,68,1.3);Vn(-36.6,-.5,1.3,55);Vn(-30.3,-.5,1.3,55);Vn(36.6,-.5,1.3,55);Vn(30.3,-.5,1.3,55);Vn(-3.7,-14.6,1.3,9.6);Vn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])fe(Dt,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),fe(Dt,[t+.2,.25,i+.2],7224110,[n,3.12,e]),bn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function zh(n,e,t,i,o,r){fe(Dt,[t,o,i],r,[n,o/2,e],{castShadow:!0}),fe(Dt,[t+.2,.14,i+.2],7224110,[n,o+.07,e]),bn.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:o}),Nl.push({x:n,z:e,hx:t/2,hz:i/2,h:o})}for(const[n,e,t,i,o,r]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])zh(n,e,t,i,o,r);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])zh(n,e,2.4,.55,.95,13225684);function Wr(n,e,t,i=!1){const o=new he;fe(o,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),fe(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],Fh),fe(o,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,l]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const c=kn(o,.33,.33,.24,1909030,[a,.33,l],{segments:10});c.rotation.x=Math.PI/2}fe(o,[.1,.16,.42],16774084,[2.12,.72,.55]),fe(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),fe(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,e),i&&(o.rotation.y=Math.PI/2),Dt.add(o);const r=i?1.05:2.2,s=i?2.2:1.05;bn.push({minX:n-r,maxX:n+r,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),Nl.push({x:n,z:e,hx:r,hz:s,h:1.4})}Wr(24,-26.9,12729147);Wr(-24,-23.1,3042776);Wr(28,25.8,15315516);Wr(-28,22.2,5088090);Wr(2.2,-12.4,3042776,!0);function rM(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),r=i.material.uuid;e.has(r)||e.set(r,{material:i.material,geometries:[],casts:!1});const s=e.get(r);s.geometries.push(o),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:r}of e.values()){const s=o.length>1?Xx(o):o[0];if(!s)continue;const a=new te(s,i);a.castShadow=r,a.receiveShadow=!0,n.add(a);for(const l of o)l!==s&&l.dispose()}}rM(Dt);function Os(n){const e=n.y+1.7;for(const t of bn){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),o=Math.max(t.minZ,Math.min(n.z,t.maxZ)),r=n.x-i,s=n.z-o,a=r*r+s*s;if(!(a>=rn*rn))if(a>1e-6){const l=Math.sqrt(a);n.x=i+r/l*rn,n.z=o+s/l*rn}else{const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,p=Math.min(l,c,u,d);p===l?n.x=t.minX-rn:p===c?n.x=t.maxX+rn:p===u?n.z=t.minZ-rn:n.z=t.maxZ+rn}}for(const t of ur){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,o=n.z-t.z,r=i*i+o*o,s=t.r+rn;if(r>=s*s||r<=1e-6)continue;const a=Math.sqrt(r);n.x=t.x+i/a*s,n.z=t.z+o/a*s}for(const t of Ul){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,o=n.z-t.z,r=Math.cos(t.angle),s=Math.sin(t.angle),a=i*r+o*s,l=-i*s+o*r,c=t.width/2,u=t.depth/2,d=Math.max(-c,Math.min(a,c)),p=Math.max(-u,Math.min(l,u)),h=a-d,_=l-p,g=h*h+_*_;if(g>=rn*rn)continue;let m=a,f=l;if(g>1e-6){const y=Math.sqrt(g);m=d+h/y*rn,f=p+_/y*rn}else{const y=c+rn-Math.abs(a),b=u+rn-Math.abs(l);y<b?m=(a<0?-1:1)*(c+rn):f=(l<0?-1:1)*(u+rn)}n.x=t.x+m*r-f*s,n.z=t.z+m*s+f*r}}function _d(n,e,t={}){return{shirt:n??3503301,skin:e??14989722,sleeve:t.sleeve??null,glove:t.glove??null,pants:t.pants??3160912,armScale:Vt.clamp(Number(t.armScale)||1,.8,1.3)}}function ra(n=3503301,e=14989722,t={}){const i=_d(n,e,t),o=new he,r=new Ie({color:i.shirt,roughness:.78}),s=new Ie({color:i.skin,roughness:.72}),a=new Ie({color:i.pants,roughness:.82}),l=new te(new yn(.64,1.28,.36,3,.09),r);l.position.y=1.03,l.castShadow=!0,o.add(l);const c=new te(new yn(.46,.46,.46,3,.1),s);c.position.y=1.8,c.castShadow=!0,o.add(c);const u=new Ie({color:1843496,roughness:.4});for(const _ of[-1,1]){const g=new te(new yn(.07,.09,.02,2,.01),u);g.position.set(_*.11,.04,-.23),c.add(g)}const d=i.armScale;for(const _ of[-1,1]){const g=new he,m=new te(new yn(.2*d,1,.2*d,3,.07),r);m.position.y=-.5,g.add(m);const f=new te(new yn(.21*d,.08,.21*d,3,.04),r.clone());f.material.color.multiplyScalar(.62),f.position.y=-1.02,g.add(f);const y=i.glove!=null?new Ie({color:i.glove,roughness:.68}):s,b=new te(new yn(.18*d,.24,.18*d,3,.055),y);b.position.y=-1.18,g.add(b);const v=new te(new wt(.085*d,.085*d,.08,12),new Ie({color:15920608,roughness:.9}));v.position.y=-1.04,g.add(v),g.position.set(_*.43,1.58,0),o.add(g)}const p=[];for(const _ of[-1,1]){const g=new te(new yn(.22,.72,.24,3,.07),a);g.position.set(_*.17,.36,0),o.add(g),p.push(g)}return{root:o,head:c,body:l,legs:p,setAppearance:_=>{const g=_d(_?.shirt??i.shirt,_?.skin??i.skin,{sleeve:_?.sleeve??i.sleeve,glove:_?.glove??i.glove,pants:_?.pants??i.pants,armScale:_?.armScale??i.armScale});r.color.set(g.shirt),s.color.set(g.skin),a.color.set(g.pants);for(const m of o.children)if(m.isGroup&&m.children.length>=3){const f=m.children[1],y=m.children[2];f?.material!==r&&f?.material?.color&&f.material.color.set(g.shirt).multiplyScalar(.62),y?.material!==s&&y?.material?.color&&g.glove!=null&&y.material.color.set(g.glove)}},spec:i}}function sM(){const n=new he,e=new te(new $i(1.1,.16),new Ft({color:2106412,transparent:!0,opacity:.85,side:dn,depthWrite:!1}));n.add(e);const t=new te(new $i(1.02,.1),new Ft({color:4906624,side:dn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const ti=await _h()??xh(),Ge=yh("profile",{}),Cr={pistol:{mag:12,reserve:120},revolver:{mag:6,reserve:120},duals:{mag:24,reserve:120},ak27:{mag:30,reserve:120},shotgun:{mag:6,reserve:120},sniper:{mag:5,reserve:120},mg:{mag:100,reserve:120}},Ts=["bandage","medkit"],aM=["grenade","bomb","molotov","c4"],xd=Array.isArray(Ge.ownedWeapons)?Ge.ownedWeapons:[],C={gameMode:Ge.gameMode==="teams"?"teams":"ffa",health:Number(Ge.health)||100,maxHealth:Number(Ge.maxHealth)||100,money:Number(Ge.money)||0,kills:Number(Ge.kills)||0,rebirths:Number(Ge.rebirths)||0,strength:Number(Ge.strength)||0,weaponId:tn[Ge.weaponId]?Ge.weaponId:"fists",ownedWeapons:Array.isArray(Ge.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Ge.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Ge.ownedItems)?[...new Set(["rookie-belt",...Ge.ownedItems])]:["rookie-belt"],itemId:Ge.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Ge.supplies?.bandage??0))||0,energy:Math.max(0,Number(Ge.supplies?.energy??0))||0,medkit:Math.max(0,Number(Ge.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Ge.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Ge.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Ge.supplies?.molotov??0))||0,c4:Math.max(0,Number(Ge.supplies?.c4??0))||0,vest:Math.max(0,Number(Ge.supplies?.vest??0))||0},shield:Math.max(0,Number(Ge.shield??0))||0,abilities:Ge.abilities&&typeof Ge.abilities=="object"?{...Ge.abilities}:{},equippedAbility:bl[Ge.equippedAbility]?Ge.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(Ge.specialty)?Ge.specialty:"scout",pistolId:tn[Ge.pistolId]?.category==="pistols"&&xd.includes(Ge.pistolId)?Ge.pistolId:"pistol",rifleId:tn[Ge.rifleId]?.category==="rifles"&&xd.includes(Ge.rifleId)?Ge.rifleId:"ak27",utilityId:Ts.includes(Ge.utilityId)?Ge.utilityId:"medkit",explosiveId:Hn[Ge.explosiveId]?.slot==="explosive"?Ge.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Ge.slot)?Ge.slot:"gun1",ammo:Object.fromEntries(Object.entries(Cr).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Ge.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(120,Math.max(0,Number(Ge.ammo?.[n]?.reserve??e.reserve))||0)}]))};C.maxHealth=Math.max(100,C.maxHealth);C.health=Math.min(C.maxHealth,C.health);const ji=ra(ti.shirtColor??3503301,ti.skinColor??14989722);je.add(ji.root);const _e=Bv({camera:et,playerRoot:ji.root,head:ji.head,canvas:_n});function Oh(n={}){return{shirt:n.shirtColor??ti.shirtColor??3503301,skin:n.skinColor??ti.skinColor??14989722,sleeve:n.sleeveColor??null,glove:n.gloveColor??null,pants:n.pantsColor??3160912,armScale:n.armScale??1}}function cM(){const n=Ch?.()??{},e=Oh(n);ti.skinColor=e.skin,ti.shirtColor=e.shirt,ji.setAppearance(e),_e.rig.setPalette(e),n.outfit?Fr(n.outfit):Fr(ti.outfit??null)}cM();let Y=ji.root;Y.position.set(-38,65,0);let Zc=null;try{const n=await Cl(ti.outfit);if(n?.isObject3D){n.updateWorldMatrix(!0,!0);const e=new vo().setFromObject(n),t=new L;e.getSize(t),t.y>.01&&n.scale.multiplyScalar(1.8/t.y),n.position.set(0,0,0),n.rotation.set(0,0,0),n.traverse(r=>{(r.isMesh||r.isSkinnedMesh)&&/head|cara|face/i.test(String(r.name||""))&&(r.visible=!1)}),n.updateWorldMatrix(!0,!0);const i=new vo().setFromObject(n),o=i.max.y-i.min.y;if(!Number.isFinite(o)||o<1.2||o>2.6)throw new Error(`official model height out of range: ${o}`);ji.root.add(n);for(const r of ji.root.children)r===et||r===n||(r.visible=!1);Zc=n}}catch(n){console.warn("[Boxity] official character fallback to blocky avatar",n),Zc=null}if(!Zc)for(const n of ji.root.children)n!==et&&(n.visible=!0);_e.yaw=0;const ui=new he,lM=new te(new qt(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new Ie({color:16736109,roughness:.85,side:dn}));ui.add(lM);const Bh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;Bh.push(new L(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new L(0,-2.2,0))}ui.add(new Jp(new on().setFromPoints(Bh),new ml({color:2830132})));ui.position.y=3.6;ui.visible=!1;Y.add(ui);const Ci=new te(new pi(.95,.06,10,32),new Ft({color:16777215,transparent:!0,opacity:.85}));Ci.rotation.x=-Math.PI/2;Ci.position.y=.18;Ci.visible=!1;Y.add(Ci);const yt=[];let Mt="sky",un=0,Jt=!1,vd=!1,Md=0,yd=0,Sd=0,Ed=0,Xr=!1,uo=!1,Vo=null,bd=0,tr=!1,bi=65,Bi=!1,en=null,Za=0,kh=0,yr="pistols",Ol=0,di=1,wn=!1,So=!1,nr=!1,Hh=0,jc=-1,Bs=!1,Gh=0,ii=new Map,hi=!1,Vh=0,wi=!1,Jc=0,Ln=!1,br=0;const uM=24e4,J={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),shopCrossLinks:document.querySelector("#shop-cross-links"),shopLinkAmmo:document.querySelector("#shop-link-ammo"),shopLinkAbilities:document.querySelector("#shop-link-abilities"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),modeSimulate:document.querySelector("#simulate-six"),deployCountdown:document.querySelector("#deploy-countdown"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},dM={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of J.hotbarSlots)n.addEventListener("click",()=>Hs(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Hs(n.dataset.slot)},{passive:!1});J.mute&&J.mute.addEventListener("click",()=>{J.mute.textContent=gv()?"🔇":"🔊"});J.modeFfa&&J.modeFfa.addEventListener("click",()=>qh("ffa"));J.modeTeams&&J.modeTeams.addEventListener("click",()=>qh("teams"));J.modeSimulate&&J.modeSimulate.addEventListener("click",kM);J.podiumNext&&J.podiumNext.addEventListener("click",Yh);J.modeFfa&&J.modeFfa.classList.toggle("active",C.gameMode==="ffa");J.modeTeams&&J.modeTeams.classList.toggle("active",C.gameMode==="teams");function wd(n){const e=C.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function hM(){const n={melee:{id:C.weaponId,count:""},gun1:{id:C.pistolId,count:wd(C.pistolId)},gun2:{id:C.rifleId,count:wd(C.rifleId)},explosive:{id:C.explosiveId,count:`x${C.supplies[C.explosiveId]??0}`},heal:{id:C.utilityId,count:`x${C.supplies[C.utilityId]??0}`}};for(const e of J.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),o=e.querySelector(".slot-count");i&&(i.textContent=dM[t.id]??i.textContent),o&&(o.textContent=t.count),e.classList.toggle("active",C.slot===e.dataset.slot)}}function ue(n){J.toast.textContent=n,J.toast.classList.add("visible"),clearTimeout(Ed),Ed=setTimeout(()=>J.toast.classList.remove("visible"),1800)}const ks={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},Td={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Wh=Array.from(document.querySelectorAll(".spec-card"));let As=0,Ad=0,Rd=0;const Xi=[],ja=new ah;function fM(){return C.gameMode!=="teams"?[]:yt.filter(n=>n.alive&&n.team==="red")}function Qc(n){!ks[n]||C.specialty===n||(C.specialty=n,zt(),Ev("draw"),ot())}function pM(){const n=performance.now();if(Ln||en||hi)return;if(Mt!=="town"||!wn&&!So){ue("📡 Las especialidades se usan en combate (pueblo).");return}if(C.specialty==="scout"){ue("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<As){ue(`⏳ Especialidad lista en ${Math.ceil((As-n)/1e3)}s`);return}As=n+ks[C.specialty].cooldown;const e=mi(Y.position.x,Y.position.z);C.specialty==="ammo"?mM(n,e):C.specialty==="medic"?gM(n,e):_M(n),Rv(),ot()}function mM(n,e){const t=new he,i=new te(new at(.92,.56,.62),new Ie({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,t.add(i);const o=new te(new at(.98,.09,.68),new Ie({color:2903847,roughness:.6}));o.position.y=.6,t.add(o);const r=new te(new at(.96,.58,.16),new Ie({color:14266954,metalness:.5,roughness:.4}));r.position.y=.29,t.add(r),t.position.set(Y.position.x,e,Y.position.z),je.add(t),Xi.push({kind:"ammo",group:t,until:n+18e3,tickAt:n,paid:new Set}),ue("🎖️ Caja de Munición desplegada (18s)")}function gM(n,e){const t=new he,i=new te(new pi(2.6,.1,10,42),new Ie({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,t.add(i);const o=new te(new at(.56,.36,.42),new Ie({color:15265522,roughness:.5}));o.position.y=.18,t.add(o);const r=new te(new at(.3,.37,.44),new Ie({color:3056732,roughness:.5}));r.position.y=.18,t.add(r),t.position.set(Y.position.x,e,Y.position.z),je.add(t),Xi.push({kind:"medic",group:t,aura:i,until:n+15e3,tickAt:n,paid:new Set}),ue("🏥 Botiquín de Área desplegado (15s)")}function _M(n){const e=new he,t=new te(new at(2.7,1.35,.18),new Ie({color:4872816,roughness:.55,metalness:.6}));t.position.y=.68,t.castShadow=!0,e.add(t);const i=new te(new at(2.82,.12,.28),new Ie({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,e.add(i);const o=i.clone();o.position.y=.06,e.add(o);for(const p of[-1.28,1.28]){const h=new te(new at(.14,.12,.7),new Ie({color:2568253,metalness:.6,roughness:.5}));h.position.set(p,.06,.12),e.add(h)}const r=_e.yaw,s=new L(-Math.sin(r),0,-Math.cos(r)),a=Y.position.clone().addScaledVector(s,1.9),l=mi(a.x,a.z);e.position.set(a.x,l,a.z),e.rotation.y=r,je.add(e);const c=Math.abs(Math.cos(r))*1.42+Math.abs(Math.sin(r))*.2,u=Math.abs(Math.sin(r))*1.42+Math.abs(Math.cos(r))*.2,d={minX:a.x-c,maxX:a.x+c,minZ:a.z-u,maxZ:a.z+u,bottom:l,top:l+1.35};bn.push(d),Xi.push({kind:"shield",group:e,until:n+22e3,collider:d}),ue("🛡️ Escudo Portátil desplegado (22s)")}function xM(n,e){for(let t=Xi.length-1;t>=0;t-=1){const i=Xi[t];if(e>=i.until){if(i.kind==="shield"){const r=bn.indexOf(i.collider);r>=0&&bn.splice(r,1)}je.remove(i.group),Xi.splice(t,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),e<i.tickAt)continue;i.tickAt=e+1e3;const o=[{isPlayer:!0,pos:Y.position},...fM().map(r=>({isPlayer:!1,pos:r.root.position,bot:r}))];for(const r of o)if(!(Math.hypot(r.pos.x-i.group.position.x,r.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(r.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Cr)){const l=C.ammo[a];l.mag=Math.max(l.mag,Cr[a].mag),l.reserve+=Cr[a].mag}ue("🎖️ Cargadores y reserva rellenados")}else r.bot.magLeft=tn[r.bot.weaponId]?.mag??r.bot.magLeft,i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),C.money+=40,ue("🎖️ Aliado abastecido +$40"),ot());else i.kind==="medic"&&(r.isPlayer?C.health<C.maxHealth&&(C.health=Math.min(C.maxHealth,C.health+12)):(r.bot.health=Math.min(r.bot.maxHealth??100,r.bot.health+12),i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),C.money+=40,ue("🏥 Aliado curado +$40"),ot())))}}function vM(n){if(n.markMesh)return n.markMesh;const e=new te(new xl(.28),new Ft({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return e.renderOrder=999,e.position.y=2.85,n.root.add(e),n.markMesh=e,e}function MM(n){if(C.specialty!=="scout"||Mt!=="town"||!wn&&!So||Ln||n<Ad)return;Ad=n+600;const e=new L(Y.position.x,Y.position.y+1.6,Y.position.z),t=new L(-Math.sin(_e.yaw),0,-Math.cos(_e.yaw));for(const i of yt){if(!i.alive||i.isPlayer||C.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-e.x,r=i.root.position.z-e.z,s=Math.hypot(o,r);if(s>65||s<2||t.dot(new L(o/s,0,r/s))<.42)continue;const a=new L(o,i.root.position.y+1.4-e.y,r).normalize();ja.set(e,a),ja.far=Math.max(1,s-.6),!ja.intersectObject(Dt,!0).length&&(i.markedUntil=n+6e3,vM(i).visible=!0,C.money+=25,Cv(),ue("📡 Enemigo marcado +$25"),ot())}}function yM(n){for(const e of yt){if(!e.markMesh)continue;const t=e.alive&&(e.markedUntil??0)>n;e.markMesh.visible=t,t&&(e.markMesh.rotation.y+=.035,e.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function SM(n){const e=J.minimap?.getContext("2d");if(!e||Mt!=="town"||n-Rd<120)return;Rd=n;const t=150,i=t/2,o=(i-8)/55;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(13, 21, 38, 0.82)",e.fillRect(0,0,t,t);const r=Y.position.x,s=Y.position.z,a=_e.yaw,l=Math.cos(a),c=Math.sin(a),u=(h,_)=>{const g=h-r,m=_-s;return[i+(g*l-m*c)*o,i+(g*c+m*l)*o]},[d,p]=u(0,-25);e.fillStyle="#fbbf24",e.fillRect(d-4,p-4,8,8),e.strokeStyle="#fbbf2466",e.strokeRect(d-6,p-6,12,12);for(const h of yt){if(!h.alive||h.isPlayer)continue;const[_,g]=u(h.root.position.x,h.root.position.z);if(Math.hypot(_-i,g-i)>i-5)continue;if(C.gameMode==="teams"&&h.team==="red"){e.fillStyle="#4ade80",e.beginPath(),e.arc(_,g,3.2,0,Math.PI*2),e.fill();continue}const m=(h.markedUntil??0)>n,f=(h.lastShotAt??0)>n-1200;!m&&!f||(e.fillStyle=m?"#ff2f3f":"#fb923c",e.beginPath(),e.arc(_,g,m?3.8:3,0,Math.PI*2),e.fill(),m&&(e.strokeStyle="#ff2f3f88",e.beginPath(),e.arc(_,g,6.2,0,Math.PI*2),e.stroke()))}e.fillStyle="#f5f7fa",e.beginPath(),e.moveTo(i,i-6),e.lineTo(i-4.2,i+5),e.lineTo(i+4.2,i+5),e.closePath(),e.fill(),e.restore()}function EM(){for(const n of Xi){if(n.kind==="shield"){const e=bn.indexOf(n.collider);e>=0&&bn.splice(e,1)}je.remove(n.group)}Xi.length=0,As=0;for(const n of yt)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Wh)n.addEventListener("click",()=>Qc(n.dataset.spec)),n.addEventListener("touchstart",e=>{e.preventDefault(),Qc(n.dataset.spec)},{passive:!1});function Xh(){const n=tn[C.weaponId],e=Ki.find(t=>t.id===C.itemId)??Ki[0];return Math.round((n.damage+C.strength+(e.damage??0))*(1+C.rebirths*.2))}function bM(){return tn[C.weaponId]??tn.fists}function qh(n){C.gameMode=n,zt(),J.modeFfa&&J.modeFfa.classList.toggle("active",n==="ffa"),J.modeTeams&&J.modeTeams.classList.toggle("active",n==="teams"),ni&&(ni.group.visible=n==="teams"),Qi.color.setHex(n==="teams"?12729147:3042776),ue(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function sa(){Bs=!0,hi=!1,EM(),J.podium&&(J.podium.hidden=!0),Gh=performance.now()+uM,ii=new Map([["player",0]]),yt.forEach((n,e)=>{n.team=C.gameMode==="teams"?e%2===0?"blue":"red":null,ni&&(ni.group.visible=C.gameMode==="teams"),Qi.color.setHex(C.gameMode==="teams"?12729147:3042776),n.displayColor=C.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),ii.set(n.id,0)}),J.teamScore&&(J.teamScore.hidden=C.gameMode!=="teams"),ue(C.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!"),Vr({kills:C.kills,money:C.money})}function wM(){let n=0,e=0;for(const[t,i]of ii)t==="player"||yt.find(r=>r.id===t)?.team==="red"?n+=i:e+=i;J.teamScore&&(J.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function TM(n){Bs=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:ii.get("player")??0}];for(const o of yt)e.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:ii.get(o.id)??0});e.sort((o,r)=>r.kills-o.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(J.podiumList){J.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const r=e[o];if(!r)break;const s=document.createElement("div");s.className="podium-row";const a=r.id==="player"?` · +$${t[o]}`:"";s.textContent=`${i[o]} ${r.name} · ⚔️ ${r.kills} kills${a}`,J.podiumList.append(s),r.id==="player"&&(C.money+=t[o])}if(C.gameMode==="teams"){const o=e.filter(l=>l.team==="red").reduce((l,c)=>l+c.kills,0),r=e.filter(l=>l.team==="blue").reduce((l,c)=>l+c.kills,0),s=o>=r?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${o} vs ${r} · +$400`:`🔵 Equipo Azul gana ${r} vs ${o}`,J.podiumList.append(a),s==="red"&&(C.money+=400)}}zt(),ot(),Hr(),hi=!0,Vh=n+9e3,J.podium&&(J.podium.hidden=!1),Vr({kills:C.kills,money:C.money,wins:C.rebirths})}function Yh(){hi=!1,J.podium&&(J.podium.hidden=!0),sa()}function AM(n){if(!wn&&!So){Bs=!1,J.roundClock&&(J.roundClock.hidden=!0),J.teamScore&&(J.teamScore.hidden=!0);return}if(hi){n>=Vh&&Yh();return}if(!Bs){sa();return}const e=Math.max(0,Gh-n);if(J.roundClock){J.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),o=String(t%60).padStart(2,"0");J.roundClock.textContent=`⏱ ${i}:${o}`}C.gameMode==="teams"&&wM(),e<=0&&TM(n)}function RM(){let n=null,e=14;for(const t of yt){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-Y.position.x,t.root.position.z-Y.position.z);i<e&&(e=i,n=t)}n&&ii.set(n.id,(ii.get(n.id)??0)+1)}function $h(){if(Ln)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){Jc=performance.now();return}wi=!wi,ue(wi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function zt(){Mh("profile",C)}function Bl(n){en=n,J.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Equipamientos",J.shopCrossLinks&&(J.shopCrossLinks.hidden=n!=="supplies"),Ai(),J.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function kl(){en=null,J.shopModal.hidden=!0}function vn(n,e,t){if(C.money<t){ue("No tienes suficiente dinero.");return}C.money-=t,C.ammo[n].reserve+=e,Gr(),zt(),ot(),Ai(),ue(`Munición +${e} (reserva: ${C.ammo[n].reserve}).`)}function CM(n,e,t){if(t){ue(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(C.money<n.price){ue("No tienes suficiente dinero.");return}C.money-=n.price,C.ownedWeapons.push(n.id);const i=Cr[n.id];i&&(C.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Gr()}n.type==="gun"?n.category==="pistols"?(C.pistolId=n.id,C.slot="gun1"):(C.rifleId=n.id,C.slot="gun2"):(C.weaponId=n.id,C.slot="melee"),zt(),Yo(),ot(),Ai(),ue(`${n.name} equipado.`)}function PM(n){if(n.price&&C.money<n.price){ue("No tienes suficiente dinero.");return}n.price&&(C.money-=n.price),C.abilities[n.id]=1,Gr(),C.equippedAbility=n.id,abilityState.readyAt=0,zt(),ot(),Ai(),ue(`${n.name} comprada y equipada en [F] (3.0s).`)}function LM(n){C.equippedAbility=n.id,zt(),ot(),Ai(),ue(`${n.name} equipada en [F].`)}function DM(n,e,t){if(C.money<t){ue("No tienes suficiente dinero.");return}C.money-=t,C.abilities[n.id]=e+1,Gr(),zt(),ot(),Ai(),ue(`${n.name} mejorada a Nv${e+1} (${(ea(e+1)/1e3).toFixed(1)}s).`)}function Ai(){if(J.shopItems.replaceChildren(),!en)return;const n=(e,t,i,o)=>{const r=document.createElement("div");r.className="catalog-item",o&&Object.assign(r.style,o);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),r.append(s,a),J.shopItems.append(r),r};if(en==="guns"){J.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",yr===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{yr=e.id,Ai()}),J.shopTabs.append(t)}for(const e of Js.filter(t=>t.category===yr)){const t=C.ownedWeapons.includes(e.id),i=e.category==="pistols"?C.pistolId===e.id:e.category==="rifles"?C.rifleId===e.id:C.weaponId===e.id,o=!!e.requiredKills&&C.kills<e.requiredKills,r=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${r}${o?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>CM(e,t,o))}if(yr==="melee")for(const e of Ki.filter(t=>t.type==="belt")){const t=C.ownedItems.includes(e.id),i=C.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(C.money<e.price){ue("No tienes suficiente dinero.");return}C.money-=e.price,C.ownedItems.push(e.id)}C.itemId=e.id,zt(),ot(),Ai(),ue(`${e.name} equipado.`)})}else yr==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>vn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300)))}else if(en==="abilities")for(const e of mh){const t=C.abilities[e.id]??0,i=Sl[e.rarity],o=C.equippedAbility===e.id,r=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(ea(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${r} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":o?"Equipada [F]":"Equipar",()=>t===0?PM(e):LM(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<El){const l=Iv(e,t),c=document.createElement("button");c.textContent=`⬆️ Mejorar (+1s) · $${l.toLocaleString("es-ES")}`,c.addEventListener("click",()=>DM(e,t,l)),a.append(c)}else{const l=document.createElement("span");l.textContent="⬆️ MÁX 7s",l.className="ability-max",a.append(l)}s.append(a)}else if(en==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>vn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>vn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>vn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>vn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>vn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>vn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>vn("mg",200,300));else for(const e of Ki.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${C.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(C.money<e.price){ue("No tienes suficiente dinero.");return}C.money-=e.price,t?e.id==="vest"?(C.shield=Math.min(100,C.shield+e.shield),ue(`${e.name}: escudo ${C.shield}.`)):(Ol=performance.now()+e.speedBoost*1e3,ue(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(C.supplies[e.id]=(C.supplies[e.id]??0)+1,Gr(),ue(`${e.name} comprado (llevas ${C.supplies[e.id]}).`)),zt(),ot(),Ai()})}}function ir(){return C.slot==="gun1"?tn[C.pistolId]??null:C.slot==="gun2"?tn[C.rifleId]??null:null}function Hs(n){if(SLOTS.includes(n)){if(C.slot===n){if(n==="heal"){const e=Ts[(Ts.indexOf(C.utilityId)+1)%Ts.length];C.utilityId=e,zt(),Yo(),_e.rig.play("equip",performance.now()),ot(),ue(`Curación: ${Hn[e].name}`)}if(n==="explosive"){if($o){rf(performance.now());return}const e=aM.filter(o=>(C.supplies[o]??0)>0);if(!e.length){ue("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(C.explosiveId),i=e[(t+1)%e.length]??e[0];C.explosiveId=i,zt(),Yo(),_e.rig.play("equip",performance.now()),ot(),ue(`Explosivo: ${Hn[i].name}`)}return}C.slot=n,zt(),Yo(),_e.rig.play("equip",performance.now()),ot()}}function Yo(){const n=ir();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";_e.rig.setWeapon(n.createMesh(),e)}else if(C.slot==="melee"){const e=C.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";_e.rig.setWeapon(e==="fists"?null:tn[e].createMesh(),t)}else if(C.slot==="explosive"){const e=Hn[C.explosiveId].createMesh();e.userData.itemId=C.explosiveId,_e.rig.setWeapon(e,"item")}else if(C.slot==="heal"){const e=Hn[C.utilityId].createMesh();e.userData.itemId=C.utilityId,_e.rig.setWeapon(e,"item")}else _e.rig.setWeapon(null,"melee")}function ot(){const n=`${di}/16`;J.room.textContent=n,J.status.textContent=nr?"⏳ Iniciando partida...":wn?"🔥 ¡Combate abierto en el pueblo!":`⏳ Esperando jugadores: ${di}/6 mínimo (👥 Simular 6 Jugadores)`,J.health.textContent=`${Math.ceil(C.health)} / ${C.maxHealth}`,J.damage.textContent=Xh(),J.money.textContent=`$${C.money}`,J.kills.textContent=C.kills,J.medkits.textContent=C.supplies[C.utilityId]??0,J.bombs.textContent=C.supplies[C.explosiveId]??0,J.shield.textContent=C.shield??0,J.rebirths.textContent=C.rebirths,J.zone.textContent=Mt==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=ir(),t=e?C.ammo[e.id]:null;J.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:C.slot==="melee"?i=`${tn[C.weaponId].name} · ${Ki.find(o=>o.id===C.itemId)?.name??""}`:C.slot==="heal"?i=`${Hn[C.utilityId].name} · click para usar`:C.slot==="explosive"?i=`${Hn[C.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",J.weapon.textContent=i,J.training.hidden=Mt!=="sky",document.body.classList.toggle("in-combat",Mt==="town");for(const o of Wh)o.classList.toggle("active",o.dataset.spec===C.specialty);J.specHint&&(J.specHint.textContent=Mt==="sky"?`${ks[C.specialty].icon} ${ks[C.specialty].hint}`:""),J.modePanel&&(J.modePanel.hidden=Mt!=="sky"||wn||nr),J.portal.hidden=!0,J.rebirth.disabled=C.money<1500,hM(),nf()}const Cd=["bat","chair","pistol","ak27"];function el(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],o=ra(i);o.root.position.set(e.x,e.y,e.z);const r=sM();r.group.position.y=2.35,o.root.add(r.group);const s=tn[Cd[n%Cd.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),je.add(o.root);const l=performance.now();yt.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:r,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:l+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const Pd=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function IM(n,e){const t=Pd[e]??Pd[2];return t[Math.floor(n.phase*13+e)%t.length]}function UM(n,e,t){const i=tn[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function Kh(){if(!wn){wn=!0,Hr();for(let n=yt.length-1;n>=0;n-=1)yt[n].practice||(je.remove(yt[n].root),yt.splice(n,1));di>=3&&Rl()&&(el(0,{x:4,y:0,z:-6}),el(1,{x:-5,y:0,z:-8})),ue("¡Combate abierto! Usa el portal para saltar al pueblo."),ot()}}const NM=["Luchador Sim 1","Luchador Sim 2","Luchador Sim 3","Luchador Sim 4","Luchador Sim 5"],Wo=[{x:4,z:-6},{x:-5,z:-8},{x:6,z:4},{x:-6,z:6},{x:0,z:-14}],FM=[12729147,3042776,7653524,12684e3,16042594];function zM(){nr=!0,Hh=performance.now()+1e4,jc=-1,J.deployCountdown&&(J.deployCountdown.hidden=!1),J.modePanel&&(J.modePanel.hidden=!0),ot()}function OM(n){if(!nr)return;const e=Math.max(0,Hh-n),t=Math.ceil(e/1e3);J.deployCountdown&&(J.deployCountdown.textContent=`⏳ Iniciando partida en 0:${String(t).padStart(2,"0")}...`),t<=3&&t!==jc&&(jc=t,Tv(t===0)),e<=0&&BM()}function BM(){nr=!1,J.deployCountdown&&(J.deployCountdown.hidden=!0),wn=!0,sa(),un=0,Jt=!0,bi=65,Y.position.set(0,65,2),_e.yaw=0;let n=0,e=0;for(const t of yt)t.practice||(t.team==="blue"?(t.root.position.set(27+Math.cos(n*2.1)*1.7,65,-6+Math.sin(n*2.1)*1.7),n+=1):(t.root.position.set(Math.cos(e*2.1)*1.7,65,2+Math.sin(e*2.1)*1.7),e+=1));Hr(),ue(C.gameMode==="teams"?"🚁 Estás en el Helicóptero Rojo: camina a la compuerta y pulsa [E] para saltar.":"🚁 Estás en el Helicóptero de Despliegue: camina a la compuerta y pulsa [E] para saltar."),ot()}function kM(){if(!(wn||nr||Ln)){di=6,J.modeSimulate&&(J.modeSimulate.disabled=!0);for(let n=0;n<Wo.length;n+=1)el(n,{x:Wo[n].x,y:0,z:Wo[n].z});for(let n=0;n<Wo.length;n+=1)nl({id:`sim-${n}`,name:NM[n],skinColor:15186073,shirtColor:FM[n]},n+1);Hr(),ue("👥 Sala llena: 6/6 jugadores. ¡Preparados!"),zM()}}function HM(n){Mt=n,Bi=!1,ui.visible=!1,Y.position.set(-38,65,0),_e.yaw=0,un=0,Jt=!0,bi=65,C.health=C.maxHealth,ph(),ue("De vuelta en el Lobby del Cielo."),ot()}function Zh(){Mt="town",sa(),Bi=!1,ui.visible=!1;let n=0;for(const e of yt){if(e.practice)continue;const t=Wo[n%Wo.length];e.root.position.set(t.x,0,t.z),n+=1}Y.position.set(0,40,0),un=-2,Jt=!1,bi=40,ot(),ue("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function GM(n=1/0){let e=null,t=n;for(const i of yt){if(!i.alive||C.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-Y.position.x,i.root.position.z-Y.position.z),r=new L(i.root.position.x-Y.position.x,0,i.root.position.z-Y.position.z).normalize(),s=new L(-Math.sin(_e.yaw),0,-Math.cos(_e.yaw));o<t&&(s.dot(r)>.1||o<1.25)&&(e=i,t=o)}return e?{opponent:e,distance:t}:null}function VM(){const n=performance.now(),e=bM(),t=Ki.find(r=>r.id===C.itemId)??Ki[0];if(n<Md)return;Md=n+Math.max(230,e.cooldown+(t.cooldown??0)),_e.rig.play("attack",n),rd(!1);const i=GM(e.reach+t.reach);if(!i||Mt!=="town")return;rd(!0),Vs(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=Xh();Pn("fury")&&(o=Math.round(o*1.5)),Pn("godmode")&&(o*=2),Ji(i.opponent,o,n)?(ue("¡Victoria! +$100"),ot()):(Pn("vampire")&&Gl(Math.round(o*.5)),ue(`Golpe: ${o} de daño`))}function WM(){const n=ir();if(n){jh(n);return}if(C.slot==="explosive"){of(C.explosiveId);return}if(C.slot==="heal"){Qh(C.utilityId);return}VM()}function Gs(n,e){const t=new nh(new on().setFromPoints([n,e]),new ml({color:16769658,transparent:!0,opacity:.9}));je.add(t),tracers.push({line:t,expires:performance.now()+90})}const XM=new Ie({color:14263361,metalness:.9,roughness:.3});function qM(n,e){const t=new te(new wt(.018,.018,.055,8),XM);t.position.copy(n),t.rotation.z=Math.PI/2,je.add(t);const i=new L().crossVectors(e,new L(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new L(0,1.7,0)),spin:new L(Math.random()*14,Math.random()*14,Math.random()*14)})}function jh(n){const e=performance.now();if(e<Za||reloading)return;const t=C.ammo[n.id];if(t.mag<=0){Za=e+320;return}Za=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&Hl(),_e.rig.play("shoot",e),xv(n.id);const i=new ah;i.far=n.range;const o=et.getWorldPosition(new L),r=et.getWorldDirection(new L),s=_e.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new L):o;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const l=_e.rig.weapon?.userData.eject;qM(l?l.getWorldPosition(new L):a.clone(),r);const c=n.pellets??1,u=new Map;for(let d=0;d<c;d+=1){const p=r.clone(),h=n.spread*(uo?.45:1);h&&d>0&&(p.x+=(Math.random()-.5)*h*2,p.y+=(Math.random()-.5)*h*2,p.z+=(Math.random()-.5)*h*2,p.normalize());const _=new Ys(o,p);let g=null,m=n.range;for(const b of yt){if(!b.alive||C.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,_.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(p);R>0&&R<m&&(g=b,m=R)}const f=o.clone().addScaledVector(p,m);if(!g&&Mt==="town"){i.set(o,p);const b=i.intersectObject(Dt,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,f.copy(b.point),Vs(b.point,16765515,6,3.2))}if(Gs(a,f),!g)continue;let y=n.damage*(1+C.rebirths*.2);n.id==="shotgun"&&(y*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(y*=m>=50?1.4:m<=15?.7:1),y=Math.round(y),Pn("fury")&&(y=Math.round(y*1.5)),Pn("godmode")&&(y*=2),u.set(g,(u.get(g)??0)+y)}for(const[d,p]of u){const h=Ji(d,p,e);if(Vs(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),yv(),Pn("vampire")&&Gl(Math.round(p*.5)),h?ue("¡Baja! +$100"):c===1&&ue(`Impacto: ${p} de daño`),Pn("explosive")){const _=new te(new qt(.8,14,10),new Ft({color:16753981,transparent:!0,opacity:.8}));_.position.copy(d.root.position),_.position.y+=1.1,Rs(_,380,2.6);for(const g of yt)!g.alive||g===d||Math.hypot(g.root.position.x-d.root.position.x,g.root.position.z-d.root.position.z)<=3&&Ji(g,25,e)}}ot()}function Hl(){const n=ir();if(!n||reloading)return;const e=C.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,kh=performance.now()+1400,_e.rig.play("reload",performance.now()),vv())}function tl(){C.health=C.maxHealth,zt(),HM("sky")}function Gl(n){C.health=Math.min(C.maxHealth,C.health+n)}function zr(n,e=null){if(!Ln){if(Mv(),$M(),KM(e),Pn("godmode")){ot();return}if(Pn("guard")&&(n*=.2),C.shield>0){const t=Math.min(C.shield,n);C.shield-=t,n-=t}C.health=Math.max(0,C.health-n),C.health<=0&&(Eh({zone:Mt,kills:C.kills}),RM(),Ln=!0,br=performance.now(),Av(),Hi.classList.add("active"),_e.rig.rig&&(_e.rig.rig.visible=!1),ue("💀 ¡Noqueado! Soltando el arma...")),ot()}}function Jh(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(ii.set("player",(ii.get("player")??0)+1),_e.rig.play("celebrate",e),C.kills+=1,C.money+=100,Sh(C.kills),Vr({kills:C.kills,money:C.money}),zt())}function Ji(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&ii.set(i.id,(ii.get(i.id)??0)+1),Jh(n,t,!i),!0)}function Qh(n){const e=Hn[n];if(e){if((C.supplies[n]??0)<=0){ue(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&C.health>=C.maxHealth){ue("Ya tienes la salud completa.");return}C.supplies[n]-=1,zt(),_e.rig.play("heal"),e.shield?(C.shield=Math.min(100,C.shield+e.shield),ue(`${e.name}: escudo ${C.shield}.`)):e.speedBoost?(Ol=performance.now()+e.speedBoost*1e3,ue(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Gl(Math.round(C.maxHealth*e.heal)),ue(`${e.name} usado: ${Math.ceil(C.health)} / ${C.maxHealth} HP.`)),ot()}}function Pn(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function Rs(n,e,t=1){je.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const Ja=new Map;function YM(n,e=1){const t=`${n}|${e}`;return Ja.has(t)||Ja.set(t,new Ft({color:n,transparent:e<1,opacity:e})),Ja.get(t)}function Vs(n,e,t,i){for(let o=0;o<t;o+=1){const r=new te(new at(.06,.06,.06),YM(e));r.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:r,expires:performance.now()+380+Math.random()*280,velocity:new L(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new L(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),je.add(r)}}function ef(n,e,t){Sv();const i=new te(new vl(.6,1,28),new Ft({color:16769704,transparent:!0,opacity:.75,side:dn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),je.add(i);for(let o=0;o<7;o+=1){const r=Math.random()*Math.PI*2,s=new te(new qt(.32+Math.random()*.3,8,6),new Ft({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(r)*.7,e+.6+Math.random()*.8,t+Math.sin(r)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new L(Math.cos(r)*1.6,1.4+Math.random()*1.2,Math.sin(r)*1.6),gravity:.6,fade:.7}),je.add(s)}Vs(new L(n,e+1,t),16753981,14,5)}function $M(){J.damageVignette&&(J.damageVignette.classList.add("active"),clearTimeout(J.damageVignette._hideTimer),J.damageVignette._hideTimer=setTimeout(()=>J.damageVignette.classList.remove("active"),320))}function KM(n){if(!J.damageIndicator||!n)return;const e=n.x-Y.position.x,t=n.z-Y.position.z,i=-Math.sin(_e.yaw),o=-Math.cos(_e.yaw),r=i*e+o*t,s=i*t-o*e;J.damageIndicator.style.transform=`rotate(${Math.atan2(s,r)}rad)`,J.damageIndicator.classList.add("visible"),clearTimeout(J.damageIndicator._hideTimer),J.damageIndicator._hideTimer=setTimeout(()=>J.damageIndicator.classList.remove("visible"),650)}function ZM(){return new L(-Math.sin(_e.yaw),0,-Math.cos(_e.yaw))}function Qa(n,e,t){n.health-=e,n.health<=0&&(Jh(n,t),ue("¡Baja! +$100"))}function tf(){const n=performance.now(),e=C.equippedAbility?bl[C.equippedAbility]:null;if(!e){ue("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){ue("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){ue(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!C.abilities[e.id]){ue("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+ea(C.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,Ci.material.color.set(Sl[e.rarity].color),Ci.visible=!0,jM(e,n),zt(),ot()}function jM(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=ZM().multiplyScalar(7);Y.position.add(i),Y.position.x=Vt.clamp(Y.position.x,-90,90),Y.position.z=Vt.clamp(Y.position.z,-90,90),ue("💨 ¡Embestida!");for(const o of yt)o.alive&&Math.hypot(o.root.position.x-Y.position.x,o.root.position.z-Y.position.z)<=2.4&&Qa(o,25,e);break}case"quake":{const i=new te(new pi(1,.14,10,32),new Ft({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(Y.position.x,.25,Y.position.z),Rs(i,600,8);for(const o of yt){if(!o.alive)continue;const r=o.root.position.x-Y.position.x,s=o.root.position.z-Y.position.z,a=Math.hypot(r,s);a<=8&&(Qa(o,30,e),o.root.position.x+=r/(a||1)*4,o.root.position.z+=s/(a||1)*4)}ue("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new te(new qt(3.2,14,10),new Ft({color:10133928,transparent:!0,opacity:.55}));i.position.set(Y.position.x,1.4,Y.position.z),Rs(i,ea(C.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},ue("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=et.getWorldDirection(new L),o=Y.position.clone().addScaledVector(i,24);o.x=Vt.clamp(o.x,-90,90),o.z=Vt.clamp(o.z,-90,90),o.y=Mt==="town"?Math.max(mi(o.x,o.z),o.y-6):65,Gs(et.getWorldPosition(new L),Y.position.clone().setY(Y.position.y+1.4)),Y.position.copy(o),ue("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=yt.filter(o=>o.alive&&Math.hypot(o.root.position.x-Y.position.x,o.root.position.z-Y.position.z)<=15).sort((o,r)=>Math.hypot(o.root.position.x-Y.position.x,o.root.position.z-Y.position.z)-Math.hypot(r.root.position.x-Y.position.x,r.root.position.z-Y.position.z))[0];i&&(i.stunnedUntil=t,Qa(i,25,e),Gs(Y.position.clone().setY(Y.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),ue("⚡ Relámpago Paralizante.");break}case"decoy":{const i=ra(8308991);i.root.position.copy(Y.position),i.root.position.y=mi(Y.position.x,Y.position.z),je.add(i.root),abilityState.data.decoy=i.root,ue("🪞 Clon Señuelo activo.");break}case"rocket":{un=16,Jt=!1,bi=Math.max(bi,Y.position.y),ue("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new te(new pi(2,.12,10,32),new Ft({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(Y.position.x,.35,Y.position.z),Rs(i,700,3);for(const o of yt){if(!o.alive)continue;const r=Y.position.x-o.root.position.x,s=Y.position.z-o.root.position.z,a=Math.hypot(r,s);a<=15&&(o.root.position.x+=r/(a||1)*Math.max(0,a-3),o.root.position.z+=s/(a||1)*Math.max(0,a-3))}ue("🧲 ¡Vórtice de Atracción!");break}case"guard":ue("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":ue("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":ue("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":ue("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":ue("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":ue("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":ue("👑 Modo Dios del Ring: invencible + doble daño.");break}}function JM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&je.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},Ci.visible=!1,ot())}function nf(n=performance.now()){if(!J.ability)return;const e=C.equippedAbility?bl[C.equippedAbility]:null;if(!e||!(C.abilities[e.id]>0)){J.ability.textContent="⚡ [F] —",J.ability.style.color="";return}const t=Sl[e.rarity];Pn(e.id,n)?(J.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,J.ability.style.color=t.color):n<abilityState.readyAt?(J.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,J.ability.style.color="#94a3b8"):(J.ability.textContent="⚡ [F] ✅",J.ability.style.color=t.color)}let $o=null;const Cs=[],Ps=[];function of(n){const e=Hn[n];if(e){if(n==="c4"&&$o){_e.rig.play("detonate"),rf(performance.now());return}if((C.supplies[n]??0)<=0){ue(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}C.supplies[n]-=1,zt(),ot(),n==="bomb"?ey(e):QM(e)}}function QM(n){_e.rig.play("throw");const e=_e.yaw,t=Y.position.x-Math.sin(e)*.9,i=Y.position.z-Math.cos(e)*.9,o=Mt==="town"?mi(t,i):65,r=n.createMesh();r.position.set(t,Y.position.y+1.45,i),je.add(r),bombs.push({mesh:r,itemId:n.id,velocity:new L(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?ue("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?ue("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):ue("📡 C4 lanzada: detona con Q o [4].")}function ey(n){_e.rig.play("throw");const e=_e.yaw,t=Y.position.x-Math.sin(e)*1.1,i=Y.position.z-Math.cos(e)*1.1,o=Mt==="town"?mi(t,i):65,r=n.createMesh();r.position.set(t,Y.position.y+1.45,i),je.add(r);const s=new te(new $s(n.blastRadius,36),new Ft({color:16723245,transparent:!0,opacity:.3,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,o+.04,i),je.add(s),bombs.push({mesh:r,itemId:n.id,velocity:new L(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),ue("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function rf(n){if(!$o)return;const e=$o;$o=null,sf(e,n)}function ty(n,e,t,i,o){const r=new he;r.position.set(n,t+.05,e);const s=new te(new $s(i.burnRadius,30),new Ft({color:16743213,transparent:!0,opacity:.35,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,r.add(s);for(let a=0;a<7;a+=1){const l=new te(new Ks(.22+Math.random()*.14,.8+Math.random()*.7,8),new Ft({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),c=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;l.position.set(Math.cos(c)*u,.4,Math.sin(c)*u),r.add(l)}je.add(r),Cs.push({mesh:r,until:o+i.burnTime*1e3,nextTick:0,config:i})}function ny(n,e){for(let t=Cs.length-1;t>=0;t-=1){const i=Cs[t];if(e>=i.until){je.remove(i.mesh),i.mesh.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()}),Cs.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let r=1;r<i.mesh.children.length;r+=1)i.mesh.children[r].scale.y=.8+.35*Math.sin(e/90+r*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const o=i.mesh.position;Mt==="town"&&Math.hypot(Y.position.x-o.x,Y.position.z-o.z)<=i.config.burnRadius&&Math.abs(Y.position.y-o.y)<2.2&&zr(i.config.burnDamage,o);for(const r of yt)r.alive&&(C.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<=i.config.burnRadius&&Ji(r,i.config.burnDamage,e))}}function sf(n,e){const t=Hn[n.itemId]??Hn.bomb,i=(n.zoneMesh??n.mesh).position,o=new te(new qt(1.1,20,14),new Ft({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),je.add(o),n.flash=o,ef(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of yt)!s.alive||C.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Ji(s,t.blastDamage,e);Math.hypot(Y.position.x-i.x,Y.position.z-i.z)<=t.blastRadius&&zr(t.blastDamage,i),zt(),ot(),ue(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function iy(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(je.remove(i.flash,i.mesh),i.zoneMesh&&je.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){ty(i.mesh.position.x,i.mesh.position.z,i.ground,Hn.molotov,e),je.remove(i.mesh),bombs.splice(t,1),ue("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,$o=i,ue("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&e>=i.fuseEnd&&sf(i,e)}}function Vl(){const n=performance.now();if(Mt==="sky"){for(const e of Ll)if(Math.hypot(Y.position.x-e.x,Y.position.z-e.z)<2.9){en===e.shop?kl():Bl(e.shop);return}}if(Mt==="sky"&&Math.hypot(Y.position.x+32,Y.position.z-6)<2.2&&n-yd>1800){yd=n,C.strength+=1,C.maxHealth+=5,C.health=Math.min(C.maxHealth,C.health+15),zt(),ot(),ue(`Entrenamiento: Fuerza ${C.strength} · Salud máxima ${C.maxHealth}`);return}if(Mt==="sky"&&Math.hypot(Y.position.x-8.4,Y.position.z)<3){wn||So?Zh():ue("⏳ La compuerta abre al iniciar la partida (pulsa 👥 Simular 6 Jugadores).");return}if(Mt==="town"){const e=oy();if(e){const t=Js.find(i=>i.id===e.userData.weaponId);t&&C.ownedWeapons.includes(t.id)?(C.weaponId=t.id,C.slot="melee",zt(),Yo(),ot(),ue(`${t.name} recogido.`)):t&&ue(`Arma disponible en la armería: $${t.price}.`)}}}function oy(){let n=null,e=2.1;for(const t of Dt.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-Y.position.x,t.position.z-Y.position.z);i<e&&(n=t,e=i)}return n}function Pi(n,e){n==="attack"&&(tr=e,e&&WM()),n==="aim"&&(Xr=e),n==="reload"&&e&&Hl(),n==="jump"&&e&&Jt&&(wi=!1,un=7.5,Jt=!1),n==="interact"&&e&&Vl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),$h()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Hs(SLOTS[(SLOTS.indexOf(C.slot)+1)%SLOTS.length]),n==="ability"&&e&&tf()}const Ld={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Vl(),n.code==="KeyC"&&!n.repeat&&!en&&!hi&&$h(),n.code==="KeyT"&&!n.repeat&&!en&&_e.rig.weapon&&_e.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!en&&(_e.rig.play("celebrate",performance.now()),Hr()),n.code==="KeyR"&&Hl(),n.code==="KeyQ"&&!n.repeat&&!en&&Pi("attack",!0),n.code==="KeyF"&&!n.repeat&&!en&&!hi&&tf(),n.code==="KeyH"&&!n.repeat&&!en&&!hi&&pM(),Td[n.code]&&(n.preventDefault(),Qc(Td[n.code])),n.code==="Escape"&&(en?kl():Ah()&&Rh()&&document.pointerLockElement&&document.exitPointerLock()),Ld[n.code]&&Hs(Ld[n.code]),n.code==="Space"&&!n.repeat&&(wi=!1,Pi("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Pi("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),Xr=!1,tr=!1});let af=!1;function cf(){return(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}function Wl(){document.body.classList.toggle("touch-ui",af||cf()&&window.innerWidth<=900)}window.addEventListener("touchstart",()=>{cf()&&(af=!0,Wl())},{passive:!0,capture:!0});window.addEventListener("resize",Wl);Wl();_n.addEventListener("contextmenu",n=>n.preventDefault());_n.addEventListener("mousedown",()=>{if(window.focus(),!(en||hi||Ln)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});_n.addEventListener("mousedown",n=>{n.button===0&&Pi("attack",!0),n.button===2&&Pi("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Pi("attack",!1),n.button===2&&Pi("aim",!1)});const Or=document.querySelector("#move-pad"),lf=document.querySelector("#joy-knob");let Br=null;function Ms(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function uf(n){const e=Or.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,o=n.clientX-t,r=n.clientY-i,s=e.width/2,a=Math.hypot(o,r),l=Math.min(a,s),c=a>0?o/a:0,u=a>0?r/a:0;lf.style.transform=`translate(${c*l*.6}px, ${u*l*.6}px)`;const d=s*.22;Ms("forward",u<-d),Ms("back",u>d),Ms("left",c<-d),Ms("right",c>d)}Or.addEventListener("pointerdown",n=>{n.preventDefault(),Br=n.pointerId,Or.setPointerCapture(Br),uf(n)});Or.addEventListener("pointermove",n=>{Br===n.pointerId&&uf(n)});for(const n of["pointerup","pointercancel"])Or.addEventListener(n,e=>{if(Br===e.pointerId){Br=null,lf.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Pi(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Pi(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?Qh(C.utilityId):of(C.explosiveId)});let Ws=null;_n.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Ws=n.pointerId,Vo={x:n.clientX,y:n.clientY},_n.setPointerCapture(n.pointerId))});_n.addEventListener("pointermove",n=>{n.pointerId!==Ws||!Vo||(_e.lookBy(n.clientX-Vo.x,n.clientY-Vo.y),Vo={x:n.clientX,y:n.clientY})});_n.addEventListener("pointerup",n=>{n.pointerId===Ws&&(Ws=null,Vo=null)});J.training.addEventListener("click",Vl);J.portal.addEventListener("click",()=>{Mt==="sky"&&(wn||So)&&!Ln&&Zh()});J.shopClose.addEventListener("click",kl);J.shopLinkAmmo?.addEventListener("click",()=>Bl("ammo"));J.shopLinkAbilities?.addEventListener("click",()=>Bl("abilities"));J.dev.hidden=!Rl();J.dev.addEventListener("click",()=>{wn||(di=3,ot(),Kh())});J.rebirth.addEventListener("click",()=>{if(C.money<1500){ue("Necesitas $1500 para renacer.");return}C.money-=1500,C.rebirths+=1,C.maxHealth+=25,C.health=C.maxHealth,Vr({wins:C.rebirths,money:C.money}),zt(),ot(),ue("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});wl(()=>{di=Math.min(16,di+1),di>=3?Kh():ot()});Tl(()=>{di=Math.max(1,di-1),ot()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||(keys.clear(),tr=!1,Xr=!1)});Ph(({open:n})=>{if(n)keys.clear(),touchKeys.clear(),tr=!1,Xr=!1,document.pointerLockElement&&document.exitPointerLock(),wh();else if(bh(),!("ontouchstart"in window)&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}});Lh(()=>{tl(),ue("🔄 Personaje reiniciado: de vuelta al Lobby.")});Dh(n=>{_e.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(Al?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Fr(e.outfit)});const Ko=new Map;async function nl(n,e){if(!n?.id||Ko.has(n.id)||n.id===ti.id)return;const t=Oh({skinColor:n.skinColor,shirtColor:n.shirtColor,sleeveColor:n.sleeveColor,gloveColor:n.gloveColor,pantsColor:n.pantsColor,armScale:n.armScale}),i=ra(t.shirt,t.skin,t),o=e%12*(Math.PI/6);i.root.position.set(-38+Math.sin(o)*4.5,65,Math.cos(o)*4.5),i.root.rotation.y=o+Math.PI,je.add(i.root);let r=i;try{const s=await Cl(n.outfit);s?.isObject3D&&(s.position.copy(i.root.position),s.rotation.copy(i.root.rotation),je.add(s),i.root.visible=!1,r={root:s,avatar:i})}catch{}Ko.set(n.id,r)}try{wl(n=>{const e=Al?.()??[],t=e.find(i=>i.id===n?.id);if(t?.outfit&&Fr(t.outfit),t)nl(t,Ko.size+1);else for(const[i,o]of e.entries())nl(o,i+1)}),Tl(n=>{const e=typeof n=="object"?n?.id:n,t=e?Ko.get(e):null;t&&(je.remove(t.root??t.avatar?.root??t),Ko.delete(e)),Xl.delete(e)})}catch(n){console.warn("[Boxity] room listeners",n)}const Xl=new Map;try{Uh?.(n=>{const e=n?.id;if(!e||e===ti.id)return;const t=n.position??{};Xl.set(e,{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(n.yaw)||0,crouch:!!n.crouch})})}catch(n){console.warn("[Boxity] onPlayerState",n)}function ry(n){const e=Math.min(1,n*8);for(const[t,i]of Ko){const o=i.root??i.avatar?.root??i,r=Xl.get(t);if(!o||!r)continue;o.position.lerp(new L(r.x,r.y,r.z),e);let s=r.yaw-o.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),o.rotation.y+=s*e;const a=r.crouch?.7:1;o.scale.y+=(a-o.scale.y)*e}}function sy(n={}){n.volume!==void 0&&_v(n.volume);const e=n.music??n.musicVolume;e!==void 0&&mv(e);const t=String(n.quality??"").toLowerCase();t==="low"?(Sn.setPixelRatio(1),Sn.shadowMap.enabled=!1):t==="medium"?(Sn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),Sn.shadowMap.enabled=!0):t==="high"&&(Sn.setPixelRatio(Math.min(window.devicePixelRatio,2)),Sn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(_e.sensitivity=Number(n.sensitivity)||1)}try{Ih(sy)}catch(n){console.warn("[Boxity] onSettings",n)}function ay(){if(window.focus(),!(en||hi||Ln)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==_n)try{_n.requestPointerLock()?.catch?.(()=>{})}catch{}}window.focus();ay();function df(){const n=window.innerWidth,e=window.innerHeight;Sn.setSize(n,e,!1),et.aspect=n/e,et.updateProjectionMatrix()}window.addEventListener("resize",df);df();Yo();ot();const cy=new a0,hf=[];for(const n of bn){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;hf.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+o},{x:e,z:t-o})}function Dd(n,e,t=24){let i=null,o=1/0;for(const r of hf){const s=Math.hypot(r.x-n.x,r.z-n.z);if(s>t)continue;const a=Math.hypot(r.x-e.x,r.z-e.z);if(a<5.5)continue;const l=s-Math.min(a,28)*.55;l<o&&(o=l,i=r)}return i}function wr(n,e,t,i,o,r){const s=n.root.position;let a=e-s.x,l=t-s.z;const c=Math.hypot(a,l)||1,u=s.x,d=s.z;r<n.detourUntil?(a=n.detourX,l=n.detourZ):(a/=c,l/=c),s.x+=a*i*o,s.z+=l*i*o,s.x=Vt.clamp(s.x,-45,45),s.z=Vt.clamp(s.z,-45,45),Os(s);const p=Math.hypot(s.x-u,s.z-d);if(i*o>.001&&p<i*o*.25&&r>=n.detourUntil){const h=n.strafePhase>Math.PI?1:-1,_=(e-s.x)/c,g=(t-s.z)/c;n.detourX=-g*h,n.detourZ=_*h,n.detourUntil=r+850}return s.y=mi(s.x,s.z),c}function ly(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const r=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=r?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const l=1.12-(1-o)*.34-s*.12;n.weaponMesh.position.y+=(l-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function uy(n,e){let t=null,i=1/0;if(!Pn("ghost",e)&&!(C.gameMode==="teams"&&n.team==="red")){const o=Math.hypot(Y.position.x-n.root.position.x,Y.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!0,x:Y.position.x,y:Y.position.y,z:Y.position.z})}for(const o of yt){if(o===n||!o.alive||C.gameMode==="teams"&&o.team===n.team)continue;const r=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function Id(n,e,t,i,o){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const r=tn[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,l=Math.hypot(s,a)||1,c=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Vt.clamp(n.root.position.x+s/l*c*o*2.3,-45,45),n.root.position.z=Vt.clamp(n.root.position.z+a/l*c*o*2.3,-45,45),Os(n.root.position),n.root.position.y=mi(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,r?.fireRate??400),n.lastShotAt=i,Gs(n.root.position.clone().setY(n.root.position.y+1.3),new L(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||zr(n.damage,n.root.position):Ji(e.bot,n.damage,i,n))}else t>1.75?wr(n,e.x,e.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(r?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||zr(n.damage,n.root.position):Ji(e.bot,n.damage,i,n))}function dy(n,e,t){const i=n.root.position.x,o=n.root.position.z,r=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-o),a=new te(new qt(.16,10,8),Gn(4018752));a.position.set(i,r,o),je.add(a),Ps.push({mesh:a,startX:i,startY:r,startZ:o,endX:Vt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Vt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function hy(n,e){for(let t=Ps.length-1;t>=0;t-=1){const i=Ps[t],o=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const r=mi(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-r),i.mesh.rotation.x+=n*9,o<1)continue;je.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Ps.splice(t,1),ef(i.endX,r,i.endZ);const s=3.4,a=45;for(const c of yt)!c.alive||c===i.thrower||C.gameMode==="teams"&&c.team===i.team||Math.hypot(c.root.position.x-i.endX,c.root.position.z-i.endZ)<=s&&Ji(c,a,e,i.thrower);!(C.gameMode==="teams"&&i.team==="red")&&Math.hypot(Y.position.x-i.endX,Y.position.z-i.endZ)<=s&&zr(a,new L(i.endX,r,i.endZ))}}function fy(n,e){if(Mt!=="town"||!wn&&!So)return;const t=abilityState.data.smokePos;for(const i of yt){i.bar.group.lookAt(et.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=tn[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(ly(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const r=uy(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&wr(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),r&&(i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=tn[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)wr(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(r){const h=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z),_=tn[i.weaponId]?.range??40;h<=_&&Id(i,r,h,e,n)}}continue}if(!r)continue;const s=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const p=Dd(i.root.position,{x:r.x,z:r.z});if(p&&Math.hypot(p.x-i.root.position.x,p.z-i.root.position.z)>1.4){wr(i,p.x,p.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,UM(i,IM(i,a),e);continue}const l=e-(i.lastHitAt??0)<2200,c=i.ranged&&i.magLeft<=0;if((l||c)&&e>=i.reloadUntil){const p=Dd(i.root.position,{x:r.x,z:r.z});if(p){i.coverSpot=p,c?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(c){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,dy(i,r,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(tn[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Pn("frost",e)&&s<=6&&(d*=.3),s>u?(wr(i,r.x,r.z,d,n,e),i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z)):Id(i,r,s,e,n)}}function py(){const n=Math.min(cy.getDelta(),.05),e=performance.now();if(Ln){if(!br||e-br>3e3){Ln=!1,et.rotation.z=0,Hi.classList.remove("active"),Hi.style.opacity="0",_e.rig.rig&&(_e.rig.rig.visible=!0),tl();return}const w=Math.min(1,(e-br)/1100),T=w*w*(3-2*w);et.rotation.z=T*.5,et.position.y=Math.max(.42,et.position.y-n*1.15),Hi.style.opacity=String(Math.min(1,w*1.35)),Sn.render(je,et),e-br>=1800&&(Ln=!1,et.rotation.z=0,Hi.classList.remove("active"),Hi.style.opacity="0",_e.rig.rig&&(_e.rig.rig.visible=!0),tl());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),r=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(r)-Number(o),l=ir();uo=(Xr||keys.has("KeyE"))&&!!l&&Mt==="town"&&!en;const c=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!uo,u=5.5*(c?1.45:1)*(e<Ol?1.35:1)*(Pn("godmode",e)?1.25:1)*(wi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(c?4:0)+(_e.rig.smoothKick??0)*9-(uo?3:0)));J.crosshair&&J.crosshair.style.setProperty("--gap",`${d}px`);const p=Math.hypot(s,a)||1,h=_e.yaw,_=(-Math.sin(h)*s+Math.cos(h)*a)/p,g=(-Math.cos(h)*s-Math.sin(h)*a)/p;e-Jc<160&&Wv(mov,e,{grounded:Jt,sprinting:c})&&(mov.slideDir=_||g?{x:_,z:g}:{x:-Math.sin(h),z:-Math.cos(h)},bv(),Jc=0,_e.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?(Y.position.x+=mov.slideDir.x*ud*n,Y.position.z+=mov.slideDir.z*ud*n):(Y.position.x+=_*u*n,Y.position.z+=g*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&Xv(mov,e)){const w=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(h)*s+Math.cos(h)*a)/w,z:(-Math.cos(h)*s-Math.sin(h)*a)/w}:{x:-Math.sin(h),z:-Math.cos(h)},wv(),_e.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&(Y.position.x+=mov.dashDir.x*dd*n,Y.position.z+=mov.dashDir.z*dd*n);const f=m?.95:wi?1.05:1.62;if(Math.abs(et.position.y-f)>.01&&(et.position.y+=(f-et.position.y)*Math.min(1,n*9)),Mt==="town"){Y.position.x=Vt.clamp(Y.position.x,-90,90),Y.position.z=Vt.clamp(Y.position.z,-90,90),Os(Y.position);const w=mi(Y.position.x,Y.position.z);Bi=(keys.has("KeyE")||touchKeys.has("parachute"))&&!Jt&&un<0&&Y.position.y>w+.5,ui.visible=Bi,Bi&&(ui.rotation.z=Math.sin(e/260)*.07),Y.position.y>w||un>0?(Bi||(bi=Math.max(bi,Y.position.y)),un=Bi?-4.5:un-18*n,Y.position.y+=un*n,Jt=!1,Y.position.y<=w&&(Y.position.y=w,un=0,Jt=!0,ui.visible=!1,bi=w,Bi&&ue("🪂 Aterrizaje suave y seguro: 0 de daño."))):(Y.position.y=w,un=0,Jt=!0,bi=w)}else{Y.position.x=Vt.clamp(Y.position.x,-57.2,8.4);const w=Y.position.x>-8.5?8.4:12.4;Y.position.z=Vt.clamp(Y.position.z,-w,w),Os(Y.position);const T=65;Y.position.y>T||un>0?(un-=18*n,Y.position.y+=un*n,Y.position.y<=T?(Y.position.y=T,un=0,Jt=!0):Jt=!1):(Y.position.y=T,Jt=!0)}Mt==="sky"&&(wn||So)&&Math.hypot(Y.position.x-8.4,Y.position.z)<3&&e-Sd>4500&&(Sd=e,ue("🟡 [E] Saltar al Pueblo")),Jt&&!vd&&_e.rig.play("land",e),vd=Jt,_e.setAim(uo),_e.setScope(uo&&l?.id==="sniper");const y=_e.getSway();_e.rig.swayX=y.x,_e.rig.swayY=y.y,_e.updateView(n,c),_e.rig.ads+=((uo?1:0)-_e.rig.ads)*Math.min(1,n*10),_e.rig.bob=c?1:0;const b=Math.min(1,Math.hypot(s,a)),v=Jt&&b>0?c?1.6:1:0;_e.rig.move+=(v-_e.rig.move)*Math.min(1,n*9),_e.rig.crouch=(_e.rig.crouch??0)+((wi?1:0)-(_e.rig.crouch??0))*Math.min(1,n*8),_e.rig.air=(_e.rig.air??0)+((Jt?0:1)-(_e.rig.air??0))*Math.min(1,n*6),_e.rig.update(e),Mt==="sky"&&ph(),ia.rotation.y+=n*26,oa.rotation.x+=n*44,ni.main.rotation.y+=n*26,ni.tail.rotation.x+=n*44,fy(n,e),hy(n,e),iy(n,e),ny(n,e),OM(e),AM(e),JM(e),xM(n,e),MM(e),yM(e),SM(e),nf(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),Ci.visible&&(Ci.rotation.z+=n*1.5);const R=ir();if(tr&&R?.auto&&jh(R),reloading&&e>=kh){reloading=!1,_e.rig.play("idle",e);const w=R;if(w?.type==="gun"){const T=C.ammo[w.id],I=Math.min(w.mag-T.mag,T.reserve);T.mag+=I,T.reserve-=I,zt()}}for(let w=activeFlashes.length-1;w>=0;w-=1){const T=activeFlashes[w];e>=T.until&&(T.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const T=tracers[w];e>=T.expires?(je.remove(T.line),T.line.geometry.dispose(),T.line.material.dispose(),tracers.splice(w,1)):T.line.material.opacity=Math.max(0,(T.expires-e)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const T=visualEffects[w];e>=T.expires?(je.remove(T.mesh),T.mesh.geometry.dispose(),T.sharedMaterial||T.mesh.material.dispose(),visualEffects.splice(w,1)):(T.growScale>1&&T.mesh.scale.addScalar((T.growScale-1)*n*4),T.fade&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*T.fade)),T.velocity&&(T.velocity.y-=(T.gravity??9)*n,T.mesh.position.addScaledVector(T.velocity,n),T.mesh.rotation.x+=T.spin.x*n,T.mesh.rotation.y+=T.spin.y*n,T.mesh.rotation.z+=T.spin.z*n),T.mesh.material.transparent&&(T.mesh.material.opacity=Math.max(0,T.mesh.material.opacity-n*1.4)))}ry(n),e-bd>100&&(vh({id:ti?.id,position:{x:Y.position.x,y:Y.position.y,z:Y.position.z},health:C.health,zone:Mt,yaw:_e.yaw,crouch:wi,shooting:tr,weaponId:C.weaponId}),bd=e),Sn.render(je,et)}function my(){et.parent!==Y&&(Y.add(et),et.position.set(0,1.62,0),et.rotation.set(0,0,0,"YXZ")),(et.position.x!==0||et.position.z!==0)&&(et.position.x=0,et.position.z=0),(et.position.y<.3||et.position.y>2.2)&&(et.position.y=1.62),et.rotation.z!==0&&!Ln&&(et.rotation.z=0),Number.isFinite(et.position.x+et.position.y+et.position.z)||(et.position.set(0,1.62,0),et.rotation.set(0,0,0,"YXZ")),_e.rig?.rig&&!_e.rig.rig.visible&&(_e.rig.rig.visible=!0)}function ff(){requestAnimationFrame(ff),my();try{py()}catch(n){console.warn("[LuchaLibre] frame error",n);try{Sn.render(je,et)}catch{}}}ff();
