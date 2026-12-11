(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=e(o);fetch(o.href,r)}})();const Zc="180",xf=0,jl=1,vf=2,zd=1,Bd=2,xi=3,$i=0,wn=1,dn=2,Gi=0,$o=1,Jl=2,Ql=3,tu=4,Mf=5,fo=100,yf=101,Sf=102,Ef=103,bf=104,wf=200,Tf=201,Af=202,Rf=203,Za=204,ja=205,Cf=206,Pf=207,Lf=208,Df=209,If=210,Uf=211,Nf=212,Ff=213,Of=214,Ja=0,Qa=1,tc=2,Jo=3,ec=4,nc=5,ic=6,oc=7,kd=0,zf=1,Bf=2,Vi=0,kf=1,Hf=2,Gf=3,Vf=4,Wf=5,qf=6,Xf=7,Hd=300,Qo=301,tr=302,rc=303,sc=304,Vs=306,ac=1e3,go=1001,cc=1002,$n=1003,Yf=1004,Xr=1005,oi=1006,ra=1007,_o=1008,ci=1009,Gd=1010,Vd=1011,Lr=1012,jc=1013,xo=1014,yi=1015,kr=1016,Jc=1017,Qc=1018,Dr=1020,Wd=35902,qd=35899,Xd=1021,Yd=1022,Xn=1023,Ir=1026,Ur=1027,$d=1028,tl=1029,Kd=1030,el=1031,nl=1033,vs=33776,Ms=33777,ys=33778,Ss=33779,lc=35840,uc=35841,dc=35842,hc=35843,fc=36196,pc=37492,mc=37496,gc=37808,_c=37809,xc=37810,vc=37811,Mc=37812,yc=37813,Sc=37814,Ec=37815,bc=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Lc=36494,Dc=36495,Ic=36283,Uc=36284,Nc=36285,Fc=36286,$f=3200,Kf=3201,Zd=0,Zf=1,Bi="",En="srgb",er="srgb-linear",Ps="linear",ye="srgb",To=7680,eu=519,jf=512,Jf=513,Qf=514,jd=515,t0=516,e0=517,n0=518,i0=519,nu=35044,iu="300 es",ri=2e3,Ls=2001;class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const o=i[t];if(o!==void 0){const r=o.indexOf(e);r!==-1&&o.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ou=1234567;const wr=Math.PI/180,Nr=180/Math.PI;function rr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function il(n,t){return(n%t+t)%t}function o0(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function r0(n,t,e){return n!==t?(e-n)/(t-n):0}function Tr(n,t,e){return(1-e)*n+e*t}function s0(n,t,e,i){return Tr(n,t,1-Math.exp(-e*i))}function a0(n,t=1){return t-Math.abs(il(n,t*2)-t)}function c0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function l0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function u0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function d0(n,t){return n+Math.random()*(t-n)}function h0(n){return n*(.5-Math.random())}function f0(n){n!==void 0&&(ou=n);let t=ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p0(n){return n*wr}function m0(n){return n*Nr}function g0(n){return(n&n-1)===0&&n!==0}function _0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function v0(n,t,e,i,o){const r=Math.cos,s=Math.sin,a=r(e/2),c=s(e/2),l=r((t+i)/2),u=s((t+i)/2),d=r((t-i)/2),h=s((t-i)/2),p=r((i-t)/2),g=s((i-t)/2);switch(o){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ke={DEG2RAD:wr,RAD2DEG:Nr,generateUUID:rr,clamp:se,euclideanModulo:il,mapLinear:o0,inverseLerp:r0,lerp:Tr,damp:s0,pingpong:a0,smoothstep:c0,smootherstep:l0,randInt:u0,randFloat:d0,randFloatSpread:h0,seededRandom:f0,degToRad:p0,radToDeg:m0,isPowerOfTwo:g0,ceilPowerOfTwo:_0,floorPowerOfTwo:x0,setQuaternionFromProperEuler:v0,normalize:fn,denormalize:Vo};class ie{constructor(t=0,e=0){ie.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*o+t.x,this.y=r*o+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sr{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,r,s,a){let c=i[o+0],l=i[o+1],u=i[o+2],d=i[o+3];const h=r[s+0],p=r[s+1],g=r[s+2],_=r[s+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==h||l!==p||u!==g){let m=1-a;const f=c*h+l*p+u*g+d*_,E=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,f*E);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*E;if(c=c*m+h*v,l=l*m+p*v,u=u*m+g*v,d=d*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,o,r,s){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],d=r[s],h=r[s+1],p=r[s+2],g=r[s+3];return t[e]=a*g+u*d+c*p-l*h,t[e+1]=c*g+u*h+l*d-a*p,t[e+2]=l*g+u*p+a*h-c*d,t[e+3]=u*g-a*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,r=t._z,s=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),d=a(r/2),h=c(i/2),p=c(o/2),g=c(r/2);switch(s){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],r=e[8],s=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(s-o)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(o+s)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(r-l)/p,this._x=(o+s)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(s-o)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,r=t._z,s=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+s*a+o*l-r*c,this._y=o*u+s*c+r*a-i*l,this._z=r*u+s*l+i*c-o*a,this._w=s*u-i*a-o*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*t._w+i*t._x+o*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*s+e*this._w,this._x=p*i+e*this._x,this._y=p*o+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=s*d+this._w*h,this._x=i*d+this._x*h,this._y=o*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*o,this.y=r[1]*e+r[4]*i+r[7]*o,this.z=r[2]*e+r[5]*i+r[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,r=t.elements,s=1/(r[3]*e+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*e+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*e+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,r=t.x,s=t.y,a=t.z,c=t.w,l=2*(s*o-a*i),u=2*(a*e-r*o),d=2*(r*i-s*e);return this.x=e+c*l+s*d-a*u,this.y=i+c*u+a*l-r*d,this.z=o+c*d+r*u-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*o,this.y=r[1]*e+r[5]*i+r[9]*o,this.z=r[2]*e+r[6]*i+r[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,r=t.z,s=e.x,a=e.y,c=e.z;return this.x=o*c-r*a,this.y=r*s-i*c,this.z=i*a-o*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new D,ru=new sr;class Jt{constructor(t,e,i,o,r,s,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,r,s,a,c,l)}set(t,e,i,o,r,s,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,r=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],_=o[0],m=o[3],f=o[6],E=o[1],b=o[4],v=o[7],R=o[2],w=o[5],A=o[8];return r[0]=s*_+a*E+c*R,r[3]=s*m+a*b+c*w,r[6]=s*f+a*v+c*A,r[1]=l*_+u*E+d*R,r[4]=l*m+u*b+d*w,r[7]=l*f+u*v+d*A,r[2]=h*_+p*E+g*R,r[5]=h*m+p*b+g*w,r[8]=h*f+p*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*s*u-e*a*l-i*r*u+i*a*c+o*r*l-o*s*c}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*s-a*l,h=a*c-u*r,p=l*r-s*c,g=e*d+i*h+o*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(o*l-u*i)*_,t[2]=(a*i-o*s)*_,t[3]=h*_,t[4]=(u*e-o*c)*_,t[5]=(o*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(s*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,r,s,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*s+l*a)+s+t,-o*l,o*c,-o*(-l*s+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(aa.makeScale(t,e)),this}rotate(t){return this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const aa=new Jt;function Jd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function M0(){const n=Ds("canvas");return n.style.display="block",n}const su={};function Fr(n){n in su||(su[n]=!0,console.warn(n))}function y0(n,t,e){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const au=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){const n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===ye&&(o.r=Ei(o.r),o.g=Ei(o.g),o.b=Ei(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ye&&(o.r=Ko(o.r),o.g=Ko(o.g),o.b=Ko(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Bi?Ps:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:t,whitePoint:i,transfer:Ps,toXYZ:au,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:au,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}const ge=S0();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ao;class E0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ao===void 0&&(Ao=Ds("canvas")),Ao.width=t.width,Ao.height=t.height;const o=Ao.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),i=Ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Ei(r[s]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let b0=0;class ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(ca(o[s].image)):r.push(ca(o[s]))}else r=ca(o);i.url=r}return e||(t.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?E0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let w0=0;const la=new D;class _n extends or{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,i=go,o=go,r=oi,s=_o,a=Xn,c=ci,l=_n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=rr(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ac:t.x=t.x-Math.floor(t.x);break;case go:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ac:t.y=t.y-Math.floor(t.y);break;case go:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Hd;_n.DEFAULT_ANISOTROPY=1;class Ve{constructor(t=0,e=0,i=0,o=1){Ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*e+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*e+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*e+s[7]*i+s[11]*o+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,r;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,v=(p+1)/2,R=(f+1)/2,w=(u+h)/4,A=(d+_)/4,I=(g+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(b),o=w/i,r=A/i):v>R?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=w/o,r=I/o):R<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(R),i=A/r,o=I/r),this.set(i,o,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(h-u)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T0 extends or{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const o={width:t,height:e,depth:i.depth},r=new _n(o);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new ol(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vo extends T0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Qd extends _n{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=$n,this.minFilter=$n,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class A0 extends _n{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=$n,this.minFilter=$n,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,Hn):Hn.fromBufferAttribute(r,s),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yr.copy(i.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}const o=t.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),$r.subVectors(this.max,pr),Ro.subVectors(t.a,pr),Co.subVectors(t.b,pr),Po.subVectors(t.c,pr),Ci.subVectors(Co,Ro),Pi.subVectors(Po,Co),io.subVectors(Ro,Po);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-io.z,io.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,io.z,0,-io.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-io.y,io.x,0];return!ua(e,Ro,Co,Po,$r)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,Ro,Co,Po,$r))?!1:(Kr.crossVectors(Ci,Pi),e=[Kr.x,Kr.y,Kr.z],ua(e,Ro,Co,Po,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fi=[new D,new D,new D,new D,new D,new D,new D,new D],Hn=new D,Yr=new Hr,Ro=new D,Co=new D,Po=new D,Ci=new D,Pi=new D,io=new D,pr=new D,$r=new D,Kr=new D,oo=new D;function ua(n,t,e,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){oo.fromArray(n,r);const a=o.x*Math.abs(oo.x)+o.y*Math.abs(oo.y)+o.z*Math.abs(oo.z),c=t.dot(oo),l=e.dot(oo),u=i.dot(oo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const R0=new Hr,mr=new D,da=new D;class Ws{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):R0.setFromPoints(t).getCenter(i);let o=0;for(let r=0,s=t.length;r<s;r++)o=Math.max(o,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(mr,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(da)),this.expandByPoint(mr.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pi=new D,ha=new D,Zr=new D,Li=new D,fa=new D,jr=new D,pa=new D;class qs{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){ha.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(ha);const r=t.distanceTo(e)*.5,s=-this.direction.dot(Zr),a=Li.dot(this.direction),c=-Li.dot(Zr),l=Li.lengthSq(),u=Math.abs(1-s*s);let d,h,p,g;if(u>0)if(d=s*c-a,h=s*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,p=d*(d+s*h+2*a)+h*(s*d+h+2*c)+l}else h=r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-s*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(s*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=s>0?-r:r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(ha).addScaledVector(Zr,h),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const i=pi.dot(this.direction),o=pi.dot(pi)-i*i,r=t.radius*t.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,r,s,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,o=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,o=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,s=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,s=(t.min.y-h.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,o,r){fa.subVectors(e,t),jr.subVectors(i,t),pa.crossVectors(fa,jr);let s=this.direction.dot(pa),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Li.subVectors(this.origin,t);const c=a*this.direction.dot(jr.crossVectors(Li,jr));if(c<0)return null;const l=a*this.direction.dot(fa.cross(Li));if(l<0||c+l>s)return null;const u=-a*Li.dot(pa);return u<0?null:this.at(u/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(t,e,i,o,r,s,a,c,l,u,d,h,p,g,_,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,r,s,a,c,l,u,d,h,p,g,_,m)}set(t,e,i,o,r,s,a,c,l,u,d,h,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=o,f[1]=r,f[5]=s,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),s=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,r=t.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=s*u,p=s*d,g=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+p*l,e[10]=s*c}else if(t.order==="YXZ"){const h=c*u,p=c*d,g=l*u,_=l*d;e[0]=h+_*a,e[4]=g*a-p,e[8]=s*l,e[1]=s*d,e[5]=s*u,e[9]=-a,e[2]=p*a-g,e[6]=_+h*a,e[10]=s*c}else if(t.order==="ZXY"){const h=c*u,p=c*d,g=l*u,_=l*d;e[0]=h-_*a,e[4]=-s*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=s*u,e[9]=_-h*a,e[2]=-s*l,e[6]=a,e[10]=s*c}else if(t.order==="ZYX"){const h=s*u,p=s*d,g=a*u,_=a*d;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=s*c}else if(t.order==="YZX"){const h=s*c,p=s*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-h*d,e[8]=g*d+p,e[1]=d,e[5]=s*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+g,e[10]=h-_*d}else if(t.order==="XZY"){const h=s*c,p=s*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+_,e[5]=s*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,i){const o=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Di.crossVectors(i,Rn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Di.crossVectors(i,Rn)),Di.normalize(),Jr.crossVectors(Rn,Di),o[0]=Di.x,o[4]=Jr.x,o[8]=Rn.x,o[1]=Di.y,o[5]=Jr.y,o[9]=Rn.y,o[2]=Di.z,o[6]=Jr.z,o[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,r=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],E=i[3],b=i[7],v=i[11],R=i[15],w=o[0],A=o[4],I=o[8],y=o[12],M=o[1],L=o[5],z=o[9],H=o[13],q=o[2],Z=o[6],X=o[10],ct=o[14],W=o[3],F=o[7],ot=o[11],_t=o[15];return r[0]=s*w+a*M+c*q+l*W,r[4]=s*A+a*L+c*Z+l*F,r[8]=s*I+a*z+c*X+l*ot,r[12]=s*y+a*H+c*ct+l*_t,r[1]=u*w+d*M+h*q+p*W,r[5]=u*A+d*L+h*Z+p*F,r[9]=u*I+d*z+h*X+p*ot,r[13]=u*y+d*H+h*ct+p*_t,r[2]=g*w+_*M+m*q+f*W,r[6]=g*A+_*L+m*Z+f*F,r[10]=g*I+_*z+m*X+f*ot,r[14]=g*y+_*H+m*ct+f*_t,r[3]=E*w+b*M+v*q+R*W,r[7]=E*A+b*L+v*Z+R*F,r[11]=E*I+b*z+v*X+R*ot,r[15]=E*y+b*H+v*ct+R*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],r=t[12],s=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*d-o*l*d-r*a*h+i*l*h+o*a*p-i*c*p)+_*(+e*c*p-e*l*h+r*s*h-o*s*p+o*l*u-r*c*u)+m*(+e*l*d-e*a*p-r*s*d+i*s*p+r*a*u-i*l*u)+f*(-o*a*u-e*c*d+e*a*h+o*s*d-i*s*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],E=d*m*l-_*h*l+_*c*p-a*m*p-d*c*f+a*h*f,b=g*h*l-u*m*l-g*c*p+s*m*p+u*c*f-s*h*f,v=u*_*l-g*d*l+g*a*p-s*_*p-u*a*f+s*d*f,R=g*d*c-u*_*c-g*a*h+s*_*h+u*a*m-s*d*m,w=e*E+i*b+o*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=E*A,t[1]=(_*h*r-d*m*r-_*o*p+i*m*p+d*o*f-i*h*f)*A,t[2]=(a*m*r-_*c*r+_*o*l-i*m*l-a*o*f+i*c*f)*A,t[3]=(d*c*r-a*h*r-d*o*l+i*h*l+a*o*p-i*c*p)*A,t[4]=b*A,t[5]=(u*m*r-g*h*r+g*o*p-e*m*p-u*o*f+e*h*f)*A,t[6]=(g*c*r-s*m*r-g*o*l+e*m*l+s*o*f-e*c*f)*A,t[7]=(s*h*r-u*c*r+u*o*l-e*h*l-s*o*p+e*c*p)*A,t[8]=v*A,t[9]=(g*d*r-u*_*r-g*i*p+e*_*p+u*i*f-e*d*f)*A,t[10]=(s*_*r-g*a*r+g*i*l-e*_*l-s*i*f+e*a*f)*A,t[11]=(u*a*r-s*d*r-u*i*l+e*d*l+s*i*p-e*a*p)*A,t[12]=R*A,t[13]=(u*_*o-g*d*o+g*i*h-e*_*h-u*i*m+e*d*m)*A,t[14]=(g*a*o-s*_*o-g*i*c+e*_*c+s*i*m-e*a*m)*A,t[15]=(s*d*o-u*a*o+u*i*c-e*d*c-s*i*h+e*a*h)*A,this}scale(t){const e=this.elements,i=t.x,o=t.y,r=t.z;return e[0]*=i,e[4]*=o,e[8]*=r,e[1]*=i,e[5]*=o,e[9]*=r,e[2]*=i,e[6]*=o,e[10]*=r,e[3]*=i,e[7]*=o,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),r=1-i,s=t.x,a=t.y,c=t.z,l=r*s,u=r*a;return this.set(l*s+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*s,0,l*c-o*a,u*c+o*s,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,r,s){return this.set(1,i,r,0,t,1,s,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,r=e._x,s=e._y,a=e._z,c=e._w,l=r+r,u=s+s,d=a+a,h=r*l,p=r*u,g=r*d,_=s*u,m=s*d,f=a*d,E=c*l,b=c*u,v=c*d,R=i.x,w=i.y,A=i.z;return o[0]=(1-(_+f))*R,o[1]=(p+v)*R,o[2]=(g-b)*R,o[3]=0,o[4]=(p-v)*w,o[5]=(1-(h+f))*w,o[6]=(m+E)*w,o[7]=0,o[8]=(g+b)*A,o[9]=(m-E)*A,o[10]=(1-(h+_))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let r=Lo.set(o[0],o[1],o[2]).length();const s=Lo.set(o[4],o[5],o[6]).length(),a=Lo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),t.x=o[12],t.y=o[13],t.z=o[14],Gn.copy(this);const l=1/r,u=1/s,d=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),i.x=r,i.y=s,i.z=a,this}makePerspective(t,e,i,o,r,s,a=ri,c=!1){const l=this.elements,u=2*r/(e-t),d=2*r/(i-o),h=(e+t)/(e-t),p=(i+o)/(i-o);let g,_;if(c)g=r/(s-r),_=s*r/(s-r);else if(a===ri)g=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(a===Ls)g=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,o,r,s,a=ri,c=!1){const l=this.elements,u=2/(e-t),d=2/(i-o),h=-(e+t)/(e-t),p=-(i+o)/(i-o);let g,_;if(c)g=1/(s-r),_=s/(s-r);else if(a===ri)g=-2/(s-r),_=-(s+r)/(s-r);else if(a===Ls)g=-1/(s-r),_=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Lo=new D,Gn=new Be,C0=new D(0,0,0),P0=new D(1,1,1),Di=new D,Jr=new D,Rn=new D,lu=new Be,uu=new sr;class Dn{constructor(t=0,e=0,i=0,o=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,r=o[0],s=o[4],a=o[8],c=o[1],l=o[5],u=o[9],d=o[2],h=o[6],p=o[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-se(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let L0=0;const du=new D,Do=new sr,mi=new Be,Qr=new D,gr=new D,D0=new D,I0=new sr,hu=new D(1,0,0),fu=new D(0,1,0),pu=new D(0,0,1),mu={type:"added"},U0={type:"removed"},Io={type:"childadded",child:null},ma={type:"childremoved",child:null};class on extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new D,e=new Dn,i=new sr,o=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Be},normalMatrix:{value:new Jt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qr.copy(t):Qr.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(gr,Qr,this.up):mi.lookAt(Qr,gr,this.up),this.quaternion.setFromRotationMatrix(mi),o&&(mi.extractRotation(o.matrixWorld),Do.setFromRotationMatrix(mi),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Io.child=t,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Io.child=t,this.dispatchEvent(Io),Io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,I0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));o.material=a}else o.material=r(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(r(t.animations,c))}}if(e){const a=s(t.geometries),c=s(t.materials),l=s(t.textures),u=s(t.images),d=s(t.shapes),h=s(t.skeletons),p=s(t.animations),g=s(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=o,i;function s(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new D,gi=new D,ga=new D,_i=new D,Uo=new D,No=new D,gu=new D,_a=new D,xa=new D,va=new D,Ma=new Ve,ya=new Ve,Sa=new Ve;class Wn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Vn.subVectors(t,e),o.cross(Vn);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(t,e,i,o,r){Vn.subVectors(o,e),gi.subVectors(i,e),ga.subVectors(t,e);const s=Vn.dot(Vn),a=Vn.dot(gi),c=Vn.dot(ga),l=gi.dot(gi),u=gi.dot(ga),d=s*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(l*c-a*u)*h,g=(s*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,o,r,s,a,c){return this.getBarycoord(t,e,i,o,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(s,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,i,o,r,s){return Ma.setScalar(0),ya.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,i),Sa.fromBufferAttribute(t,o),s.setScalar(0),s.addScaledVector(Ma,r.x),s.addScaledVector(ya,r.y),s.addScaledVector(Sa,r.z),s}static isFrontFacing(t,e,i,o){return Vn.subVectors(i,e),gi.subVectors(t,e),Vn.cross(gi).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,r){return Wn.getInterpolation(t,this.a,this.b,this.c,e,i,o,r)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,r=this.c;let s,a;Uo.subVectors(o,i),No.subVectors(r,i),_a.subVectors(t,i);const c=Uo.dot(_a),l=No.dot(_a);if(c<=0&&l<=0)return e.copy(i);xa.subVectors(t,o);const u=Uo.dot(xa),d=No.dot(xa);if(u>=0&&d<=u)return e.copy(o);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),e.copy(i).addScaledVector(Uo,s);va.subVectors(t,r);const p=Uo.dot(va),g=No.dot(va);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(No,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return gu.subVectors(r,o),a=(d-u)/(d-u+(p-g)),e.copy(o).addScaledVector(gu,a);const f=1/(m+_+h);return s=_*f,a=h*f,e.copy(i).addScaledVector(Uo,s).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Ea(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,o=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,o),this}setHSL(t,e,i,o=ge.workingColorSpace){if(t=il(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,s=2*i-r;this.r=Ea(s,r,t+1/3),this.g=Ea(s,r,t),this.b=Ea(s,r,t-1/3)}return ge.colorSpaceToWorking(this,o),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return ge.workingToColorSpace(un.copy(this),t),Math.round(se(un.r*255,0,255))*65536+Math.round(se(un.g*255,0,255))*256+Math.round(se(un.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(un.copy(this),e);const i=un.r,o=un.g,r=un.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let c,l;const u=(a+s)/2;if(a===s)c=0,l=0;else{const d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case i:c=(o-r)/d+(o<r?6:0);break;case o:c=(r-i)/d+2;break;case r:c=(i-o)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=En){ge.workingToColorSpace(un.copy(this),t);const e=un.r,i=un.g,o=un.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(ts);const i=Tr(Ii.h,ts.h,e),o=Tr(Ii.s,ts.s,e),r=Tr(Ii.l,ts.l,e);return this.setHSL(i,o,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*o,this.g=r[1]*e+r[4]*i+r[7]*o,this.b=r[2]*e+r[5]*i+r[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new ee;ee.NAMES=th;let N0=0;class ar extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=$o,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=ja,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==ja&&(i.blendDst=this.blendDst),this.blendEquation!==fo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const c=r[a];delete c.metadata,s.push(c)}return s}if(e){const r=o(t.textures),s=o(t.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ie extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new D,es=new ie;let F0=0;class Kn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)es.fromBufferAttribute(this,e),es.applyMatrix3(t),this.setXY(e,es.x,es.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vo(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vo(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vo(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),o=fn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),o=fn(o,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nu&&(t.usage=this.usage),t}}class eh extends Kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nh extends Kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends Kn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let O0=0;const Fn=new Be,ba=new on,Fo=new D,Cn=new Hr,_r=new Hr,tn=new D;class Je extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?nh:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,r=t.length;o<r;o++){const s=t[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,e.count);for(let o=0;o<i;o++){const r=t[o];e.setXYZ(o,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){const a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Cn.min,_r.min),Cn.expandByPoint(tn),tn.addVectors(Cn.max,_r.max),Cn.expandByPoint(tn)):(Cn.expandByPoint(_r.min),Cn.expandByPoint(_r.max))}Cn.getCenter(i);let o=0;for(let r=0,s=t.count;r<s;r++)tn.fromBufferAttribute(t,r),o=Math.max(o,i.distanceToSquared(tn));if(e)for(let r=0,s=e.length;r<s;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(t,l),tn.add(Fo)),o=Math.max(o,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new D,c[I]=new D;const l=new D,u=new D,d=new D,h=new ie,p=new ie,g=new ie,_=new D,m=new D;function f(I,y,M){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),p.sub(h),g.sub(h);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[I].add(_),a[y].add(_),a[M].add(_),c[I].add(m),c[y].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,y=E.length;I<y;++I){const M=E[I],L=M.start,z=M.count;for(let H=L,q=L+z;H<q;H+=3)f(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const b=new D,v=new D,R=new D,w=new D;function A(I){R.fromBufferAttribute(o,I),w.copy(R);const y=a[I];b.copy(y),b.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(w,y);const L=v.dot(c[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,L)}for(let I=0,y=E.length;I<y;++I){const M=E[I],L=M.start,z=M.count;for(let H=L,q=L+z;H<q;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const o=new D,r=new D,s=new D,a=new D,c=new D,l=new D,u=new D,d=new D;if(t)for(let h=0,p=t.count;h<p;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);o.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,m),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)o.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),s.fromBufferAttribute(e,h+2),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new Kn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Je,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=t(h,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(o[c]=u,r=!0)}r&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let l=0,u=s.length;l<u;l++){const d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _u=new Be,ro=new qs,ns=new Ws,xu=new D,is=new D,os=new D,rs=new D,wa=new D,ss=new D,vu=new D,as=new D;class it extends on{constructor(t=new Je,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(r&&a){ss.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(wa.fromBufferAttribute(d,t),s?ss.addScaledVector(wa,u):ss.addScaledVector(wa.sub(e),u))}e.add(ss)}return e}raycast(t,e){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ns.copy(i.boundingSphere),ns.applyMatrix4(r),ro.copy(t.ray).recast(t.near),!(ns.containsPoint(ro.origin)===!1&&(ro.intersectSphere(ns,xu)===null||ro.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),ro.copy(t.ray).applyMatrix4(_u),!(i.boundingBox!==null&&ro.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ro)))}_computeIntersections(t,e,i){let o;const r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=s[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=b;v<R;v+=3){const w=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);o=cs(this,f,t,i,l,u,d,w,A,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=cs(this,s,t,i,l,u,d,E,b,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=s[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=b;v<R;v+=3){const w=v,A=v+1,I=v+2;o=cs(this,f,t,i,l,u,d,w,A,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=m,b=m+1,v=m+2;o=cs(this,s,t,i,l,u,d,E,b,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function z0(n,t,e,i,o,r,s,a){let c;if(t.side===wn?c=i.intersectTriangle(s,r,o,!0,a):c=i.intersectTriangle(o,r,s,t.side===$i,a),c===null)return null;as.copy(a),as.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(as);return l<e.near||l>e.far?null:{distance:l,point:as.clone(),object:n}}function cs(n,t,e,i,o,r,s,a,c,l){n.getVertexPosition(a,is),n.getVertexPosition(c,os),n.getVertexPosition(l,rs);const u=z0(n,t,e,i,is,os,rs,vu);if(u){const d=new D;Wn.getBarycoord(vu,is,os,rs,d),o&&(u.uv=Wn.getInterpolatedAttribute(o,a,c,l,d,new ie)),r&&(u.uv1=Wn.getInterpolatedAttribute(r,a,c,l,d,new ie)),s&&(u.normal=Wn.getInterpolatedAttribute(s,a,c,l,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};Wn.getNormal(is,os,rs,h.normal),u.face=h,u.barycoord=d}return u}class ae extends Je{constructor(t=1,e=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const c=[],l=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,e,t,s,r,0),g("z","y","x",1,-1,i,e,-t,s,r,1),g("x","z","y",1,1,t,i,e,o,s,2),g("x","z","y",1,-1,t,i,-e,o,s,3),g("x","y","z",1,-1,t,e,i,o,r,4),g("x","y","z",-1,-1,t,e,-i,o,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function g(_,m,f,E,b,v,R,w,A,I,y){const M=v/A,L=R/I,z=v/2,H=R/2,q=w/2,Z=A+1,X=I+1;let ct=0,W=0;const F=new D;for(let ot=0;ot<X;ot++){const _t=ot*L-H;for(let qt=0;qt<Z;qt++){const pe=qt*M-z;F[_]=pe*E,F[m]=_t*b,F[f]=q,l.push(F.x,F.y,F.z),F[_]=0,F[m]=0,F[f]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(qt/A),d.push(1-ot/I),ct+=1}}for(let ot=0;ot<I;ot++)for(let _t=0;_t<A;_t++){const qt=h+_t+Z*ot,pe=h+_t+Z*(ot+1),Ae=h+(_t+1)+Z*(ot+1),de=h+(_t+1)+Z*ot;c.push(qt,pe,de),c.push(pe,Ae,de),W+=6}a.addGroup(p,W,y),p+=W,h+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function nr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=nr(n[e]);for(const o in i)t[o]=i[o]}return t}function B0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ih(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const k0={clone:nr,merge:pn};var H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?e.uniforms[o]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[o]={type:"m4",value:s.toArray()}:e.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class oh extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new D,Mu=new ie,yu=new ie;class On extends oh{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,yu),e.subVectors(yu,Mu)}setViewOffset(t,e,i,o,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*o/c,e-=s.offsetY*i/l,o*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oo=-90,zo=1;class V0 extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new On(Oo,zo,t,e);o.layers=this.layers,this.add(o);const r=new On(Oo,zo,t,e);r.layers=this.layers,this.add(r);const s=new On(Oo,zo,t,e);s.layers=this.layers,this.add(s);const a=new On(Oo,zo,t,e);a.layers=this.layers,this.add(a);const c=new On(Oo,zo,t,e);c.layers=this.layers,this.add(c);const l=new On(Oo,zo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,r,s,a,c]=e;for(const l of e)this.remove(l);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,r),t.setRenderTarget(i,1,o),t.render(e,s),t.setRenderTarget(i,2,o),t.render(e,a),t.setRenderTarget(i,3,o),t.render(e,c),t.setRenderTarget(i,4,o),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,o),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rh extends _n{constructor(t=[],e=Qo,i,o,r,s,a,c,l,u){super(t,e,i,o,r,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class W0 extends vo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new rh(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ae(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Gi});r.uniforms.tEquirect.value=e;const s=new it(o,r),a=e.minFilter;return e.minFilter===_o&&(e.minFilter=oi),new V0(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,o=!0){const r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,o);t.setRenderTarget(r)}}class mt extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q0={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,r=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){s=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class sl{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class X0 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Aa=new D,Y0=new D,$0=new Jt;class lo{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Aa.subVectors(i,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Aa),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$0.getNormalMatrix(t),o=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const so=new Ws,K0=new ie(.5,.5),ls=new D;class al{constructor(t=new lo,e=new lo,i=new lo,o=new lo,r=new lo,s=new lo){this.planes=[t,e,i,o,r,s]}set(t,e,i,o,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri,i=!1){const o=this.planes,r=t.elements,s=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],E=r[12],b=r[13],v=r[14],R=r[15];if(o[0].setComponents(l-s,p-u,f-g,R-E).normalize(),o[1].setComponents(l+s,p+u,f+g,R+E).normalize(),o[2].setComponents(l+a,p+d,f+_,R+b).normalize(),o[3].setComponents(l-a,p-d,f-_,R-b).normalize(),i)o[4].setComponents(c,h,m,v).normalize(),o[5].setComponents(l-c,p-h,f-m,R-v).normalize();else if(o[4].setComponents(l-c,p-h,f-m,R-v).normalize(),e===ri)o[5].setComponents(l+c,p+h,f+m,R+v).normalize();else if(e===Ls)o[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(t){so.center.set(0,0,0);const e=K0.distanceTo(t.center);return so.radius=.7071067811865476+e,so.applyMatrix4(t.matrixWorld),this.intersectsSphere(so)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(ls.x=o.normal.x>0?t.max.x:t.min.x,ls.y=o.normal.y>0?t.max.y:t.min.y,ls.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ls)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xs extends ar{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Is=new D,Us=new D,Su=new Be,xr=new qs,us=new Ws,Ra=new D,Eu=new D;class cl extends on{constructor(t=new Je,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let o=1,r=e.count;o<r;o++)Is.fromBufferAttribute(e,o-1),Us.fromBufferAttribute(e,o),i[o]=i[o-1],i[o]+=Is.distanceTo(Us);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,r=t.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(o),us.radius+=r,t.ray.intersectsSphere(us)===!1)return;Su.copy(o).invert(),xr.copy(t.ray).applyMatrix4(Su);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),E=u.getX(_+1),b=ds(this,t,xr,c,f,E,_);b&&e.push(b)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=ds(this,t,xr,c,_,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const f=ds(this,t,xr,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=ds(this,t,xr,c,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ds(n,t,e,i,o,r,s){const a=n.geometry.attributes.position;if(Is.fromBufferAttribute(a,o),Us.fromBufferAttribute(a,r),e.distanceSqToSegment(Is,Us,Ra,Eu)>i)return;Ra.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ra);if(!(l<t.near||l>t.far))return{distance:l,point:Eu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const bu=new D,wu=new D;class Z0 extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let o=0,r=e.count;o<r;o+=2)bu.fromBufferAttribute(e,o),wu.fromBufferAttribute(e,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+bu.distanceTo(wu);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class j0 extends _n{constructor(t,e,i,o,r,s,a,c,l){super(t,e,i,o,r,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sh extends _n{constructor(t,e,i=xo,o,r,s,a=$n,c=$n,l,u=Ir,d=1){if(u!==Ir&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,o,r,s,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ah extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wi extends Je{constructor(t=1,e=1,i=4,o=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:o,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),r=Math.max(1,Math.floor(r));const s=[],a=[],c=[],l=[],u=e/2,d=Math.PI/2*t,h=e,p=2*d+h,g=i*2+r,_=o+1,m=new D,f=new D;for(let E=0;E<=g;E++){let b=0,v=0,R=0,w=0;if(E<=i){const y=E/i,M=y*Math.PI/2;v=-u-t*Math.cos(M),R=t*Math.sin(M),w=-t*Math.cos(M),b=y*d}else if(E<=i+r){const y=(E-i)/r;v=-u+y*e,R=t,w=0,b=d+y*h}else{const y=(E-i-r)/i,M=y*Math.PI/2;v=u+t*Math.sin(M),R=t*Math.cos(M),w=t*Math.sin(M),b=d+h+y*d}const A=Math.max(0,Math.min(1,b/p));let I=0;E===0?I=.5/o:E===g&&(I=-.5/o);for(let y=0;y<=o;y++){const M=y/o,L=M*Math.PI*2,z=Math.sin(L),H=Math.cos(L);f.x=-R*H,f.y=v,f.z=R*z,a.push(f.x,f.y,f.z),m.set(-R*H,w,R*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+I,A)}if(E>0){const y=(E-1)*_;for(let M=0;M<o;M++){const L=y+M,z=y+M+1,H=E*_+M,q=E*_+M+1;s.push(L,z,H),s.push(z,q,H)}}}this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ys extends Je{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const r=[],s=[],a=[],c=[],l=new D,u=new ie;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const p=i+d/e*o;l.x=t*Math.cos(p),l.y=t*Math.sin(p),s.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(s[h]/t+1)/2,u.y=(s[h+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pe extends Je{constructor(t=1,e=1,i=1,o=32,r=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),r=Math.floor(r);const u=[],d=[],h=[],p=[];let g=0;const _=[],m=i/2;let f=0;E(),s===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(p,2));function E(){const v=new D,R=new D;let w=0;const A=(e-t)/i;for(let I=0;I<=r;I++){const y=[],M=I/r,L=M*(e-t)+t;for(let z=0;z<=o;z++){const H=z/o,q=H*c+a,Z=Math.sin(q),X=Math.cos(q);R.x=L*Z,R.y=-M*i+m,R.z=L*X,d.push(R.x,R.y,R.z),v.set(Z,A,X).normalize(),h.push(v.x,v.y,v.z),p.push(H,1-M),y.push(g++)}_.push(y)}for(let I=0;I<o;I++)for(let y=0;y<r;y++){const M=_[y][I],L=_[y+1][I],z=_[y+1][I+1],H=_[y][I+1];(t>0||y!==0)&&(u.push(M,L,H),w+=3),(e>0||y!==r-1)&&(u.push(L,z,H),w+=3)}l.addGroup(f,w,0),f+=w}function b(v){const R=g,w=new ie,A=new D;let I=0;const y=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=o;z++)d.push(0,m*M,0),h.push(0,M,0),p.push(.5,.5),g++;const L=g;for(let z=0;z<=o;z++){const q=z/o*c+a,Z=Math.cos(q),X=Math.sin(q);A.x=y*X,A.y=m*M,A.z=y*Z,d.push(A.x,A.y,A.z),h.push(0,M,0),w.x=Z*.5+.5,w.y=X*.5*M+.5,p.push(w.x,w.y),g++}for(let z=0;z<o;z++){const H=R+z,q=L+z;v===!0?u.push(q,q+1,H):u.push(q+1,q,H),I+=3}l.addGroup(f,I,v===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $s extends Pe{constructor(t=1,e=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,t,e,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new $s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends Je{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const r=[],s=[];a(o),l(i),u(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new D,v=new D,R=new D;for(let w=0;w<e.length;w+=3)p(e[w+0],b),p(e[w+1],v),p(e[w+2],R),c(b,v,R,E)}function c(E,b,v,R){const w=R+1,A=[];for(let I=0;I<=w;I++){A[I]=[];const y=E.clone().lerp(v,I/w),M=b.clone().lerp(v,I/w),L=w-I;for(let z=0;z<=L;z++)z===0&&I===w?A[I][z]=y:A[I][z]=y.clone().lerp(M,z/L)}for(let I=0;I<w;I++)for(let y=0;y<2*(w-I)-1;y++){const M=Math.floor(y/2);y%2===0?(h(A[I][M+1]),h(A[I+1][M]),h(A[I][M])):(h(A[I][M+1]),h(A[I+1][M+1]),h(A[I+1][M]))}}function l(E){const b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const E=new D;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const v=m(E)/2/Math.PI+.5,R=f(E)/Math.PI+.5;s.push(v,1-R)}g(),d()}function d(){for(let E=0;E<s.length;E+=6){const b=s[E+0],v=s[E+2],R=s[E+4],w=Math.max(b,v,R),A=Math.min(b,v,R);w>.9&&A<.1&&(b<.2&&(s[E+0]+=1),v<.2&&(s[E+2]+=1),R<.2&&(s[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function p(E,b){const v=E*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){const E=new D,b=new D,v=new D,R=new D,w=new ie,A=new ie,I=new ie;for(let y=0,M=0;y<r.length;y+=9,M+=6){E.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(s[M+0],s[M+1]),A.set(s[M+2],s[M+3]),I.set(s[M+4],s[M+5]),R.copy(E).add(b).add(v).divideScalar(3);const L=m(R);_(w,M+0,E,L),_(A,M+2,b,L),_(I,M+4,v,L)}}function _(E,b,v,R){R<0&&E.x===1&&(s[b]=E.x-1),v.x===0&&v.z===0&&(s[b]=R/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.vertices,t.indices,t.radius,t.details)}}class ul extends ll{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ul(t.radius,t.detail)}}class Zi extends Je{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const r=t/2,s=e/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,d=t/a,h=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const E=f*h-s;for(let b=0;b<l;b++){const v=b*d-r;g.push(v,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){const b=E+l*f,v=E+l*(f+1),R=E+1+l*(f+1),w=E+1+l*f;p.push(b,v,w),p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.widthSegments,t.heightSegments)}}class dl extends Je{constructor(t=.5,e=1,i=32,o=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:o,thetaStart:r,thetaLength:s},i=Math.max(3,i),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let d=t;const h=(e-t)/o,p=new D,g=new ie;for(let _=0;_<=o;_++){for(let m=0;m<=i;m++){const f=r+m/i*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<o;_++){const m=_*(i+1);for(let f=0;f<i;f++){const E=f+m,b=E,v=E+i+1,R=E+i+2,w=E+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends Je{constructor(t=1,e=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const u=[],d=new D,h=new D,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const E=[],b=f/i;let v=0;f===0&&s===0?v=.5/e:f===i&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const w=R/e;d.x=-t*Math.cos(o+w*r)*Math.sin(s+b*a),d.y=t*Math.cos(s+b*a),d.z=t*Math.sin(o+w*r)*Math.sin(s+b*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(w+v,1-b),E.push(l++)}u.push(E)}for(let f=0;f<i;f++)for(let E=0;E<e;E++){const b=u[f][E+1],v=u[f][E],R=u[f+1][E],w=u[f+1][E+1];(f!==0||s>0)&&p.push(b,v,w),(f!==i-1||c<Math.PI)&&p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class li extends Je{constructor(t=1,e=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],c=[],l=[],u=new D,d=new D,h=new D;for(let p=0;p<=i;p++)for(let g=0;g<=o;g++){const _=g/o*r,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/o),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=o;g++){const _=(o+1)*p+g-1,m=(o+1)*(p-1)+g-1,f=(o+1)*(p-1)+g,E=(o+1)*p+g;s.push(_,m,E),s.push(m,f,E)}this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dt extends ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class J0 extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Q0 extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ch extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tp extends ch{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ca=new Be,Tu=new D,Au=new D;class ep{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class lh extends oh{constructor(t=-1,e=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-t,s=i+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class np extends ep{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ip extends ch{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new np}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class op extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class rp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ru=new Be;class uh{constructor(t,e,i=0,o=1/0){this.ray=new qs(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(t,e=!0,i=[]){return Oc(t,this,i,e),i.sort(Cu),i}intersectObjects(t,e=!0,i=[]){for(let o=0,r=t.length;o<r;o++)Oc(t[o],this,i,e);return i.sort(Cu),i}}function Cu(n,t){return n.distance-t.distance}function Oc(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Oc(r[s],t,e,!0)}}function Pu(n,t,e,i){const o=sp(i);switch(e){case Xd:return n*t;case $d:return n*t/o.components*o.byteLength;case tl:return n*t/o.components*o.byteLength;case Kd:return n*t*2/o.components*o.byteLength;case el:return n*t*2/o.components*o.byteLength;case Yd:return n*t*3/o.components*o.byteLength;case Xn:return n*t*4/o.components*o.byteLength;case nl:return n*t*4/o.components*o.byteLength;case vs:case Ms:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ys:case Ss:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case lc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ic:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(n){switch(n){case ci:case Gd:return{byteLength:1,components:1};case Lr:case Vd:case kr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case xo:case jc:case yi:return{byteLength:4,components:1};case Wd:case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function dh(){let n=null,t=!1,e=null,i=null;function o(r,s){e(r,s),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ap(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:r,update:s}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,sm=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:cp,alphahash_pars_fragment:lp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:hp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:_p,begin_vertex:xp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:yp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Lp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:zp,colorspace_pars_fragment:Bp,envmap_fragment:kp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:tm,envmap_vertex:Wp,fog_vertex:qp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:$p,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Zp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:om,lights_physical_fragment:rm,lights_physical_pars_fragment:sm,lights_fragment_begin:am,lights_fragment_maps:cm,lights_fragment_end:lm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:fm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:_m,metalnessmap_fragment:xm,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:ym,morphnormal_vertex:Sm,morphtarget_pars_vertex:Em,morphtarget_vertex:bm,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Um,opaque_fragment:Nm,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:zm,dithering_fragment:Bm,dithering_pars_fragment:km,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:qm,shadowmask_pars_fragment:Xm,skinbase_vertex:Ym,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:Zm,specularmap_fragment:jm,specularmap_pars_fragment:Jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:og,uv_vertex:rg,worldpos_vertex:sg,background_vert:ag,background_frag:cg,backgroundCube_vert:lg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:hg,depth_vert:fg,depth_frag:pg,distanceRGBA_vert:mg,distanceRGBA_frag:gg,equirect_vert:_g,equirect_frag:xg,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:yg,meshbasic_frag:Sg,meshlambert_vert:Eg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ig,meshtoon_frag:Ug,points_vert:Ng,points_frag:Fg,shadow_vert:Og,shadow_frag:zg,sprite_vert:Bg,sprite_frag:kg},vt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ni={basic:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:pn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:pn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:pn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:pn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:pn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:pn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:pn([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:pn([vt.lights,vt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ni.physical={uniforms:pn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const hs={r:0,b:0,g:0},ao=new Dn,Hg=new Be;function Gg(n,t,e,i,o,r,s){const a=new ee(0);let c=r===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1;const R=g(b);R===null?f(a,c):R&&R.isColor&&(f(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Vs)?(u===void 0&&(u=new it(new ae(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:nr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),ao.copy(v.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ao)),u.material.toneMapped=ge.getTransfer(R.colorSpace)!==ye,(d!==R||h!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new it(new Zi(2,2),new Ki({name:"BackgroundMaterial",uniforms:nr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(R.colorSpace)!==ye,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,v){b.getRGB(hs,ih(n)),i.buffers.color.setClear(hs.r,hs.g,hs.b,v,s)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:_,addToRenderList:m,dispose:E}}function Vg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=h(null);let r=o,s=!1;function a(M,L,z,H,q){let Z=!1;const X=d(H,z,L);r!==X&&(r=X,l(r.object)),Z=p(M,H,z,q),Z&&g(M,H,z,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(M,L,z,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,z){const H=z.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let Z=q[L.id];Z===void 0&&(Z={},q[L.id]=Z);let X=Z[H];return X===void 0&&(X=h(c()),Z[H]=X),X}function h(M){const L=[],z=[],H=[];for(let q=0;q<e;q++)L[q]=0,z[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:H,object:M,attributes:{},index:null}}function p(M,L,z,H){const q=r.attributes,Z=L.attributes;let X=0;const ct=z.getAttributes();for(const W in ct)if(ct[W].location>=0){const ot=q[W];let _t=Z[W];if(_t===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(M,L,z,H){const q={},Z=L.attributes;let X=0;const ct=z.getAttributes();for(const W in ct)if(ct[W].location>=0){let ot=Z[W];ot===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),q[W]=_t,X++}r.attributes=q,r.attributesNum=X,r.index=H}function _(){const M=r.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){const z=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;z[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),q[M]!==L&&(n.vertexAttribDivisor(M,L),q[M]=L)}function E(){const M=r.newAttributes,L=r.enabledAttributes;for(let z=0,H=L.length;z<H;z++)L[z]!==M[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function b(M,L,z,H,q,Z,X){X===!0?n.vertexAttribIPointer(M,L,z,q,Z):n.vertexAttribPointer(M,L,z,H,q,Z)}function v(M,L,z,H){_();const q=H.attributes,Z=z.getAttributes(),X=L.defaultAttributeValues;for(const ct in Z){const W=Z[ct];if(W.location>=0){let F=q[ct];if(F===void 0&&(ct==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),ct==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const ot=F.normalized,_t=F.itemSize,qt=t.get(F);if(qt===void 0)continue;const pe=qt.buffer,Ae=qt.type,de=qt.bytesPerElement,K=Ae===n.INT||Ae===n.UNSIGNED_INT||F.gpuType===jc;if(F.isInterleavedBufferAttribute){const et=F.data,wt=et.stride,kt=F.offset;if(et.isInstancedInterleavedBuffer){for(let Ut=0;Ut<W.locationSize;Ut++)f(W.location+Ut,et.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Ut=0;Ut<W.locationSize;Ut++)b(W.location+Ut,_t/W.locationSize,Ae,ot,wt*de,(kt+_t/W.locationSize*Ut)*de,K)}else{if(F.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)f(W.location+et,F.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let et=0;et<W.locationSize;et++)m(W.location+et);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let et=0;et<W.locationSize;et++)b(W.location+et,_t/W.locationSize,Ae,ot,_t*de,_t/W.locationSize*et*de,K)}}else if(X!==void 0){const ot=X[ct];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(W.location,ot);break;case 3:n.vertexAttrib3fv(W.location,ot);break;case 4:n.vertexAttrib4fv(W.location,ot);break;default:n.vertexAttrib1fv(W.location,ot)}}}}E()}function R(){I();for(const M in i){const L=i[M];for(const z in L){const H=L[z];for(const q in H)u(H[q].object),delete H[q];delete L[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const z in L){const H=L[z];for(const q in H)u(H[q].object),delete H[q];delete L[z]}delete i[M.id]}function A(M){for(const L in i){const z=i[L];if(z[M.id]===void 0)continue;const H=z[M.id];for(const q in H)u(H[q].object),delete H[q];delete z[M.id]}}function I(){y(),s=!0,r!==o&&(r=o,l(r.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Wg(n,t,e){let i;function o(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function s(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,i,1)}function c(l,u,d,h){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];e.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qg(n,t,e,i){let o;function r(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(A){return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ci&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Xg(n){const t=this;let e=null,i=0,o=!1,r=!1;const s=new lo,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||o;return o=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!o||g===null||g.length===0||r&&!m)r?u(null):l();else{const E=r?0:i,b=E*4;let v=f.clippingState||null;c.value=v,v=u(g,h,b,p);for(let R=0;R!==b;++R)v[R]=e[R];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)s.copy(d[b]).applyMatrix4(E,a),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Yg(n){let t=new WeakMap;function e(s,a){return a===rc?s.mapping=Qo:a===sc&&(s.mapping=tr),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===rc||a===sc)if(t.has(s)){const c=t.get(s).texture;return e(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new W0(c.height);return l.fromEquirectangularTexture(n,s),t.set(s,l),s.addEventListener("dispose",o),e(l.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const qo=4,Lu=[.125,.215,.35,.446,.526,.582],po=20,Pa=new lh,Du=new ee;let La=null,Da=0,Ia=0,Ua=!1;const uo=(1+Math.sqrt(5))/2,Bo=1/uo,Iu=[new D(-uo,Bo,0),new D(uo,Bo,0),new D(-Bo,0,uo),new D(Bo,0,uo),new D(0,uo,-Bo),new D(0,uo,Bo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$g=new D;class Uu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100,r={}){const{size:s=256,position:a=$g}=r;La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,o,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Da,Ia),this._renderer.xr.enabled=Ua,t.scissorTest=!1,fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qo||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:kr,format:Xn,colorSpace:er,depthBuffer:!1},o=Nu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=Zg(r,t,e)}return o}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,i,o,r){const c=new On(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Du),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const _=new Ie({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new it(new ae,_);let f=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,f=!0):(_.color.copy(Du),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const R=this._cubeSize;fs(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),f&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===Qo||t.mapping===tr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;fs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(s,Pa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Iu[(o-r-1)%Iu.length];this._blur(t,r-1,r,s,a)}e.autoClear=i}_blur(t,e,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,i,o,"latitudinal",r),this._halfBlur(s,t,i,i,o,"longitudinal",r)}_halfBlur(t,e,i,o,r,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new it(this._lodPlanes[o],l),h=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*po-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):po;m>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${po}`);const f=[];let E=0;for(let A=0;A<po;++A){const I=A/_,y=Math.exp(-I*I/2);f.push(y),A===0?E+=y:A<m&&(E+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-qo?o-b+qo:0),w=4*(this._cubeSize-v);fs(e,R,w,3*v,2*v),c.setRenderTarget(e),c.render(d,Pa)}}function Kg(n){const t=[],e=[],i=[];let o=n;const r=n-qo+1+Lu.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);e.push(a);let c=1/a;s>n-qo?c=Lu[s-n+qo-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,I=w>2?0:-1,y=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];E.set(y,_*g*w),b.set(h,m*g*w);const M=[w,w,w,w,w,w];v.set(M,f*g*w)}const R=new Je;R.setAttribute("position",new Kn(E,_)),R.setAttribute("uv",new Kn(b,m)),R.setAttribute("faceIndex",new Kn(v,f)),t.push(R),o>qo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nu(n,t,e){const i=new vo(n,t,e);return i.texture.mapping=Vs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fs(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function Zg(n,t,e){const i=new Float32Array(po),o=new D(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fu(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ou(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function jg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===rc||c===sc,u=c===Qo||c===tr;if(l||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Uu(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&o(p)?(e===null&&(e=new Uu(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:s}}function Jg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Qg(n,t,e,i){const o={},r=new WeakMap;function s(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete o[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return o[h.id]===!0||(h.addEventListener("dispose",s),o[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const p in h)t.update(h[p],n.ARRAY_BUFFER)}function l(d){const h=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let b=0,v=E.length;b<v;b+=3){const R=E[b+0],w=E[b+1],A=E[b+2];h.push(R,w,w,A,A,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const R=b+0,w=b+1,A=b+2;h.push(R,w,w,A,A,R)}}else return;const m=new(Jd(h)?nh:eh)(h,1);m.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function t_(n,t,e){let i;function o(h){i=h}let r,s;function a(h){r=h.type,s=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*s),e.update(p,i,1)}function l(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*s,g),e.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(h,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/s,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*_[E];e.update(f,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function e_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function n_(n,t,e){const i=new WeakMap,o=new Ve;function r(s,a,c){const l=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*R*4*d),A=new Qd(w,v,R,d);A.type=yi,A.needsUpdate=!0;const I=b*4;for(let M=0;M<d;M++){const L=m[M],z=f[M],H=E[M],q=v*R*4*M;for(let Z=0;Z<L.count;Z++){const X=Z*I;p===!0&&(o.fromBufferAttribute(L,Z),w[q+X+0]=o.x,w[q+X+1]=o.y,w[q+X+2]=o.z,w[q+X+3]=0),g===!0&&(o.fromBufferAttribute(z,Z),w[q+X+4]=o.x,w[q+X+5]=o.y,w[q+X+6]=o.z,w[q+X+7]=0),_===!0&&(o.fromBufferAttribute(H,Z),w[q+X+8]=o.x,w[q+X+9]=o.y,w[q+X+10]=o.z,w[q+X+11]=H.itemSize===4?o.w:1)}}h={count:d,texture:A,size:new ie(v,R)},i.set(a,h),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function i_(n,t,e,i){let o=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=t.get(c,u);if(o.get(d)!==l&&(t.update(d),o.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==l&&(h.update(),o.set(h,l))}return d}function s(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:s}}const hh=new _n,zu=new sh(1,1),fh=new Qd,ph=new A0,mh=new rh,Bu=[],ku=[],Hu=new Float32Array(16),Gu=new Float32Array(9),Vu=new Float32Array(4);function cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let r=Bu[o];if(r===void 0&&(r=new Float32Array(o),Bu[o]=r),t!==0){i.toArray(r,0);for(let s=1,a=0;s!==t;++s)a+=e,n[s].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ks(n,t){let e=ku[t];e===void 0&&(e=new Int32Array(t),ku[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function o_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function s_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function a_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function c_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Vu.set(i),n.uniformMatrix2fv(this.addr,!1,Vu),je(e,i)}}function l_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Gu.set(i),n.uniformMatrix3fv(this.addr,!1,Gu),je(e,i)}}function u_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Hu.set(i),n.uniformMatrix4fv(this.addr,!1,Hu),je(e,i)}}function d_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function h_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function f_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function p_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function m_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function __(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function v_(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(zu.compareFunction=jd,r=zu):r=hh,e.setTexture2D(t||r,o)}function M_(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||ph,o)}function y_(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||mh,o)}function S_(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||fh,o)}function E_(n){switch(n){case 5126:return o_;case 35664:return r_;case 35665:return s_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return S_}}function b_(n,t){n.uniform1fv(this.addr,t)}function w_(n,t){const e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function T_(n,t){const e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){const e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function R_(n,t){const e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C_(n,t){const e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){const e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L_(n,t){n.uniform1iv(this.addr,t)}function D_(n,t){n.uniform2iv(this.addr,t)}function I_(n,t){n.uniform3iv(this.addr,t)}function U_(n,t){n.uniform4iv(this.addr,t)}function N_(n,t){n.uniform1uiv(this.addr,t)}function F_(n,t){n.uniform2uiv(this.addr,t)}function O_(n,t){n.uniform3uiv(this.addr,t)}function z_(n,t){n.uniform4uiv(this.addr,t)}function B_(n,t,e){const i=this.cache,o=t.length,r=Ks(e,o);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let s=0;s!==o;++s)e.setTexture2D(t[s]||hh,r[s])}function k_(n,t,e){const i=this.cache,o=t.length,r=Ks(e,o);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let s=0;s!==o;++s)e.setTexture3D(t[s]||ph,r[s])}function H_(n,t,e){const i=this.cache,o=t.length,r=Ks(e,o);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let s=0;s!==o;++s)e.setTextureCube(t[s]||mh,r[s])}function G_(n,t,e){const i=this.cache,o=t.length,r=Ks(e,o);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let s=0;s!==o;++s)e.setTexture2DArray(t[s]||fh,r[s])}function V_(n){switch(n){case 5126:return b_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return I_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return O_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}class W_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E_(e.type)}}class q_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}}class X_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(t,e[a.id],i)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Wu(n,t){n.seq.push(t),n.map[t.id]=t}function Y_(n,t,e){const i=n.name,o=i.length;for(Na.lastIndex=0;;){const r=Na.exec(i),s=Na.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===o){Wu(e,l===void 0?new W_(a,n,t):new q_(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new X_(a),Wu(e,d)),e=d}}}class Es{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=t.getActiveUniform(e,o),s=t.getUniformLocation(e,r.name);Y_(r,s,this)}}setValue(t,e,i,o){const r=this.map[e];r!==void 0&&r.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let r=0,s=e.length;r!==s;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,r=t.length;o!==r;++o){const s=t[o];s.id in e&&i.push(s)}return i}}function qu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const $_=37297;let K_=0;function Z_(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===t?">":" "} ${a}: ${e[s]}`)}return i.join(`
`)}const Xu=new Jt;function j_(n){ge._getMatrix(Xu,ge.workingColorSpace,n);const t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Ps:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Z_(n.getShaderSource(t),a)}else return r}function J_(n,t){const e=j_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q_(n,t){let e;switch(t){case kf:e="Linear";break;case Hf:e="Reinhard";break;case Gf:e="Cineon";break;case Vf:e="ACESFilmic";break;case qf:e="AgX";break;case Xf:e="Neutral";break;case Wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ps=new D;function tx(){ge.getLuminanceCoefficients(ps);const n=ps.x.toFixed(4),t=ps.y.toFixed(4),e=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function nx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ix(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(t,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[s]={type:r.type,location:n.getAttribLocation(t,s),locationSize:a}}return e}function yr(n){return n!==""}function $u(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(ox,sx)}const rx=new Map;function sx(n,t){let e=Qt[t];if(e===void 0){const i=rx.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}const ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(ax,cx)}function cx(n,t,e,i){let o="";for(let r=parseInt(t);r<parseInt(e);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ju(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function ux(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qo:case tr:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function hx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kd:t="ENVMAP_BLENDING_MULTIPLY";break;case zf:t="ENVMAP_BLENDING_MIX";break;case Bf:t="ENVMAP_BLENDING_ADD";break}return t}function fx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function px(n,t,e,i){const o=n.getContext(),r=e.defines;let s=e.vertexShader,a=e.fragmentShader;const c=lx(e),l=ux(e),u=dx(e),d=hx(e),h=fx(e),p=ex(e),g=nx(r),_=o.createProgram();let m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),f.length>0&&(f+=`
`)):(m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),f=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),s=zc(s),s=$u(s,e),s=Ku(s,e),a=zc(a),a=$u(a,e),a=Ku(a,e),s=Zu(s),a=Zu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=E+m+s,v=E+f+a,R=qu(o,o.VERTEX_SHADER,b),w=qu(o,o.FRAGMENT_SHADER,v);o.attachShader(_,R),o.attachShader(_,w),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function A(L){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(_)||"",H=o.getShaderInfoLog(R)||"",q=o.getShaderInfoLog(w)||"",Z=z.trim(),X=H.trim(),ct=q.trim();let W=!0,F=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,R,w);else{const ot=Yu(o,R,"vertex"),_t=Yu(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+ot+`
`+_t)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ct==="")&&(F=!1);F&&(L.diagnostics={runnable:W,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:ct,prefix:f}})}o.deleteShader(R),o.deleteShader(w),I=new Es(o,_),y=ix(o,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(_,$_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let mx=0;class gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _x(t),e.set(t,i)),i}}class _x{constructor(t){this.id=mx++,this.code=t,this.usedTimes=0}}function xx(n,t,e,i,o,r,s){const a=new rl,c=new gx,l=new Set,u=[],d=o.logarithmicDepthBuffer,h=o.vertexTextures;let p=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,z,H){const q=z.fog,Z=H.geometry,X=y.isMeshStandardMaterial?z.environment:null,ct=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),W=ct&&ct.mapping===Vs?ct.image.height:null,F=g[y.type];y.precision!==null&&(p=o.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_t=ot!==void 0?ot.length:0;let qt=0;Z.morphAttributes.position!==void 0&&(qt=1),Z.morphAttributes.normal!==void 0&&(qt=2),Z.morphAttributes.color!==void 0&&(qt=3);let pe,Ae,de,K;if(F){const xe=ni[F];pe=xe.vertexShader,Ae=xe.fragmentShader}else pe=y.vertexShader,Ae=y.fragmentShader,c.update(y),de=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const et=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),kt=H.isInstancedMesh===!0,Ut=H.isBatchedMesh===!0,oe=!!y.map,Qe=!!y.matcap,C=!!ct,be=!!y.aoMap,$t=!!y.lightMap,Bt=!!y.bumpMap,Rt=!!y.normalMap,Re=!!y.displacementMap,Ct=!!y.emissiveMap,Y=!!y.metalnessMap,rt=!!y.roughnessMap,Q=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,k=y.iridescence>0,J=y.sheen>0,st=y.transmission>0,$=Q&&!!y.anisotropyMap,Ot=T&&!!y.clearcoatMap,pt=T&&!!y.clearcoatNormalMap,It=T&&!!y.clearcoatRoughnessMap,Nt=k&&!!y.iridescenceMap,dt=k&&!!y.iridescenceThicknessMap,Et=J&&!!y.sheenColorMap,Vt=J&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,yt=!!y.specularColorMap,jt=!!y.specularIntensityMap,U=st&&!!y.transmissionMap,ht=st&&!!y.thicknessMap,xt=!!y.gradientMap,At=!!y.alphaMap,lt=y.alphaTest>0,nt=!!y.alphaHash,Lt=!!y.extensions;let Zt=Vi;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const Ce={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:Ae,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&H._colorsTexture!==null,instancing:kt,instancingColor:kt&&H.instanceColor!==null,instancingMorph:kt&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:er,alphaToCoverage:!!y.alphaToCoverage,map:oe,matcap:Qe,envMap:C,envMapMode:C&&ct.mapping,envMapCubeUVHeight:W,aoMap:be,lightMap:$t,bumpMap:Bt,normalMap:Rt,displacementMap:h&&Re,emissiveMap:Ct,normalMapObjectSpace:Rt&&y.normalMapType===Zf,normalMapTangentSpace:Rt&&y.normalMapType===Zd,metalnessMap:Y,roughnessMap:rt,anisotropy:Q,anisotropyMap:$,clearcoat:T,clearcoatMap:Ot,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:x,iridescence:k,iridescenceMap:Nt,iridescenceThicknessMap:dt,sheen:J,sheenColorMap:Et,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:yt,specularIntensityMap:jt,transmission:st,transmissionMap:U,thicknessMap:ht,gradientMap:xt,opaque:y.transparent===!1&&y.blending===$o&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:nt,combine:y.combine,mapUv:oe&&_(y.map.channel),aoMapUv:be&&_(y.aoMap.channel),lightMapUv:$t&&_(y.lightMap.channel),bumpMapUv:Bt&&_(y.bumpMap.channel),normalMapUv:Rt&&_(y.normalMap.channel),displacementMapUv:Re&&_(y.displacementMap.channel),emissiveMapUv:Ct&&_(y.emissiveMap.channel),metalnessMapUv:Y&&_(y.metalnessMap.channel),roughnessMapUv:rt&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:Ot&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(y.sheenRoughnessMap.channel),specularMapUv:Ft&&_(y.specularMap.channel),specularColorMapUv:yt&&_(y.specularColorMap.channel),specularIntensityMapUv:jt&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:ht&&_(y.thicknessMap.channel),alphaMapUv:At&&_(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Rt||Q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(oe||At),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:qt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:oe&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:Ct&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function f(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(E(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function E(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=g[y.type];let L;if(M){const z=ni[M];L=k0.clone(z.uniforms)}else L=y.uniforms;return L}function R(y,M){let L;for(let z=0,H=u.length;z<H;z++){const q=u[z];if(q.cacheKey===M){L=q,++L.usedTimes;break}}return L===void 0&&(L=new px(n,M,y,r),u.push(L)),L}function w(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:I}}function vx(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:r}}function Mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ju(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qu(){const n=[];let t=0;const e=[],i=[],o=[];function r(){t=0,e.length=0,i.length=0,o.length=0}function s(d,h,p,g,_,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function a(d,h,p,g,_,m){const f=s(d,h,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?o.push(f):e.push(f)}function c(d,h,p,g,_,m){const f=s(d,h,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?o.unshift(f):e.unshift(f)}function l(d,h){e.length>1&&e.sort(d||Mx),i.length>1&&i.sort(h||Ju),o.length>1&&o.sort(h||Ju)}function u(){for(let d=t,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:o,init:r,push:a,unshift:c,finish:u,sort:l}}function yx(){let n=new WeakMap;function t(i,o){const r=n.get(i);let s;return r===void 0?(s=new Qu,n.set(i,[s])):o>=r.length?(s=new Qu,r.push(s)):s=r[o],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Ex(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let bx=0;function wx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tx(n){const t=new Sx,e=Ex(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const o=new D,r=new Be,s=new Be;function a(l){let u=0,d=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,E=0,b=0,v=0,R=0,w=0,A=0;l.sort(wx);for(let y=0,M=l.length;y<M;y++){const L=l[y],z=L.color,H=L.intensity,q=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*H,d+=z.g*H,h+=z.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],H);A++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ct=L.shadow,W=e.get(L);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=X,p++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const ct=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,ct.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=ct.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Z,v++}_++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const ct=L.shadow,W=e.get(L);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,W.shadowCameraNear=ct.camera.near,W.shadowCameraFar=ct.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=A,i.version=bx++)}function c(l,u){let d=0,h=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){const b=l[f];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(b.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function td(n){const t=new Tx(n),e=[],i=[];function o(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function s(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:s}}function Ax(n){let t=new WeakMap;function e(o,r=0){const s=t.get(o);let a;return s===void 0?(a=new td(n),t.set(o,[a])):r>=s.length?(a=new td(n),s.push(a)):a=s[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Px(n,t,e){let i=new al;const o=new ie,r=new ie,s=new Ve,a=new J0({depthPacking:Kf}),c=new Q0,l={},u=e.maxTextureSize,d={[$i]:wn,[wn]:$i,[dn]:dn},h=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Je;g.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zd;let f=this.type;this.render=function(w,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Gi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=f!==xi&&this.type===xi,q=f===xi&&this.type!==xi;for(let Z=0,X=w.length;Z<X;Z++){const ct=w[Z],W=ct.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),r.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/F.x),o.x=r.x*F.x,W.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/F.y),o.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||H===!0||q===!0){const _t=this.type!==xi?{minFilter:$n,magFilter:$n}:{};W.map!==null&&W.map.dispose(),W.map=new vo(o.x,o.y,_t),W.map.texture.name=ct.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ot=W.getViewportCount();for(let _t=0;_t<ot;_t++){const qt=W.getViewport(_t);s.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),z.viewport(s),W.updateMatrices(ct,_t),i=W.getFrustum(),v(A,I,W.camera,ct,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&E(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,L)};function E(w,A){const I=t.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vo(o.x,o.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,I,h,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,I,p,_,null)}function b(w,A,I,y){let M=null;const L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=M.uuid,H=A.uuid;let q=l[z];q===void 0&&(q={},l[z]=q);let Z=q[H];Z===void 0&&(Z=M.clone(),q[H]=Z,A.addEventListener("dispose",R)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,y===xi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=I}return M}function v(w,A,I,y,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const H=t.update(w),q=w.material;if(Array.isArray(q)){const Z=H.groups;for(let X=0,ct=Z.length;X<ct;X++){const W=Z[X],F=q[W.materialIndex];if(F&&F.visible){const ot=b(w,F,y,M);w.onBeforeShadow(n,w,A,I,H,ot,W),n.renderBufferDirect(I,null,H,ot,w,W),w.onAfterShadow(n,w,A,I,H,ot,W)}}}else if(q.visible){const Z=b(w,q,y,M);w.onBeforeShadow(n,w,A,I,H,Z,null),n.renderBufferDirect(I,null,H,Z,w,null),w.onAfterShadow(n,w,A,I,H,Z,null)}}const z=w.children;for(let H=0,q=z.length;H<q;H++)v(z[H],A,I,y,M)}function R(w){w.target.removeEventListener("dispose",R);for(const I in l){const y=l[I],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Lx={[Ja]:Qa,[tc]:ic,[ec]:oc,[Jo]:nc,[Qa]:Ja,[ic]:tc,[oc]:ec,[nc]:Jo};function Dx(n,t){function e(){let U=!1;const ht=new Ve;let xt=null;const At=new Ve(0,0,0,0);return{setMask:function(lt){xt!==lt&&!U&&(n.colorMask(lt,lt,lt,lt),xt=lt)},setLocked:function(lt){U=lt},setClear:function(lt,nt,Lt,Zt,Ce){Ce===!0&&(lt*=Zt,nt*=Zt,Lt*=Zt),ht.set(lt,nt,Lt,Zt),At.equals(ht)===!1&&(n.clearColor(lt,nt,Lt,Zt),At.copy(ht))},reset:function(){U=!1,xt=null,At.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,xt=null,At=null,lt=null;return{setReversed:function(nt){if(ht!==nt){const Lt=t.get("EXT_clip_control");nt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;const Zt=lt;lt=null,this.setClear(Zt)}},getReversed:function(){return ht},setTest:function(nt){nt?et(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(nt){xt!==nt&&!U&&(n.depthMask(nt),xt=nt)},setFunc:function(nt){if(ht&&(nt=Lx[nt]),At!==nt){switch(nt){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=nt}},setLocked:function(nt){U=nt},setClear:function(nt){lt!==nt&&(ht&&(nt=1-nt),n.clearDepth(nt),lt=nt)},reset:function(){U=!1,xt=null,At=null,lt=null,ht=!1}}}function o(){let U=!1,ht=null,xt=null,At=null,lt=null,nt=null,Lt=null,Zt=null,Ce=null;return{setTest:function(xe){U||(xe?et(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(xe){ht!==xe&&!U&&(n.stencilMask(xe),ht=xe)},setFunc:function(xe,hi,ti){(xt!==xe||At!==hi||lt!==ti)&&(n.stencilFunc(xe,hi,ti),xt=xe,At=hi,lt=ti)},setOp:function(xe,hi,ti){(nt!==xe||Lt!==hi||Zt!==ti)&&(n.stencilOp(xe,hi,ti),nt=xe,Lt=hi,Zt=ti)},setLocked:function(xe){U=xe},setClear:function(xe){Ce!==xe&&(n.clearStencil(xe),Ce=xe)},reset:function(){U=!1,ht=null,xt=null,At=null,lt=null,nt=null,Lt=null,Zt=null,Ce=null}}}const r=new e,s=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,v=null,R=null,w=null,A=new ee(0,0,0),I=0,y=!1,M=null,L=null,z=null,H=null,q=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ct=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ct>=1):W.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ct>=2);let F=null,ot={};const _t=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),pe=new Ve().fromArray(_t),Ae=new Ve().fromArray(qt);function de(U,ht,xt,At){const lt=new Uint8Array(4),nt=n.createTexture();n.bindTexture(U,nt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<xt;Lt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ht+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return nt}const K={};K[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),et(n.DEPTH_TEST),s.setFunc(Jo),Bt(!1),Rt(jl),et(n.CULL_FACE),be(Gi);function et(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function wt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function kt(U,ht){return d[U]!==ht?(n.bindFramebuffer(U,ht),d[U]=ht,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ut(U,ht){let xt=p,At=!1;if(U){xt=h.get(ht),xt===void 0&&(xt=[],h.set(ht,xt));const lt=U.textures;if(xt.length!==lt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Lt=lt.length;nt<Lt;nt++)xt[nt]=n.COLOR_ATTACHMENT0+nt;xt.length=lt.length,At=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,At=!0);At&&n.drawBuffers(xt)}function oe(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Qe={[fo]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[Sf]:n.FUNC_REVERSE_SUBTRACT};Qe[Ef]=n.MIN,Qe[bf]=n.MAX;const C={[wf]:n.ZERO,[Tf]:n.ONE,[Af]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[If]:n.SRC_ALPHA_SATURATE,[Lf]:n.DST_COLOR,[Cf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[ja]:n.ONE_MINUS_SRC_ALPHA,[Df]:n.ONE_MINUS_DST_COLOR,[Pf]:n.ONE_MINUS_DST_ALPHA,[Uf]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function be(U,ht,xt,At,lt,nt,Lt,Zt,Ce,xe){if(U===Gi){_===!0&&(wt(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),U!==Mf){if(U!==m||xe!==y){if((f!==fo||v!==fo)&&(n.blendEquation(n.FUNC_ADD),f=fo,v=fo),xe)switch(U){case $o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jl:n.blendFunc(n.ONE,n.ONE);break;case Ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,R=null,w=null,A.set(0,0,0),I=0,m=U,y=xe}return}lt=lt||ht,nt=nt||xt,Lt=Lt||At,(ht!==f||lt!==v)&&(n.blendEquationSeparate(Qe[ht],Qe[lt]),f=ht,v=lt),(xt!==E||At!==b||nt!==R||Lt!==w)&&(n.blendFuncSeparate(C[xt],C[At],C[nt],C[Lt]),E=xt,b=At,R=nt,w=Lt),(Zt.equals(A)===!1||Ce!==I)&&(n.blendColor(Zt.r,Zt.g,Zt.b,Ce),A.copy(Zt),I=Ce),m=U,y=!1}function $t(U,ht){U.side===dn?wt(n.CULL_FACE):et(n.CULL_FACE);let xt=U.side===wn;ht&&(xt=!xt),Bt(xt),U.blending===$o&&U.transparent===!1?be(Gi):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Rt(U){U!==xf?(et(n.CULL_FACE),U!==L&&(U===jl?n.cullFace(n.BACK):U===vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),L=U}function Re(U){U!==z&&(X&&n.lineWidth(U),z=U)}function Ct(U,ht,xt){U?(et(n.POLYGON_OFFSET_FILL),(H!==ht||q!==xt)&&(n.polygonOffset(ht,xt),H=ht,q=xt)):wt(n.POLYGON_OFFSET_FILL)}function Y(U){U?et(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function rt(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function Q(U,ht,xt){xt===void 0&&(F===null?xt=n.TEXTURE0+Z-1:xt=F);let At=ot[xt];At===void 0&&(At={type:void 0,texture:void 0},ot[xt]=At),(At.type!==U||At.texture!==ht)&&(F!==xt&&(n.activeTexture(xt),F=xt),n.bindTexture(U,ht||K[U]),At.type=U,At.texture=ht)}function T(){const U=ot[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(U){pe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),pe.copy(U))}function Vt(U){Ae.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ae.copy(U))}function Ft(U,ht){let xt=l.get(ht);xt===void 0&&(xt=new WeakMap,l.set(ht,xt));let At=xt.get(U);At===void 0&&(At=n.getUniformBlockIndex(ht,U.name),xt.set(U,At))}function yt(U,ht){const At=l.get(ht).get(U);c.get(ht)!==At&&(n.uniformBlockBinding(ht,At,U.__bindingPointIndex),c.set(ht,At))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,ot={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,v=null,R=null,w=null,A=new ee(0,0,0),I=0,y=!1,M=null,L=null,z=null,H=null,q=null,pe.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:et,disable:wt,bindFramebuffer:kt,drawBuffers:Ut,useProgram:oe,setBlending:be,setMaterial:$t,setFlipSided:Bt,setCullFace:Rt,setLineWidth:Re,setPolygonOffset:Ct,setScissorTest:Y,activeTexture:rt,bindTexture:Q,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Nt,texImage3D:dt,updateUBOMapping:Ft,uniformBlockBinding:yt,texStorage2D:pt,texStorage3D:It,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:$,compressedTexSubImage3D:Ot,scissor:Et,viewport:Vt,reset:jt}}function Ix(n,t,e,i,o,r,s){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Ds("canvas")}function _(T,x,k){let J=1;const st=Q(T);if((st.width>k||st.height>k)&&(J=k/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(J*st.width),Ot=Math.floor(J*st.height);d===void 0&&(d=g($,Ot));const pt=x?g($,Ot):d;return pt.width=$,pt.height=Ot,pt.getContext("2d").drawImage(T,0,0,$,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+Ot+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,k,J,st=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Ot=st?Ps:ge.getTransfer(J);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Ot===ye?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(T,x){let k;return T?x===null||x===xo||x===Dr?k=n.DEPTH24_STENCIL8:x===yi?k=n.DEPTH32F_STENCIL8:x===Lr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xo||x===Dr?k=n.DEPTH_COMPONENT24:x===yi?k=n.DEPTH_COMPONENT32F:x===Lr&&(k=n.DEPTH_COMPONENT16),k}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$n&&T.minFilter!==oi?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&u.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function I(T){const x=i.get(T);if(x.__webglInit===void 0)return;const k=T.source,J=h.get(k);if(J){const st=J[x.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(T),Object.keys(J).length===0&&h.delete(k)}i.remove(T)}function y(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const k=T.source,J=h.get(k);delete J[x.__cacheKey],s.memory.textures--}function M(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let st=0;st<x.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(x.__webglFramebuffer[J][st]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=T.textures;for(let J=0,st=k.length;J<st;J++){const $=i.get(k[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(k[J])}i.remove(T)}let L=0;function z(){L=0}function H(){const T=L;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),L+=1,T}function q(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){const k=i.get(T);if(T.isVideoTexture&&Y(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function X(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function ct(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){et(k,T,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[ac]:n.REPEAT,[go]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},ot={[$n]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[_o]:n.LINEAR_MIPMAP_LINEAR},_t={[jf]:n.NEVER,[i0]:n.ALWAYS,[Jf]:n.LESS,[jd]:n.LEQUAL,[Qf]:n.EQUAL,[n0]:n.GEQUAL,[t0]:n.GREATER,[e0]:n.NOTEQUAL};function qt(T,x){if(x.type===yi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===oi||x.magFilter===ra||x.magFilter===Xr||x.magFilter===_o||x.minFilter===oi||x.minFilter===ra||x.minFilter===Xr||x.minFilter===_o)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,F[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ot[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ot[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$n||x.minFilter!==Xr&&x.minFilter!==_o||x.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function pe(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const J=x.source;let st=h.get(J);st===void 0&&(st={},h.set(J,st));const $=q(x);if($!==T.__cacheKey){st[$]===void 0&&(st[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),st[$].usedTimes++;const Ot=st[T.__cacheKey];Ot!==void 0&&(st[T.__cacheKey].usedTimes--,Ot.usedTimes===0&&y(x)),T.__cacheKey=$,T.__webglTexture=st[$].texture}return k}function Ae(T,x,k){return Math.floor(Math.floor(T/k)/x)}function de(T,x,k,J){const $=T.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,J,x.data);else{$.sort((dt,Et)=>dt.start-Et.start);let Ot=0;for(let dt=1;dt<$.length;dt++){const Et=$[Ot],Vt=$[dt],Ft=Et.start+Et.count,yt=Ae(Vt.start,x.width,4),jt=Ae(Et.start,x.width,4);Vt.start<=Ft+1&&yt===jt&&Ae(Vt.start+Vt.count-1,x.width,4)===yt?Et.count=Math.max(Et.count,Vt.start+Vt.count-Et.start):(++Ot,$[Ot]=Vt)}$.length=Ot+1;const pt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let dt=0,Et=$.length;dt<Et;dt++){const Vt=$[dt],Ft=Math.floor(Vt.start/4),yt=Math.ceil(Vt.count/4),jt=Ft%x.width,U=Math.floor(Ft/x.width),ht=yt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,jt,U,ht,xt,k,J,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function K(T,x,k){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);const st=pe(T,x),$=x.source;e.bindTexture(J,T.__webglTexture,n.TEXTURE0+k);const Ot=i.get($);if($.version!==Ot.__version||st===!0){e.activeTexture(n.TEXTURE0+k);const pt=ge.getPrimaries(ge.workingColorSpace),It=x.colorSpace===Bi?null:ge.getPrimaries(x.colorSpace),Nt=x.colorSpace===Bi||pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let dt=_(x.image,!1,o.maxTextureSize);dt=rt(x,dt);const Et=r.convert(x.format,x.colorSpace),Vt=r.convert(x.type);let Ft=b(x.internalFormat,Et,Vt,x.colorSpace,x.isVideoTexture);qt(J,x);let yt;const jt=x.mipmaps,U=x.isVideoTexture!==!0,ht=Ot.__version===void 0||st===!0,xt=$.dataReady,At=R(x,dt);if(x.isDepthTexture)Ft=v(x.format===Ur,x.type),ht&&(U?e.texStorage2D(n.TEXTURE_2D,1,Ft,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Et,Vt,null));else if(x.isDataTexture)if(jt.length>0){U&&ht&&e.texStorage2D(n.TEXTURE_2D,At,Ft,jt[0].width,jt[0].height);for(let lt=0,nt=jt.length;lt<nt;lt++)yt=jt[lt],U?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,yt.width,yt.height,Et,Vt,yt.data):e.texImage2D(n.TEXTURE_2D,lt,Ft,yt.width,yt.height,0,Et,Vt,yt.data);x.generateMipmaps=!1}else U?(ht&&e.texStorage2D(n.TEXTURE_2D,At,Ft,dt.width,dt.height),xt&&de(x,dt,Et,Vt)):e.texImage2D(n.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Et,Vt,dt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ft,jt[0].width,jt[0].height,dt.depth);for(let lt=0,nt=jt.length;lt<nt;lt++)if(yt=jt[lt],x.format!==Xn)if(Et!==null)if(U){if(xt)if(x.layerUpdates.size>0){const Lt=Pu(yt.width,yt.height,x.format,x.type);for(const Zt of x.layerUpdates){const Ce=yt.data.subarray(Zt*Lt/yt.data.BYTES_PER_ELEMENT,(Zt+1)*Lt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Zt,yt.width,yt.height,1,Et,Ce)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,dt.depth,Et,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Ft,yt.width,yt.height,dt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,dt.depth,Et,Vt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Ft,yt.width,yt.height,dt.depth,0,Et,Vt,yt.data)}else{U&&ht&&e.texStorage2D(n.TEXTURE_2D,At,Ft,jt[0].width,jt[0].height);for(let lt=0,nt=jt.length;lt<nt;lt++)yt=jt[lt],x.format!==Xn?Et!==null?U?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,yt.width,yt.height,Et,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Ft,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,yt.width,yt.height,Et,Vt,yt.data):e.texImage2D(n.TEXTURE_2D,lt,Ft,yt.width,yt.height,0,Et,Vt,yt.data)}else if(x.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ft,dt.width,dt.height,dt.depth),xt)if(x.layerUpdates.size>0){const lt=Pu(dt.width,dt.height,x.format,x.type);for(const nt of x.layerUpdates){const Lt=dt.data.subarray(nt*lt/dt.data.BYTES_PER_ELEMENT,(nt+1)*lt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,dt.width,dt.height,1,Et,Vt,Lt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,Vt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,dt.width,dt.height,dt.depth,0,Et,Vt,dt.data);else if(x.isData3DTexture)U?(ht&&e.texStorage3D(n.TEXTURE_3D,At,Ft,dt.width,dt.height,dt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,Vt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,dt.width,dt.height,dt.depth,0,Et,Vt,dt.data);else if(x.isFramebufferTexture){if(ht)if(U)e.texStorage2D(n.TEXTURE_2D,At,Ft,dt.width,dt.height);else{let lt=dt.width,nt=dt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Ft,lt,nt,0,Et,Vt,null),lt>>=1,nt>>=1}}else if(jt.length>0){if(U&&ht){const lt=Q(jt[0]);e.texStorage2D(n.TEXTURE_2D,At,Ft,lt.width,lt.height)}for(let lt=0,nt=jt.length;lt<nt;lt++)yt=jt[lt],U?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Et,Vt,yt):e.texImage2D(n.TEXTURE_2D,lt,Ft,Et,Vt,yt);x.generateMipmaps=!1}else if(U){if(ht){const lt=Q(dt);e.texStorage2D(n.TEXTURE_2D,At,Ft,lt.width,lt.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Vt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Et,Vt,dt);m(x)&&f(J),Ot.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function et(T,x,k){if(x.image.length!==6)return;const J=pe(T,x),st=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const $=i.get(st);if(st.version!==$.__version||J===!0){e.activeTexture(n.TEXTURE0+k);const Ot=ge.getPrimaries(ge.workingColorSpace),pt=x.colorSpace===Bi?null:ge.getPrimaries(x.colorSpace),It=x.colorSpace===Bi||Ot===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Nt=x.isCompressedTexture||x.image[0].isCompressedTexture,dt=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!Nt&&!dt?Et[nt]=_(x.image[nt],!0,o.maxCubemapSize):Et[nt]=dt?x.image[nt].image:x.image[nt],Et[nt]=rt(x,Et[nt]);const Vt=Et[0],Ft=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),jt=b(x.internalFormat,Ft,yt,x.colorSpace),U=x.isVideoTexture!==!0,ht=$.__version===void 0||J===!0,xt=st.dataReady;let At=R(x,Vt);qt(n.TEXTURE_CUBE_MAP,x);let lt;if(Nt){U&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,jt,Vt.width,Vt.height);for(let nt=0;nt<6;nt++){lt=Et[nt].mipmaps;for(let Lt=0;Lt<lt.length;Lt++){const Zt=lt[Lt];x.format!==Xn?Ft!==null?U?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,0,0,Zt.width,Zt.height,Ft,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,0,0,Zt.width,Zt.height,Ft,yt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,jt,Zt.width,Zt.height,0,Ft,yt,Zt.data)}}}else{if(lt=x.mipmaps,U&&ht){lt.length>0&&At++;const nt=Q(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(dt){U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,Ft,yt,Et[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Et[nt].width,Et[nt].height,0,Ft,yt,Et[nt].data);for(let Lt=0;Lt<lt.length;Lt++){const Ce=lt[Lt].image[nt].image;U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,0,0,Ce.width,Ce.height,Ft,yt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,jt,Ce.width,Ce.height,0,Ft,yt,Ce.data)}}else{U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,yt,Et[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Ft,yt,Et[nt]);for(let Lt=0;Lt<lt.length;Lt++){const Zt=lt[Lt];U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,0,0,Ft,yt,Zt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,jt,Ft,yt,Zt.image[nt])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),$.__version=st.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function wt(T,x,k,J,st,$){const Ot=r.convert(k.format,k.colorSpace),pt=r.convert(k.type),It=b(k.internalFormat,Ot,pt,k.colorSpace),Nt=i.get(x),dt=i.get(k);if(dt.__renderTarget=x,!Nt.__hasExternalTextures){const Et=Math.max(1,x.width>>$),Vt=Math.max(1,x.height>>$);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,$,It,Et,Vt,x.depth,0,Ot,pt,null):e.texImage2D(st,$,It,Et,Vt,0,Ot,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Ct(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,dt.__webglTexture,0,Re(x)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,dt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(T,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const J=x.depthTexture,st=J&&J.isDepthTexture?J.type:null,$=v(x.stencilBuffer,st),Ot=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Re(x);Ct(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,T)}else{const J=x.textures;for(let st=0;st<J.length;st++){const $=J[st],Ot=r.convert($.format,$.colorSpace),pt=r.convert($.type),It=b($.internalFormat,Ot,pt,$.colorSpace),Nt=Re(x);k&&Ct(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,It,x.width,x.height):Ct(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,It,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,It,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const st=J.__webglTexture,$=Re(x);if(x.depthTexture.format===Ir)Ct(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(x.depthTexture.format===Ur)Ct(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function oe(T){const x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const st=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),x.__depthDisposeCallback=st}x.__boundDepthTexture=J}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const J=T.texture.mipmaps;J&&J.length>0?Ut(x.__webglFramebuffer[0],T):Ut(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),kt(x.__webglDepthbuffer[J],T,!1);else{const st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}else{const J=T.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),kt(x.__webglDepthbuffer,T,!1);else{const st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(T,x,k){const J=i.get(T);x!==void 0&&wt(J.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&oe(T)}function C(T){const x=T.texture,k=i.get(T),J=i.get(x);T.addEventListener("dispose",A);const st=T.textures,$=T.isWebGLCubeRenderTarget===!0,Ot=st.length>1;if(Ot||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,s.memory.textures++),$){k.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[pt]=[];for(let It=0;It<x.mipmaps.length;It++)k.__webglFramebuffer[pt][It]=n.createFramebuffer()}else k.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let pt=0;pt<x.mipmaps.length;pt++)k.__webglFramebuffer[pt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let pt=0,It=st.length;pt<It;pt++){const Nt=i.get(st[pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Ct(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){const It=st[pt];k.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[pt]);const Nt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),Et=b(It.internalFormat,Nt,dt,It.colorSpace,T.isXRRenderTarget===!0),Vt=Re(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Et,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,k.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),qt(n.TEXTURE_CUBE_MAP,x);for(let pt=0;pt<6;pt++)if(x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)wt(k.__webglFramebuffer[pt][It],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else wt(k.__webglFramebuffer[pt],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(x)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let pt=0,It=st.length;pt<It;pt++){const Nt=st[pt],dt=i.get(Nt);let Et=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Et=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,dt.__webglTexture),qt(Et,Nt),wt(k.__webglFramebuffer,T,Nt,n.COLOR_ATTACHMENT0+pt,Et,0),m(Nt)&&f(Et)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),qt(pt,x),x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)wt(k.__webglFramebuffer[It],T,x,n.COLOR_ATTACHMENT0,pt,It);else wt(k.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,pt,0);m(x)&&f(pt),e.unbindTexture()}T.depthBuffer&&oe(T)}function be(T){const x=T.textures;for(let k=0,J=x.length;k<J;k++){const st=x[k];if(m(st)){const $=E(T),Ot=i.get(st).__webglTexture;e.bindTexture($,Ot),f($),e.unbindTexture()}}}const $t=[],Bt=[];function Rt(T){if(T.samples>0){if(Ct(T)===!1){const x=T.textures,k=T.width,J=T.height;let st=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(T),pt=x.length>1;if(pt)for(let Nt=0;Nt<x.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const It=T.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<x.length;Nt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const dt=i.get(x[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,st,n.NEAREST),c===!0&&($t.length=0,Bt.length=0,$t.push(n.COLOR_ATTACHMENT0+Nt),T.depthBuffer&&T.resolveDepthBuffer===!1&&($t.push($),Bt.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Nt=0;Nt<x.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const dt=i.get(x[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Re(T){return Math.min(o.maxSamples,T.samples)}function Ct(T){const x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Y(T){const x=s.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function rt(T,x){const k=T.colorSpace,J=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==er&&k!==Bi&&(ge.getTransfer(k)===ye?(J!==Xn||st!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ct,this.setTextureCube=W,this.rebindTextures=Qe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Ct}function Ux(n,t){function e(i,o=Bi){let r;const s=ge.getTransfer(o);if(i===ci)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gd)return n.BYTE;if(i===Vd)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===xo)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Xd)return n.ALPHA;if(i===Yd)return n.RGB;if(i===Xn)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===$d)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===Kd)return n.RG;if(i===el)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===vs||i===Ms||i===ys||i===Ss)if(s===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===uc||i===dc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fc||i===pc)return s===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===_c||i===xc||i===vc||i===Mc||i===yc||i===Sc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return s===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Lc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pc)return s===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Uc||i===Nc||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`;class Ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ah(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ki({vertexShader:Nx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zx extends or{constructor(t,e){super();const i=this;let o=null,r=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Ox,f={},E=e.getContextAttributes();let b=null,v=null;const R=[],w=[],A=new ie;let I=null;const y=new On;y.viewport=new Ve;const M=new On;M.viewport=new Ve;const L=[y,M],z=new op;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=R[K];return et===void 0&&(et=new Ta,R[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=R[K];return et===void 0&&(et=new Ta,R[K]=et),et.getGripSpace()},this.getHand=function(K){let et=R[K];return et===void 0&&(et=new Ta,R[K]=et),et.getHandSpace()};function Z(K){const et=w.indexOf(K.inputSource);if(et===-1)return;const wt=R[et];wt!==void 0&&(wt.update(K.inputSource,K.frame,l||s),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",ct);for(let K=0;K<R.length;K++){const et=w[K];et!==null&&(w[K]=null,R[K].disconnect(et))}H=null,q=null,m.reset();for(const K in f)delete f[K];t.setRenderTarget(b),p=null,h=null,d=null,o=null,v=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(o,e)),d},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(b=t.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",X),o.addEventListener("inputsourceschange",ct),E.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,kt=null,Ut=null;E.depth&&(Ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=E.stencil?Ur:Ir,kt=E.stencil?Dr:xo);const oe={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(oe),o.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new vo(h.textureWidth,h.textureHeight,{format:Xn,type:ci,depthTexture:new sh(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const wt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(o,e,wt),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new vo(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await o.requestReferenceSpace(a),de.setContext(o),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(K){for(let et=0;et<K.removed.length;et++){const wt=K.removed[et],kt=w.indexOf(wt);kt>=0&&(w[kt]=null,R[kt].disconnect(wt))}for(let et=0;et<K.added.length;et++){const wt=K.added[et];let kt=w.indexOf(wt);if(kt===-1){for(let oe=0;oe<R.length;oe++)if(oe>=w.length){w.push(wt),kt=oe;break}else if(w[oe]===null){w[oe]=wt,kt=oe;break}if(kt===-1)break}const Ut=R[kt];Ut&&Ut.connect(wt)}}const W=new D,F=new D;function ot(K,et,wt){W.setFromMatrixPosition(et.matrixWorld),F.setFromMatrixPosition(wt.matrixWorld);const kt=W.distanceTo(F),Ut=et.projectionMatrix.elements,oe=wt.projectionMatrix.elements,Qe=Ut[14]/(Ut[10]-1),C=Ut[14]/(Ut[10]+1),be=(Ut[9]+1)/Ut[5],$t=(Ut[9]-1)/Ut[5],Bt=(Ut[8]-1)/Ut[0],Rt=(oe[8]+1)/oe[0],Re=Qe*Bt,Ct=Qe*Rt,Y=kt/(-Bt+Rt),rt=Y*-Bt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(rt),K.translateZ(Y),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Q=Qe+Y,T=C+Y,x=Re-rt,k=Ct+(kt-rt),J=be*C/T*Q,st=$t*C/T*Q;K.projectionMatrix.makePerspective(x,k,J,st,Q,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _t(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let et=K.near,wt=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),z.near=M.near=y.near=et,z.far=M.far=y.far=wt,(H!==z.near||q!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,q=z.far),z.layers.mask=K.layers.mask|6,y.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const kt=K.parent,Ut=z.cameras;_t(z,kt);for(let oe=0;oe<Ut.length;oe++)_t(Ut[oe],kt);Ut.length===2?ot(z,y,M):z.projectionMatrix.copy(y.projectionMatrix),qt(K,z,kt)};function qt(K,et,wt){wt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return f[K]};let pe=null;function Ae(K,et){if(u=et.getViewerPose(l||s),g=et,u!==null){const wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let kt=!1;wt.length!==z.cameras.length&&(z.cameras.length=0,kt=!0);for(let C=0;C<wt.length;C++){const be=wt[C];let $t=null;if(p!==null)$t=p.getViewport(be);else{const Rt=d.getViewSubImage(h,be);$t=Rt.viewport,C===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let Bt=L[C];Bt===void 0&&(Bt=new On,Bt.layers.enable(C),Bt.viewport=new Ve,L[C]=Bt),Bt.matrix.fromArray(be.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(be.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set($t.x,$t.y,$t.width,$t.height),C===0&&(z.matrix.copy(Bt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),kt===!0&&z.cameras.push(Bt)}const Ut=o.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const C=d.getDepthInformation(wt[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(Ut&&Ut.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let C=0;C<wt.length;C++){const be=wt[C].camera;if(be){let $t=f[be];$t||($t=new ah,f[be]=$t);const Bt=d.getCameraImage(be);$t.sourceTexture=Bt}}}}for(let wt=0;wt<R.length;wt++){const kt=w[wt],Ut=R[wt];kt!==null&&Ut!==void 0&&Ut.update(kt,et,l||s)}pe&&pe(K,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const de=new dh;de.setAnimationLoop(Ae),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const co=new Dn,Bx=new Be;function kx(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ih(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function o(m,f,E,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,E,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===wn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===wn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=t.get(f),b=E.envMap,v=E.envMapRotation;b&&(m.envMap.value=b,co.copy(v),co.x*=-1,co.y*=-1,co.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(co)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Hx(n,t,e,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;i.uniformBlockBinding(E,v)}function l(E,b){let v=o[E.id];v===void 0&&(g(E),v=u(E),o[E.id]=v,E.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(E,R);const w=t.render.frame;r[E.id]!==w&&(h(E),r[E.id]=w)}function u(E){const b=d();E.__bindingPointIndex=b;const v=n.createBuffer(),R=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let E=0;E<a;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){const b=o[E.id],v=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=v.length;w<A;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=I.length;y<M;y++){const L=I[y];if(p(L,w,y,R)===!0){const z=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let Z=0;Z<H.length;Z++){const X=H[Z],ct=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,z+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,b,v,R){const w=E.value,A=b+"_"+v;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const I=R[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(E){const b=E.uniforms;let v=0;const R=16;for(let A=0,I=b.length;A<I;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,L=y.length;M<L;M++){const z=y[M],H=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Z=H.length;q<Z;q++){const X=H[q],ct=_(X),W=v%R,F=W%ct.boundary,ot=W+F;v+=F,ot!==0&&R-ot<ct.storage&&(v+=R-ot),z.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=ct.storage}}}const w=v%R;return w>0&&(v+=R-w),E.__size=v,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function f(){for(const E in o)n.deleteBuffer(o[E]);s=[],o={},r={}}return{bind:c,update:l,dispose:f}}class Gx{constructor(t={}){const{canvas:e=M0(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=En;let w=0,A=0,I=null,y=-1,M=null;const L=new Ve,z=new Ve;let H=null;const q=new ee(0);let Z=0,X=e.width,ct=e.height,W=1,F=null,ot=null;const _t=new Ve(0,0,X,ct),qt=new Ve(0,0,X,ct);let pe=!1;const Ae=new al;let de=!1,K=!1;const et=new Be,wt=new D,kt=new Ve,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Qe(){return I===null?W:1}let C=i;function be(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",lt,!1),C===null){const O="webgl2";if(C=be(O,S),C===null)throw be(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $t,Bt,Rt,Re,Ct,Y,rt,Q,T,x,k,J,st,$,Ot,pt,It,Nt,dt,Et,Vt,Ft,yt,jt;function U(){$t=new Jg(C),$t.init(),Ft=new Ux(C,$t),Bt=new qg(C,$t,t,Ft),Rt=new Dx(C,$t),Bt.reversedDepthBuffer&&h&&Rt.buffers.depth.setReversed(!0),Re=new e_(C),Ct=new vx,Y=new Ix(C,$t,Rt,Ct,Bt,Ft,Re),rt=new Yg(v),Q=new jg(v),T=new ap(C),yt=new Vg(C,T),x=new Qg(C,T,Re,yt),k=new i_(C,x,T,Re),dt=new n_(C,Bt,Y),pt=new Xg(Ct),J=new xx(v,rt,Q,$t,Bt,yt,pt),st=new kx(v,Ct),$=new yx,Ot=new Ax($t),Nt=new Gg(v,rt,Q,Rt,k,p,c),It=new Px(v,k,Bt),jt=new Hx(C,Re,Bt,Rt),Et=new Wg(C,$t,Re),Vt=new t_(C,$t,Re),Re.programs=J.programs,v.capabilities=Bt,v.extensions=$t,v.properties=Ct,v.renderLists=$,v.shadowMap=It,v.state=Rt,v.info=Re}U();const ht=new zx(v,C);this.xr=ht,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=$t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=$t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(X,ct,!1))},this.getSize=function(S){return S.set(X,ct)},this.setSize=function(S,O,G=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ct=O,e.width=Math.floor(S*W),e.height=Math.floor(O*W),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(X*W,ct*W).floor()},this.setDrawingBufferSize=function(S,O,G){X=S,ct=O,W=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,O,G,V){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,O,G,V),Rt.viewport(L.copy(_t).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(qt)},this.setScissor=function(S,O,G,V){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,O,G,V),Rt.scissor(z.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){Rt.setScissorTest(pe=S)},this.setOpaqueSort=function(S){F=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,G=!0){let V=0;if(S){let B=!1;if(I!==null){const ut=I.texture.format;B=ut===nl||ut===el||ut===tl}if(B){const ut=I.texture.type,St=ut===ci||ut===xo||ut===Lr||ut===Dr||ut===Jc||ut===Qc,Pt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),Gt=Pt.r,Wt=Pt.g,zt=Pt.b;St?(g[0]=Gt,g[1]=Wt,g[2]=zt,g[3]=Tt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Gt,_[1]=Wt,_[2]=zt,_[3]=Tt,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}O&&(V|=C.DEPTH_BUFFER_BIT),G&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Nt.dispose(),$.dispose(),Ot.dispose(),Ct.dispose(),rt.dispose(),Q.dispose(),k.dispose(),yt.dispose(),jt.dispose(),J.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ti),ht.removeEventListener("sessionend",ql),eo.stop()};function xt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Re.autoReset,O=It.enabled,G=It.autoUpdate,V=It.needsUpdate,B=It.type;U(),Re.autoReset=S,It.enabled=O,It.autoUpdate=G,It.needsUpdate=V,It.type=B}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){const O=S.target;O.removeEventListener("dispose",nt),Lt(O)}function Lt(S){Zt(S),Ct.remove(S)}function Zt(S){const O=Ct.get(S).programs;O!==void 0&&(O.forEach(function(G){J.releaseProgram(G)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,V,B,ut){O===null&&(O=Ut);const St=B.isMesh&&B.matrixWorld.determinant()<0,Pt=hf(S,O,G,V,B);Rt.setMaterial(V,St);let Tt=G.index,Gt=1;if(V.wireframe===!0){if(Tt=x.getWireframeAttribute(G),Tt===void 0)return;Gt=2}const Wt=G.drawRange,zt=G.attributes.position;let re=Wt.start*Gt,Me=(Wt.start+Wt.count)*Gt;ut!==null&&(re=Math.max(re,ut.start*Gt),Me=Math.min(Me,(ut.start+ut.count)*Gt)),Tt!==null?(re=Math.max(re,0),Me=Math.min(Me,Tt.count)):zt!=null&&(re=Math.max(re,0),Me=Math.min(Me,zt.count));const He=Me-re;if(He<0||He===1/0)return;yt.setup(B,V,Pt,G,Tt);let De,we=Et;if(Tt!==null&&(De=T.get(Tt),we=Vt,we.setIndex(De)),B.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*Qe()),we.setMode(C.LINES)):we.setMode(C.TRIANGLES);else if(B.isLine){let Ht=V.linewidth;Ht===void 0&&(Ht=1),Rt.setLineWidth(Ht*Qe()),B.isLineSegments?we.setMode(C.LINES):B.isLineLoop?we.setMode(C.LINE_LOOP):we.setMode(C.LINE_STRIP)}else B.isPoints?we.setMode(C.POINTS):B.isSprite&&we.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))we.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ht=B._multiDrawStarts,Oe=B._multiDrawCounts,me=B._multiDrawCount,Tn=Tt?T.get(Tt).bytesPerElement:1,wo=Ct.get(V).currentProgram.getUniforms();for(let An=0;An<me;An++)wo.setValue(C,"_gl_DrawID",An),we.render(Ht[An]/Tn,Oe[An])}else if(B.isInstancedMesh)we.renderInstances(re,He,B.count);else if(G.isInstancedBufferGeometry){const Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Oe=Math.min(G.instanceCount,Ht);we.renderInstances(re,He,Oe)}else we.render(re,He)};function Ce(S,O,G){S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,qr(S,O,G),S.side=$i,S.needsUpdate=!0,qr(S,O,G),S.side=dn):qr(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),f=Ot.get(G),f.init(O),b.push(f),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==G&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const V=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ut=B.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){const Pt=ut[St];Ce(Pt,G,B),V.add(Pt)}else Ce(ut,G,B),V.add(ut)}),f=b.pop(),V},this.compileAsync=function(S,O,G=null){const V=this.compile(S,O,G);return new Promise(B=>{function ut(){if(V.forEach(function(St){Ct.get(St).currentProgram.isReady()&&V.delete(St)}),V.size===0){B(S);return}setTimeout(ut,10)}$t.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let xe=null;function hi(S){xe&&xe(S)}function ti(){eo.stop()}function ql(){eo.start()}const eo=new dh;eo.setAnimationLoop(hi),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(S){xe=S,ht.setAnimationLoop(S),S===null?eo.stop():eo.start()},ht.addEventListener("sessionstart",ti),ht.addEventListener("sessionend",ql),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),f=Ot.get(S,b.length),f.init(O),b.push(f),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ae.setFromProjectionMatrix(et,ri,O.reversedDepth),K=this.localClippingEnabled,de=pt.init(this.clippingPlanes,K),m=$.get(S,E.length),m.init(),E.push(m),ht.enabled===!0&&ht.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&ia(ut,O,-1/0,v.sortObjects)}ia(S,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,ot),oe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,oe&&Nt.addToRenderList(m,S),this.info.render.frame++,de===!0&&pt.beginShadows();const G=f.state.shadowsArray;It.render(G,S,O),de===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ut=O.cameras;if(B.length>0)for(let St=0,Pt=ut.length;St<Pt;St++){const Tt=ut[St];Yl(V,B,S,Tt)}oe&&Nt.render(S);for(let St=0,Pt=ut.length;St<Pt;St++){const Tt=ut[St];Xl(m,S,Tt,Tt.viewport)}}else B.length>0&&Yl(V,B,S,O),oe&&Nt.render(S),Xl(m,S,O);I!==null&&A===0&&(Y.updateMultisampleRenderTarget(I),Y.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),yt.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],de===!0&&pt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ia(S,O,G,V){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ae.intersectsSprite(S)){V&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(et);const St=k.update(S),Pt=S.material;Pt.visible&&m.push(S,St,Pt,G,kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ae.intersectsObject(S))){const St=k.update(S),Pt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),kt.copy(St.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(et)),Array.isArray(Pt)){const Tt=St.groups;for(let Gt=0,Wt=Tt.length;Gt<Wt;Gt++){const zt=Tt[Gt],re=Pt[zt.materialIndex];re&&re.visible&&m.push(S,St,re,G,kt.z,zt)}}else Pt.visible&&m.push(S,St,Pt,G,kt.z,null)}}const ut=S.children;for(let St=0,Pt=ut.length;St<Pt;St++)ia(ut[St],O,G,V)}function Xl(S,O,G,V){const B=S.opaque,ut=S.transmissive,St=S.transparent;f.setupLightsView(G),de===!0&&pt.setGlobalState(v.clippingPlanes,G),V&&Rt.viewport(L.copy(V)),B.length>0&&Wr(B,O,G),ut.length>0&&Wr(ut,O,G),St.length>0&&Wr(St,O,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Yl(S,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new vo(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?kr:ci,minFilter:_o,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const ut=f.state.transmissionRenderTarget[V.id],St=V.viewport||L;ut.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Nt.render(G);const Wt=v.toneMapping;v.toneMapping=Vi;const zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),de===!0&&pt.setGlobalState(v.clippingPlanes,V),Wr(S,G,V),Y.updateMultisampleRenderTarget(ut),Y.updateRenderTargetMipmap(ut),$t.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Me=0,He=O.length;Me<He;Me++){const De=O[Me],we=De.object,Ht=De.geometry,Oe=De.material,me=De.group;if(Oe.side===dn&&we.layers.test(V.layers)){const Tn=Oe.side;Oe.side=wn,Oe.needsUpdate=!0,$l(we,G,V,Ht,Oe,me),Oe.side=Tn,Oe.needsUpdate=!0,re=!0}}re===!0&&(Y.updateMultisampleRenderTarget(ut),Y.updateRenderTargetMipmap(ut))}v.setRenderTarget(Pt,Tt,Gt),v.setClearColor(q,Z),zt!==void 0&&(V.viewport=zt),v.toneMapping=Wt}function Wr(S,O,G){const V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ut=S.length;B<ut;B++){const St=S[B],Pt=St.object,Tt=St.geometry,Gt=St.group;let Wt=St.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),Pt.layers.test(G.layers)&&$l(Pt,O,G,Tt,Wt,Gt)}}function $l(S,O,G,V,B,ut){S.onBeforeRender(v,O,G,V,B,ut),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(v,O,G,V,S,ut),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=wn,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,S,ut),B.side=$i,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,S,ut),B.side=dn):v.renderBufferDirect(G,O,V,B,S,ut),S.onAfterRender(v,O,G,V,B,ut)}function qr(S,O,G){O.isScene!==!0&&(O=Ut);const V=Ct.get(S),B=f.state.lights,ut=f.state.shadowsArray,St=B.state.version,Pt=J.getParameters(S,B.state,ut,O,G),Tt=J.getProgramCacheKey(Pt);let Gt=V.programs;V.environment=S.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(S.isMeshStandardMaterial?Q:rt).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",nt),Gt=new Map,V.programs=Gt);let Wt=Gt.get(Tt);if(Wt!==void 0){if(V.currentProgram===Wt&&V.lightsStateVersion===St)return Zl(S,Pt),Wt}else Pt.uniforms=J.getUniforms(S),S.onBeforeCompile(Pt,v),Wt=J.acquireProgram(Pt,Tt),Gt.set(Tt,Wt),V.uniforms=Pt.uniforms;const zt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=pt.uniform),Zl(S,Pt),V.needsLights=pf(S),V.lightsStateVersion=St,V.needsLights&&(zt.ambientLightColor.value=B.state.ambient,zt.lightProbe.value=B.state.probe,zt.directionalLights.value=B.state.directional,zt.directionalLightShadows.value=B.state.directionalShadow,zt.spotLights.value=B.state.spot,zt.spotLightShadows.value=B.state.spotShadow,zt.rectAreaLights.value=B.state.rectArea,zt.ltc_1.value=B.state.rectAreaLTC1,zt.ltc_2.value=B.state.rectAreaLTC2,zt.pointLights.value=B.state.point,zt.pointLightShadows.value=B.state.pointShadow,zt.hemisphereLights.value=B.state.hemi,zt.directionalShadowMap.value=B.state.directionalShadowMap,zt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,zt.spotShadowMap.value=B.state.spotShadowMap,zt.spotLightMatrix.value=B.state.spotLightMatrix,zt.spotLightMap.value=B.state.spotLightMap,zt.pointShadowMap.value=B.state.pointShadowMap,zt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Wt,V.uniformsList=null,Wt}function Kl(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=Es.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Zl(S,O){const G=Ct.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function hf(S,O,G,V,B){O.isScene!==!0&&(O=Ut),Y.resetTextureUnits();const ut=O.fog,St=V.isMeshStandardMaterial?O.environment:null,Pt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:er,Tt=(V.isMeshStandardMaterial?Q:rt).get(V.envMap||St),Gt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,Me=!!G.morphAttributes.color;let He=Vi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(He=v.toneMapping);const De=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=De!==void 0?De.length:0,Ht=Ct.get(V),Oe=f.state.lights;if(de===!0&&(K===!0||S!==M)){const hn=S===M&&V.id===y;pt.setState(V,S,hn)}let me=!1;V.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Oe.state.version||Ht.outputColorSpace!==Pt||B.isBatchedMesh&&Ht.batching===!1||!B.isBatchedMesh&&Ht.batching===!0||B.isBatchedMesh&&Ht.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ht.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ht.instancing===!1||!B.isInstancedMesh&&Ht.instancing===!0||B.isSkinnedMesh&&Ht.skinning===!1||!B.isSkinnedMesh&&Ht.skinning===!0||B.isInstancedMesh&&Ht.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ht.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ht.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ht.instancingMorph===!1&&B.morphTexture!==null||Ht.envMap!==Tt||V.fog===!0&&Ht.fog!==ut||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==pt.numPlanes||Ht.numIntersection!==pt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Wt||Ht.morphTargets!==zt||Ht.morphNormals!==re||Ht.morphColors!==Me||Ht.toneMapping!==He||Ht.morphTargetsCount!==we)&&(me=!0):(me=!0,Ht.__version=V.version);let Tn=Ht.currentProgram;me===!0&&(Tn=qr(V,O,B));let wo=!1,An=!1,fr=!1;const ze=Tn.getUniforms(),Un=Ht.uniforms;if(Rt.useProgram(Tn.program)&&(wo=!0,An=!0,fr=!0),V.id!==y&&(y=V.id,An=!0),wo||M!==S){Rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ze.setValue(C,"projectionMatrix",S.projectionMatrix),ze.setValue(C,"viewMatrix",S.matrixWorldInverse);const yn=ze.map.cameraPosition;yn!==void 0&&yn.setValue(C,wt.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&ze.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ze.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,An=!0,fr=!0)}if(B.isSkinnedMesh){ze.setOptional(C,B,"bindMatrix"),ze.setOptional(C,B,"bindMatrixInverse");const hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ze.setValue(C,"boneTexture",hn.boneTexture,Y))}B.isBatchedMesh&&(ze.setOptional(C,B,"batchingTexture"),ze.setValue(C,"batchingTexture",B._matricesTexture,Y),ze.setOptional(C,B,"batchingIdTexture"),ze.setValue(C,"batchingIdTexture",B._indirectTexture,Y),ze.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue(C,"batchingColorTexture",B._colorsTexture,Y));const Nn=G.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&dt.update(B,G,Tn),(An||Ht.receiveShadow!==B.receiveShadow)&&(Ht.receiveShadow=B.receiveShadow,ze.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Tt,Un.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Un.envMapIntensity.value=O.environmentIntensity),An&&(ze.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&ff(Un,fr),ut&&V.fog===!0&&st.refreshFogUniforms(Un,ut),st.refreshMaterialUniforms(Un,V,W,ct,f.state.transmissionRenderTarget[S.id]),Es.upload(C,Kl(Ht),Un,Y)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Es.upload(C,Kl(Ht),Un,Y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ze.setValue(C,"center",B.center),ze.setValue(C,"modelViewMatrix",B.modelViewMatrix),ze.setValue(C,"normalMatrix",B.normalMatrix),ze.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const hn=V.uniformsGroups;for(let yn=0,oa=hn.length;yn<oa;yn++){const no=hn[yn];jt.update(no,Tn),jt.bind(no,Tn)}}return Tn}function ff(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function pf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,G){const V=Ct.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ct.get(S.texture).__webglTexture=O,Ct.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const G=Ct.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const mf=C.createFramebuffer();this.setRenderTarget=function(S,O=0,G=0){I=S,w=O,A=G;let V=!0,B=null,ut=!1,St=!1;if(S){const Tt=Ct.get(S);if(Tt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Tt.__webglFramebuffer===void 0)Y.setupRenderTarget(S);else if(Tt.__hasExternalTextures)Y.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const zt=S.depthTexture;if(Tt.__boundDepthTexture!==zt){if(zt!==null&&Ct.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(S)}}const Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(St=!0);const Wt=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?B=Wt[O][G]:B=Wt[O],ut=!0):S.samples>0&&Y.useMultisampledRTT(S)===!1?B=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[G]:B=Wt,L.copy(S.viewport),z.copy(S.scissor),H=S.scissorTest}else L.copy(_t).multiplyScalar(W).floor(),z.copy(qt).multiplyScalar(W).floor(),H=pe;if(G!==0&&(B=mf),Rt.bindFramebuffer(C.FRAMEBUFFER,B)&&V&&Rt.drawBuffers(S,B),Rt.viewport(L),Rt.scissor(z),Rt.setScissorTest(H),ut){const Tt=Ct.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,G)}else if(St){const Tt=O;for(let Gt=0;Gt<S.textures.length;Gt++){const Wt=Ct.get(S.textures[Gt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,G,Tt)}}else if(S!==null&&G!==0){const Tt=Ct.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Tt.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(S,O,G,V,B,ut,St,Pt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt){Rt.bindFramebuffer(C.FRAMEBUFFER,Tt);try{const Gt=S.textures[Pt],Wt=Gt.format,zt=Gt.type;if(!Bt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-V&&G>=0&&G<=S.height-B&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pt),C.readPixels(O,G,V,B,Ft.convert(Wt),Ft.convert(zt),ut))}finally{const Gt=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(C.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,V,B,ut,St,Pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt)if(O>=0&&O<=S.width-V&&G>=0&&G<=S.height-B){Rt.bindFramebuffer(C.FRAMEBUFFER,Tt);const Gt=S.textures[Pt],Wt=Gt.format,zt=Gt.type;if(!Bt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,re),C.bufferData(C.PIXEL_PACK_BUFFER,ut.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pt),C.readPixels(O,G,V,B,Ft.convert(Wt),Ft.convert(zt),0);const Me=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(C.FRAMEBUFFER,Me);const He=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await y0(C,He,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,re),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ut),C.deleteBuffer(re),C.deleteSync(He),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,G=0){const V=Math.pow(2,-G),B=Math.floor(S.image.width*V),ut=Math.floor(S.image.height*V),St=O!==null?O.x:0,Pt=O!==null?O.y:0;Y.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,St,Pt,B,ut),Rt.unbindTexture()};const gf=C.createFramebuffer(),_f=C.createFramebuffer();this.copyTextureToTexture=function(S,O,G=null,V=null,B=0,ut=null){ut===null&&(B!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=B,B=0):ut=0);let St,Pt,Tt,Gt,Wt,zt,re,Me,He;const De=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(G!==null)St=G.max.x-G.min.x,Pt=G.max.y-G.min.y,Tt=G.isBox3?G.max.z-G.min.z:1,Gt=G.min.x,Wt=G.min.y,zt=G.isBox3?G.min.z:0;else{const Nn=Math.pow(2,-B);St=Math.floor(De.width*Nn),Pt=Math.floor(De.height*Nn),S.isDataArrayTexture?Tt=De.depth:S.isData3DTexture?Tt=Math.floor(De.depth*Nn):Tt=1,Gt=0,Wt=0,zt=0}V!==null?(re=V.x,Me=V.y,He=V.z):(re=0,Me=0,He=0);const we=Ft.convert(O.format),Ht=Ft.convert(O.type);let Oe;O.isData3DTexture?(Y.setTexture3D(O,0),Oe=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Y.setTexture2DArray(O,0),Oe=C.TEXTURE_2D_ARRAY):(Y.setTexture2D(O,0),Oe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const me=C.getParameter(C.UNPACK_ROW_LENGTH),Tn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wo=C.getParameter(C.UNPACK_SKIP_PIXELS),An=C.getParameter(C.UNPACK_SKIP_ROWS),fr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,De.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,De.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Gt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zt);const ze=S.isDataArrayTexture||S.isData3DTexture,Un=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const Nn=Ct.get(S),hn=Ct.get(O),yn=Ct.get(Nn.__renderTarget),oa=Ct.get(hn.__renderTarget);Rt.bindFramebuffer(C.READ_FRAMEBUFFER,yn.__webglFramebuffer),Rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,oa.__webglFramebuffer);for(let no=0;no<Tt;no++)ze&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,B,zt+no),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,ut,He+no)),C.blitFramebuffer(Gt,Wt,St,Pt,re,Me,St,Pt,C.DEPTH_BUFFER_BIT,C.NEAREST);Rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ct.has(S)){const Nn=Ct.get(S),hn=Ct.get(O);Rt.bindFramebuffer(C.READ_FRAMEBUFFER,gf),Rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,_f);for(let yn=0;yn<Tt;yn++)ze?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nn.__webglTexture,B,zt+yn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nn.__webglTexture,B),Un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,hn.__webglTexture,ut,He+yn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,hn.__webglTexture,ut),B!==0?C.blitFramebuffer(Gt,Wt,St,Pt,re,Me,St,Pt,C.COLOR_BUFFER_BIT,C.NEAREST):Un?C.copyTexSubImage3D(Oe,ut,re,Me,He+yn,Gt,Wt,St,Pt):C.copyTexSubImage2D(Oe,ut,re,Me,Gt,Wt,St,Pt);Rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Un?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Oe,ut,re,Me,He,St,Pt,Tt,we,Ht,De.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Oe,ut,re,Me,He,St,Pt,Tt,we,De.data):C.texSubImage3D(Oe,ut,re,Me,He,St,Pt,Tt,we,Ht,De):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ut,re,Me,St,Pt,we,Ht,De.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ut,re,Me,De.width,De.height,we,De.data):C.texSubImage2D(C.TEXTURE_2D,ut,re,Me,St,Pt,we,Ht,De);C.pixelStorei(C.UNPACK_ROW_LENGTH,me),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wo),C.pixelStorei(C.UNPACK_SKIP_ROWS,An),C.pixelStorei(C.UNPACK_SKIP_IMAGES,fr),ut===0&&O.generateMipmaps&&C.generateMipmap(Oe),Rt.unbindTexture()},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&Y.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Y.setTextureCube(S,0):S.isData3DTexture?Y.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Y.setTexture2DArray(S,0):Y.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,Rt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}function Vx(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,c=new Je;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=ed(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][h]);const g=ed(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ed(n){let t,e,i,o=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const s=new t(r),a=new Kn(s,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/e;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<e;g++){const _=u.getComponent(h,g);a.setComponent(h+d,g,_)}}else s.set(u.array,c);c+=u.count*e}return o!==void 0&&(a.gpuType=o),a}const Fa=new Map;function N(n){const t=n.join("-");return Fa.has(t)||Fa.set(t,new Dt({color:n[0],metalness:n[1],roughness:n[2]})),Fa.get(t)}const _e=[2436149,.92,.3],fe=[1316893,.88,.34],Kt=[8226189,.85,.28],Yn=[9067051,.12,.62],qi=[5978652,.1,.68],an=[2764339,.18,.72],Ue=[13211183,.95,.26],si=[12597803,.4,.5],nd=[7328767,.6,.15],Oa=[15782579,.05,.85],za=new Map;function xn(n){return za.has(n)||za.set(n,new Ie({color:n})),za.get(n)}function tt(n,t,e,i){const o=new it(new ae(...t),e);return o.position.set(...i),n.add(o),o}function Mt(n,t,e,i,o,r,s="z"){const a=new it(new Pe(t,e,i,12),o);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...r),n.add(a),a}function lr(n,t,e,i,o=1){const r=new it(new Ee(t,10,8),e);return r.position.set(...i),r.scale.z=o,n.add(r),r}function Zn(n,t,e){const i=new it(new Ee(.008,6,5),xn(t));return i.position.set(...e),n.add(i),i}function Ti(n,t,e){n.userData[t]=e,n.userData[`${t}Home`]=e.position.clone()}function yo(n,t){const e=new it(new Ee(.085,8,6),new Ie({color:16765803,transparent:!0,opacity:.95}));e.position.set(0,0,t),e.scale.set(1,1,1.9),e.visible=!1,n.add(e),n.userData.flash=e}function So(n,t,e,i){const o=new it(new ae(.02,.02,.02),xn(16769658));o.position.set(t,e,i),o.visible=!1,n.add(o),n.userData.eject=o}function Wx(n,t,e,i=8191851){const o=tt(n,[.014,.024,.018],N(fe),[0,.085,t]);Zn(o,i,[0,.013,0]),tt(n,[.055,.018,.02],N(fe),[0,.082,e]),Zn(n,16733525,[.014,.095,e+.006]),Zn(n,16733525,[-.014,.095,e+.006])}function Zs(n,t,e=0,i=.03){const o=tt(n,[.05,.19,.075],t,[e,-.115,i]);o.rotation.x=.22,tt(n,[.052,.1,.02],N(Ue),[e,-.075,i+.038]).rotation.x=.22,tt(n,[.052,.06,.015],N(Ue),[e,-.175,i-.03]).rotation.x=.22,tt(n,[.038,.02,.09],N(fe),[e,-.215,i+.005]);for(const r of[-.05,-.02,.01,.04])tt(n,[.056,.012,.01],N(fe),[e,-.13+r*.6,i+.005+r*.35]).rotation.x=.22;return tt(n,[.014,.045,.016],N(Kt),[e,-.045,i-.055]),tt(n,[.02,.065,.008],N(Kt),[e,-.05,i-.085]),tt(n,[.02,.026,.03],N(Kt),[e,-.012,i-.075]),o}function qx(){const n=new mt,t=new mt;tt(t,[.042,.055,.3],N(an),[0,-.01,-.02]),tt(t,[.036,.02,.34],N(fe),[0,.042,-.03]),Zs(n,N(an)),So(t,.03,.055,.05);const e=new mt;tt(e,[.05,.055,.36],N(_e),[0,.068,-.04]),Mt(e,.016,.016,.05,N(fe),[0,.062,-.24]);const i=Mt(e,.011,.011,.04,xn(657930),[0,.062,-.252]);i.rotation.x=0;for(let r=0;r<5;r+=1)tt(e,[.056,.04,.006],N(fe),[0,.068,.1+r*.016]);Wx(e,-.2,.09),Ti(t,"slide",e);const o=new mt;tt(o,[.034,.16,.06],N(Kt),[0,-.12,.045]),tt(o,[.04,.016,.07],N(Ue),[0,-.205,.05]);for(const r of[.02,-.01,-.04])tt(o,[.038,.012,.02],xn(2236962),[0,r,.045]);return Ti(n,"magazine",o),n.add(t),yo(n,-.29),n}function Xx(){const n=new mt,t=new mt;tt(t,[.04,.055,.16],N(_e),[0,.05,-.02]),tt(t,[.03,.03,.14],N(Kt),[0,.09,-.01]),Mt(t,.018,.018,.34,N(Kt),[0,.075,-.26]),Mt(t,.02,.02,.3,N(_e),[0,.098,-.24]),tt(t,[.012,.026,.016],N(fe),[0,.128,-.4]),Zn(t,16733525,[0,.143,-.4]),tt(t,[.045,.014,.03],N(Ue),[0,.02,-.24]),Mt(t,.008,.008,.12,N(Kt),[0,.028,-.22]),tt(t,[.014,.05,.014],N(Kt),[0,0,0]),So(t,.028,.06,.03);const e=new mt,i=Mt(e,.05,.05,.1,N(fe),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const s=r/6*Math.PI*2,a=Mt(e,.016,.016,.104,xn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const c=tt(e,[.104,.008,.012],N(Ue),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);c.rotation.x=-s}e.userData.spin=i,n.add(e),n.userData.drum=e;const o=tt(t,[.012,.05,.02],N(Kt),[0,.105,.04]);return o.rotation.x=-.3,Zs(n,N(qi),0,.05),n.add(t),yo(n,-.46),n}function id(n=!1){const t=new mt,e=n?-1:1;tt(t,[.038,.05,.26],N(an),[0,-.01,-.02]);const i=new mt;tt(i,[.046,.048,.3],N(_e),[0,.055,-.04]),Mt(i,.014,.014,.05,N(fe),[0,.05,-.2]);for(let r=0;r<4;r+=1)tt(i,[.052,.034,.005],N(fe),[0,.055,.08+r*.014]);tt(i,[.012,.02,.014],N(fe),[0,.082,-.17]),Zn(i,8191851,[0,.095,-.17]),tt(i,[.05,.014,.016],N(fe),[0,.078,.08]),Zn(i,16733525,[e*.012,.088,.086]),Ti(t,"slide",i),Zs(t,N(an)),So(t,e*.026,.045,.04);const o=new mt;return tt(o,[.03,.13,.05],N(Kt),[0,-.1,.04]),tt(o,[.036,.014,.06],N(Ue),[0,-.17,.042]),Ti(t,"magazine",o),yo(t,-.24),t}function Yx(){const n=new mt,t=id(!1);t.position.set(.06,0,0);const e=id(!0);return e.position.set(-.06,-.01,-.02),e.rotation.y=.12,n.add(t,e),n.userData.slide=t.userData.slide,n.userData.slideHome=t.userData.slideHome.clone(),n.userData.magazine=e.userData.magazine,n.userData.magazineHome=e.userData.magazineHome.clone(),n.userData.eject=e.userData.eject,n.userData.flash=e.userData.flash,n}function $x(){const n=new mt,t=new mt;tt(t,[.05,.075,.42],N(_e),[0,.02,-.08]),tt(t,[.054,.02,.2],N(fe),[0,.07,-.04]);for(const p of[-.028,.028])for(const g of[-.22,-.08,.06])lr(t,.006,N(Kt),[p,.02,g]);const e=tt(t,[.056,.012,.06],N(Kt),[0,.045,.04]);e.rotation.z=.15,tt(t,[.012,.03,.03],N(Kt),[.028,.045,-.12]),Ti(t,"bolt",(()=>{const p=new mt;return tt(p,[.058,.018,.1],N(Kt),[0,.075,-.02]),tt(p,[.06,.012,.03],N(fe),[0,.075,.045]),p})()),n.add(t);const i=new mt;tt(i,[.045,.09,.3],N(qi),[0,-.005,.32]),tt(i,[.05,.1,.03],N(Ue),[0,-.005,.48]),tt(i,[.048,.05,.1],N(qi),[0,.035,.17]),n.add(i);const o=new mt;tt(o,[.05,.05,.2],N(Yn),[0,-.005,-.36]),tt(o,[.052,.02,.2],N(Yn),[0,.045,-.36]),Mt(o,.014,.014,.22,N(_e),[0,.075,-.36]),n.add(o),Mt(n,.013,.013,.3,N(fe),[0,.05,-.62]);for(let p=0;p<4;p+=1)Mt(n,.0135,.0135,.28,N(Kt),[.009*Math.cos(p*1.57),.05+.006*Math.sin(p*1.57),-.61]);const r=Mt(n,.02,.016,.06,N(_e),[0,.05,-.78]);r.rotation.y=.12,tt(n,[.05,.02,.012],N(_e),[0,.062,-.74]);const s=new mt;tt(s,[.014,.045,.012],N(_e),[0,.1,-.72]),tt(s,[.045,.01,.012],N(_e),[0,.115,-.72]),Zn(s,16733525,[0,.126,-.716]),tt(s,[.014,.03,.012],N(_e),[0,.095,-.72]),n.add(s);const a=tt(n,[.036,.014,.03],N(fe),[0,.09,.02]);a.rotation.z=.05;const c=new mt,l=tt(c,[.042,.09,.075],N(Ue),[0,-.08,-.1]);l.rotation.x=.12;const u=tt(c,[.042,.09,.07],N(Ue),[0,-.155,-.125]);u.rotation.x=.34;const d=tt(c,[.042,.07,.062],N(Ue),[0,-.215,-.165]);d.rotation.x=.58;for(let p=0;p<4;p+=1){const g=tt(c,[.046,.012,.01],N(fe),[0,-.05-p*.045,-.095-p*.022]);g.rotation.x=.2+p*.12}tt(c,[.048,.014,.07],N(Kt),[0,-.25,-.185]).rotation.x=.6,Ti(n,"magazine",c);const h=tt(n,[.042,.13,.06],N(Yn),[0,-.1,.1]);return h.rotation.x=.3,So(n,.032,.05,-.02),yo(n,-.84),n}function Kx(){const n=new mt,t=new mt;tt(t,[.05,.08,.3],N(_e),[0,.015,-.02]),tt(t,[.054,.024,.1],N(fe),[0,.06,.02]),tt(t,[.03,.024,.14],N(Kt),[.032,.03,-.02]),n.add(t),Mt(n,.024,.024,.62,N(fe),[0,.055,-.45]),Mt(n,.017,.017,.5,N(Kt),[0,-.005,-.42]),Mt(n,.02,.02,.05,N(_e),[0,.055,-.77]),Mt(n,.009,.009,.03,xn(592137),[0,.055,-.78]),tt(n,[.014,.028,.014],N(_e),[0,.09,-.74]),Zn(n,8191851,[0,.107,-.74]);const e=new mt;tt(e,[.045,.085,.3],N(Yn),[0,-.01,.26]),tt(e,[.05,.095,.025],N(fe),[0,-.01,.42]),tt(e,[.048,.04,.14],N(Yn),[0,.03,.13]);for(const s of[-.01,.01])tt(e,[.052,.006,.22],N(qi),[0,-.01+s,.26]);n.add(e);const i=new mt,o=Mt(i,.034,.034,.2,N(qi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=Mt(i,.036,.036,.014,N(Yn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}tt(i,[.06,.02,.04],N(qi),[0,-.02,-.26]),Ti(n,"slide",i);const r=new mt;tt(r,[.014,.02,.2],N(fe),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=Mt(r,.011,.011,.05,N(si),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,Mt(r,.0115,.0115,.014,N(Ue),[.035,.02,.076-s*.056])}return n.add(r),Zs(n,N(Yn),0,.09),So(n,.032,.06,0),yo(n,-.8),n}function Zx(){const n=new mt,t=new mt;tt(t,[.045,.07,.4],N(an),[0,.015,-.04]),tt(t,[.05,.018,.28],N(fe),[0,.062,-.04]);for(const l of[-4,-2,0,2,4])tt(t,[.014,.01,.024],N(fe),[0,.075,l*.03]);tt(t,[.014,.05,.1],N(an),[0,.05,.1]),Ti(t,"bolt",(()=>{const l=new mt;return lr(l,.016,N(Kt),[.042,.03,.06]),Mt(l,.008,.008,.07,N(Kt),[.03,.03,.02],"x"),l})()),n.add(t),Mt(n,.017,.019,.72,N(fe),[0,.045,-.58]);for(let l=0;l<4;l+=1){const u=l*1.57;Mt(n,.018,.018,.6,N(_e),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}Mt(n,.022,.017,.07,N(_e),[0,.045,-.94]),Mt(n,.008,.008,.03,xn(592137),[0,.045,-.955]),tt(n,[.012,.024,.01],N(_e),[0,.078,-.9]),Zn(n,8191851,[0,.093,-.9]);const e=new mt;Mt(e,.032,.032,.26,N(fe),[0,.13,-.1],"y"),Mt(e,.045,.034,.08,N(_e),[0,.13,-.26],"y"),Mt(e,.034,.042,.05,N(_e),[0,.13,.06],"y"),Mt(e,.038,.038,.006,N(nd),[0,.13,.088],"y"),Mt(e,.04,.04,.005,N(nd),[0,.13,-.298],"y"),Mt(e,.018,.018,.09,N(fe),[0,.105,-.08],"y"),Mt(e,.018,.018,.09,N(fe),[0,.105,-.2],"y"),Mt(e,.02,.02,.03,N(Kt),[.034,.13,-.02],"x"),Mt(e,.016,.016,.024,N(Kt),[0,.164,-.05],"y"),Mt(e,.016,.016,.024,N(Kt),[0,.164,-.13],"y"),Mt(e,.016,.016,.024,N(Kt),[.032,.155,-.09],"x"),n.add(e);const i=new mt;tt(i,[.042,.08,.34],N(an),[0,-.01,.3]),tt(i,[.048,.09,.025],N(fe),[0,-.01,.48]),tt(i,[.03,.05,.12],N(an),[0,.045,.2]),tt(i,[.036,.026,.1],N(fe),[0,.062,.2]);for(const l of[-.02,0,.02])tt(i,[.04,.006,.09],N(an),[0,.072+l,.2]);n.add(i);const o=new mt,r=tt(o,[.012,.14,.012],N(fe),[-.03,-.03,-.85]);r.rotation.z=1.35;const s=tt(o,[.012,.14,.012],N(fe),[.03,-.03,-.85]);s.rotation.z=-1.35,tt(o,[.02,.02,.03],N(Kt),[0,.005,-.85]),n.add(o);const a=new mt;tt(a,[.035,.11,.07],N(fe),[0,-.07,-.05]),tt(a,[.04,.012,.075],N(Kt),[0,-.13,-.05]);for(const l of[0,-.03,-.06])tt(a,[.037,.01,.02],xn(1710618),[0,l-.02,-.05]);Ti(n,"magazine",a);const c=tt(n,[.038,.12,.055],N(an),[0,-.09,.09]);return c.rotation.x=.28,So(n,.03,.055,.02),yo(n,-1),n}function jx(){const n=new mt,t=new mt;tt(t,[.14,.17,.5],N(an),[0,.01,-.05]),tt(t,[.15,.03,.3],N(_e),[0,.11,-.05]),tt(t,[.16,.02,.22],N(_e),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])tt(t,[.16,.014,.024],xn(16742195),[0,.055,a]),tt(t,[.16,.014,.024],xn(16742195),[0,-.06,a]);n.add(t);const e=new mt;Mt(e,.035,.04,.1,N(Kt),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const c=a/6*Math.PI*2;Mt(e,.017,.017,.5,N(fe),[.045*Math.cos(c),.01+.045*Math.sin(c),-.58],"y"),Mt(e,.019,.019,.03,N(Ue),[.045*Math.cos(c),.01+.045*Math.sin(c),-.82],"y")}for(const a of[-.42,-.56,-.7]){const c=Mt(e,.075,.075,.02,N(Kt),[0,.01,a],"y");for(let l=0;l<6;l+=1){const u=l/6*Math.PI*2;Mt(e,.019,.019,.024,xn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}c.rotation.z=Math.PI/2}const i=Mt(e,.085,.085,.025,N(Ue),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(e),n.userData.barrels=e;for(let a=0;a<6;a+=1){const c=Mt(n,.008,.008,.03,N(Ue),[.085,-.02-a*.038,-.14+a%2*.01],"z"),l=Mt(n,.011,.011,.05,N(Ue),[.085,-.002-a*.038,-.11+a%2*.01],"z");c.visible=!0,l.visible=!0}tt(n,[.016,.2,.02],N(Kt),[.1,-.13,-.11]);const o=tt(n,[.05,.02,.16],N(_e),[0,.14,.08]);o.rotation.x=-.15;const r=tt(n,[.05,.02,.16],N(_e),[0,.08,.24]);r.rotation.x=.5;const s=tt(n,[.05,.14,.06],N(an),[0,-.13,.12]);return s.rotation.x=.3,tt(n,[.06,.03,.14],N(Kt),[0,-.04,.2]),tt(n,[.05,.05,.05],N(Kt),[0,-.05,-.3]),So(n,.09,.04,-.02),yo(n,-.88),n}function Jx(){const n=new mt,t=tt(n,[.22,.24,.36],N(Oa),[0,0,-.02]);t.rotation.x=-.1;for(const e of[-.1,-.02,.06])tt(n,[.245,.045,.385],N(si),[0,e,-.015]);tt(n,[.2,.06,.1],N(Oa),[0,.12,.1]).rotation.x=.3;for(const e of[-.06,0,.06])tt(n,[.05,.05,.14],N(Oa),[e,.14,.06]).rotation.x=.5;return tt(n,[.19,.1,.28],N(si),[0,-.14,.08]),n}function Qx(){const n=new mt;Mt(n,.028,.032,.34,N(qi),[0,-.14,.14],"z");for(const t of[.02,.09,.16,.23])Mt(n,.036,.036,.028,N(an),[0,-.14+t*.4,.22-t*.36],"z");return Mt(n,.032,.05,.1,N(Yn),[0,.02,-.02],"z"),Mt(n,.05,.075,.42,N(Yn),[0,.18,-.28],"z"),Mt(n,.075,.08,.18,N(Yn),[0,.4,-.56],"z"),Mt(n,.08,.06,.05,N(Yn),[0,.5,-.67],"z"),Mt(n,.062,.062,.014,N(Ue),[0,.53,-.7],"z"),tt(n,[.016,.05,.016],N(Ue),[0,.51,-.7]),n}function tv(){const n=new mt;Mt(n,.03,.03,.5,N(Kt),[0,-.1,.16],"z"),Mt(n,.034,.034,.06,N(Kt),[0,-.02,-.06],"z");const t=Mt(n,.034,.034,.09,N(Kt),[0,.04,-.11],"x");t.rotation.z=.35,Mt(n,.034,.034,.24,N(Kt),[0,.14,-.18],"z"),Mt(n,.042,.042,.045,N(_e),[0,.23,-.28],"z"),Mt(n,.038,.038,.045,N(Kt),[0,-.28,.3],"z");const e=Mt(n,.03,.03,.05,N(si),[.04,0,-.06],"x");e.rotation.z=1.1,lr(n,.026,N(si),[.07,.03,-.06]);for(const i of[-.19,-.16])Mt(n,.032,.032,.016,N(_e),[0,.14,-.2+i*.4],"z");return Mt(n,.036,.036,.02,N(_e),[0,-.3,.31],"z"),n}function ev(){const n=new mt;tt(n,[.4,.035,.36],N(Kt),[0,.02,0]);for(const i of[-.1,0,.1])tt(n,[.42,.01,.03],N(_e),[0,.045,i]);tt(n,[.4,.3,.03],N(Kt),[0,.19,-.18]),tt(n,[.36,.02,.035],N(_e),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const r=tt(n,[.03,.34,.03],N(_e),[i,-.15,o]);r.rotation.x=o>0?.08:-.08}const t=tt(n,[.37,.02,.02],N(Kt),[0,-.3,0]);t.rotation.z=.18;const e=tt(n,[.37,.02,.02],N(Kt),[0,-.3,0]);e.rotation.z=-.18;for(const i of[-.15,.15])tt(n,[.34,.02,.02],N(Kt),[0,-.3,i]);tt(n,[.02,.02,.4],N(Kt),[-.17,-.3,0]),tt(n,[.02,.02,.4],N(Kt),[.17,-.3,0]);for(const i of[-.15,0,.15])lr(n,.02,N(si),[i,.36,-.19]);return n}function nv(){const n=new mt;Mt(n,.115,.13,.5,N(si),[0,.02,-.02],"y"),Mt(n,.13,.115,.06,N(si),[0,-.23,-.02],"y"),Mt(n,.06,.11,.05,N(si),[0,.29,-.02],"y"),tt(n,[.02,.02,.02],N(Ue),[0,.02,-.02]);const t=Mt(n,.035,.035,.02,N(Ue),[.06,.33,-.02],"x");t.rotation.z=Math.PI/2;const e=tt(n,[.012,.024,.006],xn(8191851),[.078,.33,-.02]);e.rotation.z=.6,Mt(n,.012,.012,.07,N(Kt),[.04,.3,-.02],"x"),tt(n,[.11,.016,.05],N(Kt),[0,.36,-.02]),tt(n,[.05,.02,.06],N(_e),[0,.37,.045]);const i=Mt(n,.007,.007,.08,N(Ue),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,lr(n,.016,N(si),[.08,.4,.02]);const o=Mt(n,.011,.011,.28,N(an),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,Mt(n,.013,.013,.07,N(an),[.09,.16,-.12],"z"),Mt(n,.024,.016,.05,N(an),[.09,.15,-.16],"z");for(const r of[-.1,.02,.14])Mt(n,.132,.132,.05,xn(16117990),[0,r,-.02],"y");return n}function iv(){const n=new mt;Mt(n,.026,.032,.56,N(qi),[0,-.06,.14],"z"),Mt(n,.033,.033,.05,N(Ue),[0,-.28,.3],"z"),Mt(n,.033,.033,.05,N(Ue),[0,.16,0],"z");for(const e of[.04,.12,.2])Mt(n,.034,.034,.024,N(an),[0,-.24+e*.5,.26-e*.32],"z");const t=tt(n,[.1,.12,.24],N(Ue),[0,.22,-.05]);return tt(t,[.104,.03,.244],N(_e),[0,0,0]),tt(t,[.13,.13,.05],N(_e),[0,0,-.11]),lr(t,.055,N(Ue),[0,0,.11]),tt(t,[.12,.012,.02],xn(16773808),[0,.035,-.02]),tt(t,[.12,.012,.02],xn(16773808),[0,-.035,-.02]),Zn(t,16773808,[0,0,.12]),Zn(t,16733525,[0,0,-.14]),n}const js=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:qx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:Xx},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:Yx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:$x},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:Kx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:Zx},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:jx},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:Jx},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:Qx},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:tv},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:ev},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:nv},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:iv}],nn=Object.fromEntries(js.map(n=>[n.id,n]));function ms(n,t){const e=new mt,i=new it(new ae(.72,.13,.08),new Dt({color:n,metalness:.25,roughness:.5}));e.add(i);const o=new it(new ae(.2,.2,.045),new Dt({color:t,metalness:.72,roughness:.25}));return e.add(o),e}function ov(){const n=new mt,t=new it(new Pe(.11,.11,.16,14),new Dt({color:15922423,roughness:.6}));t.rotation.z=Math.PI/2,n.add(t);const e=new it(new li(.115,.02,8,16),new Dt({color:14857888,roughness:.7}));return e.rotation.y=Math.PI/2,e.position.x=.02,n.add(e),n}function rv(){const n=new mt,t=new it(new Pe(.075,.075,.3,14),new Dt({color:1628068,metalness:.6,roughness:.3}));n.add(t);const e=new it(new Pe(.078,.078,.12,14),new Dt({color:16769611,roughness:.5}));n.add(e);const i=new it(new li(.03,.012,6,10),new Dt({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function sv(){const n=new mt,t=new it(new ae(.3,.22,.14),new Dt({color:15922423,roughness:.5}));n.add(t);const e=new Dt({color:14826299,roughness:.4}),i=new it(new ae(.06,.16,.02),e);i.position.z=.075,n.add(i);const o=new it(new ae(.16,.06,.02),e);return o.position.z=.075,n.add(o),n}function av(){const n=new mt,t=new it(new Pe(.075,.075,.42,12),new Dt({color:12859180,roughness:.55}));n.add(t);const e=new it(new Pe(.05,.05,.08,10),new Dt({color:7171956,metalness:.6,roughness:.35}));e.position.y=.24,n.add(e);const i=new it(new Pe(.016,.016,.16,8),new Dt({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new it(new Pe(.082,.082,.06,12),new Dt({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function cv(){const n=new mt,t=new it(new Ee(.085,14,12),new Dt({color:4020794,roughness:.55}));t.scale.y=1.15,n.add(t);for(const r of[-.03,0,.03]){const s=new it(new li(.082,.008,6,18),new Dt({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=r,n.add(s)}const e=new it(new ae(.03,.09,.02),new Dt({color:10134187,metalness:.7,roughness:.35}));e.position.set(.02,.11,0),e.rotation.z=.3,n.add(e);const i=new it(new li(.028,.007,6,12),new Dt({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new it(new Pe(.016,.016,.07,8),new Dt({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function lv(){const n=new mt,t=new it(new Pe(.06,.075,.24,12),new Dt({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(t);const e=new it(new Pe(.055,.07,.15,12),new Dt({color:14251819,roughness:.4}));e.position.y=-.03,n.add(e);const i=new it(new Pe(.028,.045,.1,10),new Dt({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new it(new Ee(.045,8,6),new Dt({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const r=new it(new $s(.025,.09,8),new Ie({color:16753981}));r.position.set(.01,.31,0),r.rotation.z=.2,n.add(r);for(const s of[-.06,.02]){const a=new it(new Pe(.062,.062,.02,12),new Dt({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function uv(){const n=new mt,t=new it(new ae(.22,.1,.14),new Dt({color:14209981,roughness:.7}));n.add(t);const e=new it(new ae(.224,.034,.144),new Dt({color:3817285,roughness:.6}));e.position.y=.01,n.add(e);const i=new it(new ae(.05,.05,.05),new Dt({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new it(new Ee(.012,8,6),new Ie({color:16723245}));o.position.set(.08,.1,0),n.add(o);const r=new it(new Pe(.004,.004,.1,6),new Dt({color:10134187,metalness:.7,roughness:.35}));return r.position.set(-.08,.09,0),r.rotation.z=-.25,n.add(r),n}function dv(){const n=new mt,t=new it(new ae(.36,.4,.12),new Dt({color:3955263,roughness:.6}));n.add(t);const e=new it(new ae(.22,.07,.13),new Dt({color:2900528,roughness:.6}));e.position.y=.22,n.add(e);const i=new it(new ae(.12,.12,.02),new Dt({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const ji=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>ms(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>ms(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>ms(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>ms(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:ov},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:rv},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:sv},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:cv},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:av},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:lv},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:uv},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:dv}],Bn=Object.fromEntries(ji.map(n=>[n.id,n]));let mo=null,Pn=!1,gs=null,ii=null,Ar=1,Oi=null,Wo=1;function fl(n){return(!ii||ii.context!==n)&&(ii=n.createGain(),ii.gain.value=Pn?0:Ar,ii.connect(n.destination)),ii}function gh(n){const t=fl(n);return(!Oi||Oi.context!==n)&&(Oi=n.createGain(),Oi.gain.value=Pn?0:Wo,Oi.connect(t)),Oi}function hv(n){return Wo=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Wo)&&(Wo=1),Oi&&(Oi.gain.value=Pn?0:Wo),Wo}function Eo(){if(typeof window>"u")return null;if(!mo){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;mo=new n}return mo.state==="suspended"&&mo.resume(),mo}function pl(n){if(!gs){gs=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const t=gs.getChannelData(0);for(let e=0;e<t.length;e+=1)t[e]=Math.random()*2-1}return gs}function Se({duration:n=.15,volume:t=.3,type:e="lowpass",freq:i=1200,freqEnd:o=null,delay:r=0,q:s=1}={}){const a=Eo();if(!a||Pn)return;const c=a.currentTime+r,l=a.createBufferSource();l.buffer=pl(a),l.loop=!0;const u=a.createBiquadFilter();u.type=e,u.Q.value=s,u.frequency.setValueAtTime(i,c),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+n);const d=a.createGain();d.gain.setValueAtTime(t,c),d.gain.exponentialRampToValueAtTime(8e-4,c+n),l.connect(u).connect(d).connect(fl(a)),l.start(c),l.stop(c+n+.02)}function le({type:n="sine",freq:t=440,freqEnd:e=null,duration:i=.12,volume:o=.2,delay:r=0}={}){const s=Eo();if(!s||Pn)return;const a=s.currentTime+r,c=s.createOscillator();c.type=n,c.frequency.setValueAtTime(t,a),e!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(30,e),a+i);const l=s.createGain();l.gain.setValueAtTime(o,a),l.gain.exponentialRampToValueAtTime(8e-4,a+i),c.connect(l).connect(fl(s)),c.start(a),c.stop(a+i+.02)}function fv(){return Pn=!Pn,Pn||Eo(),ii&&mo&&(ii.gain.value=Pn?0:Ar),Pn}function pv(n){const t=Number(n);return Ar=Number.isFinite(t)?Math.min(1,Math.max(0,t)):1,ii&&mo&&(ii.gain.value=Pn?0:Ar),Ar}function _h(n){switch(n){case"pistol":Se({duration:.12,volume:.4,freq:2600,freqEnd:500}),le({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":Se({duration:.2,volume:.5,freq:1900,freqEnd:320}),le({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":Se({duration:.09,volume:.32,freq:2900,freqEnd:700}),le({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":Se({duration:.1,volume:.4,freq:2200,freqEnd:420}),le({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":Se({duration:.32,volume:.55,freq:1500,freqEnd:160}),le({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":Se({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),le({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":Se({duration:.07,volume:.34,freq:2600,freqEnd:600}),le({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:Se({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function mv(){le({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),Se({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),le({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),Se({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),le({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function od(n){Se({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(Se({duration:.12,volume:.3,freq:700,freqEnd:180}),le({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function gv(){le({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),Se({duration:.09,volume:.16,freq:900,freqEnd:300})}function _v(){le({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function xv(){Se({duration:.85,volume:.65,freq:900,freqEnd:60}),le({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),Se({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function ml(){for(const[n,t,e]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])le({type:"sine",freq:n,duration:1.6,volume:t,delay:e});le({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Gr(){le({type:"square",freq:640,duration:.08,volume:.14}),le({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function vi(n="mag"){const t={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},e=t[n]??t.mag;le({type:"square",freq:e.freq,freqEnd:e.end,duration:.06,volume:e.volume}),Se({duration:.05,volume:e.volume*.7,freq:e.burst,q:4})}function vv(){Se({duration:.05,volume:.18,freq:4400,q:6}),le({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),Se({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),le({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let Rr=null;function Mv(){const n=Eo();if(!n||Pn||Rr)return;const t=n.createBufferSource();t.buffer=pl(n),t.loop=!0;const e=n.createBiquadFilter();e.type="bandpass",e.Q.value=2.2,e.frequency.setValueAtTime(640,n.currentTime),e.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),t.connect(e).connect(i).connect(gh(n)),t.start(),Rr={src:t,gain:i}}function rd(){if(!Rr)return;const{src:n,gain:t}=Rr;Rr=null;const e=Eo();if(!e){try{n.stop()}catch{}return}try{t.gain.cancelScheduledValues(e.currentTime),t.gain.setValueAtTime(Math.max(1e-4,t.gain.value),e.currentTime),t.gain.exponentialRampToValueAtTime(8e-4,e.currentTime+.5),n.stop(e.currentTime+.55)}catch{try{n.stop()}catch{}}}function yv(){Se({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),le({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),Se({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function Sv(){Se({duration:1.2,volume:.7,freq:700,freqEnd:45}),le({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),Se({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),Se({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),Se({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function Ev(){Se({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),le({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function bv(){Se({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),le({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function wv(){for(const[n,t]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])le({type:"sine",freq:n,duration:2.8,volume:t}),le({type:"triangle",freq:n*2.002,duration:2.4,volume:t*.35,delay:.03});le({type:"sine",freq:130.81,duration:3,volume:.2}),Se({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}let Cr=null;function gl(){const n=Eo();if(!n||Pn||Cr)return;const t=n.createOscillator();t.type="sawtooth",t.frequency.value=31;const e=n.createOscillator();e.type="triangle",e.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const r=n.createGain();r.gain.value=.42,o.connect(r).connect(i.gain);const s=n.createBufferSource();s.buffer=pl(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const c=n.createGain();c.gain.value=.12;const l=n.createGain();l.gain.setValueAtTime(1e-4,n.currentTime),l.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),t.connect(i).connect(l),e.connect(i),s.connect(a).connect(c).connect(l),l.connect(gh(n)),t.start(),e.start(),o.start(),s.start(),Cr={thump:t,sub:e,chop:o,airSrc:s,master:l}}function Tv(){if(!Cr)return;const{thump:n,sub:t,chop:e,airSrc:i,master:o}=Cr;Cr=null;const r=Eo();if(!r){try{n.stop(),t.stop(),e.stop(),i.stop()}catch{}return}try{o.gain.cancelScheduledValues(r.currentTime),o.gain.setValueAtTime(Math.max(1e-4,o.gain.value),r.currentTime),o.gain.exponentialRampToValueAtTime(8e-4,r.currentTime+.6),n.stop(r.currentTime+.65),t.stop(r.currentTime+.65),e.stop(r.currentTime+.65),i.stop(r.currentTime+.65)}catch{try{n.stop(),t.stop(),e.stop(),i.stop()}catch{}}}function Av(){le({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),le({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),le({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),le({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function Rv(){le({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),Se({duration:.07,volume:.16,freq:950,freqEnd:280})}function Cv(){le({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),le({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const Pv=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],_l=Object.fromEntries(Pv.map(n=>[n.id,n])),Lv=3e3,Dv=4,xl=1+Dv,xh=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],vl=Object.fromEntries(xh.map(n=>[n.id,n]));function Js(n){return Lv+(Math.max(1,Math.min(xl,n))-1)*1e3}function Iv(n,t){return t>=xl?null:n.price===0?Math.round(500*Math.pow(2.5,t-1)):Math.round(n.price*Math.pow(2.5,t-1))}const $e={x:.34,y:-.3,z:-.18},Bc=.6;function sd(n,t,e){return new D(...n).multiplyScalar(t).applyEuler(new Dn(e[0],e[1],e[2]))}const ad={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Uv=new D(0,0,-1),Ba={x:-.34-.08,y:$e.y-.1,z:$e.z},Nv=new sr().setFromAxisAngle(new D(0,0,1),-.55);function Fv(n){const t=n.weapon;if(!t||!n.twoHanded||!n.weaponBase)return null;const e=n.foregripLocal?n.foregripLocal.clone().applyEuler(t.rotation).add(t.position):new D(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(e))}function Ov(n,t){const e=new D(Ba.x,Ba.y,Ba.z),i=t.clone().sub(e),o=Math.max(.3,i.length());n.leftArm.position.copy(e),n.leftArm.quaternion.setFromUnitVectors(Uv,i.normalize()),n.leftArm.quaternion.multiply(Nv);const r=n.leftArm.userData.forearm;r&&(r.scale.z=Ke.clamp(o/Bc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-o)}function ei(n,t){return new it(n,t)}function cd(n,t){if(typeof n=="number"&&Number.isFinite(n))return new ee(n);if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e)||/^[0-9a-f]{3}$/i.test(e))return new ee(`#${e}`)}return new ee(t)}function ld(n,t=!1){const e=new mt,i=new Dt({color:15186073,roughness:.82}),o=new Dt({color:n,roughness:.78}),r=new Dt({color:2377082,roughness:.7}),s=new Dt({color:15920608,roughness:.9}),a=new Dt({color:12597803,roughness:.6}),c=new Dt({color:3108804,roughness:.6}),l=t?-1:1,u=new mt,d=ei(new Wi(.098,.16,6,14),o);d.rotation.x=Math.PI/2,d.position.z=-.14,u.add(d);const h=ei(new Pe(.104,.104,.045,14),r);h.rotation.x=Math.PI/2,h.position.z=-.26,u.add(h);const p=ei(new Wi(.072,.14,6,14),i);p.rotation.x=Math.PI/2,p.position.z=-.38,u.add(p);const g=ei(new Pe(.066,.066,.07,14),s);g.rotation.x=Math.PI/2,g.position.z=-.5,u.add(g);const _=ei(new Pe(.068,.068,.014,14),a);_.rotation.x=Math.PI/2,_.position.z=-.478,u.add(_);const m=ei(new Pe(.068,.068,.014,14),c);m.rotation.x=Math.PI/2,m.position.z=-.522,u.add(m),e.add(u);const f=new mt;f.position.set(0,0,-.6);const E=ei(new Ee(.088,16,12),i);E.scale.set(1,.92,1.08),f.add(E);for(let w=0;w<4;w+=1){const A=ei(new Ee(.021,10,8),i);A.position.set((-.042+w*.028)*(t?-1:1),.042,-.055),f.add(A)}const b=new mt;b.position.set(l*.072,.006,-.028);const v=ei(new Wi(.026,.05,6,10),i);v.rotation.x=Math.PI/2,v.rotation.z=l*.55,b.add(v);const R=ei(new Ee(.026,10,8),i);return R.position.set(l*.018,0,-.052),b.add(R),f.add(b),e.add(f),e.userData.forearm=u,e.userData.fist=f,e.userData.thumb=b,e.userData.mirror=t,e.userData.materials={skin:i,cloth:o,clothDark:r},e}function Ge(n,t,e){const i=Ke.clamp((e-n)/(t-n),0,1);return i*i*(3-2*i)}function vr(n,t){const e=n.userData.fist;e&&e.scale.setScalar(1-t*.08);const i=n.userData.thumb;i&&(i.rotation.x=-t*.3)}function zv(n,t=null){const e=new mt,i=ld(3235228,!0),o=ld(3235228,!1);i.position.set(-.34,$e.y,$e.z),o.position.set($e.x,$e.y,$e.z),e.add(i,o),n.add(e);const r=s=>{const a=cd(s?.skinColor??s?.skin,15186073),c=cd(s?.shirtColor??s?.sleeve??s?.sleeveColor,3235228),l=c.clone().multiplyScalar(.62);for(const u of[i,o]){const d=u.userData.materials;d&&(d.skin.color.copy(a),d.cloth.color.copy(c),d.clothDark.color.copy(l))}};return t&&r(t),{rig:e,leftArm:i,rightArm:o,setPalette:r,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:$e.y,z:$e.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const c={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...c[a]??c.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&ad[s.userData.itemId]){const d=ad[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Dn(...u.leftRot):new Dn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=sd(u.grip,u.scale,u.rot),h=[$e.x-d.x,$e.y-d.y,$e.z-Bc-d.z];if(s.position.set(...h),s.rotation.set(...u.rot),this.weaponBase={pos:h,rot:u.rot.slice()},u.foregrip){const p=sd(u.foregrip,u.scale,u.rot);this.leftHandHome={x:h[0]+p.x,y:h[1]+p.y,z:h[2]+p.z},this.foregripLocal=new D(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:$e.y,z:$e.z},this.foregripLocal=null;o.add(s),a==="duals"&&(this.dualParts=s.children.map(p=>({slide:p.userData.slide??null,slideHome:p.userData.slideHome??null,magazine:p.userData.magazine??null,magazineHome:p.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const c=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-c,this.stepAccum=c),this.stepAccum=Math.min(this.stepAccum+a*1e3,c*3);this.stepAccum>=c;)this.stepAccum-=c,this.stepClock+=c;const l=this.stepClock,u=Math.max(0,(l-this.actionStarted)/1e3),h=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),p=this.action==="shoot"&&h>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,g=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(h-(this.smoothFade??0))*g,this.smoothKick=(this.smoothKick??0)+(p-(this.smoothKick??0))*g;const _=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,$e.y,$e.z),this.rightArm.position.set($e.x,$e.y,$e.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-Bc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let f=0,E=0,b=0,v=1,R=0,w=0;const A=this.ads??0,I=Math.min(this.move??0,1.6),y=this.crouch??0,M=Math.min(1,I)*(1-.4*y),L=I>1.2?105:y>.5?220:165;this.cadence=(this.cadence??165)+(L-(this.cadence??165))*g;const z=l/this.cadence;this.action==="reload"&&(f=(Ge(0,.35,u)-Ge(1.15,1.4,u))*.55,E=Ge(.35,.7,u)*(1-Ge(.75,1.05,u)),w=Ge(1.05,1.2,u)*(1-Ge(1.25,1.38,u)),b=w,v=1-Ge(.35,.55,u)+Ge(.9,1.1,u),R=Ge(.3,.5,u)*(1-Ge(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const H=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(f/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,ot=m*.007,_t=this.action==="reload"&&E>.3&&E<.95?Math.sin(l/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*A-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*A+Math.sin(l/620)*.004,this.weapon.position.z=F.pos[2]+ot+Math.sin(z+Math.PI)*.025*M+_t,this.weapon.rotation.x=F.rot[0]+f-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-A)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?f/.55:0)*.5+H,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&_>0){const F=this.combo%2===0,ot=Math.sin(Math.min(1,u/.3)*Math.PI)*_;if(this.twoHanded&&this.weapon){const _t=ot;this.rightArm.position.z-=_t*.5,this.rightArm.position.y+=_t*.12,this.rightArm.rotation.x=-.85*_t,this.rightArm.rotation.z=-1.15*_t;const qt=this.leftArm.position;this.leftArm.position.set(qt.x,qt.y+_t*.1,qt.z-_t*.42),this.leftArm.rotation.set(-.75*_t,0,.85*_t),vr(this.rightArm,.9),vr(this.leftArm,.9)}else this.rightArm.position.z-=ot*.44,this.rightArm.rotation.y=(F?-.9:.2)*ot,this.rightArm.rotation.x=-.32*ot,this.rightArm.rotation.z=(F?-1.1:.4)*ot,this.leftArm.rotation.x=-.5*ot,this.leftArm.position.z-=.14*ot}else if(this.action==="block"&&_>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&_>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&_>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&_>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*_;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=f/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const ot=this.leftArm.position;this.leftArm.position.set(ot.x-.06*R,ot.y-.3*R-.12*(1-Ge(1.05,1.25,u))*Ge(1,1.1,u),ot.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&_>0){const F=Ge(0,.22,u)*(1-Ge(.22,.34,u)),ot=Ge(.24,.42,u);this.rightArm.position.z+=F*.28-ot*.6,this.rightArm.position.y+=F*.16-ot*.06,this.rightArm.rotation.x=.55*F-.75*ot,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&_>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&_>0){const F=Ge(0,.3,u)*(1-Ge(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),ot=1-Ge(1.55,1.8,u);this.rightArm.position.y+=.16*ot,this.rightArm.position.z+=.06*ot,this.rightArm.rotation.z=(-1.15+F*.5)*ot,this.leftArm.rotation.z=.4*ot,this.weapon&&(this.weapon.rotation.x+=.55*ot),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Ge(.08,.4,u)*(1-Ge(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Ge(0,.25,u)*(1-Ge(1.1,1.45,u)),ot=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+ot,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const q=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&q&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),vr(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),y>.01&&(this.rig.position.y=-.16*y,this.rightArm.position.y-=.05*y,this.leftArm.position.y-=.05*y);const X=A*(1-E*.9);if(X>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*X,this.rightArm.position.y+=.12*X,this.rightArm.position.z+=.08*X),M>.01){const F=Math.sin(z)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(z))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(z))*.02*M,this.leftArm.position.x+=Math.sin(z)*.045*M}this.leftArm.position.y+=Math.sin(l/900)*.006,this.rightArm.position.y+=Math.sin(l/900+.8)*.006;const ct=this.bob??0;if(this.rig.rotation.z=ct>0?Math.sin(l/190)*.012*ct:0,ct>0&&(this.leftArm.position.y+=Math.sin(l/95)*.03*ct,this.rightArm.position.y+=Math.sin(l/95+1.7)*.03*ct),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,q&&v>=1){const F=Fv(this);F&&Ov(this,F)}this.action!=="attack"&&(vr(this.rightArm,this.weapon?.78:.42),vr(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const ot=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((_t,qt)=>{const pe=qt===ot;_t.magazine&&_t.magazineHome&&(_t.magazine.position.y=_t.magazineHome.y-(pe?E*.5:0),_t.magazine.position.z=_t.magazineHome.z+(pe?E*.12:0),_t.magazine.visible=!pe||E<.92),_t.slide&&_t.slideHome&&(_t.slide.position.z=_t.slideHome.z+(pe?b*.06:qt===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-E*.5,F.magazine.position.z=F.magazineHome.z+E*.12,F.magazine.visible=E<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const ot=s-this.lastShot<200?14:2;this.spin+=(ot-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=s-this.lastShot<60)}}}}function Bv({camera:n,playerRoot:t,head:e,canvas:i}){n.position.set(0,1.62,0),t.add(n),e&&(e.visible=!1);const o=zv(n),r=76;let s=0,a=0,c=!1,l=0,u=0,d=!1,h=0,p=0,g=0,_=0,m=1;const f=v=>{c&&(s-=v.movementX*.0022*m,a=Ke.clamp(a-v.movementY*.002*m,-1.35,1.35),h+=v.movementX,p+=v.movementY,n.rotation.set(a,s,0,"YXZ"))},E=()=>{c=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",f),document.addEventListener("pointerlockchange",E),{camera:n,rig:o,get yaw(){return s},set yaw(v){s=v,n.rotation.set(a,s,0,"YXZ")},lookBy(v,R){s-=v*.004*m,a=Ke.clamp(a-R*.004*m,-1.35,1.35),h+=v*2.5,p+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){l=v?1:0},setScope(v){d=!!v},getSway(){return{x:g,y:_}},updateView(v,R){u+=(l-u)*Math.min(1,v*10);const w=d?1:0,A=r-u*24-w*26+(R?5:0);Math.abs(n.fov-A)>.03&&(n.fov+=(A-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),g+=(h-g)*Math.min(1,v*14),_+=(p-_)*Math.min(1,v*14),h*=Math.max(0,1-v*8),p*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",f),document.removeEventListener("pointerlockchange",E),document.pointerLockElement===i&&document.exitPointerLock()}}}const _s=1e3/40,ud=4e4,dd="lucha-libre:trailer-v2",qe=(n,t,e)=>new D(n,t,e),ce=Ke.lerp,kc=n=>Math.min(1,Math.max(0,n)),Ml=n=>n*n*(3-2*n),Ni=(n,t,e)=>Ml(kc((n-t)/(e-t))),ko={x:.18,y:1.3,z:.45},Ho={x:.2,y:1.28,z:.45},kv=[1800,5e3,5740,27450,27600,27750,30050,30200,30350];function hd(n,t,e){const i=new mt,o=new it(new ae(.12,t,n),new Dt({color:e,roughness:.45,metalness:.55}));i.add(o);const r=new it(new ae(.09,.2,.1),new Dt({color:2895670,roughness:.8}));return r.position.set(0,-t/2-.08,n*.28),i.add(r),i}function fd(){const n=new mt,t=new it(new Wi(.13,.46,4,10),new Dt({color:3235228,roughness:.85}));t.position.y=-.26,t.castShadow=!0,n.add(t);const e=new it(new Pe(.145,.13,.09,10),new Dt({color:2377082,roughness:.9}));e.position.y=-.5,n.add(e);const i=new it(new Ee(.14,12,10),new Dt({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function pd(n,t,e){if(n<=t[0][0]){e.pos.set(t[0][1],t[0][2],t[0][3]),e.rx=t[0][4],e.rz=t[0][5];return}for(let o=0;o<t.length-1;o+=1){const r=t[o],s=t[o+1];if(n>=r[0]&&n<=s[0]){const a=Ml((n-r[0])/(s[0]-r[0]));e.pos.set(ce(r[1],s[1],a),ce(r[2],s[2],a),ce(r[3],s[3],a)),e.rx=ce(r[4],s[4],a),e.rz=ce(r[5],s[5],a);return}}const i=t[t.length-1];e.pos.set(i[1],i[2],i[3]),e.rx=i[4],e.rz=i[5]}const Hv=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12],[7e3,-.3,1.4,.06,.4,0],[7400,-.4,1.52,.02,.35,.12]],Gv=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]],ka=qe(3,.35,-11),Ha=qe(-4.5,.35,-7);function Vv({scene:n,camera:t,playerRoot:e,head:i,parachute:o,rig:r,onDone:s}){const a=document.querySelector("#cinema"),c=document.querySelector("#cinema-subtitle"),l=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,h=0,p=0,g=null,_=0,m=-1,f=null,E=t.fov,b=[],v=[];const R=hd(.34,.13,3356735),w=hd(.85,.15,4863268);R.position.set(ko.x,ko.y,ko.z),w.position.set(Ho.x,Ho.y,Ho.z),R.visible=!1,w.visible=!1,e.add(R,w);const A=fd(),I=fd();e.add(A,I);const y=new it(new Ee(.13,10,8),new Dt({color:5913130,roughness:.7,metalness:.3}));y.position.set(.28,1.34,.42),y.visible=!1,e.add(y);function M(Y,rt){Sv();const Q=new it(new Ee(.6,14,10),new Ie({color:16761963,transparent:!0,opacity:1}));Q.position.copy(Y),n.add(Q),v.push({mesh:Q,kind:"flash",born:rt,growth:9,life:.45});for(let T=0;T<10;T+=1){const x=new it(new Ee(.7+Math.random()*.7,10,8),new Dt({color:3948616,transparent:!0,opacity:.75,roughness:1}));x.position.copy(Y).add(qe((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(x),v.push({mesh:x,kind:"smoke",born:rt+Math.random()*500,drift:qe((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}function L(Y){const rt=new it(new Ee(.2,8,6),new Ie({color:16769696,transparent:!0,opacity:1}));rt.position.copy(e.position).add(qe(.3,1.3,-.2)),n.add(rt),v.push({mesh:rt,kind:"flash",born:Y,growth:2.5,life:.16})}function z(Y,rt,Q){const T=new Je().setFromPoints([Y,rt]),x=new cl(T,new Xs({color:16765562,transparent:!0,opacity:.95}));n.add(x),v.push({mesh:x,kind:"tracer",born:Q})}function H(Y){L(Y);const rt=e.position.clone().add(qe(.3,1.2,-.2)),Q=[qe(2,.7,-9),qe(5,.6,-14),qe(-3,.9,-6),qe(0,1.4,-11.5)];for(let T=0;T<3;T+=1){const x=Q[Math.floor(Math.random()*Q.length)];z(rt,x,Y+T*90)}_h("ak27")}function q(Y,rt){const Q=new it(new Ee(.16,10,8),new Dt({color:5913130,roughness:.7,metalness:.3}));Q.position.copy(e.position).add(qe(0,1.4,0)),n.add(Q),b.push({mesh:Q,from:Q.position.clone(),to:Y,thrown:rt})}const Z=[{at:120,run:()=>gl()},{at:300,run:()=>{R.visible=!0,vi("mag")}},{at:1100,run:()=>vi("mag")},{at:1800,run:()=>vi("mag")},{at:2400,run:()=>{R.visible=!1,vi("holster")}},{at:3e3,run:()=>{w.visible=!0,vi("draw")}},{at:3400,run:()=>vi("mag")},{at:5e3,run:()=>vi("mag")},{at:5300,run:()=>vv()},{at:7e3,run:()=>vi("mag")},{at:19200,run:()=>Mv()},{at:24e3,run:()=>{o.visible=!0,rd(),yv()}},{at:25500,run:()=>{y.visible=!0}},{at:26200,run:()=>{y.visible=!1,q(ka,26200)}},{at:26850,run:()=>M(ka,26850)},{at:27400,run:()=>H(27400)},{at:27950,run:()=>H(27950)},{at:29e3,run:()=>{y.visible=!0}},{at:29600,run:()=>{y.visible=!1,q(Ha,29600)}},{at:30250,run:()=>M(Ha,30250)},{at:30550,run:()=>H(30550)},{at:32500,run:()=>{l&&(l.textContent="🔥 ¡LA BATALLA COMIENZA AHORA! ÚNETE A TU EQUIPO, CONQUISTA EL RING Y CONVIÉRTETE EN LEYENDA 🏆"),l?.classList.add("show"),wv()}},{at:35200,run:()=>{o.visible=!1;for(let Y=0;Y<4;Y+=1){const rt=new it(new Ee(.4+Math.random()*.3,8,6),new Dt({color:9078135,transparent:!0,opacity:.5,roughness:1}));rt.position.copy(e.position).add(qe((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(rt),v.push({mesh:rt,kind:"smoke",born:35200,drift:qe((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:39200,run:()=>a?.classList.add("fade")}],X=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:10200,text:"ABORDA EL HELICÓPTERO DE DESPLIEGUE"},{at:18200,text:"SALTA, DOMINA EL CIELO Y LAS CALLES"},{at:31800,text:""}];function ct(Y,rt){if(Y<1e4){rt.pos.set(0,65,8),rt.yaw=0;return}if(Y<13600){const Q=Ni(Y,1e4,13600);rt.pos.set(ce(0,6.3,Q),65+Math.abs(Math.sin(Y/130))*.1,ce(8,2.2,Q)),rt.yaw=ce(0,-Math.PI/2,Q);return}if(Y<18e3){rt.pos.set(6.3,65+Math.sin(Y/420)*.03,2.2),rt.yaw=-Math.PI/2;return}if(Y<19400){const Q=Ml(kc((Y-18e3)/1400));rt.pos.set(ce(6.3,9.9,Q),65+Math.sin(Q*Math.PI)*.35,ce(2.2,-.9,Q)),rt.yaw=-Math.PI/2;return}if(Y<24e3){const Q=(Y-19400)/4600;rt.pos.set(ce(9.9,6.8,Q),65-27.5*Q*Q,ce(-.9,-7.5,Q)),rt.yaw=Math.PI*.9;return}if(Y<32e3){const Q=(Y-24e3)/8e3;rt.pos.set(ce(6.8,4,Q),37.5-33*Q,ce(-7.5,-12.5,Q)),rt.yaw=Math.PI;return}if(Y<35200){const Q=(Y-32e3)/3200;rt.pos.set(ce(4,4.4,Q),Math.max(0,4.5-4.5*Q),ce(-12.5,-13,Q)),rt.yaw=Math.PI;return}rt.pos.set(4.4,0,-13),rt.yaw=Math.PI}function W(Y){let rt=0;for(const Q of kv){const T=(Y-Q)/260;T>0&&T<1&&(rt=Math.max(rt,Math.sin(T*Math.PI)))}return rt}const F={pos:qe(0,0,0),rx:0,rz:0},ot={pos:qe(0,0,0),rx:0,rz:0};function _t(Y){const rt=Y<1e4;A.visible=rt,I.visible=rt,rt&&(pd(Y,Hv,F),A.position.copy(F.pos),A.rotation.set(F.rx,0,F.rz),pd(Y,Gv,ot),I.position.copy(ot.pos),I.rotation.set(ot.rx,0,ot.rz))}function qt(Y){const rt=W(Y);if(R.visible){const Q=Ni(Y,300,700);R.position.set(ko.x,ce(1.05,ko.y,Q)+Math.sin(Y/150)*.012,ko.z+rt*.06),R.rotation.x=rt*.14-(1-Q)*.5}if(w.visible){const Q=Ni(Y,3e3,3400);w.position.set(Ho.x,ce(.72,Ho.y,Q)+Math.sin(Y/170)*.014,ce(.6,Ho.z,Q)+rt*.07),w.rotation.x=rt*.12-(1-Q)*.6}}function pe(Y){for(const rt of b){const Q=kc((Y-rt.thrown)/1100);rt.mesh.position.lerpVectors(rt.from,rt.to,Q),rt.mesh.position.y+=Math.sin(Q*Math.PI)*3,rt.mesh.rotation.x+=.22}}function Ae(Y){for(let rt=v.length-1;rt>=0;rt-=1){const Q=v[rt],T=(Y-Q.born)/1e3;T<0||(Q.kind==="flash"?(Q.mesh.scale.setScalar(1+T*(Q.growth??9)),Q.mesh.material.opacity=Math.max(0,1-T/(Q.life??.45)*1.15),T>(Q.life??.45)&&(n.remove(Q.mesh),v.splice(rt,1))):Q.kind==="tracer"?(Q.mesh.material.opacity=Math.max(0,.95-T*4.5),T>.22&&(n.remove(Q.mesh),Q.mesh.geometry.dispose(),Q.mesh.material.dispose(),v.splice(rt,1))):(Q.mesh.position.addScaledVector(Q.drift,_s/1e3),Q.mesh.scale.setScalar(1+T*.7),Q.mesh.material.opacity=Math.max(0,.75-T*.34),T>2.3&&(n.remove(Q.mesh),v.splice(rt,1))))}}const de={pos:qe(0,65,8),yaw:0},K=qe(0,0,0),et=qe(0,0,0),wt=qe(0,0,0),kt=qe(0,0,0),Ut=qe(0,0,0);function oe(Y){ct(Y,de),e.position.copy(de.pos),e.rotation.y=de.yaw,i&&(i.visible=Y>=1e4),_t(Y),qt(Y),pe(Y),Ae(Y);let rt=58;if(Y<1e4){const Q=Math.sin(Y/620)*.03;K.copy(e.position).add(wt.set(.02,1.66+Q*.4,-.32)),et.copy(e.position).add(kt.set(.12,1.18+Q,1.6)),rt=64}else if(Y<14e3){const Q=Ni(Y,1e4,14e3);K.copy(e.position).add(wt.set(ce(-3.1,-2.4,Q),ce(2,1.75,Q),ce(2.8,2,Q))),et.copy(e.position).add(kt.set(0,1.15,0)),rt=58}else if(Y<18e3){const Q=Ni(Y,14e3,18e3);K.set(ce(10.5,15.5,Q),ce(66.6,69.2,Q),ce(5.5,-3.5,Q)),et.lerpVectors(Ut.set(6.3,66.3,2.2),kt.set(0,67.5,-3),Q),rt=ce(58,66,Q)}else if(Y<19400){const Q=Ni(Y,18e3,19400);K.copy(e.position).add(wt.set(ce(3.6,4.6,Q),ce(2.3,2,Q),ce(4.2,3.4,Q))),et.copy(e.position).add(kt.set(0,1.2,0)),rt=62}else if(Y<24e3){const Q=Ni(Y,19400,24e3);K.copy(e.position).add(wt.set(ce(5.5,4,Q),ce(3.2,2.2,Q),ce(7.5,5.5,Q))),et.copy(e.position),rt=72}else if(Y<32e3)K.copy(e.position).add(wt.set(4.6,2.4,6.2)),et.copy(e.position),Y>=26500&&Y<27700?et.lerp(ka,.65):Y>=29300&&Y<30500&&et.lerp(Ha,.65),rt=68;else{const Q=Ni(Y,32e3,4e4),T=ce(2.3,3.9,Q),x=ce(6.2,7.4,Q);K.set(e.position.x+Math.sin(T)*x,e.position.y+ce(1.7,2.7,Q),e.position.z+Math.cos(T)*x),et.copy(e.position).add(kt.set(0,1.35,0)),rt=50}K.x+=Math.sin(Y/700)*.06,K.y+=Math.sin(Y/560)*.05,t.position.copy(K),t.lookAt(et),Math.abs(t.fov-rt)>.01&&(t.fov=rt,t.updateProjectionMatrix())}function Qe(Y){let rt=-1;for(let Q=X.length-1;Q>=0;Q-=1)if(Y>=X[Q].at){rt=Q;break}if(!(rt===m||!c)){if(m=rt,rt<0||!X[rt].text){c.classList.remove("show");return}c.textContent=X[rt].text,c.classList.add("show")}}function C(){for(const Y of v)n.remove(Y.mesh),Y.kind==="tracer"&&(Y.mesh.geometry.dispose(),Y.mesh.material.dispose());v=[];for(const Y of b)n.remove(Y.mesh);b=[]}function be(){Tv(),rd(),C(),e.remove(R,w,y,A,I),o.visible=!1,i&&(i.visible=!1),r&&(r.visible=!0),f&&(f.add(t),t.position.set(0,1.62,0),t.rotation.set(0,0,0),t.fov=E,t.updateProjectionMatrix()),e.position.set(0,65,8),e.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),c?.classList.remove("show"),l?.classList.remove("show"),document.removeEventListener("keydown",$t),u?.removeEventListener("click",Bt),d=!1,s?.()}function $t(Y){Y.code==="Space"&&(Y.preventDefault(),Bt())}function Bt(){d&&be()}function Rt(){try{return sessionStorage.getItem(dd)===null}catch{return!0}}function Re(){if(!d){try{sessionStorage.setItem(dd,"1")}catch{}d=!0,h=0,p=0,g=null,_=0,m=-1,C(),E=t.fov,f=t.parent,i&&(i.visible=!0),r&&(r.visible=!1),n.attach(t),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",$t),u?.addEventListener("click",Bt)}}function Ct(Y){if(d)for(g===null&&(g=Y),p+=Math.min(200,Y-g),g=Y;p>=_s&&d;){p-=_s,h+=1;const rt=h*_s;for(;_<Z.length&&rt>=Z[_].at;)Z[_].run(),_+=1;Qe(rt),oe(Math.min(rt,ud)),rt>=ud&&be()}}return{get active(){return d},shouldPlay:Rt,start:Re,skip:Bt,update:Ct}}const Wv=650,qv=2200,md=9,Xv=220,Yv=2500,gd=13;function $v(n,t,{grounded:e,sprinting:i}){return!e||!i||t<n.slideReadyAt||t<n.slideUntil?!1:(n.slideUntil=t+Wv,n.slideReadyAt=t+qv,!0)}function Kv(n,t){return t<n.dashReadyAt||t<n.dashUntil?!1:(n.dashUntil=t+Xv,n.dashReadyAt=t+Yv,!0)}const Zv="lucha-libre",jv="lucha-libre:",he={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Xo=new Set,Ns=new Set,Jv=[],qn=new Map;let Ga={},_d=!1,bs=null,Hc=null;const Gc=new Set,Va=new Set;function cn(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Ji(n){return jv+n}function We(n,t){for(const e of t)if(typeof n?.[e]=="function")return n[e].bind(n);return null}function xd(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t))return Number.parseInt(t,16);if(/^[0-9a-f]{3}$/i.test(t))return Number.parseInt(t.split("").map(e=>e+e).join(""),16)}return null}function Vc(n){if(!n||typeof n!="object")return null;const t=n.avatar&&typeof n.avatar=="object"?n.avatar:n;return{skinColor:xd(t.skinColor??t.skin??t.skinTone??t.bodyColor),shirtColor:xd(t.shirtColor??t.shirt??t.sleeveColor??t.torsoColor??t.topColor)}}function vd(n){if(!n||typeof n!="object"||!n.id)return null;const t=Vc(n)??{},e={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:t.skinColor,shirtColor:t.shirtColor};return qn.set(n.id,{...qn.get(n.id)||{},...e}),e}function Sr(n){try{n?.game?.setRoomPlayers?.(Array.from(qn.values()))}catch{}}async function vh(){const n=cn();if(n){if(!_d)try{await n.init?.({gameSlug:Zv}),_d=!0}catch{}try{bs=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{bs=n.env??null}try{await n.game?.loadingStart?.()}catch{}let t=null;try{t=await n.auth?.getUser?.()}catch{}if(!t)try{t=await n.auth?.getGuest?.()}catch{}t&&typeof t=="object"&&(he.id=t.id??t.playerId??he.id,he.name=t.name??t.displayName??t.username??he.name,he.guest=!!(t.guest??t.isGuest??!1),he.creator=!!(t.isCreator??t.creator??t.role==="creator"));try{const c=await n.avatar?.getOutfitKey?.();c&&(he.outfit=c,await n.character?.dress?.(c))}catch{}let e=null;try{e=await n.avatar?.getOutfit?.()}catch{}const i={...Vc(t),...Vc(e)};i.skinColor!==null&&i.skinColor!==void 0&&(he.skinColor=i.skinColor),i.shirtColor!==null&&i.shirtColor!==void 0&&(he.shirtColor=i.shirtColor);try{const c=We(n.api,["loadData","getData","load","get"]),l=c?await c("profile"):null;l&&typeof l=="object"&&localStorage.getItem(Ji("profile"))===null&&localStorage.setItem(Ji("profile"),JSON.stringify(l))}catch{}try{n.chat?.onMessage?.(c=>{Jv.push({...typeof c=="object"?c:{text:String(c)},at:Date.now()})}),n.chat?.attachBubble?.(he.id)}catch{}try{he.env=bs}catch{}qn.set(he.id,{id:he.id,name:he.name,outfit:he.outfit,skinColor:he.skinColor,shirtColor:he.shirtColor}),Sr(n);const o=n.game??n,r=We(o,["onPlayerJoin","onPlayerJoined"]),s=We(o,["onPlayerLeave","onPlayerLeft"]),a=We(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(r)try{r(c=>{if(vd(c))for(const l of Xo)l(c);Sr(n)})}catch{}if(s)try{s(c=>{const l=typeof c=="object"?c?.id:c;if(l&&qn.delete(l))for(const u of Ns)u(c);Sr(n)})}catch{}if(a)try{a(c=>{if(!Array.isArray(c))return;const l=new Set([he.id]);for(const u of c){const d=!qn.has(u?.id);if(vd(u)&&d&&u.id!==he.id)for(const h of Xo)h(u);l.add(u.id)}for(const u of[...qn.keys()])if(!l.has(u)&&qn.delete(u))for(const d of Ns)d({id:u});Sr(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const c of Xo)c();return he}for(const t of Xo)t();return he}function Mh(){return he}function yl(n){return Xo.add(n),()=>Xo.delete(n)}function yh(n){return Ns.add(n),()=>Ns.delete(n)}function Sh(n){if(n&&typeof n=="object"&&n.id){const t=qn.get(n.id)||{};qn.set(n.id,{...t,...n,outfit:t.outfit??he.outfit,skinColor:t.skinColor??he.skinColor,shirtColor:t.shirtColor??he.shirtColor})}return Ga={...Ga,...n},Sr(cn()),Ga}function Sl(){return Array.from(qn.values())}function Eh(n,t){localStorage.setItem(Ji(n),JSON.stringify(t));const e=We(cn()?.api,["saveData","setData","save","put"]);if(e)try{Promise.resolve(e(n,t)).catch(()=>{})}catch{}}function bh(n,t=null){const e=localStorage.getItem(Ji(n));return e===null?t:JSON.parse(e)}function El(){return he.creator||!1}function wh(n=0){const t=We(cn()?.api,["submitScore","sendScore","reportScore"]);if(t)try{Promise.resolve(t("kills",n)).catch(()=>{})}catch{}try{const e=JSON.parse(localStorage.getItem(Ji("leaderboard"))||"[]");e.push({id:he.id,name:he.name,kills:n,at:Date.now()}),e.sort((i,o)=>o.kills-i.kills),localStorage.setItem(Ji("leaderboard"),JSON.stringify(e.slice(0,50)))}catch{}return n}function Th(n={}){const t=We(cn()?.api,["reportDeath","reportEvent"]);if(t)try{Promise.resolve(t("death",n)).catch(()=>{})}catch{}try{const e=JSON.parse(localStorage.getItem(Ji("deaths"))||"[]");e.push({at:Date.now(),id:he.id,...n}),localStorage.setItem(Ji("deaths"),JSON.stringify(e.slice(-50)))}catch{}return!0}function bl(){try{cn()?.game?.gameplayStart?.()}catch{}}function wl(){try{cn()?.game?.gameplayStop?.()}catch{}}function Qv(){return bs}function Ah(){const n=cn(),t=We(n?.ui,["openMenu"])??We(n,["openMenu"]);if(t)try{return t(),Wc(!0),!0}catch{}const e=We(n?.portal,["showMenu"]);if(e)try{return e(!0),Wc(!0),!0}catch{}return!1}function Rh(){const n=cn(),t=We(n?.portal,["reportEscape","escape","onEscape"])??We(n,["reportEscape"]);if(t)try{Promise.resolve(t()).catch(()=>{})}catch{}return!0}function Ch(n=!0){const t=cn(),e=We(t?.portal,["showMenu"])??We(t?.ui,["showMenu"]);if(e)try{return e(!!n),Wc(!!n),!0}catch{}return Ah()}function tM(){return he.outfit??null}function Ph(){return{skinColor:he.skinColor??null,shirtColor:he.shirtColor??null,outfit:he.outfit??null}}function Wc(n){try{Hc?.({open:n})}catch{}}function Lh(n){Hc=n;const t=cn(),e=t?.ui??t,i=We(e,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(r=>n?.(typeof r=="object"?r:{open:!!r}))}catch{}const o=We(e,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{Hc=null}}function Dh(n){Gc.add(n);const t=cn(),e=t?.character??t?.ui??t,i=We(e,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>eM())}catch{}return()=>Gc.delete(n)}function eM(){for(const n of[...Gc])try{n()}catch{}}function Ih(n){Va.add(n);const t=cn(),e=t?.emotes??t?.character??t,i=We(e,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const r of[...Va])try{r(o)}catch{}})}catch{}return()=>Va.delete(n)}function Qs(n){const t=We(cn()?.character,["dress"]);if(t&&n)try{Promise.resolve(t(n)).catch(()=>{})}catch{}return n??he.outfit}function qc(){const n=cn()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function Uh(n){const t=cn(),e=t?.settings??t,i=We(e,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??qc()))}catch{}try{n?.(qc())}catch{}return()=>{}}function Tl(n={}){const t=cn(),e=t?.stats;for(const[r,s]of Object.entries(n)){if(s==null)continue;const a=e?We(e,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(r,s)).catch(()=>{})}catch{}}const i=t?.leaderboard,o=i?We(i,["submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:vh,getPlayer:Mh,onPlayerJoin:yl,onPlayerLeave:yh,sendPlayerState:Sh,getRoomPlayers:Sl,saveData:Eh,loadData:bh,isCreator:El,submitScore:wh,reportDeath:Th,gameplayStart:bl,gameplayStop:wl,getPlatformEnv:Qv,openMenu:Ah,onMenu:Lh,onReset:Dh,onEmote:Ih,dressOutfit:Qs,getSettings:qc,onSettings:Uh,reportStats:Tl,reportEscape:Rh,showMenu:Ch,getOutfit:tM,getAppearance:Ph});const ki=document.createElement("div");ki.id="death-overlay";document.body.appendChild(ki);const vn=document.querySelector("#world"),bn=new Gx({canvas:vn,antialias:!0});bn.setPixelRatio(Math.min(window.devicePixelRatio,2));bn.shadowMap.enabled=!0;bn.shadowMap.type=Bd;bn.outputColorSpace=En;const te=new X0;te.background=new ee(10213887);te.fog=new sl(10213887,90,260);const Ye=new On(76,1,.1,500);te.add(new tp(14217983,6967612,2.15));const ta=new ip(16774105,3.2);ta.position.set(-35,75,35);ta.castShadow=!0;ta.shadow.mapSize.set(2048,2048);te.add(ta);const Mn=(n,t=.82)=>new Dt({color:n,roughness:t}),Yt=(n,t,e,i,o={})=>{const r=new it(new ae(...t),Mn(e));return r.position.set(...i),r.castShadow=o.castShadow??!0,r.receiveShadow=o.receiveShadow??!0,n.add(r),r},Nh=(n,t,e,i)=>{const o=new it(new Zi(...t),Mn(e));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},ne=new mt,Fe=new mt;te.add(ne,Fe);Nh(ne,[18,18],4871520,65);Yt(ne,[18,1.1,18],3752526,[0,64.35,0]);const to=Mn(3042776);Yt(ne,[18,3.2,.5],3752526,[0,66.6,-8.9]);Yt(ne,[.5,3.2,17.8],3752526,[-8.9,66.6,0]);Yt(ne,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Yt(ne,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Yt(ne,[18,.35,18],3752526,[0,68.35,0]);Yt(ne,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Yt(ne,[.14,1.05,12.5],10475759,[-8.6,67.15,0]);Yt(ne,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Yt(ne,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Yt(ne,[.6,4,.35],to,[8.9,66.9,-2.7]);Yt(ne,[.6,4,.35],to,[8.9,66.9,2.7]);Yt(ne,[.35,.35,5.4],16734017,[8.9,68.1,0]);Yt(ne,[.24,.5,17.4],to,[-9.1,67.5,0]);Yt(ne,[.24,.5,6],to,[9.1,67.5,-5.7]);Yt(ne,[.24,.5,6],to,[9.1,67.5,5.7]);Yt(ne,[6,2.3,2.4],3752526,[0,66.35,10.1]);Yt(ne,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Yt(ne,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Yt(ne,[.3,2.7,1.5],to,[0,68.1,-20.7]);Yt(ne,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Yt(ne,[.32,.32,13.5],5660265,[n,63.5,.4]),Yt(ne,[.16,1.3,.16],5660265,[n,64.2,3.4]),Yt(ne,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Yt(ne,[.55,1.1,.55],2304047,[0,69.05,0]);const ea=new mt;for(let n=0;n<4;n+=1){const t=new it(new ae(.5,.08,11.2),Mn(1909030)),e=n*Math.PI/2;t.position.set(Math.sin(e)*5.4,0,Math.cos(e)*5.4),t.rotation.y=e,t.castShadow=!0,ea.add(t)}ea.position.set(0,69.65,0);ne.add(ea);const na=new mt;for(const n of[-1,1]){const t=new it(new ae(.08,2.3,.28),Mn(1909030));t.position.y=n*1.05,na.add(t)}na.position.set(.62,67.7,-20.7);ne.add(na);function nM(n){const t=new mt;Yt(t,[3.4,2.6,7.5],3752526,[0,2.6,0]),Yt(t,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Yt(t,[.8,.8,6.5],3752526,[0,3,-6.2]),Yt(t,[.25,2.2,1.2],n,[0,4.3,-9]),Yt(t,[.2,.45,3.4],3752526,[0,5,-8.6]),Yt(t,[.4,.9,.4],2304047,[0,4.35,0]),Yt(t,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Yt(t,[.18,.18,6.2],5660265,[o,.95,.2]),Yt(t,[.14,1.2,.14],5660265,[o,1.55,2.1]),Yt(t,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const e=new mt;for(let o=0;o<4;o+=1){const r=new it(new ae(.36,.06,8.2),Mn(1909030)),s=o*Math.PI/2;r.position.set(Math.sin(s)*4,0,Math.cos(s)*4),r.rotation.y=s,e.add(r)}e.position.y=4.95,t.add(e);const i=new mt;for(const o of[-1,1]){const r=new it(new ae(.07,1.9,.24),Mn(1909030));r.position.y=o*.9,i.add(r)}return i.position.set(.55,4.2,-9),t.add(i),{group:t,main:e,tail:i}}const ui=nM(3042776);ui.group.position.set(27,60.5,-6);ui.group.rotation.y=.55;ui.group.visible=!1;te.add(ui.group);function iM(n,t,e,i=1){const o=new mt,r=Mn(16055551);for(const[s,a,c,l]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new it(new Ee(l,14,11),r);u.position.set(s,a,c),o.add(u)}o.position.set(n,t,e),o.scale.setScalar(i),ne.add(o)}for(let n=0;n<17;n+=1){const t=n*Math.PI*2/17;iM(Math.cos(t)*47,49+n%3*3,Math.sin(t)*47,1.7)}Yt(ne,[.32,.32,.32],4474961,[-7,65.16,5]);const Al=new it(new Pe(.4,.46,1.85,16),Mn(9517624));Al.position.set(-7,66.15,5);Al.castShadow=!0;ne.add(Al);const Fh=new it(new Ee(.4,16,10),Mn(9517624));Fh.position.set(-7,67.05,5);ne.add(Fh);Yt(ne,[1,.12,.12],7830403,[-7,67.17,5]);const Rl=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function oM(n,t){const e=document.createElement("canvas");e.width=512,e.height=160;const i=e.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=t,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const r=new j0(e);return r.colorSpace=En,r}for(const n of Rl){const t=new mt;Yt(t,[2.9,1,1.9],6122322,[0,.5,0]),Yt(t,[2.9,1,1.9],6714714,[0,1.5,0]),Yt(t,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Yt(t,[.16,.16,.16],3094056,[i,2.98,o]);const e=new it(new Zi(3.1,1),new Ie({map:oM(n.title,n.accent),side:dn}));e.position.set(0,3.55,.1),e.rotation.x=-.22,t.add(e),t.position.set(n.x,65,n.z),ne.add(t)}for(const[n,t,e,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])Yt(ne,[e,.22,i],14150133,[n,66.05,t]),Yt(ne,[e,.18,i],12573162,[n,65.55,t]),Yt(ne,[e,.85,i],15923452,[n,65.85,t]);const Wa=new Map;function Cl(n,t={}){const e=`${n}|${t.transparent?1:0}|${t.opacity??1}|${t.roughness??.82}|${t.metalness??.15}`;return Wa.has(e)||Wa.set(e,new Dt({color:n,roughness:t.roughness??.82,metalness:t.metalness??.15,transparent:!!t.transparent,opacity:t.opacity??1})),Wa.get(e)}function gt(n,t,e,i,o={}){const r=new it(new ae(...t),Cl(e,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=o.receiveShadow??!0,n.add(r),r}function zn(n,t,e,i,o,r,s={}){const a=new it(new Pe(t,e,i,s.segments??10),Cl(o,s));return a.position.set(...r),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Fi(n,t,e,i,o={}){const r=new it(new Ee(t,o.segments??9,Math.max(6,(o.segments??9)-2)),Cl(e,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=!0,n.add(r),r}Nh(Fe,[200,200],6928482,0);Yt(Fe,[20,.14,20],15323798,[0,.07,0]);for(const[n,t]of[[-13,0],[13,0],[0,-13],[0,13]])Yt(Fe,[5,.1,5],13877401,[n,.08,t]);const Ne=new mt;Ne.position.set(0,0,-25);gt(Ne,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});gt(Ne,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});gt(Ne,[2.6,.03,2.6],12729147,[0,.63,0]);gt(Ne,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,t,e,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])gt(Ne,[e,.56,i],11750214,[n,.28,t],{castShadow:!0});const Pl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,t]of Pl){gt(Ne,[.34,2.6,.34],13189955,[n,1.86,t],{castShadow:!0}),gt(Ne,[.46,.16,.46],9383727,[n,3.2,t]);for(const e of[1.06,1.66,2.26])gt(Ne,[.42,.3,.42],2572687,[n,e,t])}for(const n of[1.05,1.65,2.25]){for(const t of[-5.2,5.2])gt(Ne,[10.4,.075,.075],15325373,[0,n,t]);for(const t of[-5.2,5.2])gt(Ne,[.075,.075,10.4],15325373,[t,n,0])}for(const[n,t]of Pl)gt(Ne,[.1,.1,.26],14147043,[n,1.66,t+.26]),gt(Ne,[.26,.1,.1],14147043,[n+.26,1.66,t]);gt(Ne,[.1,1,.1],7304057,[6.3,.5,6.26]);gt(Ne,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)gt(Ne,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);gt(Ne,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);gt(Ne,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);gt(Ne,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])gt(Ne,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),gt(Ne,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),gt(Ne,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),gt(Ne,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Fe.add(Ne);const en=new mt;en.position.set(0,0,12);gt(en,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});zn(en,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});zn(en,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});zn(en,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});zn(en,.62,.68,.22,12107461,[0,1.8,0],{segments:14});zn(en,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const t=zn(en,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});t.rotation.x=Math.cos(n*2.1)*.25,t.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)gt(en,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,t,e]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])gt(en,[e,.66,.5],4160836,[n,.33,t],{castShadow:!0});for(const n of[-4.6,4.6])gt(en,[.09,.44,.55],2830132,[n-.6,.22,0]),gt(en,[.09,.44,.55],2830132,[n+.6,.22,0]),gt(en,[1.7,.06,.16],10251069,[n,.45,-.14]),gt(en,[1.7,.06,.16],10251069,[n,.45,.02]),gt(en,[1.7,.06,.16],10251069,[n,.45,.18]),gt(en,[1.7,.16,.06],10251069,[n,.72,-.24]),gt(en,[1.7,.16,.06],10251069,[n,.92,-.24]);Fe.add(en);for(const[n,t,e]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new mt;i.position.set(n,0,t),i.scale.setScalar(e),gt(i,[.3,.22,.5],6045736,[-.18,.08,.1]),gt(i,[.5,.22,.3],6045736,[.16,.08,-.12]),zn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),zn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Fi(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=gt(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const r=gt(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);r.rotation.x=.45;const s=gt(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Fi(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Fi(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Fi(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Fi(i,.5,5088090,[.15,4.4,.1],{segments:8}),Fi(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Fi(i,.09,15905076,[.85,3.5,.4],{segments:6}),Fe.add(i)}for(const[n,t]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const e=new mt;e.position.set(n,0,t),zn(e,.3,.4,.5,3948616,[0,.25,0],{segments:10}),zn(e,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),gt(e,[.44,.07,.16],2830132,[.22,2.95,0]),gt(e,[.4,.4,.4],1909030,[0,3.25,0]);for(const[r,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])gt(e,[.2,.3,.02],16771496,[r,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=zn(e,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=Fi(e,.07,16774084,[0,3.22,0],{segments:8});o.material=new Ie({color:16771496}),Fe.add(e)}const Ll=[],Md=[16747110,16042594,6924776,12684e3,7653524,15896495],Oh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Go(n,t,e,i,o){const r=new mt;gt(r,[.95,.95,.1],15984335,[0,0,0]),gt(r,[.72,.72,.06],10216179,[0,0,.05],Oh),gt(r,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(gt(r,[.28,.82,.05],7420448,[-.66,0,.05]),gt(r,[.28,.82,.05],7420448,[.66,0,.05])),r.position.set(t,2.45,e),r.rotation.y=i,n.add(r)}for(let n=0;n<16;n+=1){const t=n*Math.PI*2/16,e=Math.cos(t)*42,i=Math.sin(t)*42,o=n%3===0?9:7,r=n%3===0?8:7,s=3.5+n%3*.25,a=new mt,c=s+.55;gt(a,[o+.35,.5,r+.35],9407364,[0,.25,0],{castShadow:!0}),gt(a,[o,s,r],Md[n%Md.length],[0,s/2+.5,0],{castShadow:!0});for(const h of[-1,1])for(const p of[-1,1])gt(a,[.3,s,.3],15984335,[h*(o/2-.15),s/2+.5,p*(r/2-.15)],{castShadow:!0});const l=r/2+.03;if(gt(a,[1.56,2.34,.14],7160867,[0,1.5,l],{castShadow:!0}),gt(a,[.68,2.12,.1],9067051,[-.37,1.45,l+.05]),gt(a,[.68,2.12,.1],9067051,[.37,1.45,l+.05]),gt(a,[.06,.22,.06],16765515,[-.13,1.4,l+.13]),gt(a,[.06,.22,.06],16765515,[.13,1.4,l+.13]),gt(a,[2.1,.16,1.1],11575434,[0,.58,l+.55],{castShadow:!0}),Go(a,-o*.31,r/2+.06,0,!0),Go(a,o*.31,r/2+.06,0,!0),Go(a,o/2+.06,r*.2,-Math.PI/2,!1),Go(a,o/2+.06,-r*.2,-Math.PI/2,!1),Go(a,-o/2-.06,r*.2,Math.PI/2,!1),Go(a,0,-r/2-.06,Math.PI,!1),n%3===0){gt(a,[1.7,.1,.9],9069112,[o*.31,1.85,r/2+.45],{castShadow:!0});for(let h=0;h<3;h+=1)gt(a,[.05,.4,.05],3948616,[o*.31-.7+h*.7,2.1,r/2+.86])}gt(a,[o+.5,.14,r+.5],10248010,[0,c-.07,0],{castShadow:!0});for(const[h,p,g,_]of[[0,(r+.5)/2-.09,o+.5,.18],[0,-((r+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,r+.5],[-((o+.5)/2-.09),0,.18,r+.5]])gt(a,[g,.34,_],8733767,[h,c+.14,p]);gt(a,[.66,1.15,.66],10571839,[o*.24,c+.5,-r*.18],{castShadow:!0}),gt(a,[.8,.14,.8],7224110,[o*.24,c+1.1,-r*.18]),gt(a,[.16,.16,.5],8211002,[o*.24,c+.72,-r*.18-.4]);const u=4,d=r/2+.05;for(let h=0;h<5;h+=1){const p=c*(5-h)/5,g=d+(h+.5)*u/5;gt(a,[2.1,p,u/5+.04],11963232,[0,p/2,g],{castShadow:h===0})}for(const h of[-1,1])gt(a,[.08,.08,u],6042668,[h*1,c*.5+.45,d+u/2]);gt(a,[.1,.5,.1],3948616,[-o*.31,2.75,r/2+.62]),gt(a,[.6,.42,.05],3027768,[-o*.31,2.52,r/2+.66]),a.position.set(e,0,i),a.rotation.y=-t,Fe.add(a),Ll.push({x:e,z:i,angle:t,width:o,depth:r,roofHeight:c,stairLength:u})}const qa=js.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<qa.length;n+=1){const t=n*Math.PI*2/qa.length,e=qa[n],i=e.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(t)*15,.65,Math.sin(t)*15-5),i.rotation.y=t,i.userData.weaponId=e.id,Fe.add(i);const o=new it(new Pe(.42,.42,.08,20),Mn(16766814));o.position.set(i.position.x,.05,i.position.z),Fe.add(o)}const Dl=[];function di(n,t){let e=0;for(const i of Ll){const o=n-i.x,r=t-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),c=o*s+r*a,l=-o*a+r*s;Math.abs(c)<=i.width/2&&Math.abs(l)<=i.depth/2&&(e=Math.max(e,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(c)<1.15&&l>=u&&l<=d){const h=(l-u)/i.stairLength;e=Math.max(e,i.roofHeight*(1-h))}}Math.abs(n)<5.8&&t<=-19.2&&t>=-30.8&&(e=Math.max(e,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&t<-17.6&&t>=-19.2&&(e=Math.max(e,.6*Math.min(1,(-17.6-t)/1.6)));for(const i of Dl)Math.abs(n-i.x)<=i.hx&&Math.abs(t-i.z)<=i.hz&&(e=Math.max(e,i.h));return e}const rn=.45,In=[],ur=[];for(const n of Rl)In.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});In.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])In.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,t]of[[-10,16],[10,19],[-14,-2]])ur.push({x:n,z:t,r:.45,bottom:0,top:6});for(const[n,t]of[[-8,8],[8,8],[-8,-8],[8,-8]])ur.push({x:n,z:t,r:.3,bottom:0,top:3.7});for(const[n,t]of Pl)ur.push({x:n,z:t-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])ur.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});ur.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const rM=3816770;function dr(n,t,e,i){gt(Fe,[e,.06,i],rM,[n,.03,t])}function kn(n,t,e,i){gt(Fe,[e,.1,i],11581117,[n,.05,t])}function Il(n,t,e){for(let i=n;i<=t;i+=3.4)gt(Fe,[1.7,.02,.2],15913547,[i,.07,e])}function Ul(n,t,e){for(let i=n;i<=t;i+=3.4)gt(Fe,[.2,.02,1.7],15913547,[e,.07,i])}dr(19.9,-25,28.2,6);dr(-19.9,-25,28.2,6);dr(0,24,68,6);dr(-34,-.5,6,55);dr(34,-.5,6,55);dr(0,-14.6,6,9.6);Il(7.4,33,-25);Il(-33,-7.4,-25);Il(-32,32,24);Ul(-26,25,-34);Ul(-26,25,34);Ul(-18,-11.5,0);kn(19.9,-28.7,28.2,1.3);kn(19.9,-21.3,28.2,1.3);kn(-19.9,-28.7,28.2,1.3);kn(-19.9,-21.3,28.2,1.3);kn(0,20.7,68,1.3);kn(0,27.3,68,1.3);kn(-36.6,-.5,1.3,55);kn(-30.3,-.5,1.3,55);kn(36.6,-.5,1.3,55);kn(30.3,-.5,1.3,55);kn(-3.7,-14.6,1.3,9.6);kn(3.7,-14.6,1.3,9.6);for(const[n,t,e,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])gt(Fe,[e,3,i],9407364,[n,1.5,t],{castShadow:!0}),gt(Fe,[e+.2,.25,i+.2],7224110,[n,3.12,t]),In.push({minX:n-e/2,maxX:n+e/2,minZ:t-i/2,maxZ:t+i/2,bottom:0,top:3});function zh(n,t,e,i,o,r){gt(Fe,[e,o,i],r,[n,o/2,t],{castShadow:!0}),gt(Fe,[e+.2,.14,i+.2],7224110,[n,o+.07,t]),In.push({minX:n-e/2,maxX:n+e/2,minZ:t-i/2,maxZ:t+i/2,bottom:0,top:o}),Dl.push({x:n,z:t,hx:e/2,hz:i/2,h:o})}for(const[n,t,e,i,o,r]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])zh(n,t,e,i,o,r);for(const[n,t]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])zh(n,t,2.4,.55,.95,13225684);function Vr(n,t,e,i=!1){const o=new mt;gt(o,[4.2,.72,1.8],e,[0,.66,0],{castShadow:!0}),gt(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],Oh),gt(o,[2.3,.5,1.7],e,[-.1,1.66,0],{castShadow:!0});for(const[a,c]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const l=zn(o,.33,.33,.24,1909030,[a,.33,c],{segments:10});l.rotation.x=Math.PI/2}gt(o,[.1,.16,.42],16774084,[2.12,.72,.55]),gt(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),gt(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),gt(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,t),i&&(o.rotation.y=Math.PI/2),Fe.add(o);const r=i?1.05:2.2,s=i?2.2:1.05;In.push({minX:n-r,maxX:n+r,minZ:t-s,maxZ:t+s,bottom:0,top:1.4}),Dl.push({x:n,z:t,hx:r,hz:s,h:1.4})}Vr(24,-26.9,12729147);Vr(-24,-23.1,3042776);Vr(28,25.8,15315516);Vr(-28,22.2,5088090);Vr(2.2,-12.4,3042776,!0);function sM(n){n.updateWorldMatrix(!0,!0);const t=new Map,e=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&e.push(i)});for(const i of e){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),r=i.material.uuid;t.has(r)||t.set(r,{material:i.material,geometries:[],casts:!1});const s=t.get(r);s.geometries.push(o),s.casts=s.casts||i.castShadow}for(const i of e)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:r}of t.values()){const s=o.length>1?Vx(o):o[0];if(!s)continue;const a=new it(s,i);a.castShadow=r,a.receiveShadow=!0,n.add(a);for(const c of o)c!==s&&c.dispose()}}sM(Fe);function Fs(n){const t=n.y+1.7;for(const e of In){if(n.y>=e.top-.55||t<=e.bottom)continue;const i=Math.max(e.minX,Math.min(n.x,e.maxX)),o=Math.max(e.minZ,Math.min(n.z,e.maxZ)),r=n.x-i,s=n.z-o,a=r*r+s*s;if(!(a>=rn*rn))if(a>1e-6){const c=Math.sqrt(a);n.x=i+r/c*rn,n.z=o+s/c*rn}else{const c=n.x-e.minX,l=e.maxX-n.x,u=n.z-e.minZ,d=e.maxZ-n.z,h=Math.min(c,l,u,d);h===c?n.x=e.minX-rn:h===l?n.x=e.maxX+rn:h===u?n.z=e.minZ-rn:n.z=e.maxZ+rn}}for(const e of ur){if(n.y>=e.top-.55||t<=e.bottom)continue;const i=n.x-e.x,o=n.z-e.z,r=i*i+o*o,s=e.r+rn;if(r>=s*s||r<=1e-6)continue;const a=Math.sqrt(r);n.x=e.x+i/a*s,n.z=e.z+o/a*s}for(const e of Ll){if(n.y>=e.roofHeight-.55)continue;const i=n.x-e.x,o=n.z-e.z,r=Math.cos(e.angle),s=Math.sin(e.angle),a=i*r+o*s,c=-i*s+o*r,l=e.width/2,u=e.depth/2,d=Math.max(-l,Math.min(a,l)),h=Math.max(-u,Math.min(c,u)),p=a-d,g=c-h,_=p*p+g*g;if(_>=rn*rn)continue;let m=a,f=c;if(_>1e-6){const E=Math.sqrt(_);m=d+p/E*rn,f=h+g/E*rn}else{const E=l+rn-Math.abs(a),b=u+rn-Math.abs(c);E<b?m=(a<0?-1:1)*(l+rn):f=(c<0?-1:1)*(u+rn)}n.x=e.x+m*r-f*s,n.z=e.z+m*s+f*r}}function Nl(n=3503301,t=14989722){const e=new mt,i=new it(new Wi(.36,.58,5,10),Mn(n));i.position.y=1.03,i.castShadow=!0,e.add(i);const o=new it(new Ee(.28,16,12),Mn(t));o.position.y=1.8,o.castShadow=!0,e.add(o);const r=[];for(const s of[-1,1]){const a=new it(new Wi(.14,.45,4,8),Mn(3160912));a.position.set(s*.2,.43,0),e.add(a),r.push(a)}return{root:e,head:o,body:i,legs:r}}function aM(){const n=new mt,t=new it(new Zi(1.1,.16),new Ie({color:2106412,transparent:!0,opacity:.85,side:dn,depthWrite:!1}));n.add(t);const e=new it(new Zi(1.02,.1),new Ie({color:4906624,side:dn,depthWrite:!1}));return e.position.z=.012,e.renderOrder=1,n.add(e),{group:n,fill:e}}const Mi=await vh()??Mh(),Xt=bh("profile",{}),Pr={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},ws=["bandage","medkit"],cM=["grenade","bomb","molotov","c4"],yd=Array.isArray(Xt.ownedWeapons)?Xt.ownedWeapons:[],P={gameMode:Xt.gameMode==="teams"?"teams":"ffa",health:Number(Xt.health)||100,maxHealth:Number(Xt.maxHealth)||100,money:Number(Xt.money)||0,kills:Number(Xt.kills)||0,rebirths:Number(Xt.rebirths)||0,strength:Number(Xt.strength)||0,weaponId:nn[Xt.weaponId]?Xt.weaponId:"fists",ownedWeapons:Array.isArray(Xt.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Xt.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Xt.ownedItems)?[...new Set(["rookie-belt",...Xt.ownedItems])]:["rookie-belt"],itemId:Xt.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Xt.supplies?.bandage??0))||0,energy:Math.max(0,Number(Xt.supplies?.energy??0))||0,medkit:Math.max(0,Number(Xt.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Xt.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Xt.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Xt.supplies?.molotov??0))||0,c4:Math.max(0,Number(Xt.supplies?.c4??0))||0,vest:Math.max(0,Number(Xt.supplies?.vest??0))||0},shield:Math.max(0,Number(Xt.shield??0))||0,abilities:Xt.abilities&&typeof Xt.abilities=="object"?{...Xt.abilities}:{},equippedAbility:vl[Xt.equippedAbility]?Xt.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(Xt.specialty)?Xt.specialty:"scout",pistolId:nn[Xt.pistolId]?.category==="pistols"&&yd.includes(Xt.pistolId)?Xt.pistolId:"pistol",rifleId:nn[Xt.rifleId]?.category==="rifles"&&yd.includes(Xt.rifleId)?Xt.rifleId:"ak27",utilityId:ws.includes(Xt.utilityId)?Xt.utilityId:"medkit",explosiveId:Bn[Xt.explosiveId]?.slot==="explosive"?Xt.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Xt.slot)?Xt.slot:"gun1",ammo:Object.fromEntries(Object.entries(Pr).map(([n,t])=>[n,{mag:Math.min(t.mag,Math.max(0,Number(Xt.ammo?.[n]?.mag??t.mag)))||0,reserve:Math.max(0,Number(Xt.ammo?.[n]?.reserve??t.reserve))||0}]))};P.maxHealth=Math.max(100,P.maxHealth);P.health=Math.min(P.maxHealth,P.health);const Mo=Nl(Mi.shirtColor??3503301,Mi.skinColor??14989722);te.add(Mo.root);const bt=Bv({camera:Ye,playerRoot:Mo.root,head:Mo.head,canvas:vn});function lM(){const n=Ph?.()??{},t=n.skinColor??Mi.skinColor,e=n.shirtColor??Mi.shirtColor;t!=null&&(Mi.skinColor=t),e!=null&&(Mi.shirtColor=e);for(const i of Mo.root.children)i.isMesh&&(i===Mo.head?i.material.color.set(t??i.material.color):i.material?.color?.getHexString?.()&&i.material.color.getHex()!==3160912&&i.material.color.set(e??i.material.color));bt.rig.setPalette({skinColor:Mi.skinColor,shirtColor:Mi.shirtColor}),n.outfit&&Qs(n.outfit)}lM();const j=Mo.root;j.position.set(0,65,8);const jn=new mt,uM=new it(new Ee(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new Dt({color:16736109,roughness:.85,side:dn}));jn.add(uM);const Bh=[];for(let n=0;n<6;n+=1){const t=n*Math.PI/3;Bh.push(new D(Math.cos(t)*1.6,.1,Math.sin(t)*1.6),new D(0,-2.2,0))}jn.add(new Z0(new Je().setFromPoints(Bh),new Xs({color:2830132})));jn.position.y=3.6;jn.visible=!1;j.add(jn);const Ai=new it(new li(.95,.06,10,32),new Ie({color:16777215,transparent:!0,opacity:.85}));Ai.rotation.x=-Math.PI/2;Ai.position.y=.18;Ai.visible=!1;j.add(Ai);const Le=[];let Te="sky",mn=0,sn=!1,Sd=!1,Ed=0,bd=0,wd=0,Td=0,Fl=!1,ho=!1,Yo=null,Ad=0,Ol=!1,Hi=65,zi=!1,gn=null,Xa=0,kh=0,Mr="pistols",zl=0,bi=1,Jn=!1,hr=!1,Os=!1,Hh=0,Qn=new Map,bo=!1,Gh=0,Xi=!1,Xc=0,ai=!1,Er=0;const dM=24e4,at={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},hM={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of at.hotbarSlots)n.addEventListener("click",()=>Bs(n.dataset.slot)),n.addEventListener("touchstart",t=>{t.preventDefault(),Bs(n.dataset.slot)},{passive:!1});at.mute&&at.mute.addEventListener("click",()=>{at.mute.textContent=fv()?"🔇":"🔊"});at.modeFfa&&at.modeFfa.addEventListener("click",()=>qh("ffa"));at.modeTeams&&at.modeTeams.addEventListener("click",()=>qh("teams"));at.podiumNext&&at.podiumNext.addEventListener("click",Xh);at.modeFfa&&at.modeFfa.classList.toggle("active",P.gameMode==="ffa");at.modeTeams&&at.modeTeams.classList.toggle("active",P.gameMode==="teams");function Rd(n){const t=P.ammo[n];return t?`${t.mag}/${t.reserve}`:""}function fM(){const n={melee:{id:P.weaponId,count:""},gun1:{id:P.pistolId,count:Rd(P.pistolId)},gun2:{id:P.rifleId,count:Rd(P.rifleId)},explosive:{id:P.explosiveId,count:`x${P.supplies[P.explosiveId]??0}`},heal:{id:P.utilityId,count:`x${P.supplies[P.utilityId]??0}`}};for(const t of at.hotbarSlots){const e=n[t.dataset.slot];if(!e)continue;const i=t.querySelector(".slot-name"),o=t.querySelector(".slot-count");i&&(i.textContent=hM[e.id]??i.textContent),o&&(o.textContent=e.count),t.classList.toggle("active",P.slot===t.dataset.slot)}}function ft(n){at.toast.textContent=n,at.toast.classList.add("visible"),clearTimeout(Td),Td=setTimeout(()=>at.toast.classList.remove("visible"),1800)}const zs={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},Cd={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Vh=Array.from(document.querySelectorAll(".spec-card"));let Ts=0,Pd=0,Ld=0;const Yi=[],Ya=new uh;function pM(){return P.gameMode!=="teams"?[]:Le.filter(n=>n.alive&&n.team==="red")}function Yc(n){!zs[n]||P.specialty===n||(P.specialty=n,ke(),vi("draw"),ue())}function mM(){const n=performance.now();if(ai||gn||bo||Si.active)return;if(Te!=="town"||!Jn&&!hr){ft("📡 Las especialidades se usan en combate (pueblo).");return}if(P.specialty==="scout"){ft("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<Ts){ft(`⏳ Especialidad lista en ${Math.ceil((Ts-n)/1e3)}s`);return}Ts=n+zs[P.specialty].cooldown;const t=di(j.position.x,j.position.z);P.specialty==="ammo"?gM(n,t):P.specialty==="medic"?_M(n,t):xM(n),Rv(),ue()}function gM(n,t){const e=new mt,i=new it(new ae(.92,.56,.62),new Dt({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,e.add(i);const o=new it(new ae(.98,.09,.68),new Dt({color:2903847,roughness:.6}));o.position.y=.6,e.add(o);const r=new it(new ae(.96,.58,.16),new Dt({color:14266954,metalness:.5,roughness:.4}));r.position.y=.29,e.add(r),e.position.set(j.position.x,t,j.position.z),te.add(e),Yi.push({kind:"ammo",group:e,until:n+18e3,tickAt:n,paid:new Set}),ft("🎖️ Caja de Munición desplegada (18s)")}function _M(n,t){const e=new mt,i=new it(new li(2.6,.1,10,42),new Dt({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,e.add(i);const o=new it(new ae(.56,.36,.42),new Dt({color:15265522,roughness:.5}));o.position.y=.18,e.add(o);const r=new it(new ae(.3,.37,.44),new Dt({color:3056732,roughness:.5}));r.position.y=.18,e.add(r),e.position.set(j.position.x,t,j.position.z),te.add(e),Yi.push({kind:"medic",group:e,aura:i,until:n+15e3,tickAt:n,paid:new Set}),ft("🏥 Botiquín de Área desplegado (15s)")}function xM(n){const t=new mt,e=new it(new ae(2.7,1.35,.18),new Dt({color:4872816,roughness:.55,metalness:.6}));e.position.y=.68,e.castShadow=!0,t.add(e);const i=new it(new ae(2.82,.12,.28),new Dt({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,t.add(i);const o=i.clone();o.position.y=.06,t.add(o);for(const h of[-1.28,1.28]){const p=new it(new ae(.14,.12,.7),new Dt({color:2568253,metalness:.6,roughness:.5}));p.position.set(h,.06,.12),t.add(p)}const r=bt.yaw,s=new D(-Math.sin(r),0,-Math.cos(r)),a=j.position.clone().addScaledVector(s,1.9),c=di(a.x,a.z);t.position.set(a.x,c,a.z),t.rotation.y=r,te.add(t);const l=Math.abs(Math.cos(r))*1.42+Math.abs(Math.sin(r))*.2,u=Math.abs(Math.sin(r))*1.42+Math.abs(Math.cos(r))*.2,d={minX:a.x-l,maxX:a.x+l,minZ:a.z-u,maxZ:a.z+u,bottom:c,top:c+1.35};In.push(d),Yi.push({kind:"shield",group:t,until:n+22e3,collider:d}),ft("🛡️ Escudo Portátil desplegado (22s)")}function vM(n,t){for(let e=Yi.length-1;e>=0;e-=1){const i=Yi[e];if(t>=i.until){if(i.kind==="shield"){const r=In.indexOf(i.collider);r>=0&&In.splice(r,1)}te.remove(i.group),Yi.splice(e,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),t<i.tickAt)continue;i.tickAt=t+1e3;const o=[{isPlayer:!0,pos:j.position},...pM().map(r=>({isPlayer:!1,pos:r.root.position,bot:r}))];for(const r of o)if(!(Math.hypot(r.pos.x-i.group.position.x,r.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(r.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Pr)){const c=P.ammo[a];c.mag=Math.max(c.mag,Pr[a].mag),c.reserve+=Pr[a].mag}ft("🎖️ Cargadores y reserva rellenados")}else r.bot.magLeft=nn[r.bot.weaponId]?.mag??r.bot.magLeft,i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,ft("🎖️ Aliado abastecido +$40"),ue());else i.kind==="medic"&&(r.isPlayer?P.health<P.maxHealth&&(P.health=Math.min(P.maxHealth,P.health+12)):(r.bot.health=Math.min(r.bot.maxHealth??100,r.bot.health+12),i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,ft("🏥 Aliado curado +$40"),ue())))}}function MM(n){if(n.markMesh)return n.markMesh;const t=new it(new ul(.28),new Ie({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return t.renderOrder=999,t.position.y=2.85,n.root.add(t),n.markMesh=t,t}function yM(n){if(P.specialty!=="scout"||Te!=="town"||!Jn&&!hr||ai||n<Pd)return;Pd=n+600;const t=new D(j.position.x,j.position.y+1.6,j.position.z),e=new D(-Math.sin(bt.yaw),0,-Math.cos(bt.yaw));for(const i of Le){if(!i.alive||i.isPlayer||P.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-t.x,r=i.root.position.z-t.z,s=Math.hypot(o,r);if(s>65||s<2||e.dot(new D(o/s,0,r/s))<.42)continue;const a=new D(o,i.root.position.y+1.4-t.y,r).normalize();Ya.set(t,a),Ya.far=Math.max(1,s-.6),!Ya.intersectObject(Fe,!0).length&&(i.markedUntil=n+6e3,MM(i).visible=!0,P.money+=25,Cv(),ft("📡 Enemigo marcado +$25"),ue())}}function SM(n){for(const t of Le){if(!t.markMesh)continue;const e=t.alive&&(t.markedUntil??0)>n;t.markMesh.visible=e,e&&(t.markMesh.rotation.y+=.035,t.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function EM(n){const t=at.minimap?.getContext("2d");if(!t||Te!=="town"||n-Ld<120)return;Ld=n;const e=150,i=e/2,o=(i-8)/55;t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.clip(),t.fillStyle="rgba(13, 21, 38, 0.82)",t.fillRect(0,0,e,e);const r=j.position.x,s=j.position.z,a=bt.yaw,c=Math.cos(a),l=Math.sin(a),u=(p,g)=>{const _=p-r,m=g-s;return[i+(_*c-m*l)*o,i+(_*l+m*c)*o]},[d,h]=u(0,-25);t.fillStyle="#fbbf24",t.fillRect(d-4,h-4,8,8),t.strokeStyle="#fbbf2466",t.strokeRect(d-6,h-6,12,12);for(const p of Le){if(!p.alive||p.isPlayer)continue;const[g,_]=u(p.root.position.x,p.root.position.z);if(Math.hypot(g-i,_-i)>i-5)continue;if(P.gameMode==="teams"&&p.team==="red"){t.fillStyle="#4ade80",t.beginPath(),t.arc(g,_,3.2,0,Math.PI*2),t.fill();continue}const m=(p.markedUntil??0)>n,f=(p.lastShotAt??0)>n-1200;!m&&!f||(t.fillStyle=m?"#ff2f3f":"#fb923c",t.beginPath(),t.arc(g,_,m?3.8:3,0,Math.PI*2),t.fill(),m&&(t.strokeStyle="#ff2f3f88",t.beginPath(),t.arc(g,_,6.2,0,Math.PI*2),t.stroke()))}t.fillStyle="#f5f7fa",t.beginPath(),t.moveTo(i,i-6),t.lineTo(i-4.2,i+5),t.lineTo(i+4.2,i+5),t.closePath(),t.fill(),t.restore()}function bM(){for(const n of Yi){if(n.kind==="shield"){const t=In.indexOf(n.collider);t>=0&&In.splice(t,1)}te.remove(n.group)}Yi.length=0,Ts=0;for(const n of Le)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Vh)n.addEventListener("click",()=>Yc(n.dataset.spec)),n.addEventListener("touchstart",t=>{t.preventDefault(),Yc(n.dataset.spec)},{passive:!1});function Wh(){const n=nn[P.weaponId],t=ji.find(e=>e.id===P.itemId)??ji[0];return Math.round((n.damage+P.strength+(t.damage??0))*(1+P.rebirths*.2))}function wM(){return nn[P.weaponId]??nn.fists}function qh(n){P.gameMode=n,ke(),at.modeFfa&&at.modeFfa.classList.toggle("active",n==="ffa"),at.modeTeams&&at.modeTeams.classList.toggle("active",n==="teams"),ui&&(ui.group.visible=n==="teams"),to.color.setHex(n==="teams"?12729147:3042776),ft(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function Bl(){Os=!0,bo=!1,bM(),at.podium&&(at.podium.hidden=!0),Hh=performance.now()+dM,Qn=new Map([["player",0]]),Le.forEach((n,t)=>{n.team=P.gameMode==="teams"?t%2===0?"blue":"red":null,ui&&(ui.group.visible=P.gameMode==="teams"),to.color.setHex(P.gameMode==="teams"?12729147:3042776),n.displayColor=P.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),Qn.set(n.id,0)}),at.teamScore&&(at.teamScore.hidden=P.gameMode!=="teams"),ft(P.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function TM(){let n=0,t=0;for(const[e,i]of Qn)e==="player"||Le.find(r=>r.id===e)?.team==="red"?n+=i:t+=i;at.teamScore&&(at.teamScore.textContent=`🔴 ${n} vs ${t} 🔵`)}function AM(n){Os=!1;const t=[{id:"player",name:"¡Tú!",team:"red",kills:Qn.get("player")??0}];for(const o of Le)t.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:Qn.get(o.id)??0});t.sort((o,r)=>r.kills-o.kills);const e=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(at.podiumList){at.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const r=t[o];if(!r)break;const s=document.createElement("div");s.className="podium-row";const a=r.id==="player"?` · +$${e[o]}`:"";s.textContent=`${i[o]} ${r.name} · ⚔️ ${r.kills} kills${a}`,at.podiumList.append(s),r.id==="player"&&(P.money+=e[o])}if(P.gameMode==="teams"){const o=t.filter(c=>c.team==="red").reduce((c,l)=>c+l.kills,0),r=t.filter(c=>c.team==="blue").reduce((c,l)=>c+l.kills,0),s=o>=r?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${o} vs ${r} · +$400`:`🔵 Equipo Azul gana ${r} vs ${o}`,at.podiumList.append(a),s==="red"&&(P.money+=400)}}ke(),ue(),ml(),bo=!0,Gh=n+9e3,at.podium&&(at.podium.hidden=!1)}function Xh(){bo=!1,at.podium&&(at.podium.hidden=!0),Bl()}function RM(n){if(!Jn&&!hr){Os=!1,at.roundClock&&(at.roundClock.hidden=!0),at.teamScore&&(at.teamScore.hidden=!0);return}if(bo){n>=Gh&&Xh();return}if(!Os){Bl();return}const t=Math.max(0,Hh-n);if(at.roundClock){at.roundClock.hidden=!1;const e=Math.ceil(t/1e3),i=Math.floor(e/60),o=String(e%60).padStart(2,"0");at.roundClock.textContent=`⏱ ${i}:${o}`}P.gameMode==="teams"&&TM(),t<=0&&AM(n)}function CM(){let n=null,t=14;for(const e of Le){if(!e.alive)continue;const i=Math.hypot(e.root.position.x-j.position.x,e.root.position.z-j.position.z);i<t&&(t=i,n=e)}n&&Qn.set(n.id,(Qn.get(n.id)??0)+1)}function Yh(){if(ai)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),t=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(e=>keys.has(e))||["forward","back","left","right"].some(e=>touchKeys.has(e));if(n&&t){Xc=performance.now();return}Xi=!Xi,ft(Xi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function ke(){Eh("profile",P)}function PM(n){gn=n,at.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",wi(),at.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function kl(){gn=null,at.shopModal.hidden=!0}function Sn(n,t,e){if(P.money<e){ft("No tienes suficiente dinero.");return}P.money-=e,P.ammo[n].reserve+=t,Gr(),ke(),ue(),wi(),ft(`Munición +${t} (reserva: ${P.ammo[n].reserve}).`)}function LM(n,t,e){if(e){ft(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!t){if(P.money<n.price){ft("No tienes suficiente dinero.");return}P.money-=n.price,P.ownedWeapons.push(n.id);const i=Pr[n.id];i&&(P.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Gr()}n.type==="gun"?n.category==="pistols"?(P.pistolId=n.id,P.slot="gun1"):(P.rifleId=n.id,P.slot="gun2"):(P.weaponId=n.id,P.slot="melee"),ke(),Zo(),ue(),wi(),ft(`${n.name} equipado.`)}function DM(n){if(n.price&&P.money<n.price){ft("No tienes suficiente dinero.");return}n.price&&(P.money-=n.price),P.abilities[n.id]=1,Gr(),P.equippedAbility=n.id,abilityState.readyAt=0,ke(),ue(),wi(),ft(`${n.name} comprada y equipada en [F] (3.0s).`)}function IM(n){P.equippedAbility=n.id,ke(),ue(),wi(),ft(`${n.name} equipada en [F].`)}function UM(n,t,e){if(P.money<e){ft("No tienes suficiente dinero.");return}P.money-=e,P.abilities[n.id]=t+1,Gr(),ke(),ue(),wi(),ft(`${n.name} mejorada a Nv${t+1} (${(Js(t+1)/1e3).toFixed(1)}s).`)}function wi(){if(at.shopItems.replaceChildren(),!gn)return;const n=(t,e,i,o)=>{const r=document.createElement("div");r.className="catalog-item",o&&Object.assign(r.style,o);const s=document.createElement("span");s.textContent=t;const a=document.createElement("button");return a.textContent=e,a.addEventListener("click",i),r.append(s,a),at.shopItems.append(r),r};if(gn==="guns"){at.shopTabs.replaceChildren();for(const t of WEAPON_TABS){const e=document.createElement("button");e.textContent=t.label,e.className="shop-tab",Mr===t.id&&e.classList.add("active"),e.addEventListener("click",()=>{Mr=t.id,wi()}),at.shopTabs.append(e)}for(const t of js.filter(e=>e.category===Mr)){const e=P.ownedWeapons.includes(t.id),i=t.category==="pistols"?P.pistolId===t.id:t.category==="rifles"?P.rifleId===t.id:P.weaponId===t.id,o=!!t.requiredKills&&P.kills<t.requiredKills,r=t.requiredKills?`⚔️ ${t.requiredKills.toLocaleString("es-ES")} Kills + $${t.price.toLocaleString("es-ES")}`:t.price?`$${t.price.toLocaleString("es-ES")}`:"Gratis";n(`${t.name} · ${r}${o?" · 🔒":""}`,i?"Equipado":e?"Equipar":"Comprar",()=>LM(t,e,o))}if(Mr==="melee")for(const t of ji.filter(e=>e.type==="belt")){const e=P.ownedItems.includes(t.id),i=P.itemId===t.id;n(`${t.name} · ${t.price?`$${t.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":e?"Equipar":"Comprar",()=>{if(!e){if(P.money<t.price){ft("No tienes suficiente dinero.");return}P.money-=t.price,P.ownedItems.push(t.id)}P.itemId=t.id,ke(),ue(),wi(),ft(`${t.name} equipado.`)})}else Mr==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>Sn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>Sn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>Sn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>Sn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>Sn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>Sn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>Sn("mg",200,300)))}else if(gn==="abilities")for(const t of xh){const e=P.abilities[t.id]??0,i=_l[t.rarity],o=P.equippedAbility===t.id,r=t.price?`$${t.price.toLocaleString("es-ES")}`:"Gratis",s=n(e?`${t.name} · ${i.name} · Nv${e} · ${(Js(e)/1e3).toFixed(1)}s`:`${t.name} · ${i.name} · ${r} · ${t.cooldown/1e3}s CD`,e===0?"Comprar":o?"Equipada [F]":"Equipar",()=>e===0?DM(t):IM(t),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",e>=1)if(e<xl){const c=Iv(t,e),l=document.createElement("button");l.textContent=`⬆️ Mejorar (+1s) · $${c.toLocaleString("es-ES")}`,l.addEventListener("click",()=>UM(t,e,c)),a.append(l)}else{const c=document.createElement("span");c.textContent="⬆️ MÁX 7s",c.className="ability-max",a.append(c)}s.append(a)}else if(gn==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>Sn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>Sn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>Sn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>Sn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>Sn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>Sn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>Sn("mg",200,300));else for(const t of ji.filter(e=>e.type==="tactic")){const e=t.id==="energy"||t.id==="vest",i=e?"":` · x${P.supplies[t.id]??0}`;n(`${t.name}${i} · $${t.price}`,e?"Comprar y usar":"Comprar +1",()=>{if(P.money<t.price){ft("No tienes suficiente dinero.");return}P.money-=t.price,e?t.id==="vest"?(P.shield=Math.min(100,P.shield+t.shield),ft(`${t.name}: escudo ${P.shield}.`)):(zl=performance.now()+t.speedBoost*1e3,ft(`⚡ Energía: +35% de velocidad por ${t.speedBoost}s.`)):(P.supplies[t.id]=(P.supplies[t.id]??0)+1,Gr(),ft(`${t.name} comprado (llevas ${P.supplies[t.id]}).`)),ke(),ue(),wi()})}}function ir(){return P.slot==="gun1"?nn[P.pistolId]??null:P.slot==="gun2"?nn[P.rifleId]??null:null}function Bs(n){if(SLOTS.includes(n)){if(P.slot===n){if(n==="heal"){const t=ws[(ws.indexOf(P.utilityId)+1)%ws.length];P.utilityId=t,ke(),Zo(),bt.rig.play("equip",performance.now()),ue(),ft(`Curación: ${Bn[t].name}`)}if(n==="explosive"){if(jo){nf(performance.now());return}const t=cM.filter(o=>(P.supplies[o]??0)>0);if(!t.length){ft("No tienes explosivos: cómpralos en la tienda.");return}const e=t.indexOf(P.explosiveId),i=t[(e+1)%t.length]??t[0];P.explosiveId=i,ke(),Zo(),bt.rig.play("equip",performance.now()),ue(),ft(`Explosivo: ${Bn[i].name}`)}return}P.slot=n,ke(),Zo(),bt.rig.play("equip",performance.now()),ue()}}function Zo(){const n=ir();if(n){const t=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";bt.rig.setWeapon(n.createMesh(),t)}else if(P.slot==="melee"){const t=P.weaponId,e=t==="bat"||t==="hammer"?"melee2h":t==="chair"?"chair":"melee";bt.rig.setWeapon(t==="fists"?null:nn[t].createMesh(),e)}else if(P.slot==="explosive"){const t=Bn[P.explosiveId].createMesh();t.userData.itemId=P.explosiveId,bt.rig.setWeapon(t,"item")}else if(P.slot==="heal"){const t=Bn[P.utilityId].createMesh();t.userData.itemId=P.utilityId,bt.rig.setWeapon(t,"item")}else bt.rig.setWeapon(null,"melee")}function ue(){const n=`${bi}/16`;at.room.textContent=n,at.status.textContent=Jn?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${bi}/3 mínimo para iniciar la pelea en el pueblo`,at.health.textContent=`${Math.ceil(P.health)} / ${P.maxHealth}`,at.damage.textContent=Wh(),at.money.textContent=`$${P.money}`,at.kills.textContent=P.kills,at.medkits.textContent=P.supplies[P.utilityId]??0,at.bombs.textContent=P.supplies[P.explosiveId]??0,at.shield.textContent=P.shield??0,at.rebirths.textContent=P.rebirths,at.zone.textContent=Te==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const t=ir(),e=t?P.ammo[t.id]:null;at.ammo.textContent=e?`${e.mag} / ${e.reserve}`:"—";let i;t?i=`${t.name} · ${e.mag}/${e.reserve}`:P.slot==="melee"?i=`${nn[P.weaponId].name} · ${ji.find(o=>o.id===P.itemId)?.name??""}`:P.slot==="heal"?i=`${Bn[P.utilityId].name} · click para usar`:P.slot==="explosive"?i=`${Bn[P.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",at.weapon.textContent=i,at.training.hidden=Te!=="sky",document.body.classList.toggle("in-combat",Te==="town");for(const o of Vh)o.classList.toggle("active",o.dataset.spec===P.specialty);at.specHint&&(at.specHint.textContent=Te==="sky"?`${zs[P.specialty].icon} ${zs[P.specialty].hint}`:""),at.modePanel&&(at.modePanel.hidden=Te!=="sky"||Jn),at.portal.hidden=!0,at.rebirth.disabled=P.money<1500,fM(),tf()}const Dd=["bat","chair","pistol","ak27"];function Id(n,t,e=!1){const i=[12144465,9197757,3249806][n%3],o=Nl(i);o.root.position.set(t.x,t.y,t.z);const r=aM();r.group.position.y=2.35,o.root.add(r.group);const s=nn[Dd[n%Dd.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),te.add(o.root);const c=performance.now();Le.push({id:e?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(e?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:e,bar:r,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:c+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const Ud=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function NM(n,t){const e=Ud[t]??Ud[2];return e[Math.floor(n.phase*13+t)%e.length]}function FM(n,t,e){const i=nn[t];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=e+650,n.swapUntil=n.stateUntil}function $h(){if(!Jn){Jn=!0,ml();for(let n=Le.length-1;n>=0;n-=1)Le[n].practice||(te.remove(Le[n].root),Le.splice(n,1));bi>=3&&El()&&(Id(0,{x:4,y:0,z:-6}),Id(1,{x:-5,y:0,z:-8})),ft("¡Combate abierto! Usa el portal para saltar al pueblo."),ue()}}function OM(n){Te=n,zi=!1,jn.visible=!1,j.position.set(0,65,6),mn=0,sn=!0,Hi=65,P.health=P.maxHealth,gl(),ft("De vuelta en el helicóptero de despliegue."),ue()}function zM(){Te="town",Bl(),zi=!1,jn.visible=!1,j.position.set(0,40,0),mn=-2,sn=!1,Hi=40,ue(),ft("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function BM(n=1/0){let t=null,e=n;for(const i of Le){if(!i.alive||P.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-j.position.x,i.root.position.z-j.position.z),r=new D(i.root.position.x-j.position.x,0,i.root.position.z-j.position.z).normalize(),s=new D(-Math.sin(bt.yaw),0,-Math.cos(bt.yaw));o<e&&(s.dot(r)>.1||o<1.25)&&(t=i,e=o)}return t?{opponent:t,distance:e}:null}function kM(){const n=performance.now(),t=wM(),e=ji.find(r=>r.id===P.itemId)??ji[0];if(n<Ed)return;Ed=n+Math.max(230,t.cooldown+(e.cooldown??0)),bt.rig.play("attack",n),od(!1);const i=BM(t.reach+e.reach);if(!i||Te!=="town")return;od(!0),Hs(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=Wh();Ln("fury")&&(o=Math.round(o*1.5)),Ln("godmode")&&(o*=2),Qi(i.opponent,o,n)?(ft("¡Victoria! +$100"),ue()):(Ln("vampire")&&Gl(Math.round(o*.5)),ft(`Golpe: ${o} de daño`))}function HM(){const n=ir();if(n){Kh(n);return}if(P.slot==="explosive"){ef(P.explosiveId);return}if(P.slot==="heal"){jh(P.utilityId);return}kM()}function ks(n,t){const e=new cl(new Je().setFromPoints([n,t]),new Xs({color:16769658,transparent:!0,opacity:.9}));te.add(e),tracers.push({line:e,expires:performance.now()+90})}const GM=new Dt({color:14263361,metalness:.9,roughness:.3});function VM(n,t){const e=new it(new Pe(.018,.018,.055,8),GM);e.position.copy(n),e.rotation.z=Math.PI/2,te.add(e);const i=new D().crossVectors(t,new D(0,1,0)).normalize();visualEffects.push({mesh:e,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(t,.5).add(new D(0,1.7,0)),spin:new D(Math.random()*14,Math.random()*14,Math.random()*14)})}function Kh(n){const t=performance.now();if(t<Xa||reloading)return;const e=P.ammo[n.id];if(e.mag<=0){Xa=t+320,ft(`${n.name} sin balas: pulsa R o compra munición.`);return}Xa=t+n.fireRate,e.mag-=1,e.mag<=0&&e.reserve>0&&Hl(),bt.rig.play("shoot",t),_h(n.id);const i=new uh;i.far=n.range;const o=Ye.getWorldPosition(new D),r=Ye.getWorldDirection(new D),s=bt.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new D):o;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:t+60}));const c=bt.rig.weapon?.userData.eject;VM(c?c.getWorldPosition(new D):a.clone(),r);const l=n.pellets??1,u=new Map;for(let d=0;d<l;d+=1){const h=r.clone(),p=n.spread*(ho?.45:1);p&&d>0&&(h.x+=(Math.random()-.5)*p*2,h.y+=(Math.random()-.5)*p*2,h.z+=(Math.random()-.5)*p*2,h.normalize());const g=new qs(o,h);let _=null,m=n.range;for(const b of Le){if(!b.alive||P.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,g.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(h);R>0&&R<m&&(_=b,m=R)}const f=o.clone().addScaledVector(h,m);if(!_&&Te==="town"){i.set(o,h);const b=i.intersectObject(Fe,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,f.copy(b.point),Hs(b.point,16765515,6,3.2))}if(ks(a,f),!_)continue;let E=n.damage*(1+P.rebirths*.2);n.id==="shotgun"&&(E*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(E*=m>=50?1.4:m<=15?.7:1),E=Math.round(E),Ln("fury")&&(E=Math.round(E*1.5)),Ln("godmode")&&(E*=2),u.set(_,(u.get(_)??0)+E)}for(const[d,h]of u){const p=Qi(d,h,t);if(Hs(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),_v(),Ln("vampire")&&Gl(Math.round(h*.5)),p?ft("¡Baja! +$100"):l===1&&ft(`Impacto: ${h} de daño`),Ln("explosive")){const g=new it(new Ee(.8,14,10),new Ie({color:16753981,transparent:!0,opacity:.8}));g.position.copy(d.root.position),g.position.y+=1.1,As(g,380,2.6);for(const _ of Le)!_.alive||_===d||Math.hypot(_.root.position.x-d.root.position.x,_.root.position.z-d.root.position.z)<=3&&Qi(_,25,t)}}ue()}function Hl(){const n=ir();if(!n||reloading)return;const t=P.ammo[n.id];t.mag>=n.mag||t.reserve<=0||(reloading=!0,kh=performance.now()+1400,bt.rig.play("reload",performance.now()),mv(),ft("🔄 Recargando..."))}function $c(){P.health=P.maxHealth,ke(),OM("sky")}function Gl(n){P.health=Math.min(P.maxHealth,P.health+n)}function Or(n,t=null){if(!ai){if(gv(),qM(),XM(t),Ln("godmode")){ue();return}if(Ln("guard")&&(n*=.2),P.shield>0){const e=Math.min(P.shield,n);P.shield-=e,n-=e}P.health=Math.max(0,P.health-n),P.health<=0&&(Th({zone:Te,kills:P.kills}),CM(),ai=!0,Er=performance.now(),Av(),ki.classList.add("active"),bt.rig.rig&&(bt.rig.rig.visible=!1),ft("💀 ¡Noqueado! Soltando el arma...")),ue()}}function Zh(n,t,e=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=t+5e3,e&&(Qn.set("player",(Qn.get("player")??0)+1),bt.rig.play("celebrate",t),P.kills+=1,P.money+=100,wh(P.kills),Tl({kills:P.kills,money:P.money}),ke())}function Qi(n,t,e,i=null){return!n||!n.alive||(n.health-=t,n.lastHitAt=e,n.health>0)?!1:(i&&Qn.set(i.id,(Qn.get(i.id)??0)+1),Zh(n,e,!i),!0)}function jh(n){const t=Bn[n];if(t){if((P.supplies[n]??0)<=0){ft(`No tienes ${t.name}. Cómpralo en la tienda de ítems.`);return}if(t.heal&&P.health>=P.maxHealth){ft("Ya tienes la salud completa.");return}P.supplies[n]-=1,ke(),bt.rig.play("heal"),t.shield?(P.shield=Math.min(100,P.shield+t.shield),ft(`${t.name}: escudo ${P.shield}.`)):t.speedBoost?(zl=performance.now()+t.speedBoost*1e3,ft(`⚡ Energía: +35% de velocidad por ${t.speedBoost}s.`)):t.heal&&(Gl(Math.round(P.maxHealth*t.heal)),ft(`${t.name} usado: ${Math.ceil(P.health)} / ${P.maxHealth} HP.`)),ue()}}function Ln(n,t=performance.now()){return abilityState.activeId===n&&t<abilityState.endsAt}function As(n,t,e=1){te.add(n),visualEffects.push({mesh:n,expires:performance.now()+t,growScale:e})}const $a=new Map;function WM(n,t=1){const e=`${n}|${t}`;return $a.has(e)||$a.set(e,new Ie({color:n,transparent:t<1,opacity:t})),$a.get(e)}function Hs(n,t,e,i){for(let o=0;o<e;o+=1){const r=new it(new ae(.06,.06,.06),WM(t));r.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:r,expires:performance.now()+380+Math.random()*280,velocity:new D(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new D(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),te.add(r)}}function Jh(n,t,e){xv();const i=new it(new dl(.6,1,28),new Ie({color:16769704,transparent:!0,opacity:.75,side:dn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,t+.15,e),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),te.add(i);for(let o=0;o<7;o+=1){const r=Math.random()*Math.PI*2,s=new it(new Ee(.32+Math.random()*.3,8,6),new Ie({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(r)*.7,t+.6+Math.random()*.8,e+Math.sin(r)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new D(Math.cos(r)*1.6,1.4+Math.random()*1.2,Math.sin(r)*1.6),gravity:.6,fade:.7}),te.add(s)}Hs(new D(n,t+1,e),16753981,14,5)}function qM(){at.damageVignette&&(at.damageVignette.classList.add("active"),clearTimeout(at.damageVignette._hideTimer),at.damageVignette._hideTimer=setTimeout(()=>at.damageVignette.classList.remove("active"),320))}function XM(n){if(!at.damageIndicator||!n)return;const t=n.x-j.position.x,e=n.z-j.position.z,i=-Math.sin(bt.yaw),o=-Math.cos(bt.yaw),r=i*t+o*e,s=i*e-o*t;at.damageIndicator.style.transform=`rotate(${Math.atan2(s,r)}rad)`,at.damageIndicator.classList.add("visible"),clearTimeout(at.damageIndicator._hideTimer),at.damageIndicator._hideTimer=setTimeout(()=>at.damageIndicator.classList.remove("visible"),650)}function YM(){return new D(-Math.sin(bt.yaw),0,-Math.cos(bt.yaw))}function Ka(n,t,e){n.health-=t,n.health<=0&&(Zh(n,e),ft("¡Baja! +$100"))}function Qh(){const n=performance.now(),t=P.equippedAbility?vl[P.equippedAbility]:null;if(!t){ft("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){ft("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){ft(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!P.abilities[t.id]){ft("Primero compra la habilidad en la tienda.");return}abilityState.activeId=t.id,abilityState.data={},abilityState.endsAt=n+Js(P.abilities[t.id]),abilityState.readyAt=abilityState.endsAt+t.cooldown,Ai.material.color.set(_l[t.rarity].color),Ai.visible=!0,$M(t,n),ke(),ue()}function $M(n,t){const e=abilityState.endsAt;switch(n.id){case"dash":{const i=YM().multiplyScalar(7);j.position.add(i),j.position.x=Ke.clamp(j.position.x,-90,90),j.position.z=Ke.clamp(j.position.z,-90,90),ft("💨 ¡Embestida!");for(const o of Le)o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=2.4&&Ka(o,25,t);break}case"quake":{const i=new it(new li(1,.14,10,32),new Ie({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.25,j.position.z),As(i,600,8);for(const o of Le){if(!o.alive)continue;const r=o.root.position.x-j.position.x,s=o.root.position.z-j.position.z,a=Math.hypot(r,s);a<=8&&(Ka(o,30,t),o.root.position.x+=r/(a||1)*4,o.root.position.z+=s/(a||1)*4)}ft("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new it(new Ee(3.2,14,10),new Ie({color:10133928,transparent:!0,opacity:.55}));i.position.set(j.position.x,1.4,j.position.z),As(i,Js(P.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},ft("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Ye.getWorldDirection(new D),o=j.position.clone().addScaledVector(i,24);o.x=Ke.clamp(o.x,-90,90),o.z=Ke.clamp(o.z,-90,90),o.y=Te==="town"?Math.max(di(o.x,o.z),o.y-6):65,ks(Ye.getWorldPosition(new D),j.position.clone().setY(j.position.y+1.4)),j.position.copy(o),ft("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=Le.filter(o=>o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=15).sort((o,r)=>Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)-Math.hypot(r.root.position.x-j.position.x,r.root.position.z-j.position.z))[0];i&&(i.stunnedUntil=e,Ka(i,25,t),ks(j.position.clone().setY(j.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),ft("⚡ Relámpago Paralizante.");break}case"decoy":{const i=Nl(8308991);i.root.position.copy(j.position),i.root.position.y=di(j.position.x,j.position.z),te.add(i.root),abilityState.data.decoy=i.root,ft("🪞 Clon Señuelo activo.");break}case"rocket":{mn=16,sn=!1,Hi=Math.max(Hi,j.position.y),ft("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new it(new li(2,.12,10,32),new Ie({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.35,j.position.z),As(i,700,3);for(const o of Le){if(!o.alive)continue;const r=j.position.x-o.root.position.x,s=j.position.z-o.root.position.z,a=Math.hypot(r,s);a<=15&&(o.root.position.x+=r/(a||1)*Math.max(0,a-3),o.root.position.z+=s/(a||1)*Math.max(0,a-3))}ft("🧲 ¡Vórtice de Atracción!");break}case"guard":ft("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":ft("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":ft("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":ft("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":ft("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":ft("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":ft("👑 Modo Dios del Ring: invencible + doble daño.");break}}function KM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&te.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},Ai.visible=!1,ue())}function tf(n=performance.now()){if(!at.ability)return;const t=P.equippedAbility?vl[P.equippedAbility]:null;if(!t||!(P.abilities[t.id]>0)){at.ability.textContent="⚡ [F] —",at.ability.style.color="";return}const e=_l[t.rarity];Ln(t.id,n)?(at.ability.textContent=`${t.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,at.ability.style.color=e.color):n<abilityState.readyAt?(at.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,at.ability.style.color="#94a3b8"):(at.ability.textContent="⚡ [F] ✅",at.ability.style.color=e.color)}let jo=null;const Rs=[],Cs=[];function ef(n){const t=Bn[n];if(t){if(n==="c4"&&jo){bt.rig.play("detonate"),nf(performance.now());return}if((P.supplies[n]??0)<=0){ft(`No tienes ${t.name}. Cómpralo en la tienda de ítems.`);return}P.supplies[n]-=1,ke(),ue(),n==="bomb"?jM(t):ZM(t)}}function ZM(n){bt.rig.play("throw");const t=bt.yaw,e=j.position.x-Math.sin(t)*.9,i=j.position.z-Math.cos(t)*.9,o=Te==="town"?di(e,i):65,r=n.createMesh();r.position.set(e,j.position.y+1.45,i),te.add(r),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(t)*6.5,4.4,-Math.cos(t)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?ft("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?ft("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):ft("📡 C4 lanzada: detona con Q o [4].")}function jM(n){bt.rig.play("throw");const t=bt.yaw,e=j.position.x-Math.sin(t)*1.1,i=j.position.z-Math.cos(t)*1.1,o=Te==="town"?di(e,i):65,r=n.createMesh();r.position.set(e,j.position.y+1.45,i),te.add(r);const s=new it(new Ys(n.blastRadius,36),new Ie({color:16723245,transparent:!0,opacity:.3,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(e,o+.04,i),te.add(s),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(t)*5,3.4,-Math.cos(t)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),ft("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function nf(n){if(!jo)return;const t=jo;jo=null,of(t,n)}function JM(n,t,e,i,o){const r=new mt;r.position.set(n,e+.05,t);const s=new it(new Ys(i.burnRadius,30),new Ie({color:16743213,transparent:!0,opacity:.35,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,r.add(s);for(let a=0;a<7;a+=1){const c=new it(new $s(.22+Math.random()*.14,.8+Math.random()*.7,8),new Ie({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),l=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;c.position.set(Math.cos(l)*u,.4,Math.sin(l)*u),r.add(c)}te.add(r),Rs.push({mesh:r,until:o+i.burnTime*1e3,nextTick:0,config:i})}function QM(n,t){for(let e=Rs.length-1;e>=0;e-=1){const i=Rs[e];if(t>=i.until){te.remove(i.mesh),i.mesh.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()}),Rs.splice(e,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(t/130));for(let r=1;r<i.mesh.children.length;r+=1)i.mesh.children[r].scale.y=.8+.35*Math.sin(t/90+r*1.7);if(t<i.nextTick)continue;i.nextTick=t+500;const o=i.mesh.position;Te==="town"&&Math.hypot(j.position.x-o.x,j.position.z-o.z)<=i.config.burnRadius&&Math.abs(j.position.y-o.y)<2.2&&Or(i.config.burnDamage,o);for(const r of Le)r.alive&&(P.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<=i.config.burnRadius&&Qi(r,i.config.burnDamage,t))}}function of(n,t){const e=Bn[n.itemId]??Bn.bomb,i=(n.zoneMesh??n.mesh).position,o=new it(new Ee(1.1,20,14),new Ie({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),te.add(o),n.flash=o,Jh(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of Le)!s.alive||P.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>e.blastRadius||Qi(s,e.blastDamage,t);Math.hypot(j.position.x-i.x,j.position.z-i.z)<=e.blastRadius&&Or(e.blastDamage,i),ke(),ue(),ft(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function t1(n,t){for(let e=bombs.length-1;e>=0;e-=1){const i=bombs[e];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(te.remove(i.flash,i.mesh),i.zoneMesh&&te.remove(i.zoneMesh),bombs.splice(e,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){JM(i.mesh.position.x,i.mesh.position.z,i.ground,Bn.molotov,t),te.remove(i.mesh),bombs.splice(e,1),ft("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,jo=i,ft("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(t/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&t>=i.fuseEnd&&of(i,t)}}function Vl(){const n=performance.now();if(Te==="sky"){for(const t of Rl)if(Math.hypot(j.position.x-t.x,j.position.z-t.z)<2.9){gn===t.shop?kl():PM(t.shop);return}}if(Te==="sky"&&Math.hypot(j.position.x+7,j.position.z-5)<2.2&&n-bd>1800){bd=n,P.strength+=1,P.maxHealth+=5,P.health=Math.min(P.maxHealth,P.health+15),ke(),ue(),ft(`Entrenamiento: Fuerza ${P.strength} · Salud máxima ${P.maxHealth}`);return}if(Te==="sky"&&Math.hypot(j.position.x-8.4,j.position.z)<3){Jn||hr?zM():ft("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(Te==="town"){const t=e1();if(t){const e=js.find(i=>i.id===t.userData.weaponId);e&&P.ownedWeapons.includes(e.id)?(P.weaponId=e.id,P.slot="melee",ke(),Zo(),ue(),ft(`${e.name} recogido.`)):e&&ft(`Arma disponible en la armería: $${e.price}.`)}}}function e1(){let n=null,t=2.1;for(const e of Fe.children){if(!e.userData.weaponId)continue;const i=Math.hypot(e.position.x-j.position.x,e.position.z-j.position.z);i<t&&(n=e,t=i)}return n}function Ri(n,t){n==="attack"&&(Ol=t,t&&HM()),n==="aim"&&(Fl=t),n==="reload"&&t&&Hl(),n==="jump"&&t&&sn&&(Xi=!1,mn=7.5,sn=!1),n==="interact"&&t&&Vl(),n==="parachute"&&(t?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(t?(touchKeys.add("slide"),Yh()):touchKeys.delete("slide")),n==="dash"&&(t?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&t&&Bs(SLOTS[(SLOTS.indexOf(P.slot)+1)%SLOTS.length]),n==="ability"&&t&&Qh()}const Nd={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Vl(),n.code==="KeyC"&&!n.repeat&&Yh(),n.code==="KeyT"&&!n.repeat&&!gn&&bt.rig.weapon&&bt.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!gn&&(bt.rig.play("celebrate",performance.now()),ml()),n.code==="KeyR"&&Hl(),n.code==="KeyQ"&&!n.repeat&&!gn&&Ri("attack",!0),n.code==="KeyF"&&!n.repeat&&Qh(),n.code==="KeyH"&&!n.repeat&&mM(),Cd[n.code]&&(n.preventDefault(),Yc(Cd[n.code])),n.code==="Escape"&&(gn?kl():Rh()&&Ch()&&document.pointerLockElement&&document.exitPointerLock()),Nd[n.code]&&Bs(Nd[n.code]),n.code==="Space"&&!n.repeat&&(Xi=!1,Ri("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Ri("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),Fl=!1,Ol=!1});let rf=!1;function sf(){return(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}function Wl(){document.body.classList.toggle("touch-ui",rf||sf()&&window.innerWidth<=900)}window.addEventListener("touchstart",()=>{sf()&&(rf=!0,Wl())},{passive:!0,capture:!0});window.addEventListener("resize",Wl);Wl();vn.addEventListener("contextmenu",n=>n.preventDefault());vn.addEventListener("mousedown",()=>{if(window.focus(),!(gn||bo||Si.active||ai)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});vn.addEventListener("mousedown",n=>{n.button===0&&Ri("attack",!0),n.button===2&&Ri("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Ri("attack",!1),n.button===2&&Ri("aim",!1)});const zr=document.querySelector("#move-pad"),af=document.querySelector("#joy-knob");let Br=null;function xs(n,t){t?touchKeys.add(n):touchKeys.delete(n)}function cf(n){const t=zr.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,o=n.clientX-e,r=n.clientY-i,s=t.width/2,a=Math.hypot(o,r),c=Math.min(a,s),l=a>0?o/a:0,u=a>0?r/a:0;af.style.transform=`translate(${l*c*.6}px, ${u*c*.6}px)`;const d=s*.22;xs("forward",u<-d),xs("back",u>d),xs("left",l<-d),xs("right",l>d)}zr.addEventListener("pointerdown",n=>{n.preventDefault(),Br=n.pointerId,zr.setPointerCapture(Br),cf(n)});zr.addEventListener("pointermove",n=>{Br===n.pointerId&&cf(n)});for(const n of["pointerup","pointercancel"])zr.addEventListener(n,t=>{if(Br===t.pointerId){Br=null,af.style.transform="translate(0, 0)";for(const e of["forward","back","left","right"])touchKeys.delete(e)}});for(const n of document.querySelectorAll("[data-action]")){const t=n.dataset.action;n.addEventListener("pointerdown",e=>{e.preventDefault(),Ri(t,!0)});for(const e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,()=>Ri(t,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",t=>{t.preventDefault(),n.dataset.supply==="medkit"?jh(P.utilityId):ef(P.explosiveId)});let Gs=null;vn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Gs=n.pointerId,Yo={x:n.clientX,y:n.clientY},vn.setPointerCapture(n.pointerId))});vn.addEventListener("pointermove",n=>{n.pointerId!==Gs||!Yo||(bt.lookBy(n.clientX-Yo.x,n.clientY-Yo.y),Yo={x:n.clientX,y:n.clientY})});vn.addEventListener("pointerup",n=>{n.pointerId===Gs&&(Gs=null,Yo=null)});at.training.addEventListener("click",Vl);at.shopClose.addEventListener("click",kl);at.dev.hidden=!El();at.dev.addEventListener("click",()=>{Jn||(bi=3,ue(),$h())});at.rebirth.addEventListener("click",()=>{if(P.money<1500){ft("Necesitas $1500 para renacer.");return}P.money-=1500,P.rebirths+=1,P.maxHealth+=25,P.health=P.maxHealth,Tl({wins:P.rebirths,money:P.money}),ke(),ue(),ft("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});yl(()=>{bi=Math.min(16,bi+1),bi>=3?$h():ue()});yh(()=>{bi=Math.max(1,bi-1),ue()});Lh(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),wl();else if(bl(),!("ontouchstart"in window)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});Dh(()=>{$c(),ft("🔄 Personaje reiniciado: de vuelta al Lobby.")});Ih(n=>{bt.rig.play("emote",performance.now());const t=typeof n=="object"&&n?.playerId?(Sl?.()??[]).find(e=>e.id===n.playerId):null;t?.outfit&&Qs(t.outfit)});yl(n=>{const e=(Sl?.()??[]).find(i=>i.id===n?.id);e?.outfit&&Qs(e.outfit)});function n1(n={}){n.volume!==void 0&&pv(n.volume);const t=n.music??n.musicVolume;t!==void 0&&hv(t);const e=String(n.quality??"").toLowerCase();e==="low"?(bn.setPixelRatio(1),bn.shadowMap.enabled=!1):e==="medium"?(bn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),bn.shadowMap.enabled=!0):e==="high"&&(bn.setPixelRatio(Math.min(window.devicePixelRatio,2)),bn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(bt.sensitivity=Number(n.sensitivity)||1)}Uh(n1);const Si=Vv({scene:te,camera:Ye,playerRoot:j,head:Mo.head,parachute:jn,rig:bt.rig.rig,onDone:()=>{bt.yaw=0,window.focus(),i1(),bl()}});let Kc=0;function i1(){if(window.focus(),!(gn||bo||ai||Si.active)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}}Si.shouldPlay()&&(wl(),Kc=performance.now(),Si.start());function lf(){const n=window.innerWidth,t=window.innerHeight;bn.setSize(n,t,!1),Ye.aspect=n/t,Ye.updateProjectionMatrix()}window.addEventListener("resize",lf);lf();Zo();ue();const o1=new rp,uf=[];for(const n of In){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const t=(n.minX+n.maxX)/2,e=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;uf.push({x:t+i,z:e},{x:t-i,z:e},{x:t,z:e+o},{x:t,z:e-o})}function Fd(n,t,e=24){let i=null,o=1/0;for(const r of uf){const s=Math.hypot(r.x-n.x,r.z-n.z);if(s>e)continue;const a=Math.hypot(r.x-t.x,r.z-t.z);if(a<5.5)continue;const c=s-Math.min(a,28)*.55;c<o&&(o=c,i=r)}return i}function br(n,t,e,i,o,r){const s=n.root.position;let a=t-s.x,c=e-s.z;const l=Math.hypot(a,c)||1,u=s.x,d=s.z;r<n.detourUntil?(a=n.detourX,c=n.detourZ):(a/=l,c/=l),s.x+=a*i*o,s.z+=c*i*o,s.x=Ke.clamp(s.x,-45,45),s.z=Ke.clamp(s.z,-45,45),Fs(s);const h=Math.hypot(s.x-u,s.z-d);if(i*o>.001&&h<i*o*.25&&r>=n.detourUntil){const p=n.strafePhase>Math.PI?1:-1,g=(t-s.x)/l,_=(e-s.z)/l;n.detourX=-_*p,n.detourZ=g*p,n.detourUntil=r+850}return s.y=di(s.x,s.z),l}function r1(n,t,e){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,e*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(t/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const r=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-t)/700):0;if(n.weaponMesh){const a=r?.2+Math.sin(t/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,e*10);const c=1.12-(1-o)*.34-s*.12;n.weaponMesh.position.y+=(c-n.weaponMesh.position.y)*Math.min(1,e*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function s1(n,t){let e=null,i=1/0;if(!Ln("ghost",t)&&!(P.gameMode==="teams"&&n.team==="red")){const o=Math.hypot(j.position.x-n.root.position.x,j.position.z-n.root.position.z);o<i&&(i=o,e={isPlayer:!0,x:j.position.x,y:j.position.y,z:j.position.z})}for(const o of Le){if(o===n||!o.alive||P.gameMode==="teams"&&o.team===n.team)continue;const r=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);r<i&&(i=r,e={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return e?.isPlayer&&abilityState.data.decoy&&(e={...e,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),e}function Od(n,t,e,i,o){n.root.rotation.y=Math.atan2(t.x-n.root.position.x,t.z-n.root.position.z);const r=nn[n.weaponId];if(n.ranged){const s=-(t.z-n.root.position.z),a=t.x-n.root.position.x,c=Math.hypot(s,a)||1,l=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Ke.clamp(n.root.position.x+s/c*l*o*2.3,-45,45),n.root.position.z=Ke.clamp(n.root.position.z+a/c*l*o*2.3,-45,45),Fs(n.root.position),n.root.position.y=di(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,r?.fireRate??400),n.lastShotAt=i,ks(n.root.position.clone().setY(n.root.position.y+1.3),new D(t.x,(t.y??0)+1.2,t.z)),t.isPlayer?abilityState.data.decoy||Or(n.damage,n.root.position):Qi(t.bot,n.damage,i,n))}else e>1.75?br(n,t.x,t.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(r?.cooldown??900)+300,t.isPlayer?abilityState.data.decoy||Or(n.damage,n.root.position):Qi(t.bot,n.damage,i,n))}function a1(n,t,e){const i=n.root.position.x,o=n.root.position.z,r=n.root.position.y+1.4,s=Math.hypot(t.x-i,t.z-o),a=new it(new Ee(.16,10,8),Mn(4018752));a.position.set(i,r,o),te.add(a),Cs.push({mesh:a,startX:i,startY:r,startZ:o,endX:Ke.clamp(t.x+(Math.random()-.5)*2,-45,45),endZ:Ke.clamp(t.z+(Math.random()-.5)*2,-45,45),startedAt:e,flightMs:550+s*45,team:n.team,thrower:n})}function c1(n,t){for(let e=Cs.length-1;e>=0;e-=1){const i=Cs[e],o=Math.min(1,(t-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const r=di(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-r),i.mesh.rotation.x+=n*9,o<1)continue;te.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Cs.splice(e,1),Jh(i.endX,r,i.endZ);const s=3.4,a=45;for(const l of Le)!l.alive||l===i.thrower||P.gameMode==="teams"&&l.team===i.team||Math.hypot(l.root.position.x-i.endX,l.root.position.z-i.endZ)<=s&&Qi(l,a,t,i.thrower);!(P.gameMode==="teams"&&i.team==="red")&&Math.hypot(j.position.x-i.endX,j.position.z-i.endZ)<=s&&Or(a,new D(i.endX,r,i.endZ))}}function l1(n,t){if(Te!=="town"||!Jn&&!hr)return;const e=abilityState.data.smokePos;for(const i of Le){i.bar.group.lookAt(Ye.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){t>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=nn[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(r1(i,t,n),i.stunnedUntil>t||e&&Math.hypot(i.root.position.x-e.x,i.root.position.z-e.z)<8)continue;const r=s1(i,t);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(t<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&br(i,i.coverSpot.x,i.coverSpot.z,3.4,n,t),r&&(i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=nn[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(t>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)br(i,i.coverSpot.x,i.coverSpot.z,3.6,n,t);else if(r){const p=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z),g=nn[i.weaponId]?.range??40;p<=g&&Od(i,r,p,t,n)}}continue}if(!r)continue;const s=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const h=Fd(i.root.position,{x:r.x,z:r.z});if(h&&Math.hypot(h.x-i.root.position.x,h.z-i.root.position.z)>1.4){br(i,h.x,h.z,3.6,n,t);continue}i.state="heal",i.stateUntil=t+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&t>=i.swapUntil){i.band=a,FM(i,NM(i,a),t);continue}const c=t-(i.lastHitAt??0)<2200,l=i.ranged&&i.magLeft<=0;if((c||l)&&t>=i.reloadUntil){const h=Fd(i.root.position,{x:r.x,z:r.z});if(h){i.coverSpot=h,l?(i.state="reload",i.stateUntil=t+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=t+1500);continue}if(l){i.state="reload",i.stateUntil=t+1900,i.reloadUntil=i.stateUntil;continue}}if(t>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=t+9e3+Math.random()*6e3,a1(i,r,t),i.state="throw",i.stateUntil=t+650;continue}const u=i.ranged?Math.min(20,(nn[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Ln("frost",t)&&s<=6&&(d*=.3),s>u?(br(i,r.x,r.z,d,n,t),i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z)):Od(i,r,s,t,n)}}function df(){requestAnimationFrame(df);const n=Math.min(o1.getDelta(),.05),t=performance.now();if(Si.active){if(Kc&&t-Kc>46e3)try{Si.skip?.()}catch{}else try{Si.update(t)}catch{try{Si.skip?.()}catch{}}bn.render(te,Ye);return}if(ai){if(!Er||t-Er>3e3){ai=!1,Ye.rotation.z=0,ki.classList.remove("active"),ki.style.opacity="0",bt.rig.rig&&(bt.rig.rig.visible=!0),$c();return}const w=Math.min(1,(t-Er)/1100),A=w*w*(3-2*w);Ye.rotation.z=A*.5,Ye.position.y=Math.max(.42,Ye.position.y-n*1.15),ki.style.opacity=String(Math.min(1,w*1.35)),bn.render(te,Ye),t-Er>=1800&&(ai=!1,Ye.rotation.z=0,ki.classList.remove("active"),ki.style.opacity="0",bt.rig.rig&&(bt.rig.rig.visible=!0),$c());return}const e=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),r=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(e)-Number(i),a=Number(r)-Number(o),c=ir();ho=(Fl||keys.has("KeyE"))&&!!c&&Te==="town"&&!gn;const l=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!ho,u=5.5*(l?1.45:1)*(t<zl?1.35:1)*(Ln("godmode",t)?1.25:1)*(Xi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(l?4:0)+(bt.rig.smoothKick??0)*9-(ho?3:0)));at.crosshair&&at.crosshair.style.setProperty("--gap",`${d}px`);const h=Math.hypot(s,a)||1,p=bt.yaw,g=(-Math.sin(p)*s+Math.cos(p)*a)/h,_=(-Math.cos(p)*s-Math.sin(p)*a)/h;t-Xc<160&&$v(mov,t,{grounded:sn,sprinting:l})&&(mov.slideDir=g||_?{x:g,z:_}:{x:-Math.sin(p),z:-Math.cos(p)},Ev(),Xc=0,bt.rig.dashLean=Math.sign(a||s*.2)||1);const m=t<mov.slideUntil;if(m?(j.position.x+=mov.slideDir.x*md*n,j.position.z+=mov.slideDir.z*md*n):(j.position.x+=g*u*n,j.position.z+=_*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&Kv(mov,t)){const w=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(p)*s+Math.cos(p)*a)/w,z:(-Math.cos(p)*s-Math.sin(p)*a)/w}:{x:-Math.sin(p),z:-Math.cos(p)},bv(),bt.rig.dashLean=Math.sign(a||1)}t<mov.dashUntil&&(j.position.x+=mov.dashDir.x*gd*n,j.position.z+=mov.dashDir.z*gd*n);const f=m?.95:Xi?1.05:1.62;if(Math.abs(Ye.position.y-f)>.01&&(Ye.position.y+=(f-Ye.position.y)*Math.min(1,n*9)),Te==="town"){j.position.x=Ke.clamp(j.position.x,-90,90),j.position.z=Ke.clamp(j.position.z,-90,90),Fs(j.position);const w=di(j.position.x,j.position.z);zi=(keys.has("KeyE")||touchKeys.has("parachute"))&&!sn&&mn<0&&j.position.y>w+.5,jn.visible=zi,zi&&(jn.rotation.z=Math.sin(t/260)*.07),j.position.y>w||mn>0?(zi||(Hi=Math.max(Hi,j.position.y)),mn=zi?-4.5:mn-18*n,j.position.y+=mn*n,sn=!1,j.position.y<=w&&(j.position.y=w,mn=0,sn=!0,jn.visible=!1,Hi=w,zi&&ft("🪂 Aterrizaje suave y seguro: 0 de daño."))):(j.position.y=w,mn=0,sn=!0,Hi=w)}else{j.position.x=Ke.clamp(j.position.x,-8.4,8.4),j.position.z=Ke.clamp(j.position.z,-8.4,8.4),Fs(j.position);const w=65;j.position.y>w||mn>0?(mn-=18*n,j.position.y+=mn*n,j.position.y<=w?(j.position.y=w,mn=0,sn=!0):sn=!1):(j.position.y=w,sn=!0)}Te==="sky"&&(Jn||hr)&&Math.hypot(j.position.x-8.4,j.position.z)<3&&t-wd>4500&&(wd=t,ft("🟡 [E] Saltar al Pueblo")),sn&&!Sd&&bt.rig.play("land",t),Sd=sn,bt.setAim(ho),bt.setScope(ho&&c?.id==="sniper");const E=bt.getSway();bt.rig.swayX=E.x,bt.rig.swayY=E.y,bt.updateView(n,l),bt.rig.ads+=((ho?1:0)-bt.rig.ads)*Math.min(1,n*10),bt.rig.bob=l?1:0;const b=Math.min(1,Math.hypot(s,a)),v=sn&&b>0?l?1.6:1:0;bt.rig.move+=(v-bt.rig.move)*Math.min(1,n*9),bt.rig.crouch=(bt.rig.crouch??0)+((Xi?1:0)-(bt.rig.crouch??0))*Math.min(1,n*8),bt.rig.air=(bt.rig.air??0)+((sn?0:1)-(bt.rig.air??0))*Math.min(1,n*6),bt.rig.update(t),Te==="sky"&&gl(),ea.rotation.y+=n*26,na.rotation.x+=n*44,ui.main.rotation.y+=n*26,ui.tail.rotation.x+=n*44,l1(n,t),c1(n,t),t1(n,t),QM(n,t),RM(t),KM(t),vM(n,t),yM(t),SM(t),EM(t),tf(t),jumpRing.scale.setScalar(1+Math.sin(t/300)*.04),Ai.visible&&(Ai.rotation.z+=n*1.5);const R=ir();if(Ol&&R?.auto&&Kh(R),reloading&&t>=kh){reloading=!1,bt.rig.play("idle",t);const w=R;if(w?.type==="gun"){const A=P.ammo[w.id],I=Math.min(w.mag-A.mag,A.reserve);A.mag+=I,A.reserve-=I,ke(),ft(`🔄 Recargada: ${A.mag} / reserva ${A.reserve}`)}}for(let w=activeFlashes.length-1;w>=0;w-=1){const A=activeFlashes[w];t>=A.until&&(A.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const A=tracers[w];t>=A.expires?(te.remove(A.line),A.line.geometry.dispose(),A.line.material.dispose(),tracers.splice(w,1)):A.line.material.opacity=Math.max(0,(A.expires-t)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const A=visualEffects[w];t>=A.expires?(te.remove(A.mesh),A.mesh.geometry.dispose(),A.sharedMaterial||A.mesh.material.dispose(),visualEffects.splice(w,1)):(A.growScale>1&&A.mesh.scale.addScalar((A.growScale-1)*n*4),A.fade&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*A.fade)),A.velocity&&(A.velocity.y-=(A.gravity??9)*n,A.mesh.position.addScaledVector(A.velocity,n),A.mesh.rotation.x+=A.spin.x*n,A.mesh.rotation.y+=A.spin.y*n,A.mesh.rotation.z+=A.spin.z*n),A.mesh.material.transparent&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*1.4)))}t-Ad>100&&(Sh({id:Mi?.id,position:{x:j.position.x,y:j.position.y,z:j.position.z},health:P.health,zone:Te}),Ad=t),bn.render(te,Ye)}df();
