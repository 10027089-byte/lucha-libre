(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const Zc="180",mf=0,Zl=1,gf=2,Od=1,zd=2,xi=3,$i=0,wn=1,dn=2,Gi=0,$o=1,jl=2,Jl=3,Ql=4,_f=5,fo=100,xf=101,vf=102,Mf=103,yf=104,Sf=200,Ef=201,bf=202,wf=203,Za=204,ja=205,Tf=206,Af=207,Rf=208,Cf=209,Pf=210,Lf=211,Df=212,If=213,Uf=214,Ja=0,Qa=1,ec=2,Jo=3,tc=4,nc=5,ic=6,oc=7,Bd=0,Nf=1,Ff=2,Vi=0,Of=1,zf=2,Bf=3,kf=4,Hf=5,Gf=6,Vf=7,kd=300,Qo=301,er=302,rc=303,sc=304,Vs=306,ac=1e3,go=1001,cc=1002,$n=1003,Wf=1004,Xr=1005,oi=1006,ra=1007,_o=1008,ci=1009,Hd=1010,Gd=1011,Lr=1012,jc=1013,xo=1014,yi=1015,kr=1016,Jc=1017,Qc=1018,Dr=1020,Vd=35902,Wd=35899,qd=1021,Xd=1022,Xn=1023,Ir=1026,Ur=1027,Yd=1028,el=1029,$d=1030,tl=1031,nl=1033,vs=33776,Ms=33777,ys=33778,Ss=33779,lc=35840,uc=35841,dc=35842,hc=35843,fc=36196,pc=37492,mc=37496,gc=37808,_c=37809,xc=37810,vc=37811,Mc=37812,yc=37813,Sc=37814,Ec=37815,bc=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Lc=36494,Dc=36495,Ic=36283,Uc=36284,Nc=36285,Fc=36286,qf=3200,Xf=3201,Kd=0,Yf=1,Bi="",En="srgb",tr="srgb-linear",Ps="linear",yt="srgb",To=7680,eu=519,$f=512,Kf=513,Zf=514,Zd=515,jf=516,Jf=517,Qf=518,e0=519,tu=35044,nu="300 es",ri=2e3,Ls=2001;class or{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const wr=Math.PI/180,Nr=180/Math.PI;function rr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function il(n,e){return(n%e+e)%e}function t0(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function n0(n,e,t){return n!==e?(t-n)/(e-n):0}function Tr(n,e,t){return(1-t)*n+t*e}function i0(n,e,t,i){return Tr(n,e,1-Math.exp(-t*i))}function o0(n,e=1){return e-Math.abs(il(n,e*2)-e)}function r0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function s0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function a0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function c0(n,e){return n+Math.random()*(e-n)}function l0(n){return n*(.5-Math.random())}function u0(n){n!==void 0&&(iu=n);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(n){return n*wr}function h0(n){return n*Nr}function f0(n){return(n&n-1)===0&&n!==0}function p0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function m0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g0(n,e,t,i,o){const r=Math.cos,s=Math.sin,a=r(t/2),c=s(t/2),l=r((e+i)/2),u=s((e+i)/2),d=r((e-i)/2),h=s((e-i)/2),p=r((i-e)/2),g=s((i-e)/2);switch(o){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Kt={DEG2RAD:wr,RAD2DEG:Nr,generateUUID:rr,clamp:st,euclideanModulo:il,mapLinear:t0,inverseLerp:n0,lerp:Tr,damp:i0,pingpong:o0,smoothstep:r0,smootherstep:s0,randInt:a0,randFloat:c0,randFloatSpread:l0,seededRandom:u0,degToRad:d0,radToDeg:h0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:m0,setQuaternionFromProperEuler:g0,normalize:fn,denormalize:Vo};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sr{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let c=i[o+0],l=i[o+1],u=i[o+2],d=i[o+3];const h=r[s+0],p=r[s+1],g=r[s+2],_=r[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==h||l!==p||u!==g){let m=1-a;const f=c*h+l*p+u*g+d*_,E=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const R=Math.sqrt(b),w=Math.atan2(R,f*E);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*E;if(c=c*m+h*v,l=l*m+p*v,u=u*m+g*v,d=d*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,r,s){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],d=r[s],h=r[s+1],p=r[s+2],g=r[s+3];return e[t]=a*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-a*p,e[t+2]=l*g+u*p+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),d=a(r/2),h=c(i/2),p=c(o/2),g=c(r/2);switch(s){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(s-o)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(o+s)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(r-l)/p,this._x=(o+s)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(s-o)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*a+o*l-r*c,this._y=o*u+s*c+r*a-i*l,this._z=r*u+s*l+i*c-o*a,this._w=s*u-i*a-o*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*o+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=s*d+this._w*h,this._x=i*d+this._x*h,this._y=o*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*o-a*i),u=2*(a*t-r*o),d=2*(r*i-s*t);return this.x=t+c*l+s*d-a*u,this.y=i+c*u+a*l-r*d,this.z=o+c*d+r*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,c=t.z;return this.x=o*c-r*a,this.y=r*s-i*c,this.z=i*a-o*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new D,ou=new sr;class Je{constructor(e,t,i,o,r,s,a,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l)}set(e,t,i,o,r,s,a,c,l){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],_=o[0],m=o[3],f=o[6],E=o[1],b=o[4],v=o[7],R=o[2],w=o[5],A=o[8];return r[0]=s*_+a*E+c*R,r[3]=s*m+a*b+c*w,r[6]=s*f+a*v+c*A,r[1]=l*_+u*E+d*R,r[4]=l*m+u*b+d*w,r[7]=l*f+u*v+d*A,r[2]=h*_+p*E+g*R,r[5]=h*m+p*b+g*w,r[8]=h*f+p*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-i*r*u+i*a*c+o*r*l-o*s*c}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*s-a*l,h=a*c-u*r,p=l*r-s*c,g=t*d+i*h+o*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(o*l-u*i)*_,e[2]=(a*i-o*s)*_,e[3]=h*_,e[4]=(u*t-o*c)*_,e[5]=(o*r-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(s*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-o*l,o*c,-o*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(aa.makeScale(e,t)),this}rotate(e){return this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const aa=new Je;function jd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _0(){const n=Ds("canvas");return n.style.display="block",n}const ru={};function Fr(n){n in ru||(ru[n]=!0,console.warn(n))}function x0(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const su=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v0(){const n={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===yt&&(o.r=Ei(o.r),o.g=Ei(o.g),o.b=Ei(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===yt&&(o.r=Ko(o.r),o.g=Ko(o.g),o.b=Ko(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Bi?Ps:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tr]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:su,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:su,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}const gt=v0();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ao;class M0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=Ds("canvas")),Ao.width=e.width,Ao.height=e.height;const o=Ao.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ds("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Ei(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let y0=0;class ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(ca(o[s].image)):r.push(ca(o[s]))}else r=ca(o);i.url=r}return t||(e.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?M0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let S0=0;const la=new D;class _n extends or{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=go,o=go,r=oi,s=_o,a=Xn,c=ci,l=_n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=rr(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case go:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case go:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=kd;_n.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,i=0,o=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(p+1)/2,R=(f+1)/2,w=(u+h)/4,A=(d+_)/4,I=(g+m)/4;return b>v&&b>R?b<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(b),o=w/i,r=A/i):v>R?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=w/o,r=I/o):R<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(R),i=A/r,o=I/r),this.set(i,o,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(h-u)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class E0 extends or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const o={width:e,height:t,depth:i.depth},r=new _n(o);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new ol(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vo extends E0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jd extends _n{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=$n,this.minFilter=$n,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class b0 extends _n{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=$n,this.minFilter=$n,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Hn):Hn.fromBufferAttribute(r,s),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yr.copy(i.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),$r.subVectors(this.max,pr),Ro.subVectors(e.a,pr),Co.subVectors(e.b,pr),Po.subVectors(e.c,pr),Ci.subVectors(Co,Ro),Pi.subVectors(Po,Co),io.subVectors(Ro,Po);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-io.z,io.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,io.z,0,-io.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-io.y,io.x,0];return!ua(t,Ro,Co,Po,$r)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,Ro,Co,Po,$r))?!1:(Kr.crossVectors(Ci,Pi),t=[Kr.x,Kr.y,Kr.z],ua(t,Ro,Co,Po,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fi=[new D,new D,new D,new D,new D,new D,new D,new D],Hn=new D,Yr=new Hr,Ro=new D,Co=new D,Po=new D,Ci=new D,Pi=new D,io=new D,pr=new D,$r=new D,Kr=new D,oo=new D;function ua(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){oo.fromArray(n,r);const a=o.x*Math.abs(oo.x)+o.y*Math.abs(oo.y)+o.z*Math.abs(oo.z),c=e.dot(oo),l=t.dot(oo),u=i.dot(oo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const w0=new Hr,mr=new D,da=new D;class Ws{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(mr,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(da)),this.expandByPoint(mr.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pi=new D,ha=new D,Zr=new D,Li=new D,fa=new D,jr=new D,pa=new D;class qs{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){ha.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(ha);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Zr),a=Li.dot(this.direction),c=-Li.dot(Zr),l=Li.lengthSq(),u=Math.abs(1-s*s);let d,h,p,g;if(u>0)if(d=s*c-a,h=s*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,p=d*(d+s*h+2*a)+h*(s*d+h+2*c)+l}else h=r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-s*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(s*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=s>0?-r:r,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(ha).addScaledVector(Zr,h),p}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const i=pi.dot(this.direction),o=pi.dot(pi)-i*i,r=e.radius*e.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,o=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,o=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,o,r){fa.subVectors(t,e),jr.subVectors(i,e),pa.crossVectors(fa,jr);let s=this.direction.dot(pa),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Li.subVectors(this.origin,e);const c=a*this.direction.dot(jr.crossVectors(Li,jr));if(c<0)return null;const l=a*this.direction.dot(fa.cross(Li));if(l<0||c+l>s)return null;const u=-a*Li.dot(pa);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,i,o,r,s,a,c,l,u,d,h,p,g,_,m){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l,u,d,h,p,g,_,m)}set(e,t,i,o,r,s,a,c,l,u,d,h,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=o,f[1]=r,f[5]=s,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Lo.setFromMatrixColumn(e,0).length(),r=1/Lo.setFromMatrixColumn(e,1).length(),s=1/Lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=s*u,p=s*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){const h=c*u,p=c*d,g=l*u,_=l*d;t[0]=h+_*a,t[4]=g*a-p,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=p*a-g,t[6]=_+h*a,t[10]=s*c}else if(e.order==="ZXY"){const h=c*u,p=c*d,g=l*u,_=l*d;t[0]=h-_*a,t[4]=-s*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*u,t[9]=_-h*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){const h=s*u,p=s*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){const h=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+p,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=s*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,A0)}lookAt(e,t,i){const o=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Di.crossVectors(i,Rn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Di.crossVectors(i,Rn)),Di.normalize(),Jr.crossVectors(Rn,Di),o[0]=Di.x,o[4]=Jr.x,o[8]=Rn.x,o[1]=Di.y,o[5]=Jr.y,o[9]=Rn.y,o[2]=Di.z,o[6]=Jr.z,o[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],E=i[3],b=i[7],v=i[11],R=i[15],w=o[0],A=o[4],I=o[8],y=o[12],M=o[1],L=o[5],z=o[9],H=o[13],q=o[2],Z=o[6],X=o[10],ce=o[14],W=o[3],F=o[7],oe=o[11],_e=o[15];return r[0]=s*w+a*M+c*q+l*W,r[4]=s*A+a*L+c*Z+l*F,r[8]=s*I+a*z+c*X+l*oe,r[12]=s*y+a*H+c*ce+l*_e,r[1]=u*w+d*M+h*q+p*W,r[5]=u*A+d*L+h*Z+p*F,r[9]=u*I+d*z+h*X+p*oe,r[13]=u*y+d*H+h*ce+p*_e,r[2]=g*w+_*M+m*q+f*W,r[6]=g*A+_*L+m*Z+f*F,r[10]=g*I+_*z+m*X+f*oe,r[14]=g*y+_*H+m*ce+f*_e,r[3]=E*w+b*M+v*q+R*W,r[7]=E*A+b*L+v*Z+R*F,r[11]=E*I+b*z+v*X+R*oe,r[15]=E*y+b*H+v*ce+R*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*d-o*l*d-r*a*h+i*l*h+o*a*p-i*c*p)+_*(+t*c*p-t*l*h+r*s*h-o*s*p+o*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*s*d+i*s*p+r*a*u-i*l*u)+f*(-o*a*u-t*c*d+t*a*h+o*s*d-i*s*h+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],E=d*m*l-_*h*l+_*c*p-a*m*p-d*c*f+a*h*f,b=g*h*l-u*m*l-g*c*p+s*m*p+u*c*f-s*h*f,v=u*_*l-g*d*l+g*a*p-s*_*p-u*a*f+s*d*f,R=g*d*c-u*_*c-g*a*h+s*_*h+u*a*m-s*d*m,w=t*E+i*b+o*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=E*A,e[1]=(_*h*r-d*m*r-_*o*p+i*m*p+d*o*f-i*h*f)*A,e[2]=(a*m*r-_*c*r+_*o*l-i*m*l-a*o*f+i*c*f)*A,e[3]=(d*c*r-a*h*r-d*o*l+i*h*l+a*o*p-i*c*p)*A,e[4]=b*A,e[5]=(u*m*r-g*h*r+g*o*p-t*m*p-u*o*f+t*h*f)*A,e[6]=(g*c*r-s*m*r-g*o*l+t*m*l+s*o*f-t*c*f)*A,e[7]=(s*h*r-u*c*r+u*o*l-t*h*l-s*o*p+t*c*p)*A,e[8]=v*A,e[9]=(g*d*r-u*_*r-g*i*p+t*_*p+u*i*f-t*d*f)*A,e[10]=(s*_*r-g*a*r+g*i*l-t*_*l-s*i*f+t*a*f)*A,e[11]=(u*a*r-s*d*r-u*i*l+t*d*l+s*i*p-t*a*p)*A,e[12]=R*A,e[13]=(u*_*o-g*d*o+g*i*h-t*_*h-u*i*m+t*d*m)*A,e[14]=(g*a*o-s*_*o-g*i*c+t*_*c+s*i*m-t*a*m)*A,e[15]=(s*d*o-u*a*o+u*i*c-t*d*c-s*i*h+t*a*h)*A,this}scale(e){const t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,c=e.z,l=r*s,u=r*a;return this.set(l*s+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*s,0,l*c-o*a,u*c+o*s,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,r=t._x,s=t._y,a=t._z,c=t._w,l=r+r,u=s+s,d=a+a,h=r*l,p=r*u,g=r*d,_=s*u,m=s*d,f=a*d,E=c*l,b=c*u,v=c*d,R=i.x,w=i.y,A=i.z;return o[0]=(1-(_+f))*R,o[1]=(p+v)*R,o[2]=(g-b)*R,o[3]=0,o[4]=(p-v)*w,o[5]=(1-(h+f))*w,o[6]=(m+E)*w,o[7]=0,o[8]=(g+b)*A,o[9]=(m-E)*A,o[10]=(1-(h+_))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let r=Lo.set(o[0],o[1],o[2]).length();const s=Lo.set(o[4],o[5],o[6]).length(),a=Lo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],Gn.copy(this);const l=1/r,u=1/s,d=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=ri,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(i-o),h=(t+e)/(t-e),p=(i+o)/(i-o);let g,_;if(c)g=r/(s-r),_=s*r/(s-r);else if(a===ri)g=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(a===Ls)g=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=ri,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-o),h=-(t+e)/(t-e),p=-(i+o)/(i-o);let g,_;if(c)g=1/(s-r),_=s/(s-r);else if(a===ri)g=-2/(s-r),_=-(s+r)/(s-r);else if(a===Ls)g=-1/(s-r),_=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lo=new D,Gn=new Bt,T0=new D(0,0,0),A0=new D(1,1,1),Di=new D,Jr=new D,Rn=new D,cu=new Bt,lu=new sr;class Dn{constructor(e=0,t=0,i=0,o=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,r=o[0],s=o[4],a=o[8],c=o[1],l=o[5],u=o[9],d=o[2],h=o[6],p=o[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let R0=0;const uu=new D,Do=new sr,mi=new Bt,Qr=new D,gr=new D,C0=new D,P0=new sr,du=new D(1,0,0),hu=new D(0,1,0),fu=new D(0,0,1),pu={type:"added"},L0={type:"removed"},Io={type:"childadded",child:null},ma={type:"childremoved",child:null};class on extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new D,t=new Dn,i=new sr,o=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Je}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qr.copy(e):Qr.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(gr,Qr,this.up):mi.lookAt(Qr,gr,this.up),this.quaternion.setFromRotationMatrix(mi),o&&(mi.extractRotation(o.matrixWorld),Do.setFromRotationMatrix(mi),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),Io.child=e,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),ma.child=e,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,P0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(r(e.animations,c))}}if(t){const a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=o,i;function s(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new D,gi=new D,ga=new D,_i=new D,Uo=new D,No=new D,mu=new D,_a=new D,xa=new D,va=new D,Ma=new Vt,ya=new Vt,Sa=new Vt;class Wn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Vn.subVectors(e,t),o.cross(Vn);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){Vn.subVectors(o,t),gi.subVectors(i,t),ga.subVectors(e,t);const s=Vn.dot(Vn),a=Vn.dot(gi),c=Vn.dot(ga),l=gi.dot(gi),u=gi.dot(ga),d=s*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(l*c-a*u)*h,g=(s*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,o,r,s,a,c){return this.getBarycoord(e,t,i,o,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(s,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,i,o,r,s){return Ma.setScalar(0),ya.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,i),Sa.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(Ma,r.x),s.addScaledVector(ya,r.y),s.addScaledVector(Sa,r.z),s}static isFrontFacing(e,t,i,o){return Vn.subVectors(i,t),gi.subVectors(e,t),Vn.cross(gi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return Wn.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,r=this.c;let s,a;Uo.subVectors(o,i),No.subVectors(r,i),_a.subVectors(e,i);const c=Uo.dot(_a),l=No.dot(_a);if(c<=0&&l<=0)return t.copy(i);xa.subVectors(e,o);const u=Uo.dot(xa),d=No.dot(xa);if(u>=0&&d<=u)return t.copy(o);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(Uo,s);va.subVectors(e,r);const p=Uo.dot(va),g=No.dot(va);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(No,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return mu.subVectors(r,o),a=(d-u)/(d-u+(p-g)),t.copy(o).addScaledVector(mu,a);const f=1/(m+_+h);return s=_*f,a=h*f,t.copy(i).addScaledVector(Uo,s).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},es={h:0,s:0,l:0};function Ea(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=gt.workingColorSpace){if(e=il(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Ea(s,r,e+1/3),this.g=Ea(s,r,e),this.b=Ea(s,r,e-1/3)}return gt.colorSpaceToWorking(this,o),this}setStyle(e,t=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return gt.workingToColorSpace(un.copy(this),e),Math.round(st(un.r*255,0,255))*65536+Math.round(st(un.g*255,0,255))*256+Math.round(st(un.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(un.copy(this),t);const i=un.r,o=un.g,r=un.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let c,l;const u=(a+s)/2;if(a===s)c=0,l=0;else{const d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case i:c=(o-r)/d+(o<r?6:0);break;case o:c=(r-i)/d+2;break;case r:c=(i-o)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=En){gt.workingToColorSpace(un.copy(this),e);const t=un.r,i=un.g,o=un.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(es);const i=Tr(Ii.h,es.h,t),o=Tr(Ii.s,es.s,t),r=Tr(Ii.l,es.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new tt;tt.NAMES=Qd;let D0=0;class ar extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=$o,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=ja,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==ja&&(i.blendDst=this.blendDst),this.blendEquation!==fo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const c=r[a];delete c.metadata,s.push(c)}return s}if(t){const r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new D,ts=new it;let I0=0;class Kn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix3(e),this.setXY(t,ts.x,ts.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),o=fn(o,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tu&&(e.usage=this.usage),e}}class eh extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class th extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let U0=0;const Fn=new Bt,ba=new on,Fo=new D,Cn=new Hr,_r=new Hr,en=new D;class Jt extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?th:eh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,r=e.length;o<r;o++){const s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Cn.min,_r.min),Cn.expandByPoint(en),en.addVectors(Cn.max,_r.max),Cn.expandByPoint(en)):(Cn.expandByPoint(_r.min),Cn.expandByPoint(_r.max))}Cn.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)en.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(en));if(t)for(let r=0,s=t.length;r<s;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(e,l),en.add(Fo)),o=Math.max(o,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new D,c[I]=new D;const l=new D,u=new D,d=new D,h=new it,p=new it,g=new it,_=new D,m=new D;function f(I,y,M){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),p.sub(h),g.sub(h);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[I].add(_),a[y].add(_),a[M].add(_),c[I].add(m),c[y].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,y=E.length;I<y;++I){const M=E[I],L=M.start,z=M.count;for(let H=L,q=L+z;H<q;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new D,v=new D,R=new D,w=new D;function A(I){R.fromBufferAttribute(o,I),w.copy(R);const y=a[I];b.copy(y),b.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(w,y);const L=v.dot(c[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,L)}for(let I=0,y=E.length;I<y;++I){const M=E[I],L=M.start,z=M.count;for(let H=L,q=L+z;H<q;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const o=new D,r=new D,s=new D,a=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)o.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,r),d.subVectors(o,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new Kn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const o={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(o[c]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gu=new Bt,ro=new qs,ns=new Ws,_u=new D,is=new D,os=new D,rs=new D,wa=new D,ss=new D,xu=new D,as=new D;class ie extends on{constructor(e=new Jt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(r&&a){ss.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(wa.fromBufferAttribute(d,e),s?ss.addScaledVector(wa,u):ss.addScaledVector(wa.sub(t),u))}t.add(ss)}return t}raycast(e,t){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ns.copy(i.boundingSphere),ns.applyMatrix4(r),ro.copy(e.ray).recast(e.near),!(ns.containsPoint(ro.origin)===!1&&(ro.intersectSphere(ns,_u)===null||ro.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(gu.copy(r).invert(),ro.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&ro.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}_computeIntersections(e,t,i){let o;const r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=s[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=b;v<R;v+=3){const w=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);o=cs(this,f,e,i,l,u,d,w,A,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);o=cs(this,s,e,i,l,u,d,E,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=s[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=b;v<R;v+=3){const w=v,A=v+1,I=v+2;o=cs(this,f,e,i,l,u,d,w,A,I),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=m,b=m+1,v=m+2;o=cs(this,s,e,i,l,u,d,E,b,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function N0(n,e,t,i,o,r,s,a){let c;if(e.side===wn?c=i.intersectTriangle(s,r,o,!0,a):c=i.intersectTriangle(o,r,s,e.side===$i,a),c===null)return null;as.copy(a),as.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(as);return l<t.near||l>t.far?null:{distance:l,point:as.clone(),object:n}}function cs(n,e,t,i,o,r,s,a,c,l){n.getVertexPosition(a,is),n.getVertexPosition(c,os),n.getVertexPosition(l,rs);const u=N0(n,e,t,i,is,os,rs,xu);if(u){const d=new D;Wn.getBarycoord(xu,is,os,rs,d),o&&(u.uv=Wn.getInterpolatedAttribute(o,a,c,l,d,new it)),r&&(u.uv1=Wn.getInterpolatedAttribute(r,a,c,l,d,new it)),s&&(u.normal=Wn.getInterpolatedAttribute(s,a,c,l,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};Wn.getNormal(is,os,rs,h.normal),u.face=h,u.barycoord=d}return u}class at extends Jt{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const c=[],l=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,s,r,0),g("z","y","x",1,-1,i,t,-e,s,r,1),g("x","z","y",1,1,e,i,t,o,s,2),g("x","z","y",1,-1,e,i,-t,o,s,3),g("x","y","z",1,-1,e,t,i,o,r,4),g("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function g(_,m,f,E,b,v,R,w,A,I,y){const M=v/A,L=R/I,z=v/2,H=R/2,q=w/2,Z=A+1,X=I+1;let ce=0,W=0;const F=new D;for(let oe=0;oe<X;oe++){const _e=oe*L-H;for(let qe=0;qe<Z;qe++){const pt=qe*M-z;F[_]=pt*E,F[m]=_e*b,F[f]=q,l.push(F.x,F.y,F.z),F[_]=0,F[m]=0,F[f]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(qe/A),d.push(1-oe/I),ce+=1}}for(let oe=0;oe<I;oe++)for(let _e=0;_e<A;_e++){const qe=h+_e+Z*oe,pt=h+_e+Z*(oe+1),At=h+(_e+1)+Z*(oe+1),dt=h+(_e+1)+Z*oe;c.push(qe,pt,dt),c.push(pt,At,dt),W+=6}a.addGroup(p,W,y),p+=W,h+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function nr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=nr(n[t]);for(const o in i)e[o]=i[o]}return e}function F0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const O0={clone:nr,merge:pn};var z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ih extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new D,vu=new it,Mu=new it;class On extends ih{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,vu,Mu),t.subVectors(Mu,vu)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wr*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*o/c,t-=s.offsetY*i/l,o*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Oo=-90,zo=1;class k0 extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new On(Oo,zo,e,t);o.layers=this.layers,this.add(o);const r=new On(Oo,zo,e,t);r.layers=this.layers,this.add(r);const s=new On(Oo,zo,e,t);s.layers=this.layers,this.add(s);const a=new On(Oo,zo,e,t);a.layers=this.layers,this.add(a);const c=new On(Oo,zo,e,t);c.layers=this.layers,this.add(c);const l=new On(Oo,zo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,c]=t;for(const l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,c),e.setRenderTarget(i,4,o),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class oh extends _n{constructor(e=[],t=Qo,i,o,r,s,a,c,l,u){super(e,t,i,o,r,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class H0 extends vo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new oh(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new at(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Gi});r.uniforms.tEquirect.value=t;const s=new ie(o,r),a=t.minFilter;return t.minFilter===_o&&(t.minFilter=oi),new k0(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}}class me extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,r=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new me;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class sl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class V0 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Aa=new D,W0=new D,q0=new Je;class lo{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Aa.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Aa),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||q0.getNormalMatrix(e),o=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const so=new Ws,X0=new it(.5,.5),ls=new D;class al{constructor(e=new lo,t=new lo,i=new lo,o=new lo,r=new lo,s=new lo){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){const o=this.planes,r=e.elements,s=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],E=r[12],b=r[13],v=r[14],R=r[15];if(o[0].setComponents(l-s,p-u,f-g,R-E).normalize(),o[1].setComponents(l+s,p+u,f+g,R+E).normalize(),o[2].setComponents(l+a,p+d,f+_,R+b).normalize(),o[3].setComponents(l-a,p-d,f-_,R-b).normalize(),i)o[4].setComponents(c,h,m,v).normalize(),o[5].setComponents(l-c,p-h,f-m,R-v).normalize();else if(o[4].setComponents(l-c,p-h,f-m,R-v).normalize(),t===ri)o[5].setComponents(l+c,p+h,f+m,R+v).normalize();else if(t===Ls)o[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(e){so.center.set(0,0,0);const t=X0.distanceTo(e.center);return so.radius=.7071067811865476+t,so.applyMatrix4(e.matrixWorld),this.intersectsSphere(so)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(ls.x=o.normal.x>0?e.max.x:e.min.x,ls.y=o.normal.y>0?e.max.y:e.min.y,ls.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ls)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xs extends ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Is=new D,Us=new D,yu=new Bt,xr=new qs,us=new Ws,Ra=new D,Su=new D;class cl extends on{constructor(e=new Jt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,r=t.count;o<r;o++)Is.fromBufferAttribute(t,o-1),Us.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Is.distanceTo(Us);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(o),us.radius+=r,e.ray.intersectsSphere(us)===!1)return;yu.copy(o).invert(),xr.copy(e.ray).applyMatrix4(yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),E=u.getX(_+1),b=ds(this,e,xr,c,f,E,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=ds(this,e,xr,c,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let _=p,m=g-1;_<m;_+=l){const f=ds(this,e,xr,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=ds(this,e,xr,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ds(n,e,t,i,o,r,s){const a=n.geometry.attributes.position;if(Is.fromBufferAttribute(a,o),Us.fromBufferAttribute(a,r),t.distanceSqToSegment(Is,Us,Ra,Su)>i)return;Ra.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ra);if(!(l<e.near||l>e.far))return{distance:l,point:Su.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Eu=new D,bu=new D;class Y0 extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,r=t.count;o<r;o+=2)Eu.fromBufferAttribute(t,o),bu.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Eu.distanceTo(bu);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $0 extends _n{constructor(e,t,i,o,r,s,a,c,l){super(e,t,i,o,r,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rh extends _n{constructor(e,t,i=xo,o,r,s,a=$n,c=$n,l,u=Ir,d=1){if(u!==Ir&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,o,r,s,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class sh extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wi extends Jt{constructor(e=1,t=1,i=4,o=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),r=Math.max(1,Math.floor(r));const s=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,p=2*d+h,g=i*2+r,_=o+1,m=new D,f=new D;for(let E=0;E<=g;E++){let b=0,v=0,R=0,w=0;if(E<=i){const y=E/i,M=y*Math.PI/2;v=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),b=y*d}else if(E<=i+r){const y=(E-i)/r;v=-u+y*t,R=e,w=0,b=d+y*h}else{const y=(E-i-r)/i,M=y*Math.PI/2;v=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),b=d+h+y*d}const A=Math.max(0,Math.min(1,b/p));let I=0;E===0?I=.5/o:E===g&&(I=-.5/o);for(let y=0;y<=o;y++){const M=y/o,L=M*Math.PI*2,z=Math.sin(L),H=Math.cos(L);f.x=-R*H,f.y=v,f.z=R*z,a.push(f.x,f.y,f.z),m.set(-R*H,w,R*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+I,A)}if(E>0){const y=(E-1)*_;for(let M=0;M<o;M++){const L=y+M,z=y+M+1,H=E*_+M,q=E*_+M+1;s.push(L,z,H),s.push(z,q,H)}}}this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ys extends Jt{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const r=[],s=[],a=[],c=[],l=new D,u=new it;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*o;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(s[h]/e+1)/2,u.y=(s[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pt extends Jt{constructor(e=1,t=1,i=1,o=32,r=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),r=Math.floor(r);const u=[],d=[],h=[],p=[];let g=0;const _=[],m=i/2;let f=0;E(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function E(){const v=new D,R=new D;let w=0;const A=(t-e)/i;for(let I=0;I<=r;I++){const y=[],M=I/r,L=M*(t-e)+e;for(let z=0;z<=o;z++){const H=z/o,q=H*c+a,Z=Math.sin(q),X=Math.cos(q);R.x=L*Z,R.y=-M*i+m,R.z=L*X,d.push(R.x,R.y,R.z),v.set(Z,A,X).normalize(),h.push(v.x,v.y,v.z),p.push(H,1-M),y.push(g++)}_.push(y)}for(let I=0;I<o;I++)for(let y=0;y<r;y++){const M=_[y][I],L=_[y+1][I],z=_[y+1][I+1],H=_[y][I+1];(e>0||y!==0)&&(u.push(M,L,H),w+=3),(t>0||y!==r-1)&&(u.push(L,z,H),w+=3)}l.addGroup(f,w,0),f+=w}function b(v){const R=g,w=new it,A=new D;let I=0;const y=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=o;z++)d.push(0,m*M,0),h.push(0,M,0),p.push(.5,.5),g++;const L=g;for(let z=0;z<=o;z++){const q=z/o*c+a,Z=Math.cos(q),X=Math.sin(q);A.x=y*X,A.y=m*M,A.z=y*Z,d.push(A.x,A.y,A.z),h.push(0,M,0),w.x=Z*.5+.5,w.y=X*.5*M+.5,p.push(w.x,w.y),g++}for(let z=0;z<o;z++){const H=R+z,q=L+z;v===!0?u.push(q,q+1,H):u.push(q+1,q,H),I+=3}l.addGroup(f,I,v===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends Pt{constructor(e=1,t=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new $s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ll extends Jt{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const r=[],s=[];a(o),l(i),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new D,v=new D,R=new D;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],v),p(t[w+2],R),c(b,v,R,E)}function c(E,b,v,R){const w=R+1,A=[];for(let I=0;I<=w;I++){A[I]=[];const y=E.clone().lerp(v,I/w),M=b.clone().lerp(v,I/w),L=w-I;for(let z=0;z<=L;z++)z===0&&I===w?A[I][z]=y:A[I][z]=y.clone().lerp(M,z/L)}for(let I=0;I<w;I++)for(let y=0;y<2*(w-I)-1;y++){const M=Math.floor(y/2);y%2===0?(h(A[I][M+1]),h(A[I+1][M]),h(A[I][M])):(h(A[I][M+1]),h(A[I+1][M+1]),h(A[I+1][M]))}}function l(E){const b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const E=new D;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const v=m(E)/2/Math.PI+.5,R=f(E)/Math.PI+.5;s.push(v,1-R)}g(),d()}function d(){for(let E=0;E<s.length;E+=6){const b=s[E+0],v=s[E+2],R=s[E+4],w=Math.max(b,v,R),A=Math.min(b,v,R);w>.9&&A<.1&&(b<.2&&(s[E+0]+=1),v<.2&&(s[E+2]+=1),R<.2&&(s[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function p(E,b){const v=E*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const E=new D,b=new D,v=new D,R=new D,w=new it,A=new it,I=new it;for(let y=0,M=0;y<r.length;y+=9,M+=6){E.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(s[M+0],s[M+1]),A.set(s[M+2],s[M+3]),I.set(s[M+4],s[M+5]),R.copy(E).add(b).add(v).divideScalar(3);const L=m(R);_(w,M+0,E,L),_(A,M+2,b,L),_(I,M+4,v,L)}}function _(E,b,v,R){R<0&&E.x===1&&(s[b]=E.x-1),v.x===0&&v.z===0&&(s[b]=R/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.vertices,e.indices,e.radius,e.details)}}class ul extends ll{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ul(e.radius,e.detail)}}class Zi extends Jt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const r=e/2,s=t/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,d=e/a,h=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const E=f*h-s;for(let b=0;b<l;b++){const v=b*d-r;g.push(v,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){const b=E+l*f,v=E+l*(f+1),R=E+1+l*(f+1),w=E+1+l*f;p.push(b,v,w),p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class dl extends Jt{constructor(e=.5,t=1,i=32,o=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:r,thetaLength:s},i=Math.max(3,i),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let d=e;const h=(t-e)/o,p=new D,g=new it;for(let _=0;_<=o;_++){for(let m=0;m<=i;m++){const f=r+m/i*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<o;_++){const m=_*(i+1);for(let f=0;f<i;f++){const E=f+m,b=E,v=E+i+1,R=E+i+2,w=E+1;a.push(b,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Et extends Jt{constructor(e=1,t=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const u=[],d=new D,h=new D,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const E=[],b=f/i;let v=0;f===0&&s===0?v=.5/t:f===i&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const w=R/t;d.x=-e*Math.cos(o+w*r)*Math.sin(s+b*a),d.y=e*Math.cos(s+b*a),d.z=e*Math.sin(o+w*r)*Math.sin(s+b*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(w+v,1-b),E.push(l++)}u.push(E)}for(let f=0;f<i;f++)for(let E=0;E<t;E++){const b=u[f][E+1],v=u[f][E],R=u[f+1][E],w=u[f+1][E+1];(f!==0||s>0)&&p.push(b,v,w),(f!==i-1||c<Math.PI)&&p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends Jt{constructor(e=1,t=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],c=[],l=[],u=new D,d=new D,h=new D;for(let p=0;p<=i;p++)for(let g=0;g<=o;g++){const _=g/o*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/o),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=o;g++){const _=(o+1)*p+g-1,m=(o+1)*(p-1)+g-1,f=(o+1)*(p-1)+g,E=(o+1)*p+g;s.push(_,m,E),s.push(m,f,E)}this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class De extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class K0 extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Z0 extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ah extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class j0 extends ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ca=new Bt,wu=new D,Tu=new D;class J0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),Ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ch extends ih{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-e,s=i+e,a=o+t,c=o-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Q0 extends J0{constructor(){super(new ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ep extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Q0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tp extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class np{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Au=new Bt;class lh{constructor(e,t,i=0,o=1/0){this.ray=new qs(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(e,t=!0,i=[]){return Oc(e,this,i,t),i.sort(Ru),i}intersectObjects(e,t=!0,i=[]){for(let o=0,r=e.length;o<r;o++)Oc(e[o],this,i,t);return i.sort(Ru),i}}function Ru(n,e){return n.distance-e.distance}function Oc(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Oc(r[s],e,t,!0)}}function Cu(n,e,t,i){const o=ip(i);switch(t){case qd:return n*e;case Yd:return n*e/o.components*o.byteLength;case el:return n*e/o.components*o.byteLength;case $d:return n*e*2/o.components*o.byteLength;case tl:return n*e*2/o.components*o.byteLength;case Xd:return n*e*3/o.components*o.byteLength;case Xn:return n*e*4/o.components*o.byteLength;case nl:return n*e*4/o.components*o.byteLength;case vs:case Ms:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ys:case Ss:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:case hc:return Math.max(n,16)*Math.max(e,8)/4;case lc:case dc:return Math.max(n,8)*Math.max(e,8)/2;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ip(n){switch(n){case ci:case Hd:return{byteLength:1,components:1};case Lr:case Gd:case kr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case xo:case jc:case yi:return{byteLength:4,components:1};case Vd:case Wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function uh(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function op(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:r,update:s}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:rp,alphahash_pars_fragment:sp,alphamap_fragment:ap,alphamap_pars_fragment:cp,alphatest_fragment:lp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:hp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:_p,iridescence_fragment:xp,bumpmap_pars_fragment:vp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:Ep,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:zp,envmap_pars_fragment:Bp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:jp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:qp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:Yp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:om,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:hm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:Mm,morphtarget_vertex:ym,normal_fragment_begin:Sm,normal_fragment_maps:Em,normal_pars_fragment:bm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:Im,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:qm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:$m,specularmap_pars_fragment:Km,tonemapping_fragment:Zm,tonemapping_pars_fragment:jm,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:og,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:ag,cube_vert:cg,cube_frag:lg,depth_vert:ug,depth_frag:dg,distanceRGBA_vert:hg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:_g,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:Mg,meshlambert_frag:yg,meshmatcap_vert:Sg,meshmatcap_frag:Eg,meshnormal_vert:bg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Dg,points_frag:Ig,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:Og},ve={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ni={basic:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:pn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:pn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:pn([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:pn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:pn([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:pn([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:pn([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:pn([ve.lights,ve.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ni.physical={uniforms:pn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const hs={r:0,b:0,g:0},ao=new Dn,zg=new Bt;function Bg(n,e,t,i,o,r,s){const a=new tt(0);let c=r===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const R=g(b);R===null?f(a,c):R&&R.isColor&&(f(R,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Vs)?(u===void 0&&(u=new ie(new at(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:nr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),ao.copy(v.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(ao)),u.material.toneMapped=gt.getTransfer(R.colorSpace)!==yt,(d!==R||h!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ie(new Zi(2,2),new Ki({name:"BackgroundMaterial",uniforms:nr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=gt.getTransfer(R.colorSpace)!==yt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,v){b.getRGB(hs,nh(n)),i.buffers.color.setClear(hs.r,hs.g,hs.b,v,s)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:_,addToRenderList:m,dispose:E}}function kg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=h(null);let r=o,s=!1;function a(M,L,z,H,q){let Z=!1;const X=d(H,z,L);r!==X&&(r=X,l(r.object)),Z=p(M,H,z,q),Z&&g(M,H,z,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(M,L,z,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,z){const H=z.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let Z=q[L.id];Z===void 0&&(Z={},q[L.id]=Z);let X=Z[H];return X===void 0&&(X=h(c()),Z[H]=X),X}function h(M){const L=[],z=[],H=[];for(let q=0;q<t;q++)L[q]=0,z[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:H,object:M,attributes:{},index:null}}function p(M,L,z,H){const q=r.attributes,Z=L.attributes;let X=0;const ce=z.getAttributes();for(const W in ce)if(ce[W].location>=0){const oe=q[W];let _e=Z[W];if(_e===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),oe===void 0||oe.attribute!==_e||_e&&oe.data!==_e.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(M,L,z,H){const q={},Z=L.attributes;let X=0;const ce=z.getAttributes();for(const W in ce)if(ce[W].location>=0){let oe=Z[W];oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const _e={};_e.attribute=oe,oe&&oe.data&&(_e.data=oe.data),q[W]=_e,X++}r.attributes=q,r.attributesNum=X,r.index=H}function _(){const M=r.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){const z=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;z[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),q[M]!==L&&(n.vertexAttribDivisor(M,L),q[M]=L)}function E(){const M=r.newAttributes,L=r.enabledAttributes;for(let z=0,H=L.length;z<H;z++)L[z]!==M[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function b(M,L,z,H,q,Z,X){X===!0?n.vertexAttribIPointer(M,L,z,q,Z):n.vertexAttribPointer(M,L,z,H,q,Z)}function v(M,L,z,H){_();const q=H.attributes,Z=z.getAttributes(),X=L.defaultAttributeValues;for(const ce in Z){const W=Z[ce];if(W.location>=0){let F=q[ce];if(F===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const oe=F.normalized,_e=F.itemSize,qe=e.get(F);if(qe===void 0)continue;const pt=qe.buffer,At=qe.type,dt=qe.bytesPerElement,K=At===n.INT||At===n.UNSIGNED_INT||F.gpuType===jc;if(F.isInterleavedBufferAttribute){const te=F.data,we=te.stride,ke=F.offset;if(te.isInstancedInterleavedBuffer){for(let Ue=0;Ue<W.locationSize;Ue++)f(W.location+Ue,te.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)m(W.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Ue=0;Ue<W.locationSize;Ue++)b(W.location+Ue,_e/W.locationSize,At,oe,we*dt,(ke+_e/W.locationSize*Ue)*dt,K)}else{if(F.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)f(W.location+te,F.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let te=0;te<W.locationSize;te++)m(W.location+te);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let te=0;te<W.locationSize;te++)b(W.location+te,_e/W.locationSize,At,oe,_e*dt,_e/W.locationSize*te*dt,K)}}else if(X!==void 0){const oe=X[ce];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}E()}function R(){I();for(const M in i){const L=i[M];for(const z in L){const H=L[z];for(const q in H)u(H[q].object),delete H[q];delete L[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const z in L){const H=L[z];for(const q in H)u(H[q].object),delete H[q];delete L[z]}delete i[M.id]}function A(M){for(const L in i){const z=i[L];if(z[M.id]===void 0)continue;const H=z[M.id];for(const q in H)u(H[q].object),delete H[q];delete z[M.id]}}function I(){y(),s=!0,r!==o&&(r=o,l(r.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Hg(n,e,t){let i;function o(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function c(l,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];t.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gg(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(A){return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ci&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Vg(n){const e=this;let t=null,i=0,o=!1,r=!1;const s=new lo,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||o;return o=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!o||g===null||g.length===0||r&&!m)r?u(null):l();else{const E=r?0:i,b=E*4;let v=f.clippingState||null;c.value=v,v=u(g,h,b,p);for(let R=0;R!==b;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)s.copy(d[b]).applyMatrix4(E,a),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Wg(n){let e=new WeakMap;function t(s,a){return a===rc?s.mapping=Qo:a===sc&&(s.mapping=er),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===rc||a===sc)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new H0(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",o),t(l.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const qo=4,Pu=[.125,.215,.35,.446,.526,.582],po=20,Pa=new ch,Lu=new tt;let La=null,Da=0,Ia=0,Ua=!1;const uo=(1+Math.sqrt(5))/2,Bo=1/uo,Du=[new D(-uo,Bo,0),new D(uo,Bo,0),new D(-Bo,0,uo),new D(Bo,0,uo),new D(0,uo,-Bo),new D(0,uo,Bo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],qg=new D;class Iu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,r={}){const{size:s=256,position:a=qg}=r;La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,o,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(La,Da,Ia),this._renderer.xr.enabled=Ua,e.scissorTest=!1,fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qo||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:kr,format:Xn,colorSpace:tr,depthBuffer:!1},o=Uu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(r)),this._blurMaterial=Yg(r,e,t)}return o}_compileMaterial(e){const t=new ie(this._lodPlanes[0],e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,i,o,r){const c=new On(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Lu),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(o),d.clearDepth(),d.setRenderTarget(null));const _=new It({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new ie(new at,_);let f=!1;const E=e.background;E?E.isColor&&(_.color.copy(E),e.background=null,f=!0):(_.color.copy(Lu),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const R=this._cubeSize;fs(o,v*R,b>2?R:0,R,R),d.setRenderTarget(o),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Qo||e.mapping===er;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;fs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,Pa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Du[(o-r-1)%Du.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ie(this._lodPlanes[o],l),h=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*po-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):po;m>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${po}`);const f=[];let E=0;for(let A=0;A<po;++A){const I=A/_,y=Math.exp(-I*I/2);f.push(y),A===0?E+=y:A<m&&(E+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-i;const v=this._sizeLods[o],R=3*v*(o>b-qo?o-b+qo:0),w=4*(this._cubeSize-v);fs(t,R,w,3*v,2*v),c.setRenderTarget(t),c.render(d,Pa)}}function Xg(n){const e=[],t=[],i=[];let o=n;const r=n-qo+1+Pu.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);t.push(a);let c=1/a;s>n-qo?c=Pu[s-n+qo-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,I=w>2?0:-1,y=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];E.set(y,_*g*w),b.set(h,m*g*w);const M=[w,w,w,w,w,w];v.set(M,f*g*w)}const R=new Jt;R.setAttribute("position",new Kn(E,_)),R.setAttribute("uv",new Kn(b,m)),R.setAttribute("faceIndex",new Kn(v,f)),e.push(R),o>qo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uu(n,e,t){const i=new vo(n,e,t);return i.texture.mapping=Vs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fs(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function Yg(n,e,t){const i=new Float32Array(po),o=new D(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Nu(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fu(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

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
	`}function $g(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===rc||c===sc,u=c===Qo||c===er;if(l||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Iu(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&o(p)?(t===null&&(t=new Iu(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Kg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Zg(n,e,t,i){const o={},r=new WeakMap;function s(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete o[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return o[h.id]===!0||(h.addEventListener("dispose",s),o[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function l(d){const h=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let b=0,v=E.length;b<v;b+=3){const R=E[b+0],w=E[b+1],A=E[b+2];h.push(R,w,w,A,A,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const R=b+0,w=b+1,A=b+2;h.push(R,w,w,A,A,R)}}else return;const m=new(jd(h)?th:eh)(h,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function jg(n,e,t){let i;function o(h){i=h}let r,s;function a(h){r=h.type,s=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*s),t.update(p,i,1)}function l(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*s,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(h,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/s,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*_[E];t.update(f,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Jg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Qg(n,e,t){const i=new WeakMap,o=new Vt;function r(s,a,c){const l=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*R*4*d),A=new Jd(w,v,R,d);A.type=yi,A.needsUpdate=!0;const I=b*4;for(let M=0;M<d;M++){const L=m[M],z=f[M],H=E[M],q=v*R*4*M;for(let Z=0;Z<L.count;Z++){const X=Z*I;p===!0&&(o.fromBufferAttribute(L,Z),w[q+X+0]=o.x,w[q+X+1]=o.y,w[q+X+2]=o.z,w[q+X+3]=0),g===!0&&(o.fromBufferAttribute(z,Z),w[q+X+4]=o.x,w[q+X+5]=o.y,w[q+X+6]=o.z,w[q+X+7]=0),_===!0&&(o.fromBufferAttribute(H,Z),w[q+X+8]=o.x,w[q+X+9]=o.y,w[q+X+10]=o.z,w[q+X+11]=H.itemSize===4?o.w:1)}}h={count:d,texture:A,size:new it(v,R)},i.set(a,h),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function e_(n,e,t,i){let o=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(o.get(d)!==l&&(e.update(d),o.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==l&&(h.update(),o.set(h,l))}return d}function s(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}const dh=new _n,Ou=new rh(1,1),hh=new Jd,fh=new b0,ph=new oh,zu=[],Bu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let r=zu[o];if(r===void 0&&(r=new Float32Array(o),zu[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ks(n,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function r_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Gu.set(i),n.uniformMatrix2fv(this.addr,!1,Gu),jt(t,i)}}function s_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Hu.set(i),n.uniformMatrix3fv(this.addr,!1,Hu),jt(t,i)}}function a_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;ku.set(i),n.uniformMatrix4fv(this.addr,!1,ku),jt(t,i)}}function c_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function u_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function h_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function g_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(Ou.compareFunction=Zd,r=Ou):r=dh,t.setTexture2D(e||r,o)}function __(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||fh,o)}function x_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||ph,o)}function v_(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||hh,o)}function M_(n){switch(n){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return o_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return h_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(n,e){n.uniform1fv(this.addr,e)}function S_(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function E_(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function b_(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function w_(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T_(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A_(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R_(n,e){n.uniform1iv(this.addr,e)}function C_(n,e){n.uniform2iv(this.addr,e)}function P_(n,e){n.uniform3iv(this.addr,e)}function L_(n,e){n.uniform4iv(this.addr,e)}function D_(n,e){n.uniform1uiv(this.addr,e)}function I_(n,e){n.uniform2uiv(this.addr,e)}function U_(n,e){n.uniform3uiv(this.addr,e)}function N_(n,e){n.uniform4uiv(this.addr,e)}function F_(n,e,t){const i=this.cache,o=e.length,r=Ks(t,o);Zt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||dh,r[s])}function O_(n,e,t){const i=this.cache,o=e.length,r=Ks(t,o);Zt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||fh,r[s])}function z_(n,e,t){const i=this.cache,o=e.length,r=Ks(t,o);Zt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||ph,r[s])}function B_(n,e,t){const i=this.cache,o=e.length,r=Ks(t,o);Zt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||hh,r[s])}function k_(n){switch(n){case 5126:return y_;case 35664:return S_;case 35665:return E_;case 35666:return b_;case 35674:return w_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return I_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return B_}}class H_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}}class G_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k_(t.type)}}class V_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(e,t[a.id],i)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Vu(n,e){n.seq.push(e),n.map[e.id]=e}function W_(n,e,t){const i=n.name,o=i.length;for(Na.lastIndex=0;;){const r=Na.exec(i),s=Na.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===o){Vu(t,l===void 0?new H_(a,n,e):new G_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new V_(a),Vu(t,d)),t=d}}}class Es{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);W_(r,s,this)}}setValue(e,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,r=e.length;o!==r;++o){const s=e[o];s.id in t&&i.push(s)}return i}}function Wu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const q_=37297;let X_=0;function Y_(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const qu=new Je;function $_(n){gt._getMatrix(qu,gt.workingColorSpace,n);const e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Y_(n.getShaderSource(e),a)}else return r}function K_(n,e){const t=$_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z_(n,e){let t;switch(e){case Of:t="Linear";break;case zf:t="Reinhard";break;case Bf:t="Cineon";break;case kf:t="ACESFilmic";break;case Gf:t="AgX";break;case Vf:t="Neutral";break;case Hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ps=new D;function j_(){gt.getLuminanceCoefficients(ps);const n=ps.x.toFixed(4),e=ps.y.toFixed(4),t=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Q_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ex(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(e,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function yr(n){return n!==""}function Yu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(tx,ix)}const nx=new Map;function ix(n,e){let t=Qe[e];if(t===void 0){const i=nx.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}const ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(n){return n.replace(ox,rx)}function rx(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Zu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Od?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function ax(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qo:case er:e="ENVMAP_TYPE_CUBE";break;case Vs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function lx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bd:e="ENVMAP_BLENDING_MULTIPLY";break;case Nf:e="ENVMAP_BLENDING_MIX";break;case Ff:e="ENVMAP_BLENDING_ADD";break}return e}function ux(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dx(n,e,t,i){const o=n.getContext(),r=t.defines;let s=t.vertexShader,a=t.fragmentShader;const c=sx(t),l=ax(t),u=cx(t),d=lx(t),h=ux(t),p=J_(t),g=Q_(r),_=o.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),f.length>0&&(f+=`
`)):(m=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),f=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),s=zc(s),s=Yu(s,t),s=$u(s,t),a=zc(a),a=Yu(a,t),a=$u(a,t),s=Ku(s),a=Ku(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=E+m+s,v=E+f+a,R=Wu(o,o.VERTEX_SHADER,b),w=Wu(o,o.FRAGMENT_SHADER,v);o.attachShader(_,R),o.attachShader(_,w),t.index0AttributeName!==void 0?o.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function A(L){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(_)||"",H=o.getShaderInfoLog(R)||"",q=o.getShaderInfoLog(w)||"",Z=z.trim(),X=H.trim(),ce=q.trim();let W=!0,F=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,R,w);else{const oe=Xu(o,R,"vertex"),_e=Xu(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+oe+`
`+_e)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ce==="")&&(F=!1);F&&(L.diagnostics={runnable:W,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:ce,prefix:f}})}o.deleteShader(R),o.deleteShader(w),I=new Es(o,_),y=ex(o,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(_,q_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let hx=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new px(e),t.set(e,i)),i}}class px{constructor(e){this.id=hx++,this.code=e,this.usedTimes=0}}function mx(n,e,t,i,o,r,s){const a=new rl,c=new fx,l=new Set,u=[],d=o.logarithmicDepthBuffer,h=o.vertexTextures;let p=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,z,H){const q=z.fog,Z=H.geometry,X=y.isMeshStandardMaterial?z.environment:null,ce=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),W=ce&&ce.mapping===Vs?ce.image.height:null,F=g[y.type];y.precision!==null&&(p=o.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=oe!==void 0?oe.length:0;let qe=0;Z.morphAttributes.position!==void 0&&(qe=1),Z.morphAttributes.normal!==void 0&&(qe=2),Z.morphAttributes.color!==void 0&&(qe=3);let pt,At,dt,K;if(F){const xt=ni[F];pt=xt.vertexShader,At=xt.fragmentShader}else pt=y.vertexShader,At=y.fragmentShader,c.update(y),dt=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const te=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),ke=H.isInstancedMesh===!0,Ue=H.isBatchedMesh===!0,ot=!!y.map,Qt=!!y.matcap,C=!!ce,bt=!!y.aoMap,$e=!!y.lightMap,Be=!!y.bumpMap,Re=!!y.normalMap,Rt=!!y.displacementMap,Ce=!!y.emissiveMap,Y=!!y.metalnessMap,re=!!y.roughnessMap,Q=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,k=y.iridescence>0,J=y.sheen>0,se=y.transmission>0,$=Q&&!!y.anisotropyMap,Oe=T&&!!y.clearcoatMap,pe=T&&!!y.clearcoatNormalMap,Ie=T&&!!y.clearcoatRoughnessMap,Ne=k&&!!y.iridescenceMap,de=k&&!!y.iridescenceThicknessMap,Ee=J&&!!y.sheenColorMap,Ve=J&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,ye=!!y.specularColorMap,je=!!y.specularIntensityMap,U=se&&!!y.transmissionMap,he=se&&!!y.thicknessMap,xe=!!y.gradientMap,Ae=!!y.alphaMap,le=y.alphaTest>0,ne=!!y.alphaHash,Le=!!y.extensions;let Ze=Vi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ze=n.toneMapping);const Ct={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:At,defines:y.defines,customVertexShaderID:dt,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&H._colorsTexture!==null,instancing:ke,instancingColor:ke&&H.instanceColor!==null,instancingMorph:ke&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:tr,alphaToCoverage:!!y.alphaToCoverage,map:ot,matcap:Qt,envMap:C,envMapMode:C&&ce.mapping,envMapCubeUVHeight:W,aoMap:bt,lightMap:$e,bumpMap:Be,normalMap:Re,displacementMap:h&&Rt,emissiveMap:Ce,normalMapObjectSpace:Re&&y.normalMapType===Yf,normalMapTangentSpace:Re&&y.normalMapType===Kd,metalnessMap:Y,roughnessMap:re,anisotropy:Q,anisotropyMap:$,clearcoat:T,clearcoatMap:Oe,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:k,iridescenceMap:Ne,iridescenceThicknessMap:de,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:Fe,specularColorMap:ye,specularIntensityMap:je,transmission:se,transmissionMap:U,thicknessMap:he,gradientMap:xe,opaque:y.transparent===!1&&y.blending===$o&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:le,alphaHash:ne,combine:y.combine,mapUv:ot&&_(y.map.channel),aoMapUv:bt&&_(y.aoMap.channel),lightMapUv:$e&&_(y.lightMap.channel),bumpMapUv:Be&&_(y.bumpMap.channel),normalMapUv:Re&&_(y.normalMap.channel),displacementMapUv:Rt&&_(y.displacementMap.channel),emissiveMapUv:Ce&&_(y.emissiveMap.channel),metalnessMapUv:Y&&_(y.metalnessMap.channel),roughnessMapUv:re&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:Oe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(y.sheenRoughnessMap.channel),specularMapUv:Fe&&_(y.specularMap.channel),specularColorMapUv:ye&&_(y.specularColorMap.channel),specularIntensityMapUv:je&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:he&&_(y.thicknessMap.channel),alphaMapUv:Ae&&_(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Re||Q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(ot||Ae),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ot&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function f(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(E(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function E(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=g[y.type];let L;if(M){const z=ni[M];L=O0.clone(z.uniforms)}else L=y.uniforms;return L}function R(y,M){let L;for(let z=0,H=u.length;z<H;z++){const q=u[z];if(q.cacheKey===M){L=q,++L.usedTimes;break}}return L===void 0&&(L=new dx(n,M,y,r),u.push(L)),L}function w(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:I}}function gx(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function _x(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ju(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ju(){const n=[];let e=0;const t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(d,h,p,g,_,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function a(d,h,p,g,_,m){const f=s(d,h,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?o.push(f):t.push(f)}function c(d,h,p,g,_,m){const f=s(d,h,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?o.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||_x),i.length>1&&i.sort(h||ju),o.length>1&&o.sort(h||ju)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:c,finish:u,sort:l}}function xx(){let n=new WeakMap;function e(i,o){const r=n.get(i);let s;return r===void 0?(s=new Ju,n.set(i,[s])):o>=r.length?(s=new Ju,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function vx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new tt};break;case"SpotLight":t={position:new D,direction:new D,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Mx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yx=0;function Sx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ex(n){const e=new vx,t=Mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const o=new D,r=new Bt,s=new Bt;function a(l){let u=0,d=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,E=0,b=0,v=0,R=0,w=0,A=0;l.sort(Sx);for(let y=0,M=l.length;y<M;y++){const L=l[y],z=L.color,H=L.intensity,q=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*H,d+=z.g*H,h+=z.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],H);A++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ce=L.shadow,W=t.get(L);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=X,p++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const ce=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,ce.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=ce.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Z,v++}_++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=X,m++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const ce=L.shadow,W=t.get(L);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,W.shadowCameraNear=ce.camera.near,W.shadowCameraFar=ce.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=X,g++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=A,i.version=yx++)}function c(l,u){let d=0,h=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){const b=l[f];if(b.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(b.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Qu(n){const e=new Ex(n),t=[],i=[];function o(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:s}}function bx(n){let e=new WeakMap;function t(o,r=0){const s=e.get(o);let a;return s===void 0?(a=new Qu(n),e.set(o,[a])):r>=s.length?(a=new Qu(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ax(n,e,t){let i=new al;const o=new it,r=new it,s=new Vt,a=new K0({depthPacking:Xf}),c=new Z0,l={},u=t.maxTextureSize,d={[$i]:wn,[wn]:$i,[dn]:dn},h=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Od;let f=this.type;this.render=function(w,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Gi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=f!==xi&&this.type===xi,q=f===xi&&this.type!==xi;for(let Z=0,X=w.length;Z<X;Z++){const ce=w[Z],W=ce.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const F=W.getFrameExtents();if(o.multiply(F),r.copy(W.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/F.x),o.x=r.x*F.x,W.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/F.y),o.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||H===!0||q===!0){const _e=this.type!==xi?{minFilter:$n,magFilter:$n}:{};W.map!==null&&W.map.dispose(),W.map=new vo(o.x,o.y,_e),W.map.texture.name=ce.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const oe=W.getViewportCount();for(let _e=0;_e<oe;_e++){const qe=W.getViewport(_e);s.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),z.viewport(s),W.updateMatrices(ce,_e),i=W.getFrustum(),v(A,I,W.camera,ce,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&E(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,L)};function E(w,A){const I=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vo(o.x,o.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,I,h,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,I,p,_,null)}function b(w,A,I,y){let M=null;const L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=M.uuid,H=A.uuid;let q=l[z];q===void 0&&(q={},l[z]=q);let Z=q[H];Z===void 0&&(Z=M.clone(),q[H]=Z,A.addEventListener("dispose",R)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,y===xi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=I}return M}function v(w,A,I,y,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const H=e.update(w),q=w.material;if(Array.isArray(q)){const Z=H.groups;for(let X=0,ce=Z.length;X<ce;X++){const W=Z[X],F=q[W.materialIndex];if(F&&F.visible){const oe=b(w,F,y,M);w.onBeforeShadow(n,w,A,I,H,oe,W),n.renderBufferDirect(I,null,H,oe,w,W),w.onAfterShadow(n,w,A,I,H,oe,W)}}}else if(q.visible){const Z=b(w,q,y,M);w.onBeforeShadow(n,w,A,I,H,Z,null),n.renderBufferDirect(I,null,H,Z,w,null),w.onAfterShadow(n,w,A,I,H,Z,null)}}const z=w.children;for(let H=0,q=z.length;H<q;H++)v(z[H],A,I,y,M)}function R(w){w.target.removeEventListener("dispose",R);for(const I in l){const y=l[I],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Rx={[Ja]:Qa,[ec]:ic,[tc]:oc,[Jo]:nc,[Qa]:Ja,[ic]:ec,[oc]:tc,[nc]:Jo};function Cx(n,e){function t(){let U=!1;const he=new Vt;let xe=null;const Ae=new Vt(0,0,0,0);return{setMask:function(le){xe!==le&&!U&&(n.colorMask(le,le,le,le),xe=le)},setLocked:function(le){U=le},setClear:function(le,ne,Le,Ze,Ct){Ct===!0&&(le*=Ze,ne*=Ze,Le*=Ze),he.set(le,ne,Le,Ze),Ae.equals(he)===!1&&(n.clearColor(le,ne,Le,Ze),Ae.copy(he))},reset:function(){U=!1,xe=null,Ae.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,xe=null,Ae=null,le=null;return{setReversed:function(ne){if(he!==ne){const Le=e.get("EXT_clip_control");ne?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=ne;const Ze=le;le=null,this.setClear(Ze)}},getReversed:function(){return he},setTest:function(ne){ne?te(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ne){xe!==ne&&!U&&(n.depthMask(ne),xe=ne)},setFunc:function(ne){if(he&&(ne=Rx[ne]),Ae!==ne){switch(ne){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case tc:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ne}},setLocked:function(ne){U=ne},setClear:function(ne){le!==ne&&(he&&(ne=1-ne),n.clearDepth(ne),le=ne)},reset:function(){U=!1,xe=null,Ae=null,le=null,he=!1}}}function o(){let U=!1,he=null,xe=null,Ae=null,le=null,ne=null,Le=null,Ze=null,Ct=null;return{setTest:function(xt){U||(xt?te(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(xt){he!==xt&&!U&&(n.stencilMask(xt),he=xt)},setFunc:function(xt,hi,ei){(xe!==xt||Ae!==hi||le!==ei)&&(n.stencilFunc(xt,hi,ei),xe=xt,Ae=hi,le=ei)},setOp:function(xt,hi,ei){(ne!==xt||Le!==hi||Ze!==ei)&&(n.stencilOp(xt,hi,ei),ne=xt,Le=hi,Ze=ei)},setLocked:function(xt){U=xt},setClear:function(xt){Ct!==xt&&(n.clearStencil(xt),Ct=xt)},reset:function(){U=!1,he=null,xe=null,Ae=null,le=null,ne=null,Le=null,Ze=null,Ct=null}}}const r=new t,s=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,v=null,R=null,w=null,A=new tt(0,0,0),I=0,y=!1,M=null,L=null,z=null,H=null,q=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ce=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ce>=1):W.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ce>=2);let F=null,oe={};const _e=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),pt=new Vt().fromArray(_e),At=new Vt().fromArray(qe);function dt(U,he,xe,Ae){const le=new Uint8Array(4),ne=n.createTexture();n.bindTexture(U,ne),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<xe;Le++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(he+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ne}const K={};K[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),te(n.DEPTH_TEST),s.setFunc(Jo),Be(!1),Re(Zl),te(n.CULL_FACE),bt(Gi);function te(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function we(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function ke(U,he){return d[U]!==he?(n.bindFramebuffer(U,he),d[U]=he,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ue(U,he){let xe=p,Ae=!1;if(U){xe=h.get(he),xe===void 0&&(xe=[],h.set(he,xe));const le=U.textures;if(xe.length!==le.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Le=le.length;ne<Le;ne++)xe[ne]=n.COLOR_ATTACHMENT0+ne;xe.length=le.length,Ae=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(xe)}function ot(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Qt={[fo]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[vf]:n.FUNC_REVERSE_SUBTRACT};Qt[Mf]=n.MIN,Qt[yf]=n.MAX;const C={[Sf]:n.ZERO,[Ef]:n.ONE,[bf]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[Rf]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[wf]:n.ONE_MINUS_SRC_COLOR,[ja]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Df]:n.ONE_MINUS_CONSTANT_COLOR,[If]:n.CONSTANT_ALPHA,[Uf]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(U,he,xe,Ae,le,ne,Le,Ze,Ct,xt){if(U===Gi){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),U!==_f){if(U!==m||xt!==y){if((f!==fo||v!==fo)&&(n.blendEquation(n.FUNC_ADD),f=fo,v=fo),xt)switch(U){case $o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jl:n.blendFunc(n.ONE,n.ONE);break;case Jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ql:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,R=null,w=null,A.set(0,0,0),I=0,m=U,y=xt}return}le=le||he,ne=ne||xe,Le=Le||Ae,(he!==f||le!==v)&&(n.blendEquationSeparate(Qt[he],Qt[le]),f=he,v=le),(xe!==E||Ae!==b||ne!==R||Le!==w)&&(n.blendFuncSeparate(C[xe],C[Ae],C[ne],C[Le]),E=xe,b=Ae,R=ne,w=Le),(Ze.equals(A)===!1||Ct!==I)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Ct),A.copy(Ze),I=Ct),m=U,y=!1}function $e(U,he){U.side===dn?we(n.CULL_FACE):te(n.CULL_FACE);let xe=U.side===wn;he&&(xe=!xe),Be(xe),U.blending===$o&&U.transparent===!1?bt(Gi):bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ae=U.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Re(U){U!==mf?(te(n.CULL_FACE),U!==L&&(U===Zl?n.cullFace(n.BACK):U===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),L=U}function Rt(U){U!==z&&(X&&n.lineWidth(U),z=U)}function Ce(U,he,xe){U?(te(n.POLYGON_OFFSET_FILL),(H!==he||q!==xe)&&(n.polygonOffset(he,xe),H=he,q=xe)):we(n.POLYGON_OFFSET_FILL)}function Y(U){U?te(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function re(U){U===void 0&&(U=n.TEXTURE0+Z-1),F!==U&&(n.activeTexture(U),F=U)}function Q(U,he,xe){xe===void 0&&(F===null?xe=n.TEXTURE0+Z-1:xe=F);let Ae=oe[xe];Ae===void 0&&(Ae={type:void 0,texture:void 0},oe[xe]=Ae),(Ae.type!==U||Ae.texture!==he)&&(F!==xe&&(n.activeTexture(xe),F=xe),n.bindTexture(U,he||K[U]),Ae.type=U,Ae.texture=he)}function T(){const U=oe[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){pt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function Ve(U){At.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function Fe(U,he){let xe=l.get(he);xe===void 0&&(xe=new WeakMap,l.set(he,xe));let Ae=xe.get(U);Ae===void 0&&(Ae=n.getUniformBlockIndex(he,U.name),xe.set(U,Ae))}function ye(U,he){const Ae=l.get(he).get(U);c.get(he)!==Ae&&(n.uniformBlockBinding(he,Ae,U.__bindingPointIndex),c.set(he,Ae))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,oe={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,v=null,R=null,w=null,A=new tt(0,0,0),I=0,y=!1,M=null,L=null,z=null,H=null,q=null,pt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:te,disable:we,bindFramebuffer:ke,drawBuffers:Ue,useProgram:ot,setBlending:bt,setMaterial:$e,setFlipSided:Be,setCullFace:Re,setLineWidth:Rt,setPolygonOffset:Ce,setScissorTest:Y,activeTexture:re,bindTexture:Q,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Ne,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:ye,texStorage2D:pe,texStorage3D:Ie,texSubImage2D:J,texSubImage3D:se,compressedTexSubImage2D:$,compressedTexSubImage3D:Oe,scissor:Ee,viewport:Ve,reset:je}}function Px(n,e,t,i,o,r,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Ds("canvas")}function _(T,x,k){let J=1;const se=Q(T);if((se.width>k||se.height>k)&&(J=k/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(J*se.width),Oe=Math.floor(J*se.height);d===void 0&&(d=g($,Oe));const pe=x?g($,Oe):d;return pe.width=$,pe.height=Oe,pe.getContext("2d").drawImage(T,0,0,$,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+$+"x"+Oe+")."),pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,k,J,se=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),x===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Oe=se?Ps:gt.getTransfer(J);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Oe===yt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,x){let k;return T?x===null||x===xo||x===Dr?k=n.DEPTH24_STENCIL8:x===yi?k=n.DEPTH32F_STENCIL8:x===Lr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xo||x===Dr?k=n.DEPTH_COMPONENT24:x===yi?k=n.DEPTH_COMPONENT32F:x===Lr&&(k=n.DEPTH_COMPONENT16),k}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$n&&T.minFilter!==oi?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&u.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function I(T){const x=i.get(T);if(x.__webglInit===void 0)return;const k=T.source,J=h.get(k);if(J){const se=J[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(T),Object.keys(J).length===0&&h.delete(k)}i.remove(T)}function y(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const k=T.source,J=h.get(k);delete J[x.__cacheKey],s.memory.textures--}function M(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let se=0;se<x.__webglFramebuffer[J].length;se++)n.deleteFramebuffer(x.__webglFramebuffer[J][se]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=T.textures;for(let J=0,se=k.length;J<se;J++){const $=i.get(k[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(k[J])}i.remove(T)}let L=0;function z(){L=0}function H(){const T=L;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),L+=1,T}function q(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){const k=i.get(T);if(T.isVideoTexture&&Y(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function X(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function ce(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function W(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){te(k,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const F={[ac]:n.REPEAT,[go]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},oe={[$n]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[_o]:n.LINEAR_MIPMAP_LINEAR},_e={[$f]:n.NEVER,[e0]:n.ALWAYS,[Kf]:n.LESS,[Zd]:n.LEQUAL,[Zf]:n.EQUAL,[Qf]:n.GEQUAL,[jf]:n.GREATER,[Jf]:n.NOTEQUAL};function qe(T,x){if(x.type===yi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===oi||x.magFilter===ra||x.magFilter===Xr||x.magFilter===_o||x.minFilter===oi||x.minFilter===ra||x.minFilter===Xr||x.minFilter===_o)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,F[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$n||x.minFilter!==Xr&&x.minFilter!==_o||x.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function pt(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const J=x.source;let se=h.get(J);se===void 0&&(se={},h.set(J,se));const $=q(x);if($!==T.__cacheKey){se[$]===void 0&&(se[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),se[$].usedTimes++;const Oe=se[T.__cacheKey];Oe!==void 0&&(se[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(x)),T.__cacheKey=$,T.__webglTexture=se[$].texture}return k}function At(T,x,k){return Math.floor(Math.floor(T/k)/x)}function dt(T,x,k,J){const $=T.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,J,x.data);else{$.sort((de,Ee)=>de.start-Ee.start);let Oe=0;for(let de=1;de<$.length;de++){const Ee=$[Oe],Ve=$[de],Fe=Ee.start+Ee.count,ye=At(Ve.start,x.width,4),je=At(Ee.start,x.width,4);Ve.start<=Fe+1&&ye===je&&At(Ve.start+Ve.count-1,x.width,4)===ye?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++Oe,$[Oe]=Ve)}$.length=Oe+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let de=0,Ee=$.length;de<Ee;de++){const Ve=$[de],Fe=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),je=Fe%x.width,U=Math.floor(Fe/x.width),he=ye,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,je,U,he,xe,k,J,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function K(T,x,k){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);const se=pt(T,x),$=x.source;t.bindTexture(J,T.__webglTexture,n.TEXTURE0+k);const Oe=i.get($);if($.version!==Oe.__version||se===!0){t.activeTexture(n.TEXTURE0+k);const pe=gt.getPrimaries(gt.workingColorSpace),Ie=x.colorSpace===Bi?null:gt.getPrimaries(x.colorSpace),Ne=x.colorSpace===Bi||pe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let de=_(x.image,!1,o.maxTextureSize);de=re(x,de);const Ee=r.convert(x.format,x.colorSpace),Ve=r.convert(x.type);let Fe=b(x.internalFormat,Ee,Ve,x.colorSpace,x.isVideoTexture);qe(J,x);let ye;const je=x.mipmaps,U=x.isVideoTexture!==!0,he=Oe.__version===void 0||se===!0,xe=$.dataReady,Ae=R(x,de);if(x.isDepthTexture)Fe=v(x.format===Ur,x.type),he&&(U?t.texStorage2D(n.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Ve,null));else if(x.isDataTexture)if(je.length>0){U&&he&&t.texStorage2D(n.TEXTURE_2D,Ae,Fe,je[0].width,je[0].height);for(let le=0,ne=je.length;le<ne;le++)ye=je[le],U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,Ee,Ve,ye.data);x.generateMipmaps=!1}else U?(he&&t.texStorage2D(n.TEXTURE_2D,Ae,Fe,de.width,de.height),xe&&dt(x,de,Ee,Ve)):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Ve,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Fe,je[0].width,je[0].height,de.depth);for(let le=0,ne=je.length;le<ne;le++)if(ye=je[le],x.format!==Xn)if(Ee!==null)if(U){if(xe)if(x.layerUpdates.size>0){const Le=Cu(ye.width,ye.height,x.format,x.type);for(const Ze of x.layerUpdates){const Ct=ye.data.subarray(Ze*Le/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Le/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ze,ye.width,ye.height,1,Ee,Ct)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,de.depth,Ee,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Fe,ye.width,ye.height,de.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,de.depth,Ee,Ve,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Fe,ye.width,ye.height,de.depth,0,Ee,Ve,ye.data)}else{U&&he&&t.texStorage2D(n.TEXTURE_2D,Ae,Fe,je[0].width,je[0].height);for(let le=0,ne=je.length;le<ne;le++)ye=je[le],x.format!==Xn?Ee!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Fe,ye.width,ye.height,0,Ee,Ve,ye.data)}else if(x.isDataArrayTexture)if(U){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Fe,de.width,de.height,de.depth),xe)if(x.layerUpdates.size>0){const le=Cu(de.width,de.height,x.format,x.type);for(const ne of x.layerUpdates){const Le=de.data.subarray(ne*le/de.data.BYTES_PER_ELEMENT,(ne+1)*le/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,de.width,de.height,1,Ee,Ve,Le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Ve,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,Ee,Ve,de.data);else if(x.isData3DTexture)U?(he&&t.texStorage3D(n.TEXTURE_3D,Ae,Fe,de.width,de.height,de.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Ve,de.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,Ee,Ve,de.data);else if(x.isFramebufferTexture){if(he)if(U)t.texStorage2D(n.TEXTURE_2D,Ae,Fe,de.width,de.height);else{let le=de.width,ne=de.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(n.TEXTURE_2D,Le,Fe,le,ne,0,Ee,Ve,null),le>>=1,ne>>=1}}else if(je.length>0){if(U&&he){const le=Q(je[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Fe,le.width,le.height)}for(let le=0,ne=je.length;le<ne;le++)ye=je[le],U?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee,Ve,ye):t.texImage2D(n.TEXTURE_2D,le,Fe,Ee,Ve,ye);x.generateMipmaps=!1}else if(U){if(he){const le=Q(de);t.texStorage2D(n.TEXTURE_2D,Ae,Fe,le.width,le.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,de)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Ee,Ve,de);m(x)&&f(J),Oe.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function te(T,x,k){if(x.image.length!==6)return;const J=pt(T,x),se=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const $=i.get(se);if(se.version!==$.__version||J===!0){t.activeTexture(n.TEXTURE0+k);const Oe=gt.getPrimaries(gt.workingColorSpace),pe=x.colorSpace===Bi?null:gt.getPrimaries(x.colorSpace),Ie=x.colorSpace===Bi||Oe===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ne=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,Ee=[];for(let ne=0;ne<6;ne++)!Ne&&!de?Ee[ne]=_(x.image[ne],!0,o.maxCubemapSize):Ee[ne]=de?x.image[ne].image:x.image[ne],Ee[ne]=re(x,Ee[ne]);const Ve=Ee[0],Fe=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),je=b(x.internalFormat,Fe,ye,x.colorSpace),U=x.isVideoTexture!==!0,he=$.__version===void 0||J===!0,xe=se.dataReady;let Ae=R(x,Ve);qe(n.TEXTURE_CUBE_MAP,x);let le;if(Ne){U&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,Ve.width,Ve.height);for(let ne=0;ne<6;ne++){le=Ee[ne].mipmaps;for(let Le=0;Le<le.length;Le++){const Ze=le[Le];x.format!==Xn?Fe!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ze.width,Ze.height,Fe,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,je,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ze.width,Ze.height,Fe,ye,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,je,Ze.width,Ze.height,0,Fe,ye,Ze.data)}}}else{if(le=x.mipmaps,U&&he){le.length>0&&Ae++;const ne=Q(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(de){U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee[ne].width,Ee[ne].height,Fe,ye,Ee[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Ee[ne].width,Ee[ne].height,0,Fe,ye,Ee[ne].data);for(let Le=0;Le<le.length;Le++){const Ct=le[Le].image[ne].image;U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Ct.width,Ct.height,Fe,ye,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,je,Ct.width,Ct.height,0,Fe,ye,Ct.data)}}else{U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,ye,Ee[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Fe,ye,Ee[ne]);for(let Le=0;Le<le.length;Le++){const Ze=le[Le];U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Fe,ye,Ze.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,je,Fe,ye,Ze.image[ne])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),$.__version=se.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function we(T,x,k,J,se,$){const Oe=r.convert(k.format,k.colorSpace),pe=r.convert(k.type),Ie=b(k.internalFormat,Oe,pe,k.colorSpace),Ne=i.get(x),de=i.get(k);if(de.__renderTarget=x,!Ne.__hasExternalTextures){const Ee=Math.max(1,x.width>>$),Ve=Math.max(1,x.height>>$);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,$,Ie,Ee,Ve,x.depth,0,Oe,pe,null):t.texImage2D(se,$,Ie,Ee,Ve,0,Oe,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,se,de.__webglTexture,0,Rt(x)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,se,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const J=x.depthTexture,se=J&&J.isDepthTexture?J.type:null,$=v(x.stencilBuffer,se),Oe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Rt(x);Ce(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,$,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,T)}else{const J=x.textures;for(let se=0;se<J.length;se++){const $=J[se],Oe=r.convert($.format,$.colorSpace),pe=r.convert($.type),Ie=b($.internalFormat,Oe,pe,$.colorSpace),Ne=Rt(x);k&&Ce(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ie,x.width,x.height):Ce(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,Ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const se=J.__webglTexture,$=Rt(x);if(x.depthTexture.format===Ir)Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(x.depthTexture.format===Ur)Ce(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ot(T){const x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=J}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const J=T.texture.mipmaps;J&&J.length>0?Ue(x.__webglFramebuffer[0],T):Ue(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),ke(x.__webglDepthbuffer[J],T,!1);else{const se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,$)}}else{const J=T.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ke(x.__webglDepthbuffer,T,!1);else{const se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(T,x,k){const J=i.get(T);x!==void 0&&we(J.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ot(T)}function C(T){const x=T.texture,k=i.get(T),J=i.get(x);T.addEventListener("dispose",A);const se=T.textures,$=T.isWebGLCubeRenderTarget===!0,Oe=se.length>1;if(Oe||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,s.memory.textures++),$){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)k.__webglFramebuffer[pe][Ie]=n.createFramebuffer()}else k.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)k.__webglFramebuffer[pe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let pe=0,Ie=se.length;pe<Ie;pe++){const Ne=i.get(se[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Ce(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){const Ie=se[pe];k.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);const Ne=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),Ee=b(Ie.internalFormat,Ne,de,Ie.colorSpace,T.isXRRenderTarget===!0),Ve=Rt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),qe(n.TEXTURE_CUBE_MAP,x);for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)we(k.__webglFramebuffer[pe][Ie],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie);else we(k.__webglFramebuffer[pe],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(x)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let pe=0,Ie=se.length;pe<Ie;pe++){const Ne=se[pe],de=i.get(Ne);let Ee=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),qe(Ee,Ne),we(k.__webglFramebuffer,T,Ne,n.COLOR_ATTACHMENT0+pe,Ee,0),m(Ne)&&f(Ee)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),qe(pe,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)we(k.__webglFramebuffer[Ie],T,x,n.COLOR_ATTACHMENT0,pe,Ie);else we(k.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,pe,0);m(x)&&f(pe),t.unbindTexture()}T.depthBuffer&&ot(T)}function bt(T){const x=T.textures;for(let k=0,J=x.length;k<J;k++){const se=x[k];if(m(se)){const $=E(T),Oe=i.get(se).__webglTexture;t.bindTexture($,Oe),f($),t.unbindTexture()}}}const $e=[],Be=[];function Re(T){if(T.samples>0){if(Ce(T)===!1){const x=T.textures,k=T.width,J=T.height;let se=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(T),pe=x.length>1;if(pe)for(let Ne=0;Ne<x.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ie=T.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<x.length;Ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=i.get(x[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,se,n.NEAREST),c===!0&&($e.length=0,Be.length=0,$e.push(n.COLOR_ATTACHMENT0+Ne),T.depthBuffer&&T.resolveDepthBuffer===!1&&($e.push($),Be.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<x.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=i.get(x[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Rt(T){return Math.min(o.maxSamples,T.samples)}function Ce(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Y(T){const x=s.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function re(T,x){const k=T.colorSpace,J=T.format,se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==tr&&k!==Bi&&(gt.getTransfer(k)===yt?(J!==Xn||se!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ce,this.setTextureCube=W,this.rebindTextures=Qt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ce}function Lx(n,e){function t(i,o=Bi){let r;const s=gt.getTransfer(o);if(i===ci)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hd)return n.BYTE;if(i===Gd)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===xo)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===qd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===Xn)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===Yd)return n.RED;if(i===el)return n.RED_INTEGER;if(i===$d)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===vs||i===Ms||i===ys||i===Ss)if(s===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===uc||i===dc||i===hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fc||i===pc)return s===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===_c||i===xc||i===vc||i===Mc||i===yc||i===Sc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return s===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Lc||i===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pc)return s===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Uc||i===Nc||i===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ki({vertexShader:Dx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nx extends or{constructor(e,t){super();const i=this;let o=null,r=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Ux,f={},E=t.getContextAttributes();let b=null,v=null;const R=[],w=[],A=new it;let I=null;const y=new On;y.viewport=new Vt;const M=new On;M.viewport=new Vt;const L=[y,M],z=new tp;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=R[K];return te===void 0&&(te=new Ta,R[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=R[K];return te===void 0&&(te=new Ta,R[K]=te),te.getGripSpace()},this.getHand=function(K){let te=R[K];return te===void 0&&(te=new Ta,R[K]=te),te.getHandSpace()};function Z(K){const te=w.indexOf(K.inputSource);if(te===-1)return;const we=R[te];we!==void 0&&(we.update(K.inputSource,K.frame,l||s),we.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",ce);for(let K=0;K<R.length;K++){const te=w[K];te!==null&&(w[K]=null,R[K].disconnect(te))}H=null,q=null,m.reset();for(const K in f)delete f[K];e.setRenderTarget(b),p=null,h=null,d=null,o=null,v=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(b=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",X),o.addEventListener("inputsourceschange",ce),E.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,Ue=null;E.depth&&(Ue=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=E.stencil?Ur:Ir,ke=E.stencil?Dr:xo);const ot={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ot),o.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new vo(h.textureWidth,h.textureHeight,{format:Xn,type:ci,depthTexture:new rh(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const we={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(o,t,we),o.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new vo(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await o.requestReferenceSpace(a),dt.setContext(o),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(K){for(let te=0;te<K.removed.length;te++){const we=K.removed[te],ke=w.indexOf(we);ke>=0&&(w[ke]=null,R[ke].disconnect(we))}for(let te=0;te<K.added.length;te++){const we=K.added[te];let ke=w.indexOf(we);if(ke===-1){for(let ot=0;ot<R.length;ot++)if(ot>=w.length){w.push(we),ke=ot;break}else if(w[ot]===null){w[ot]=we,ke=ot;break}if(ke===-1)break}const Ue=R[ke];Ue&&Ue.connect(we)}}const W=new D,F=new D;function oe(K,te,we){W.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(we.matrixWorld);const ke=W.distanceTo(F),Ue=te.projectionMatrix.elements,ot=we.projectionMatrix.elements,Qt=Ue[14]/(Ue[10]-1),C=Ue[14]/(Ue[10]+1),bt=(Ue[9]+1)/Ue[5],$e=(Ue[9]-1)/Ue[5],Be=(Ue[8]-1)/Ue[0],Re=(ot[8]+1)/ot[0],Rt=Qt*Be,Ce=Qt*Re,Y=ke/(-Be+Re),re=Y*-Be;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(re),K.translateZ(Y),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ue[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Q=Qt+Y,T=C+Y,x=Rt-re,k=Ce+(ke-re),J=bt*C/T*Q,se=$e*C/T*Q;K.projectionMatrix.makePerspective(x,k,J,se,Q,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _e(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let te=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(we=m.depthFar)),z.near=M.near=y.near=te,z.far=M.far=y.far=we,(H!==z.near||q!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,q=z.far),z.layers.mask=K.layers.mask|6,y.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const ke=K.parent,Ue=z.cameras;_e(z,ke);for(let ot=0;ot<Ue.length;ot++)_e(Ue[ot],ke);Ue.length===2?oe(z,y,M):z.projectionMatrix.copy(y.projectionMatrix),qe(K,z,ke)};function qe(K,te,we){we===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return f[K]};let pt=null;function At(K,te){if(u=te.getViewerPose(l||s),g=te,u!==null){const we=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ke=!1;we.length!==z.cameras.length&&(z.cameras.length=0,ke=!0);for(let C=0;C<we.length;C++){const bt=we[C];let $e=null;if(p!==null)$e=p.getViewport(bt);else{const Re=d.getViewSubImage(h,bt);$e=Re.viewport,C===0&&(e.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(v))}let Be=L[C];Be===void 0&&(Be=new On,Be.layers.enable(C),Be.viewport=new Vt,L[C]=Be),Be.matrix.fromArray(bt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(bt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set($e.x,$e.y,$e.width,$e.height),C===0&&(z.matrix.copy(Be.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ke===!0&&z.cameras.push(Be)}const Ue=o.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const C=d.getDepthInformation(we[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(Ue&&Ue.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<we.length;C++){const bt=we[C].camera;if(bt){let $e=f[bt];$e||($e=new sh,f[bt]=$e);const Be=d.getCameraImage(bt);$e.sourceTexture=Be}}}}for(let we=0;we<R.length;we++){const ke=w[we],Ue=R[we];ke!==null&&Ue!==void 0&&Ue.update(ke,te,l||s)}pt&&pt(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const dt=new uh;dt.setAnimationLoop(At),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const co=new Dn,Fx=new Bt;function Ox(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,nh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function o(m,f,E,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,E,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===wn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===wn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),b=E.envMap,v=E.envMapRotation;b&&(m.envMap.value=b,co.copy(v),co.x*=-1,co.y*=-1,co.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),m.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(co)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function zx(n,e,t,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;i.uniformBlockBinding(E,v)}function l(E,b){let v=o[E.id];v===void 0&&(g(E),v=u(E),o[E.id]=v,E.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(E,R);const w=e.render.frame;r[E.id]!==w&&(h(E),r[E.id]=w)}function u(E){const b=d();E.__bindingPointIndex=b;const v=n.createBuffer(),R=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let E=0;E<a;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){const b=o[E.id],v=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=v.length;w<A;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=I.length;y<M;y++){const L=I[y];if(p(L,w,y,R)===!0){const z=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let Z=0;Z<H.length;Z++){const X=H[Z],ce=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,z+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,b,v,R){const w=E.value,A=b+"_"+v;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const I=R[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(E){const b=E.uniforms;let v=0;const R=16;for(let A=0,I=b.length;A<I;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,L=y.length;M<L;M++){const z=y[M],H=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Z=H.length;q<Z;q++){const X=H[q],ce=_(X),W=v%R,F=W%ce.boundary,oe=W+F;v+=F,oe!==0&&R-oe<ce.storage&&(v+=R-oe),z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=ce.storage}}}const w=v%R;return w>0&&(v+=R-w),E.__size=v,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function f(){for(const E in o)n.deleteBuffer(o[E]);s=[],o={},r={}}return{bind:c,update:l,dispose:f}}class Bx{constructor(e={}){const{canvas:t=_0(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=En;let w=0,A=0,I=null,y=-1,M=null;const L=new Vt,z=new Vt;let H=null;const q=new tt(0);let Z=0,X=t.width,ce=t.height,W=1,F=null,oe=null;const _e=new Vt(0,0,X,ce),qe=new Vt(0,0,X,ce);let pt=!1;const At=new al;let dt=!1,K=!1;const te=new Bt,we=new D,ke=new Vt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Qt(){return I===null?W:1}let C=i;function bt(S,O){return t.getContext(S,O)}try{const S={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",le,!1),C===null){const O="webgl2";if(C=bt(O,S),C===null)throw bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $e,Be,Re,Rt,Ce,Y,re,Q,T,x,k,J,se,$,Oe,pe,Ie,Ne,de,Ee,Ve,Fe,ye,je;function U(){$e=new Kg(C),$e.init(),Fe=new Lx(C,$e),Be=new Gg(C,$e,e,Fe),Re=new Cx(C,$e),Be.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),Rt=new Jg(C),Ce=new gx,Y=new Px(C,$e,Re,Ce,Be,Fe,Rt),re=new Wg(v),Q=new $g(v),T=new op(C),ye=new kg(C,T),x=new Zg(C,T,Rt,ye),k=new e_(C,x,T,Rt),de=new Qg(C,Be,Y),pe=new Vg(Ce),J=new mx(v,re,Q,$e,Be,ye,pe),se=new Ox(v,Ce),$=new xx,Oe=new bx($e),Ne=new Bg(v,re,Q,Re,k,p,c),Ie=new Ax(v,k,Be),je=new zx(C,Rt,Be,Re),Ee=new Hg(C,$e,Rt),Ve=new jg(C,$e,Rt),Rt.programs=J.programs,v.capabilities=Be,v.extensions=$e,v.properties=Ce,v.renderLists=$,v.shadowMap=Ie,v.state=Re,v.info=Rt}U();const he=new Nx(v,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=$e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=$e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(X,ce,!1))},this.getSize=function(S){return S.set(X,ce)},this.setSize=function(S,O,G=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ce=O,t.width=Math.floor(S*W),t.height=Math.floor(O*W),G===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(X*W,ce*W).floor()},this.setDrawingBufferSize=function(S,O,G){X=S,ce=O,W=G,t.width=Math.floor(S*G),t.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,O,G,V){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,O,G,V),Re.viewport(L.copy(_e).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(qe)},this.setScissor=function(S,O,G,V){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,O,G,V),Re.scissor(z.copy(qe).multiplyScalar(W).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){Re.setScissorTest(pt=S)},this.setOpaqueSort=function(S){F=S},this.setTransparentSort=function(S){oe=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,G=!0){let V=0;if(S){let B=!1;if(I!==null){const ue=I.texture.format;B=ue===nl||ue===tl||ue===el}if(B){const ue=I.texture.type,Se=ue===ci||ue===xo||ue===Lr||ue===Dr||ue===Jc||ue===Qc,Pe=Ne.getClearColor(),Te=Ne.getClearAlpha(),Ge=Pe.r,We=Pe.g,ze=Pe.b;Se?(g[0]=Ge,g[1]=We,g[2]=ze,g[3]=Te,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ge,_[1]=We,_[2]=ze,_[3]=Te,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}O&&(V|=C.DEPTH_BUFFER_BIT),G&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),$.dispose(),Oe.dispose(),Ce.dispose(),re.dispose(),Q.dispose(),k.dispose(),ye.dispose(),je.dispose(),J.dispose(),he.dispose(),he.removeEventListener("sessionstart",ei),he.removeEventListener("sessionend",Wl),to.stop()};function xe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Rt.autoReset,O=Ie.enabled,G=Ie.autoUpdate,V=Ie.needsUpdate,B=Ie.type;U(),Rt.autoReset=S,Ie.enabled=O,Ie.autoUpdate=G,Ie.needsUpdate=V,Ie.type=B}function le(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ne(S){const O=S.target;O.removeEventListener("dispose",ne),Le(O)}function Le(S){Ze(S),Ce.remove(S)}function Ze(S){const O=Ce.get(S).programs;O!==void 0&&(O.forEach(function(G){J.releaseProgram(G)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,V,B,ue){O===null&&(O=Ue);const Se=B.isMesh&&B.matrixWorld.determinant()<0,Pe=lf(S,O,G,V,B);Re.setMaterial(V,Se);let Te=G.index,Ge=1;if(V.wireframe===!0){if(Te=x.getWireframeAttribute(G),Te===void 0)return;Ge=2}const We=G.drawRange,ze=G.attributes.position;let rt=We.start*Ge,Mt=(We.start+We.count)*Ge;ue!==null&&(rt=Math.max(rt,ue.start*Ge),Mt=Math.min(Mt,(ue.start+ue.count)*Ge)),Te!==null?(rt=Math.max(rt,0),Mt=Math.min(Mt,Te.count)):ze!=null&&(rt=Math.max(rt,0),Mt=Math.min(Mt,ze.count));const Ht=Mt-rt;if(Ht<0||Ht===1/0)return;ye.setup(B,V,Pe,G,Te);let Dt,wt=Ee;if(Te!==null&&(Dt=T.get(Te),wt=Ve,wt.setIndex(Dt)),B.isMesh)V.wireframe===!0?(Re.setLineWidth(V.wireframeLinewidth*Qt()),wt.setMode(C.LINES)):wt.setMode(C.TRIANGLES);else if(B.isLine){let He=V.linewidth;He===void 0&&(He=1),Re.setLineWidth(He*Qt()),B.isLineSegments?wt.setMode(C.LINES):B.isLineLoop?wt.setMode(C.LINE_LOOP):wt.setMode(C.LINE_STRIP)}else B.isPoints?wt.setMode(C.POINTS):B.isSprite&&wt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))wt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const He=B._multiDrawStarts,Ot=B._multiDrawCounts,mt=B._multiDrawCount,Tn=Te?T.get(Te).bytesPerElement:1,wo=Ce.get(V).currentProgram.getUniforms();for(let An=0;An<mt;An++)wo.setValue(C,"_gl_DrawID",An),wt.render(He[An]/Tn,Ot[An])}else if(B.isInstancedMesh)wt.renderInstances(rt,Ht,B.count);else if(G.isInstancedBufferGeometry){const He=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ot=Math.min(G.instanceCount,He);wt.renderInstances(rt,Ht,Ot)}else wt.render(rt,Ht)};function Ct(S,O,G){S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,qr(S,O,G),S.side=$i,S.needsUpdate=!0,qr(S,O,G),S.side=dn):qr(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),f=Oe.get(G),f.init(O),b.push(f),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==G&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const V=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){const Pe=ue[Se];Ct(Pe,G,B),V.add(Pe)}else Ct(ue,G,B),V.add(ue)}),f=b.pop(),V},this.compileAsync=function(S,O,G=null){const V=this.compile(S,O,G);return new Promise(B=>{function ue(){if(V.forEach(function(Se){Ce.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){B(S);return}setTimeout(ue,10)}$e.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let xt=null;function hi(S){xt&&xt(S)}function ei(){to.stop()}function Wl(){to.start()}const to=new uh;to.setAnimationLoop(hi),typeof self<"u"&&to.setContext(self),this.setAnimationLoop=function(S){xt=S,he.setAnimationLoop(S),S===null?to.stop():to.start()},he.addEventListener("sessionstart",ei),he.addEventListener("sessionend",Wl),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),f=Oe.get(S,b.length),f.init(O),b.push(f),te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),At.setFromProjectionMatrix(te,ri,O.reversedDepth),K=this.localClippingEnabled,dt=pe.init(this.clippingPlanes,K),m=$.get(S,E.length),m.init(),E.push(m),he.enabled===!0&&he.isPresenting===!0){const ue=v.xr.getDepthSensingMesh();ue!==null&&ia(ue,O,-1/0,v.sortObjects)}ia(S,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,oe),ot=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ot&&Ne.addToRenderList(m,S),this.info.render.frame++,dt===!0&&pe.beginShadows();const G=f.state.shadowsArray;Ie.render(G,S,O),dt===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ue=O.cameras;if(B.length>0)for(let Se=0,Pe=ue.length;Se<Pe;Se++){const Te=ue[Se];Xl(V,B,S,Te)}ot&&Ne.render(S);for(let Se=0,Pe=ue.length;Se<Pe;Se++){const Te=ue[Se];ql(m,S,Te,Te.viewport)}}else B.length>0&&Xl(V,B,S,O),ot&&Ne.render(S),ql(m,S,O);I!==null&&A===0&&(Y.updateMultisampleRenderTarget(I),Y.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),ye.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],dt===!0&&pe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ia(S,O,G,V){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||At.intersectsSprite(S)){V&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);const Se=k.update(S),Pe=S.material;Pe.visible&&m.push(S,Se,Pe,G,ke.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||At.intersectsObject(S))){const Se=k.update(S),Pe=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ke.copy(Se.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(Pe)){const Te=Se.groups;for(let Ge=0,We=Te.length;Ge<We;Ge++){const ze=Te[Ge],rt=Pe[ze.materialIndex];rt&&rt.visible&&m.push(S,Se,rt,G,ke.z,ze)}}else Pe.visible&&m.push(S,Se,Pe,G,ke.z,null)}}const ue=S.children;for(let Se=0,Pe=ue.length;Se<Pe;Se++)ia(ue[Se],O,G,V)}function ql(S,O,G,V){const B=S.opaque,ue=S.transmissive,Se=S.transparent;f.setupLightsView(G),dt===!0&&pe.setGlobalState(v.clippingPlanes,G),V&&Re.viewport(L.copy(V)),B.length>0&&Wr(B,O,G),ue.length>0&&Wr(ue,O,G),Se.length>0&&Wr(Se,O,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Xl(S,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new vo(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?kr:ci,minFilter:_o,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const ue=f.state.transmissionRenderTarget[V.id],Se=V.viewport||L;ue.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const Pe=v.getRenderTarget(),Te=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),ot&&Ne.render(G);const We=v.toneMapping;v.toneMapping=Vi;const ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),dt===!0&&pe.setGlobalState(v.clippingPlanes,V),Wr(S,G,V),Y.updateMultisampleRenderTarget(ue),Y.updateRenderTargetMipmap(ue),$e.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Mt=0,Ht=O.length;Mt<Ht;Mt++){const Dt=O[Mt],wt=Dt.object,He=Dt.geometry,Ot=Dt.material,mt=Dt.group;if(Ot.side===dn&&wt.layers.test(V.layers)){const Tn=Ot.side;Ot.side=wn,Ot.needsUpdate=!0,Yl(wt,G,V,He,Ot,mt),Ot.side=Tn,Ot.needsUpdate=!0,rt=!0}}rt===!0&&(Y.updateMultisampleRenderTarget(ue),Y.updateRenderTargetMipmap(ue))}v.setRenderTarget(Pe,Te,Ge),v.setClearColor(q,Z),ze!==void 0&&(V.viewport=ze),v.toneMapping=We}function Wr(S,O,G){const V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ue=S.length;B<ue;B++){const Se=S[B],Pe=Se.object,Te=Se.geometry,Ge=Se.group;let We=Se.material;We.allowOverride===!0&&V!==null&&(We=V),Pe.layers.test(G.layers)&&Yl(Pe,O,G,Te,We,Ge)}}function Yl(S,O,G,V,B,ue){S.onBeforeRender(v,O,G,V,B,ue),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(v,O,G,V,S,ue),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=wn,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,S,ue),B.side=$i,B.needsUpdate=!0,v.renderBufferDirect(G,O,V,B,S,ue),B.side=dn):v.renderBufferDirect(G,O,V,B,S,ue),S.onAfterRender(v,O,G,V,B,ue)}function qr(S,O,G){O.isScene!==!0&&(O=Ue);const V=Ce.get(S),B=f.state.lights,ue=f.state.shadowsArray,Se=B.state.version,Pe=J.getParameters(S,B.state,ue,O,G),Te=J.getProgramCacheKey(Pe);let Ge=V.programs;V.environment=S.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(S.isMeshStandardMaterial?Q:re).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",ne),Ge=new Map,V.programs=Ge);let We=Ge.get(Te);if(We!==void 0){if(V.currentProgram===We&&V.lightsStateVersion===Se)return Kl(S,Pe),We}else Pe.uniforms=J.getUniforms(S),S.onBeforeCompile(Pe,v),We=J.acquireProgram(Pe,Te),Ge.set(Te,We),V.uniforms=Pe.uniforms;const ze=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ze.clippingPlanes=pe.uniform),Kl(S,Pe),V.needsLights=df(S),V.lightsStateVersion=Se,V.needsLights&&(ze.ambientLightColor.value=B.state.ambient,ze.lightProbe.value=B.state.probe,ze.directionalLights.value=B.state.directional,ze.directionalLightShadows.value=B.state.directionalShadow,ze.spotLights.value=B.state.spot,ze.spotLightShadows.value=B.state.spotShadow,ze.rectAreaLights.value=B.state.rectArea,ze.ltc_1.value=B.state.rectAreaLTC1,ze.ltc_2.value=B.state.rectAreaLTC2,ze.pointLights.value=B.state.point,ze.pointLightShadows.value=B.state.pointShadow,ze.hemisphereLights.value=B.state.hemi,ze.directionalShadowMap.value=B.state.directionalShadowMap,ze.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ze.spotShadowMap.value=B.state.spotShadowMap,ze.spotLightMatrix.value=B.state.spotLightMatrix,ze.spotLightMap.value=B.state.spotLightMap,ze.pointShadowMap.value=B.state.pointShadowMap,ze.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=We,V.uniformsList=null,We}function $l(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=Es.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Kl(S,O){const G=Ce.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function lf(S,O,G,V,B){O.isScene!==!0&&(O=Ue),Y.resetTextureUnits();const ue=O.fog,Se=V.isMeshStandardMaterial?O.environment:null,Pe=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:tr,Te=(V.isMeshStandardMaterial?Q:re).get(V.envMap||Se),Ge=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!G.morphAttributes.position,rt=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color;let Ht=Vi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ht=v.toneMapping);const Dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,wt=Dt!==void 0?Dt.length:0,He=Ce.get(V),Ot=f.state.lights;if(dt===!0&&(K===!0||S!==M)){const hn=S===M&&V.id===y;pe.setState(V,S,hn)}let mt=!1;V.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ot.state.version||He.outputColorSpace!==Pe||B.isBatchedMesh&&He.batching===!1||!B.isBatchedMesh&&He.batching===!0||B.isBatchedMesh&&He.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&He.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&He.instancing===!1||!B.isInstancedMesh&&He.instancing===!0||B.isSkinnedMesh&&He.skinning===!1||!B.isSkinnedMesh&&He.skinning===!0||B.isInstancedMesh&&He.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&He.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&He.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&He.instancingMorph===!1&&B.morphTexture!==null||He.envMap!==Te||V.fog===!0&&He.fog!==ue||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==We||He.morphTargets!==ze||He.morphNormals!==rt||He.morphColors!==Mt||He.toneMapping!==Ht||He.morphTargetsCount!==wt)&&(mt=!0):(mt=!0,He.__version=V.version);let Tn=He.currentProgram;mt===!0&&(Tn=qr(V,O,B));let wo=!1,An=!1,fr=!1;const zt=Tn.getUniforms(),Un=He.uniforms;if(Re.useProgram(Tn.program)&&(wo=!0,An=!0,fr=!0),V.id!==y&&(y=V.id,An=!0),wo||M!==S){Re.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),zt.setValue(C,"projectionMatrix",S.projectionMatrix),zt.setValue(C,"viewMatrix",S.matrixWorldInverse);const yn=zt.map.cameraPosition;yn!==void 0&&yn.setValue(C,we.setFromMatrixPosition(S.matrixWorld)),Be.logarithmicDepthBuffer&&zt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&zt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,An=!0,fr=!0)}if(B.isSkinnedMesh){zt.setOptional(C,B,"bindMatrix"),zt.setOptional(C,B,"bindMatrixInverse");const hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),zt.setValue(C,"boneTexture",hn.boneTexture,Y))}B.isBatchedMesh&&(zt.setOptional(C,B,"batchingTexture"),zt.setValue(C,"batchingTexture",B._matricesTexture,Y),zt.setOptional(C,B,"batchingIdTexture"),zt.setValue(C,"batchingIdTexture",B._indirectTexture,Y),zt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&zt.setValue(C,"batchingColorTexture",B._colorsTexture,Y));const Nn=G.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&de.update(B,G,Tn),(An||He.receiveShadow!==B.receiveShadow)&&(He.receiveShadow=B.receiveShadow,zt.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Te,Un.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Un.envMapIntensity.value=O.environmentIntensity),An&&(zt.setValue(C,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&uf(Un,fr),ue&&V.fog===!0&&se.refreshFogUniforms(Un,ue),se.refreshMaterialUniforms(Un,V,W,ce,f.state.transmissionRenderTarget[S.id]),Es.upload(C,$l(He),Un,Y)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Es.upload(C,$l(He),Un,Y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&zt.setValue(C,"center",B.center),zt.setValue(C,"modelViewMatrix",B.modelViewMatrix),zt.setValue(C,"normalMatrix",B.normalMatrix),zt.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const hn=V.uniformsGroups;for(let yn=0,oa=hn.length;yn<oa;yn++){const no=hn[yn];je.update(no,Tn),je.bind(no,Tn)}}return Tn}function uf(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function df(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,G){const V=Ce.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ce.get(S.texture).__webglTexture=O,Ce.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const G=Ce.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const hf=C.createFramebuffer();this.setRenderTarget=function(S,O=0,G=0){I=S,w=O,A=G;let V=!0,B=null,ue=!1,Se=!1;if(S){const Te=Ce.get(S);if(Te.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Te.__webglFramebuffer===void 0)Y.setupRenderTarget(S);else if(Te.__hasExternalTextures)Y.rebindTextures(S,Ce.get(S.texture).__webglTexture,Ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const ze=S.depthTexture;if(Te.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(S)}}const Ge=S.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);const We=Ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[O])?B=We[O][G]:B=We[O],ue=!0):S.samples>0&&Y.useMultisampledRTT(S)===!1?B=Ce.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[G]:B=We,L.copy(S.viewport),z.copy(S.scissor),H=S.scissorTest}else L.copy(_e).multiplyScalar(W).floor(),z.copy(qe).multiplyScalar(W).floor(),H=pt;if(G!==0&&(B=hf),Re.bindFramebuffer(C.FRAMEBUFFER,B)&&V&&Re.drawBuffers(S,B),Re.viewport(L),Re.scissor(z),Re.setScissorTest(H),ue){const Te=Ce.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,G)}else if(Se){const Te=O;for(let Ge=0;Ge<S.textures.length;Ge++){const We=Ce.get(S.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,We.__webglTexture,G,Te)}}else if(S!==null&&G!==0){const Te=Ce.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Te.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(S,O,G,V,B,ue,Se,Pe=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){Re.bindFramebuffer(C.FRAMEBUFFER,Te);try{const Ge=S.textures[Pe],We=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-V&&G>=0&&G<=S.height-B&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pe),C.readPixels(O,G,V,B,Fe.convert(We),Fe.convert(ze),ue))}finally{const Ge=I!==null?Ce.get(I).__webglFramebuffer:null;Re.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,V,B,ue,Se,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(O>=0&&O<=S.width-V&&G>=0&&G<=S.height-B){Re.bindFramebuffer(C.FRAMEBUFFER,Te);const Ge=S.textures[Pe],We=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pe),C.readPixels(O,G,V,B,Fe.convert(We),Fe.convert(ze),0);const Mt=I!==null?Ce.get(I).__webglFramebuffer:null;Re.bindFramebuffer(C.FRAMEBUFFER,Mt);const Ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await x0(C,Ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(rt),C.deleteSync(Ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,G=0){const V=Math.pow(2,-G),B=Math.floor(S.image.width*V),ue=Math.floor(S.image.height*V),Se=O!==null?O.x:0,Pe=O!==null?O.y:0;Y.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,Se,Pe,B,ue),Re.unbindTexture()};const ff=C.createFramebuffer(),pf=C.createFramebuffer();this.copyTextureToTexture=function(S,O,G=null,V=null,B=0,ue=null){ue===null&&(B!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Se,Pe,Te,Ge,We,ze,rt,Mt,Ht;const Dt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(G!==null)Se=G.max.x-G.min.x,Pe=G.max.y-G.min.y,Te=G.isBox3?G.max.z-G.min.z:1,Ge=G.min.x,We=G.min.y,ze=G.isBox3?G.min.z:0;else{const Nn=Math.pow(2,-B);Se=Math.floor(Dt.width*Nn),Pe=Math.floor(Dt.height*Nn),S.isDataArrayTexture?Te=Dt.depth:S.isData3DTexture?Te=Math.floor(Dt.depth*Nn):Te=1,Ge=0,We=0,ze=0}V!==null?(rt=V.x,Mt=V.y,Ht=V.z):(rt=0,Mt=0,Ht=0);const wt=Fe.convert(O.format),He=Fe.convert(O.type);let Ot;O.isData3DTexture?(Y.setTexture3D(O,0),Ot=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Y.setTexture2DArray(O,0),Ot=C.TEXTURE_2D_ARRAY):(Y.setTexture2D(O,0),Ot=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const mt=C.getParameter(C.UNPACK_ROW_LENGTH),Tn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wo=C.getParameter(C.UNPACK_SKIP_PIXELS),An=C.getParameter(C.UNPACK_SKIP_ROWS),fr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Dt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const zt=S.isDataArrayTexture||S.isData3DTexture,Un=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const Nn=Ce.get(S),hn=Ce.get(O),yn=Ce.get(Nn.__renderTarget),oa=Ce.get(hn.__renderTarget);Re.bindFramebuffer(C.READ_FRAMEBUFFER,yn.__webglFramebuffer),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,oa.__webglFramebuffer);for(let no=0;no<Te;no++)zt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.get(S).__webglTexture,B,ze+no),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,ue,Ht+no)),C.blitFramebuffer(Ge,We,Se,Pe,rt,Mt,Se,Pe,C.DEPTH_BUFFER_BIT,C.NEAREST);Re.bindFramebuffer(C.READ_FRAMEBUFFER,null),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ce.has(S)){const Nn=Ce.get(S),hn=Ce.get(O);Re.bindFramebuffer(C.READ_FRAMEBUFFER,ff),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,pf);for(let yn=0;yn<Te;yn++)zt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nn.__webglTexture,B,ze+yn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nn.__webglTexture,B),Un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,hn.__webglTexture,ue,Ht+yn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,hn.__webglTexture,ue),B!==0?C.blitFramebuffer(Ge,We,Se,Pe,rt,Mt,Se,Pe,C.COLOR_BUFFER_BIT,C.NEAREST):Un?C.copyTexSubImage3D(Ot,ue,rt,Mt,Ht+yn,Ge,We,Se,Pe):C.copyTexSubImage2D(Ot,ue,rt,Mt,Ge,We,Se,Pe);Re.bindFramebuffer(C.READ_FRAMEBUFFER,null),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Un?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ot,ue,rt,Mt,Ht,Se,Pe,Te,wt,He,Dt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,ue,rt,Mt,Ht,Se,Pe,Te,wt,Dt.data):C.texSubImage3D(Ot,ue,rt,Mt,Ht,Se,Pe,Te,wt,He,Dt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,rt,Mt,Se,Pe,wt,He,Dt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,rt,Mt,Dt.width,Dt.height,wt,Dt.data):C.texSubImage2D(C.TEXTURE_2D,ue,rt,Mt,Se,Pe,wt,He,Dt);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wo),C.pixelStorei(C.UNPACK_SKIP_ROWS,An),C.pixelStorei(C.UNPACK_SKIP_IMAGES,fr),ue===0&&O.generateMipmaps&&C.generateMipmap(Ot),Re.unbindTexture()},this.initRenderTarget=function(S){Ce.get(S).__webglFramebuffer===void 0&&Y.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Y.setTextureCube(S,0):S.isData3DTexture?Y.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Y.setTexture2DArray(S,0):Y.setTexture2D(S,0),Re.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,Re.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}function kx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,c=new Jt;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=ed(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in s){const d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][h]);const g=ed(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ed(n){let e,t,i,o=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),a=new Kn(s,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const _=u.getComponent(h,g);a.setComponent(h+d,g,_)}}else s.set(u.array,c);c+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const Fa=new Map;function N(n){const e=n.join("-");return Fa.has(e)||Fa.set(e,new De({color:n[0],metalness:n[1],roughness:n[2]})),Fa.get(e)}const _t=[2436149,.92,.3],ft=[1316893,.88,.34],Ke=[8226189,.85,.28],Yn=[9067051,.12,.62],qi=[5978652,.1,.68],an=[2764339,.18,.72],Ut=[13211183,.95,.26],si=[12597803,.4,.5],td=[7328767,.6,.15],Oa=[15782579,.05,.85],za=new Map;function xn(n){return za.has(n)||za.set(n,new It({color:n})),za.get(n)}function ee(n,e,t,i){const o=new ie(new at(...e),t);return o.position.set(...i),n.add(o),o}function Me(n,e,t,i,o,r,s="z"){const a=new ie(new Pt(e,t,i,12),o);return s==="z"?a.rotation.x=Math.PI/2:s==="x"&&(a.rotation.z=Math.PI/2),a.position.set(...r),n.add(a),a}function lr(n,e,t,i,o=1){const r=new ie(new Et(e,10,8),t);return r.position.set(...i),r.scale.z=o,n.add(r),r}function Zn(n,e,t){const i=new ie(new Et(.008,6,5),xn(e));return i.position.set(...t),n.add(i),i}function Ti(n,e,t){n.userData[e]=t,n.userData[`${e}Home`]=t.position.clone()}function yo(n,e){const t=new ie(new Et(.085,8,6),new It({color:16765803,transparent:!0,opacity:.95}));t.position.set(0,0,e),t.scale.set(1,1,1.9),t.visible=!1,n.add(t),n.userData.flash=t}function So(n,e,t,i){const o=new ie(new at(.02,.02,.02),xn(16769658));o.position.set(e,t,i),o.visible=!1,n.add(o),n.userData.eject=o}function Hx(n,e,t,i=8191851){const o=ee(n,[.014,.024,.018],N(ft),[0,.085,e]);Zn(o,i,[0,.013,0]),ee(n,[.055,.018,.02],N(ft),[0,.082,t]),Zn(n,16733525,[.014,.095,t+.006]),Zn(n,16733525,[-.014,.095,t+.006])}function Zs(n,e,t=0,i=.03){const o=ee(n,[.05,.19,.075],e,[t,-.115,i]);o.rotation.x=.22,ee(n,[.052,.1,.02],N(Ut),[t,-.075,i+.038]).rotation.x=.22,ee(n,[.052,.06,.015],N(Ut),[t,-.175,i-.03]).rotation.x=.22,ee(n,[.038,.02,.09],N(ft),[t,-.215,i+.005]);for(const r of[-.05,-.02,.01,.04])ee(n,[.056,.012,.01],N(ft),[t,-.13+r*.6,i+.005+r*.35]).rotation.x=.22;return ee(n,[.014,.045,.016],N(Ke),[t,-.045,i-.055]),ee(n,[.02,.065,.008],N(Ke),[t,-.05,i-.085]),ee(n,[.02,.026,.03],N(Ke),[t,-.012,i-.075]),o}function Gx(){const n=new me,e=new me;ee(e,[.042,.055,.3],N(an),[0,-.01,-.02]),ee(e,[.036,.02,.34],N(ft),[0,.042,-.03]),Zs(n,N(an)),So(e,.03,.055,.05);const t=new me;ee(t,[.05,.055,.36],N(_t),[0,.068,-.04]),Me(t,.016,.016,.05,N(ft),[0,.062,-.24]);const i=Me(t,.011,.011,.04,xn(657930),[0,.062,-.252]);i.rotation.x=0;for(let r=0;r<5;r+=1)ee(t,[.056,.04,.006],N(ft),[0,.068,.1+r*.016]);Hx(t,-.2,.09),Ti(e,"slide",t);const o=new me;ee(o,[.034,.16,.06],N(Ke),[0,-.12,.045]),ee(o,[.04,.016,.07],N(Ut),[0,-.205,.05]);for(const r of[.02,-.01,-.04])ee(o,[.038,.012,.02],xn(2236962),[0,r,.045]);return Ti(n,"magazine",o),n.add(e),yo(n,-.29),n}function Vx(){const n=new me,e=new me;ee(e,[.04,.055,.16],N(_t),[0,.05,-.02]),ee(e,[.03,.03,.14],N(Ke),[0,.09,-.01]),Me(e,.018,.018,.34,N(Ke),[0,.075,-.26]),Me(e,.02,.02,.3,N(_t),[0,.098,-.24]),ee(e,[.012,.026,.016],N(ft),[0,.128,-.4]),Zn(e,16733525,[0,.143,-.4]),ee(e,[.045,.014,.03],N(Ut),[0,.02,-.24]),Me(e,.008,.008,.12,N(Ke),[0,.028,-.22]),ee(e,[.014,.05,.014],N(Ke),[0,0,0]),So(e,.028,.06,.03);const t=new me,i=Me(t,.05,.05,.1,N(ft),[0,.05,-.12],"y");i.rotation.z=Math.PI/2;for(let r=0;r<6;r+=1){const s=r/6*Math.PI*2,a=Me(t,.016,.016,.104,xn(526344),[0,.05+Math.cos(s)*.03,-.12+Math.sin(s)*.03],"y");a.rotation.z=Math.PI/2;const c=ee(t,[.104,.008,.012],N(Ut),[.052,.05+Math.cos(s+.5)*.03,-.12+Math.sin(s+.5)*.03]);c.rotation.x=-s}t.userData.spin=i,n.add(t),n.userData.drum=t;const o=ee(e,[.012,.05,.02],N(Ke),[0,.105,.04]);return o.rotation.x=-.3,Zs(n,N(qi),0,.05),n.add(e),yo(n,-.46),n}function nd(n=!1){const e=new me,t=n?-1:1;ee(e,[.038,.05,.26],N(an),[0,-.01,-.02]);const i=new me;ee(i,[.046,.048,.3],N(_t),[0,.055,-.04]),Me(i,.014,.014,.05,N(ft),[0,.05,-.2]);for(let r=0;r<4;r+=1)ee(i,[.052,.034,.005],N(ft),[0,.055,.08+r*.014]);ee(i,[.012,.02,.014],N(ft),[0,.082,-.17]),Zn(i,8191851,[0,.095,-.17]),ee(i,[.05,.014,.016],N(ft),[0,.078,.08]),Zn(i,16733525,[t*.012,.088,.086]),Ti(e,"slide",i),Zs(e,N(an)),So(e,t*.026,.045,.04);const o=new me;return ee(o,[.03,.13,.05],N(Ke),[0,-.1,.04]),ee(o,[.036,.014,.06],N(Ut),[0,-.17,.042]),Ti(e,"magazine",o),yo(e,-.24),e}function Wx(){const n=new me,e=nd(!1);e.position.set(.06,0,0);const t=nd(!0);return t.position.set(-.06,-.01,-.02),t.rotation.y=.12,n.add(e,t),n.userData.slide=e.userData.slide,n.userData.slideHome=e.userData.slideHome.clone(),n.userData.magazine=t.userData.magazine,n.userData.magazineHome=t.userData.magazineHome.clone(),n.userData.eject=t.userData.eject,n.userData.flash=t.userData.flash,n}function qx(){const n=new me,e=new me;ee(e,[.05,.075,.42],N(_t),[0,.02,-.08]),ee(e,[.054,.02,.2],N(ft),[0,.07,-.04]);for(const p of[-.028,.028])for(const g of[-.22,-.08,.06])lr(e,.006,N(Ke),[p,.02,g]);const t=ee(e,[.056,.012,.06],N(Ke),[0,.045,.04]);t.rotation.z=.15,ee(e,[.012,.03,.03],N(Ke),[.028,.045,-.12]),Ti(e,"bolt",(()=>{const p=new me;return ee(p,[.058,.018,.1],N(Ke),[0,.075,-.02]),ee(p,[.06,.012,.03],N(ft),[0,.075,.045]),p})()),n.add(e);const i=new me;ee(i,[.045,.09,.3],N(qi),[0,-.005,.32]),ee(i,[.05,.1,.03],N(Ut),[0,-.005,.48]),ee(i,[.048,.05,.1],N(qi),[0,.035,.17]),n.add(i);const o=new me;ee(o,[.05,.05,.2],N(Yn),[0,-.005,-.36]),ee(o,[.052,.02,.2],N(Yn),[0,.045,-.36]),Me(o,.014,.014,.22,N(_t),[0,.075,-.36]),n.add(o),Me(n,.013,.013,.3,N(ft),[0,.05,-.62]);for(let p=0;p<4;p+=1)Me(n,.0135,.0135,.28,N(Ke),[.009*Math.cos(p*1.57),.05+.006*Math.sin(p*1.57),-.61]);const r=Me(n,.02,.016,.06,N(_t),[0,.05,-.78]);r.rotation.y=.12,ee(n,[.05,.02,.012],N(_t),[0,.062,-.74]);const s=new me;ee(s,[.014,.045,.012],N(_t),[0,.1,-.72]),ee(s,[.045,.01,.012],N(_t),[0,.115,-.72]),Zn(s,16733525,[0,.126,-.716]),ee(s,[.014,.03,.012],N(_t),[0,.095,-.72]),n.add(s);const a=ee(n,[.036,.014,.03],N(ft),[0,.09,.02]);a.rotation.z=.05;const c=new me,l=ee(c,[.042,.09,.075],N(Ut),[0,-.08,-.1]);l.rotation.x=.12;const u=ee(c,[.042,.09,.07],N(Ut),[0,-.155,-.125]);u.rotation.x=.34;const d=ee(c,[.042,.07,.062],N(Ut),[0,-.215,-.165]);d.rotation.x=.58;for(let p=0;p<4;p+=1){const g=ee(c,[.046,.012,.01],N(ft),[0,-.05-p*.045,-.095-p*.022]);g.rotation.x=.2+p*.12}ee(c,[.048,.014,.07],N(Ke),[0,-.25,-.185]).rotation.x=.6,Ti(n,"magazine",c);const h=ee(n,[.042,.13,.06],N(Yn),[0,-.1,.1]);return h.rotation.x=.3,So(n,.032,.05,-.02),yo(n,-.84),n}function Xx(){const n=new me,e=new me;ee(e,[.05,.08,.3],N(_t),[0,.015,-.02]),ee(e,[.054,.024,.1],N(ft),[0,.06,.02]),ee(e,[.03,.024,.14],N(Ke),[.032,.03,-.02]),n.add(e),Me(n,.024,.024,.62,N(ft),[0,.055,-.45]),Me(n,.017,.017,.5,N(Ke),[0,-.005,-.42]),Me(n,.02,.02,.05,N(_t),[0,.055,-.77]),Me(n,.009,.009,.03,xn(592137),[0,.055,-.78]),ee(n,[.014,.028,.014],N(_t),[0,.09,-.74]),Zn(n,8191851,[0,.107,-.74]);const t=new me;ee(t,[.045,.085,.3],N(Yn),[0,-.01,.26]),ee(t,[.05,.095,.025],N(ft),[0,-.01,.42]),ee(t,[.048,.04,.14],N(Yn),[0,.03,.13]);for(const s of[-.01,.01])ee(t,[.052,.006,.22],N(qi),[0,-.01+s,.26]);n.add(t);const i=new me,o=Me(i,.034,.034,.2,N(qi),[0,-.005,-.34],"y");o.rotation.z=Math.PI/2;for(let s=0;s<6;s+=1){const a=Me(i,.036,.036,.014,N(Yn),[0,-.005,-.42+s*.032],"y");a.rotation.z=Math.PI/2}ee(i,[.06,.02,.04],N(qi),[0,-.02,-.26]),Ti(n,"slide",i);const r=new me;ee(r,[.014,.02,.2],N(ft),[.033,.02,-.02]);for(let s=0;s<4;s+=1){const a=Me(r,.011,.011,.05,N(si),[.035,.02,.05-s*.056],"z");a.rotation.x=Math.PI/2,Me(r,.0115,.0115,.014,N(Ut),[.035,.02,.076-s*.056])}return n.add(r),Zs(n,N(Yn),0,.09),So(n,.032,.06,0),yo(n,-.8),n}function Yx(){const n=new me,e=new me;ee(e,[.045,.07,.4],N(an),[0,.015,-.04]),ee(e,[.05,.018,.28],N(ft),[0,.062,-.04]);for(const l of[-4,-2,0,2,4])ee(e,[.014,.01,.024],N(ft),[0,.075,l*.03]);ee(e,[.014,.05,.1],N(an),[0,.05,.1]),Ti(e,"bolt",(()=>{const l=new me;return lr(l,.016,N(Ke),[.042,.03,.06]),Me(l,.008,.008,.07,N(Ke),[.03,.03,.02],"x"),l})()),n.add(e),Me(n,.017,.019,.72,N(ft),[0,.045,-.58]);for(let l=0;l<4;l+=1){const u=l*1.57;Me(n,.018,.018,.6,N(_t),[.008*Math.cos(u),.045+.008*Math.sin(u),-.57])}Me(n,.022,.017,.07,N(_t),[0,.045,-.94]),Me(n,.008,.008,.03,xn(592137),[0,.045,-.955]),ee(n,[.012,.024,.01],N(_t),[0,.078,-.9]),Zn(n,8191851,[0,.093,-.9]);const t=new me;Me(t,.032,.032,.26,N(ft),[0,.13,-.1],"y"),Me(t,.045,.034,.08,N(_t),[0,.13,-.26],"y"),Me(t,.034,.042,.05,N(_t),[0,.13,.06],"y"),Me(t,.038,.038,.006,N(td),[0,.13,.088],"y"),Me(t,.04,.04,.005,N(td),[0,.13,-.298],"y"),Me(t,.018,.018,.09,N(ft),[0,.105,-.08],"y"),Me(t,.018,.018,.09,N(ft),[0,.105,-.2],"y"),Me(t,.02,.02,.03,N(Ke),[.034,.13,-.02],"x"),Me(t,.016,.016,.024,N(Ke),[0,.164,-.05],"y"),Me(t,.016,.016,.024,N(Ke),[0,.164,-.13],"y"),Me(t,.016,.016,.024,N(Ke),[.032,.155,-.09],"x"),n.add(t);const i=new me;ee(i,[.042,.08,.34],N(an),[0,-.01,.3]),ee(i,[.048,.09,.025],N(ft),[0,-.01,.48]),ee(i,[.03,.05,.12],N(an),[0,.045,.2]),ee(i,[.036,.026,.1],N(ft),[0,.062,.2]);for(const l of[-.02,0,.02])ee(i,[.04,.006,.09],N(an),[0,.072+l,.2]);n.add(i);const o=new me,r=ee(o,[.012,.14,.012],N(ft),[-.03,-.03,-.85]);r.rotation.z=1.35;const s=ee(o,[.012,.14,.012],N(ft),[.03,-.03,-.85]);s.rotation.z=-1.35,ee(o,[.02,.02,.03],N(Ke),[0,.005,-.85]),n.add(o);const a=new me;ee(a,[.035,.11,.07],N(ft),[0,-.07,-.05]),ee(a,[.04,.012,.075],N(Ke),[0,-.13,-.05]);for(const l of[0,-.03,-.06])ee(a,[.037,.01,.02],xn(1710618),[0,l-.02,-.05]);Ti(n,"magazine",a);const c=ee(n,[.038,.12,.055],N(an),[0,-.09,.09]);return c.rotation.x=.28,So(n,.03,.055,.02),yo(n,-1),n}function $x(){const n=new me,e=new me;ee(e,[.14,.17,.5],N(an),[0,.01,-.05]),ee(e,[.15,.03,.3],N(_t),[0,.11,-.05]),ee(e,[.16,.02,.22],N(_t),[0,-.09,-.05]);for(const a of[-.14,-.06,.02,.1])ee(e,[.16,.014,.024],xn(16742195),[0,.055,a]),ee(e,[.16,.014,.024],xn(16742195),[0,-.06,a]);n.add(e);const t=new me;Me(t,.035,.04,.1,N(Ke),[0,.01,-.32],"y");for(let a=0;a<6;a+=1){const c=a/6*Math.PI*2;Me(t,.017,.017,.5,N(ft),[.045*Math.cos(c),.01+.045*Math.sin(c),-.58],"y"),Me(t,.019,.019,.03,N(Ut),[.045*Math.cos(c),.01+.045*Math.sin(c),-.82],"y")}for(const a of[-.42,-.56,-.7]){const c=Me(t,.075,.075,.02,N(Ke),[0,.01,a],"y");for(let l=0;l<6;l+=1){const u=l/6*Math.PI*2;Me(t,.019,.019,.024,xn(657930),[.045*Math.cos(u),.01+.045*Math.sin(u),a],"y")}c.rotation.z=Math.PI/2}const i=Me(t,.085,.085,.025,N(Ut),[0,.01,-.84],"y");i.rotation.z=Math.PI/2,n.add(t),n.userData.barrels=t;for(let a=0;a<6;a+=1){const c=Me(n,.008,.008,.03,N(Ut),[.085,-.02-a*.038,-.14+a%2*.01],"z"),l=Me(n,.011,.011,.05,N(Ut),[.085,-.002-a*.038,-.11+a%2*.01],"z");c.visible=!0,l.visible=!0}ee(n,[.016,.2,.02],N(Ke),[.1,-.13,-.11]);const o=ee(n,[.05,.02,.16],N(_t),[0,.14,.08]);o.rotation.x=-.15;const r=ee(n,[.05,.02,.16],N(_t),[0,.08,.24]);r.rotation.x=.5;const s=ee(n,[.05,.14,.06],N(an),[0,-.13,.12]);return s.rotation.x=.3,ee(n,[.06,.03,.14],N(Ke),[0,-.04,.2]),ee(n,[.05,.05,.05],N(Ke),[0,-.05,-.3]),So(n,.09,.04,-.02),yo(n,-.88),n}function Kx(){const n=new me,e=ee(n,[.22,.24,.36],N(Oa),[0,0,-.02]);e.rotation.x=-.1;for(const t of[-.1,-.02,.06])ee(n,[.245,.045,.385],N(si),[0,t,-.015]);ee(n,[.2,.06,.1],N(Oa),[0,.12,.1]).rotation.x=.3;for(const t of[-.06,0,.06])ee(n,[.05,.05,.14],N(Oa),[t,.14,.06]).rotation.x=.5;return ee(n,[.19,.1,.28],N(si),[0,-.14,.08]),n}function Zx(){const n=new me;Me(n,.028,.032,.34,N(qi),[0,-.14,.14],"z");for(const e of[.02,.09,.16,.23])Me(n,.036,.036,.028,N(an),[0,-.14+e*.4,.22-e*.36],"z");return Me(n,.032,.05,.1,N(Yn),[0,.02,-.02],"z"),Me(n,.05,.075,.42,N(Yn),[0,.18,-.28],"z"),Me(n,.075,.08,.18,N(Yn),[0,.4,-.56],"z"),Me(n,.08,.06,.05,N(Yn),[0,.5,-.67],"z"),Me(n,.062,.062,.014,N(Ut),[0,.53,-.7],"z"),ee(n,[.016,.05,.016],N(Ut),[0,.51,-.7]),n}function jx(){const n=new me;Me(n,.03,.03,.5,N(Ke),[0,-.1,.16],"z"),Me(n,.034,.034,.06,N(Ke),[0,-.02,-.06],"z");const e=Me(n,.034,.034,.09,N(Ke),[0,.04,-.11],"x");e.rotation.z=.35,Me(n,.034,.034,.24,N(Ke),[0,.14,-.18],"z"),Me(n,.042,.042,.045,N(_t),[0,.23,-.28],"z"),Me(n,.038,.038,.045,N(Ke),[0,-.28,.3],"z");const t=Me(n,.03,.03,.05,N(si),[.04,0,-.06],"x");t.rotation.z=1.1,lr(n,.026,N(si),[.07,.03,-.06]);for(const i of[-.19,-.16])Me(n,.032,.032,.016,N(_t),[0,.14,-.2+i*.4],"z");return Me(n,.036,.036,.02,N(_t),[0,-.3,.31],"z"),n}function Jx(){const n=new me;ee(n,[.4,.035,.36],N(Ke),[0,.02,0]);for(const i of[-.1,0,.1])ee(n,[.42,.01,.03],N(_t),[0,.045,i]);ee(n,[.4,.3,.03],N(Ke),[0,.19,-.18]),ee(n,[.36,.02,.035],N(_t),[0,.28,-.18]);for(const i of[-.17,.17])for(const o of[-.15,.15]){const r=ee(n,[.03,.34,.03],N(_t),[i,-.15,o]);r.rotation.x=o>0?.08:-.08}const e=ee(n,[.37,.02,.02],N(Ke),[0,-.3,0]);e.rotation.z=.18;const t=ee(n,[.37,.02,.02],N(Ke),[0,-.3,0]);t.rotation.z=-.18;for(const i of[-.15,.15])ee(n,[.34,.02,.02],N(Ke),[0,-.3,i]);ee(n,[.02,.02,.4],N(Ke),[-.17,-.3,0]),ee(n,[.02,.02,.4],N(Ke),[.17,-.3,0]);for(const i of[-.15,0,.15])lr(n,.02,N(si),[i,.36,-.19]);return n}function Qx(){const n=new me;Me(n,.115,.13,.5,N(si),[0,.02,-.02],"y"),Me(n,.13,.115,.06,N(si),[0,-.23,-.02],"y"),Me(n,.06,.11,.05,N(si),[0,.29,-.02],"y"),ee(n,[.02,.02,.02],N(Ut),[0,.02,-.02]);const e=Me(n,.035,.035,.02,N(Ut),[.06,.33,-.02],"x");e.rotation.z=Math.PI/2;const t=ee(n,[.012,.024,.006],xn(8191851),[.078,.33,-.02]);t.rotation.z=.6,Me(n,.012,.012,.07,N(Ke),[.04,.3,-.02],"x"),ee(n,[.11,.016,.05],N(Ke),[0,.36,-.02]),ee(n,[.05,.02,.06],N(_t),[0,.37,.045]);const i=Me(n,.007,.007,.08,N(Ut),[.03,.4,.02],"x");i.rotation.z=Math.PI/2,lr(n,.016,N(si),[.08,.4,.02]);const o=Me(n,.011,.011,.28,N(an),[.06,.22,.06],"z");o.rotation.x=-.7,o.rotation.y=.4,Me(n,.013,.013,.07,N(an),[.09,.16,-.12],"z"),Me(n,.024,.016,.05,N(an),[.09,.15,-.16],"z");for(const r of[-.1,.02,.14])Me(n,.132,.132,.05,xn(16117990),[0,r,-.02],"y");return n}function ev(){const n=new me;Me(n,.026,.032,.56,N(qi),[0,-.06,.14],"z"),Me(n,.033,.033,.05,N(Ut),[0,-.28,.3],"z"),Me(n,.033,.033,.05,N(Ut),[0,.16,0],"z");for(const t of[.04,.12,.2])Me(n,.034,.034,.024,N(an),[0,-.24+t*.5,.26-t*.32],"z");const e=ee(n,[.1,.12,.24],N(Ut),[0,.22,-.05]);return ee(e,[.104,.03,.244],N(_t),[0,0,0]),ee(e,[.13,.13,.05],N(_t),[0,0,-.11]),lr(e,.055,N(Ut),[0,0,.11]),ee(e,[.12,.012,.02],xn(16773808),[0,.035,-.02]),ee(e,[.12,.012,.02],xn(16773808),[0,-.035,-.02]),Zn(e,16773808,[0,0,.12]),Zn(e,16733525,[0,0,-.14]),n}const js=[{id:"pistol",name:"🔫 Pistola",type:"gun",category:"pistols",damage:15,mag:12,fireRate:260,range:60,auto:!1,price:0,createMesh:Gx},{id:"revolver",name:"💥 Revólver Pesado",type:"gun",category:"pistols",damage:42,mag:6,fireRate:650,range:70,auto:!1,price:650,createMesh:Vx},{id:"duals",name:"🔱 Pistolas Duales",type:"gun",category:"pistols",damage:11,mag:24,fireRate:150,range:55,auto:!0,price:1400,createMesh:Wx},{id:"ak27",name:"🔥 AK-27",type:"gun",category:"rifles",damage:9,mag:30,fireRate:110,range:80,auto:!0,price:0,createMesh:qx},{id:"shotgun",name:"💥 Escopeta de Corredera",type:"gun",category:"rifles",damage:11,pellets:6,spread:.09,mag:6,fireRate:950,range:28,auto:!1,price:2500,createMesh:Xx},{id:"sniper",name:"🎯 Rifle Francotirador",type:"gun",category:"rifles",damage:95,mag:5,fireRate:1500,range:130,auto:!1,price:6e3,createMesh:Yx},{id:"mg",name:"⚙️ Ametralladora Pesada",type:"gun",category:"rifles",damage:12,mag:100,fireRate:85,range:80,auto:!0,requiredKills:2e3,price:1e5,createMesh:$x},{id:"fists",name:"Puños / Muñequeras",type:"melee",category:"melee",damage:8,reach:1.7,cooldown:440,price:0,createMesh:Kx},{id:"bat",name:"Bate de Béisbol",type:"melee",category:"melee",damage:19,reach:2.5,cooldown:720,price:140,createMesh:Zx},{id:"pipe",name:"Tubería de Acero",type:"melee",category:"melee",damage:21,reach:2.3,cooldown:780,price:260,createMesh:jx},{id:"chair",name:"Silla Metálica Plegable",type:"melee",category:"melee",damage:23,reach:2.35,cooldown:900,price:450,createMesh:Jx},{id:"extinguisher",name:"Extintor",type:"melee",category:"melee",damage:25,reach:2.15,cooldown:950,price:750,createMesh:Qx},{id:"hammer",name:"Martillo de Campeón",type:"melee",category:"melee",damage:30,reach:2.2,cooldown:1050,price:15e3,createMesh:ev}],nn=Object.fromEntries(js.map(n=>[n.id,n]));function ms(n,e){const t=new me,i=new ie(new at(.72,.13,.08),new De({color:n,metalness:.25,roughness:.5}));t.add(i);const o=new ie(new at(.2,.2,.045),new De({color:e,metalness:.72,roughness:.25}));return t.add(o),t}function tv(){const n=new me,e=new ie(new Pt(.11,.11,.16,14),new De({color:15922423,roughness:.6}));e.rotation.z=Math.PI/2,n.add(e);const t=new ie(new li(.115,.02,8,16),new De({color:14857888,roughness:.7}));return t.rotation.y=Math.PI/2,t.position.x=.02,n.add(t),n}function nv(){const n=new me,e=new ie(new Pt(.075,.075,.3,14),new De({color:1628068,metalness:.6,roughness:.3}));n.add(e);const t=new ie(new Pt(.078,.078,.12,14),new De({color:16769611,roughness:.5}));n.add(t);const i=new ie(new li(.03,.012,6,10),new De({color:14147043,metalness:.7,roughness:.3}));return i.rotation.x=Math.PI/2,i.position.y=.17,n.add(i),n}function iv(){const n=new me,e=new ie(new at(.3,.22,.14),new De({color:15922423,roughness:.5}));n.add(e);const t=new De({color:14826299,roughness:.4}),i=new ie(new at(.06,.16,.02),t);i.position.z=.075,n.add(i);const o=new ie(new at(.16,.06,.02),t);return o.position.z=.075,n.add(o),n}function ov(){const n=new me,e=new ie(new Pt(.075,.075,.42,12),new De({color:12859180,roughness:.55}));n.add(e);const t=new ie(new Pt(.05,.05,.08,10),new De({color:7171956,metalness:.6,roughness:.35}));t.position.y=.24,n.add(t);const i=new ie(new Pt(.016,.016,.16,8),new De({color:14205584,roughness:.9}));i.position.set(.03,.34,0),i.rotation.z=-.4,n.add(i);const o=new ie(new Pt(.082,.082,.06,12),new De({color:15325373,roughness:.6}));return o.position.y=-.05,n.add(o),n}function rv(){const n=new me,e=new ie(new Et(.085,14,12),new De({color:4020794,roughness:.55}));e.scale.y=1.15,n.add(e);for(const r of[-.03,0,.03]){const s=new ie(new li(.082,.008,6,18),new De({color:2900523,roughness:.6}));s.rotation.x=Math.PI/2,s.position.y=r,n.add(s)}const t=new ie(new at(.03,.09,.02),new De({color:10134187,metalness:.7,roughness:.35}));t.position.set(.02,.11,0),t.rotation.z=.3,n.add(t);const i=new ie(new li(.028,.007,6,12),new De({color:13225684,metalness:.75,roughness:.3}));i.position.set(-.03,.13,0),n.add(i);const o=new ie(new Pt(.016,.016,.07,8),new De({color:7171956,metalness:.6,roughness:.35}));return o.position.y=.11,n.add(o),n}function sv(){const n=new me,e=new ie(new Pt(.06,.075,.24,12),new De({color:8364117,roughness:.25,metalness:.1,transparent:!0,opacity:.9}));n.add(e);const t=new ie(new Pt(.055,.07,.15,12),new De({color:14251819,roughness:.4}));t.position.y=-.03,n.add(t);const i=new ie(new Pt(.028,.045,.1,10),new De({color:8364117,roughness:.25,transparent:!0,opacity:.9}));i.position.y=.17,n.add(i);const o=new ie(new Et(.045,8,6),new De({color:14205584,roughness:.95}));o.position.y=.23,n.add(o);const r=new ie(new $s(.025,.09,8),new It({color:16753981}));r.position.set(.01,.31,0),r.rotation.z=.2,n.add(r);for(const s of[-.06,.02]){const a=new ie(new Pt(.062,.062,.02,12),new De({color:12859180,roughness:.6}));a.position.y=s,n.add(a)}return n}function av(){const n=new me,e=new ie(new at(.22,.1,.14),new De({color:14209981,roughness:.7}));n.add(e);const t=new ie(new at(.224,.034,.144),new De({color:3817285,roughness:.6}));t.position.y=.01,n.add(t);const i=new ie(new at(.05,.05,.05),new De({color:2764339,metalness:.5,roughness:.4}));i.position.set(.08,.07,0),n.add(i);const o=new ie(new Et(.012,8,6),new It({color:16723245}));o.position.set(.08,.1,0),n.add(o);const r=new ie(new Pt(.004,.004,.1,6),new De({color:10134187,metalness:.7,roughness:.35}));return r.position.set(-.08,.09,0),r.rotation.z=-.25,n.add(r),n}function cv(){const n=new me,e=new ie(new at(.36,.4,.12),new De({color:3955263,roughness:.6}));n.add(e);const t=new ie(new at(.22,.07,.13),new De({color:2900528,roughness:.6}));t.position.y=.22,n.add(t);const i=new ie(new at(.12,.12,.02),new De({color:16765515,metalness:.5,roughness:.35}));return i.position.z=.07,n.add(i),n}const ji=[{id:"rookie-belt",name:"Cinturón de Novato",type:"belt",damage:1,reach:0,cooldown:0,price:0,createMesh:()=>ms(3422784,12107461)},{id:"street-belt",name:"Cinturón Callejero",type:"belt",damage:3,reach:.1,cooldown:-20,price:250,createMesh:()=>ms(9194020,15777093)},{id:"cloud-belt",name:"Cinturón del Cielo",type:"belt",damage:6,reach:.2,cooldown:-35,price:600,createMesh:()=>ms(3233706,6809343)},{id:"champion-belt",name:"Cinturón de Campeón",type:"belt",damage:10,reach:.25,cooldown:-55,price:1200,createMesh:()=>ms(7414079,16765515)},{id:"bandage",name:"🩹 Vendas Rápidas",type:"tactic",slot:"heal",price:80,heal:.25,createMesh:tv},{id:"energy",name:"⚡ Bebida Energética",type:"tactic",price:120,speedBoost:15,speedMultiplier:1.35,createMesh:nv},{id:"medkit",name:"🏥 Botiquín",type:"tactic",slot:"heal",price:200,heal:.6,createMesh:iv},{id:"grenade",name:"🧨 Granada de Mano",type:"tactic",slot:"explosive",price:180,fuse:2.5,blastRadius:5,blastDamage:55,createMesh:rv},{id:"bomb",name:"💣 Dinamita con Mecha",type:"tactic",slot:"explosive",price:250,fuse:3,blastRadius:6,blastDamage:65,createMesh:ov},{id:"molotov",name:"🔥 Cóctel Molotov",type:"tactic",slot:"explosive",price:300,burnTime:5,burnRadius:3,burnDamage:14,createMesh:sv},{id:"c4",name:"📡 Carga C4 Remota",type:"tactic",slot:"explosive",price:450,blastRadius:6.5,blastDamage:85,createMesh:av},{id:"vest",name:"🛡️ Chaleco de Luchador",type:"tactic",price:400,shield:50,createMesh:cv}],Bn=Object.fromEntries(ji.map(n=>[n.id,n]));let mo=null,Pn=!1,gs=null,ii=null,Ar=1,Oi=null,Wo=1;function fl(n){return(!ii||ii.context!==n)&&(ii=n.createGain(),ii.gain.value=Pn?0:Ar,ii.connect(n.destination)),ii}function mh(n){const e=fl(n);return(!Oi||Oi.context!==n)&&(Oi=n.createGain(),Oi.gain.value=Pn?0:Wo,Oi.connect(e)),Oi}function lv(n){return Wo=Math.min(1,Math.max(0,Number(n))),Number.isNaN(Wo)&&(Wo=1),Oi&&(Oi.gain.value=Pn?0:Wo),Wo}function Eo(){if(typeof window>"u")return null;if(!mo){const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;mo=new n}return mo.state==="suspended"&&mo.resume(),mo}function pl(n){if(!gs){gs=n.createBuffer(1,n.sampleRate*.6,n.sampleRate);const e=gs.getChannelData(0);for(let t=0;t<e.length;t+=1)e[t]=Math.random()*2-1}return gs}function St({duration:n=.15,volume:e=.3,type:t="lowpass",freq:i=1200,freqEnd:o=null,delay:r=0,q:s=1}={}){const a=Eo();if(!a||Pn)return;const c=a.currentTime+r,l=a.createBufferSource();l.buffer=pl(a),l.loop=!0;const u=a.createBiquadFilter();u.type=t,u.Q.value=s,u.frequency.setValueAtTime(i,c),o!==null&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+n);const d=a.createGain();d.gain.setValueAtTime(e,c),d.gain.exponentialRampToValueAtTime(8e-4,c+n),l.connect(u).connect(d).connect(fl(a)),l.start(c),l.stop(c+n+.02)}function lt({type:n="sine",freq:e=440,freqEnd:t=null,duration:i=.12,volume:o=.2,delay:r=0}={}){const s=Eo();if(!s||Pn)return;const a=s.currentTime+r,c=s.createOscillator();c.type=n,c.frequency.setValueAtTime(e,a),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+i);const l=s.createGain();l.gain.setValueAtTime(o,a),l.gain.exponentialRampToValueAtTime(8e-4,a+i),c.connect(l).connect(fl(s)),c.start(a),c.stop(a+i+.02)}function uv(){return Pn=!Pn,Pn||Eo(),ii&&mo&&(ii.gain.value=Pn?0:Ar),Pn}function dv(n){const e=Number(n);return Ar=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,ii&&mo&&(ii.gain.value=Pn?0:Ar),Ar}function gh(n){switch(n){case"pistol":St({duration:.12,volume:.4,freq:2600,freqEnd:500}),lt({type:"square",freq:210,freqEnd:70,duration:.1,volume:.22});break;case"revolver":St({duration:.2,volume:.5,freq:1900,freqEnd:320}),lt({type:"square",freq:150,freqEnd:55,duration:.16,volume:.3});break;case"duals":St({duration:.09,volume:.32,freq:2900,freqEnd:700}),lt({type:"square",freq:240,freqEnd:90,duration:.08,volume:.18});break;case"ak27":St({duration:.1,volume:.4,freq:2200,freqEnd:420}),lt({type:"sawtooth",freq:180,freqEnd:60,duration:.1,volume:.24});break;case"shotgun":St({duration:.32,volume:.55,freq:1500,freqEnd:160}),lt({type:"square",freq:110,freqEnd:40,duration:.26,volume:.36});break;case"sniper":St({duration:.4,volume:.5,freq:3400,freqEnd:220,q:2}),lt({type:"sawtooth",freq:130,freqEnd:45,duration:.32,volume:.3});break;case"mg":St({duration:.07,volume:.34,freq:2600,freqEnd:600}),lt({type:"square",freq:200,freqEnd:80,duration:.06,volume:.16});break;default:St({duration:.12,volume:.35,freq:2400,freqEnd:500})}}function hv(){lt({type:"square",freq:700,freqEnd:420,duration:.07,volume:.14}),St({duration:.06,volume:.12,freq:3400,delay:.42,q:4}),lt({type:"square",freq:520,freqEnd:300,duration:.06,volume:.14,delay:.85}),St({duration:.08,volume:.16,freq:4200,delay:1.12,q:5}),lt({type:"square",freq:880,freqEnd:620,duration:.05,volume:.18,delay:1.2})}function id(n){St({duration:.1,volume:.14,freq:900,freqEnd:2400,type:"highpass"}),n&&(St({duration:.12,volume:.3,freq:700,freqEnd:180}),lt({type:"triangle",freq:160,freqEnd:60,duration:.12,volume:.26}))}function fv(){lt({type:"triangle",freq:190,freqEnd:80,duration:.14,volume:.24}),St({duration:.09,volume:.16,freq:900,freqEnd:300})}function pv(){lt({type:"square",freq:1150,freqEnd:900,duration:.05,volume:.1})}function mv(){St({duration:.85,volume:.65,freq:900,freqEnd:60}),lt({type:"sine",freq:120,freqEnd:32,duration:.7,volume:.5}),St({duration:.3,volume:.3,freq:4200,freqEnd:900,delay:.02,q:.8})}function ml(){for(const[n,e,t]of[[1420,.32,0],[2130,.18,0],[3560,.09,0]])lt({type:"sine",freq:n,duration:1.6,volume:e,delay:t});lt({type:"sine",freq:1420,duration:1.4,volume:.14,delay:.45})}function Gr(){lt({type:"square",freq:640,duration:.08,volume:.14}),lt({type:"square",freq:960,duration:.12,volume:.14,delay:.09})}function vi(n="mag"){const e={mag:{freq:760,end:440,burst:3600,volume:.16},holster:{freq:520,end:340,burst:2400,volume:.1},draw:{freq:640,end:420,burst:3e3,volume:.13}},t=e[n]??e.mag;lt({type:"square",freq:t.freq,freqEnd:t.end,duration:.06,volume:t.volume}),St({duration:.05,volume:t.volume*.7,freq:t.burst,q:4})}function gv(){St({duration:.05,volume:.18,freq:4400,q:6}),lt({type:"square",freq:1e3,freqEnd:600,duration:.05,volume:.18,delay:.06}),St({duration:.1,volume:.28,freq:3e3,freqEnd:800,delay:.12,q:3}),lt({type:"triangle",freq:230,freqEnd:110,duration:.09,volume:.24,delay:.13})}let Rr=null;function _v(){const n=Eo();if(!n||Pn||Rr)return;const e=n.createBufferSource();e.buffer=pl(n),e.loop=!0;const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(640,n.currentTime),t.frequency.linearRampToValueAtTime(980,n.currentTime+2.4);const i=n.createGain();i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.22,n.currentTime+.6),e.connect(t).connect(i).connect(mh(n)),e.start(),Rr={src:e,gain:i}}function od(){if(!Rr)return;const{src:n,gain:e}=Rr;Rr=null;const t=Eo();if(!t){try{n.stop()}catch{}return}try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),t.currentTime),e.gain.exponentialRampToValueAtTime(8e-4,t.currentTime+.5),n.stop(t.currentTime+.55)}catch{try{n.stop()}catch{}}}function xv(){St({duration:.5,volume:.42,freq:1400,freqEnd:260,q:1.4}),lt({type:"sine",freq:160,freqEnd:70,duration:.35,volume:.3}),St({duration:.12,volume:.2,freq:3800,freqEnd:1200,delay:.05,q:2})}function vv(){St({duration:1.2,volume:.7,freq:700,freqEnd:45}),lt({type:"sine",freq:95,freqEnd:26,duration:1.1,volume:.55}),St({duration:.5,volume:.34,freq:4800,freqEnd:700,delay:.02,q:.7}),St({duration:.7,volume:.2,freq:420,freqEnd:60,delay:.38}),St({duration:.9,volume:.12,freq:320,freqEnd:50,delay:.8})}function Mv(){St({duration:.45,volume:.3,freq:950,freqEnd:280,q:1.2}),lt({type:"triangle",freq:140,freqEnd:70,duration:.3,volume:.14})}function yv(){St({duration:.18,volume:.24,freq:700,freqEnd:2600,type:"highpass"}),lt({type:"sine",freq:320,freqEnd:720,duration:.14,volume:.12})}function Sv(){for(const[n,e]of[[261.63,.16],[329.63,.13],[392,.13],[523.25,.11],[659.25,.07]])lt({type:"sine",freq:n,duration:2.8,volume:e}),lt({type:"triangle",freq:n*2.002,duration:2.4,volume:e*.35,delay:.03});lt({type:"sine",freq:130.81,duration:3,volume:.2}),St({duration:1.4,volume:.08,freq:2600,freqEnd:600,q:.6})}let Cr=null;function gl(){const n=Eo();if(!n||Pn||Cr)return;const e=n.createOscillator();e.type="sawtooth",e.frequency.value=31;const t=n.createOscillator();t.type="triangle",t.frequency.value=62;const i=n.createGain();i.gain.value=.5;const o=n.createOscillator();o.type="sine",o.frequency.value=11.5;const r=n.createGain();r.gain.value=.42,o.connect(r).connect(i.gain);const s=n.createBufferSource();s.buffer=pl(n),s.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const c=n.createGain();c.gain.value=.12;const l=n.createGain();l.gain.setValueAtTime(1e-4,n.currentTime),l.gain.exponentialRampToValueAtTime(.15,n.currentTime+1.2),e.connect(i).connect(l),t.connect(i),s.connect(a).connect(c).connect(l),l.connect(mh(n)),e.start(),t.start(),o.start(),s.start(),Cr={thump:e,sub:t,chop:o,airSrc:s,master:l}}function Ev(){if(!Cr)return;const{thump:n,sub:e,chop:t,airSrc:i,master:o}=Cr;Cr=null;const r=Eo();if(!r){try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}return}try{o.gain.cancelScheduledValues(r.currentTime),o.gain.setValueAtTime(Math.max(1e-4,o.gain.value),r.currentTime),o.gain.exponentialRampToValueAtTime(8e-4,r.currentTime+.6),n.stop(r.currentTime+.65),e.stop(r.currentTime+.65),t.stop(r.currentTime+.65),i.stop(r.currentTime+.65)}catch{try{n.stop(),e.stop(),t.stop(),i.stop()}catch{}}}function bv(){lt({type:"sine",freq:64,freqEnd:38,duration:.16,volume:.5}),lt({type:"sine",freq:56,freqEnd:34,duration:.2,volume:.42,delay:.28}),lt({type:"sine",freq:60,freqEnd:36,duration:.16,volume:.38,delay:.85}),lt({type:"sine",freq:52,freqEnd:32,duration:.2,volume:.3,delay:1.12})}function wv(){lt({type:"sine",freq:175,freqEnd:65,duration:.3,volume:.32}),St({duration:.07,volume:.16,freq:950,freqEnd:280})}function Tv(){lt({type:"sine",freq:1250,freqEnd:1750,duration:.09,volume:.15}),lt({type:"sine",freq:1750,freqEnd:1250,duration:.09,volume:.11,delay:.1})}const Av=[{id:"common",name:"Común",color:"#9aa5b1"},{id:"rare",name:"Rara",color:"#4da3ff"},{id:"epic",name:"Épica",color:"#b06cff"},{id:"mythic",name:"Mítica",color:"#ff8a3d"},{id:"legendary",name:"Legendaria",color:"#ffd24b"}],_l=Object.fromEntries(Av.map(n=>[n.id,n])),Rv=3e3,Cv=4,xl=1+Cv,_h=[{id:"dash",name:"💨 Embestida de Luchador",rarity:"common",price:0,cooldown:8e3},{id:"guard",name:"🛡️ Guardia Inquebrantable",rarity:"common",price:1e3,cooldown:14e3},{id:"smoke",name:"💨 Bomba de Humo Ninja",rarity:"common",price:1e3,cooldown:14e3},{id:"grapple",name:"🧲 Gancho de Cuerda",rarity:"rare",price:1500,cooldown:1e4},{id:"quake",name:"⚡ Onda Sísmica",rarity:"rare",price:1500,cooldown:12e3},{id:"frost",name:"❄️ Aura Congelante",rarity:"rare",price:2e3,cooldown:16e3},{id:"vampire",name:"🩸 Vampiro del Ring",rarity:"epic",price:3e3,cooldown:18e3},{id:"paralyze",name:"⚡ Relámpago Paralizante",rarity:"epic",price:3500,cooldown:15e3},{id:"decoy",name:"🪞 Clon Señuelo",rarity:"epic",price:4e3,cooldown:16e3},{id:"rocket",name:"🚀 Salto Cohete",rarity:"mythic",price:6e3,cooldown:14e3},{id:"fury",name:"🔥 Furia de Campeón",rarity:"mythic",price:7500,cooldown:2e4},{id:"ghost",name:"👻 Paso Fantasma",rarity:"mythic",price:9e3,cooldown:18e3},{id:"explosive",name:"🔫 Munición Explosiva",rarity:"legendary",price:15e3,cooldown:22e3},{id:"vortex",name:"🧲 Vórtice de Atracción",rarity:"legendary",price:2e4,cooldown:18e3},{id:"godmode",name:"👑 Modo Dios del Ring",rarity:"legendary",price:35e3,cooldown:3e4}],vl=Object.fromEntries(_h.map(n=>[n.id,n]));function Js(n){return Rv+(Math.max(1,Math.min(xl,n))-1)*1e3}function Pv(n,e){return e>=xl?null:n.price===0?Math.round(500*Math.pow(2.5,e-1)):Math.round(n.price*Math.pow(2.5,e-1))}const $t={x:.34,y:-.3,z:-.18},Bc=.6;function rd(n,e,t){return new D(...n).multiplyScalar(e).applyEuler(new Dn(t[0],t[1],t[2]))}const sd={grenade:{grip:[0,-.08,.02],rot:[.12,0,0]},bomb:{grip:[0,-.08,.02],rot:[.12,0,0]},molotov:{grip:[0,-.04,.02],rot:[.2,0,0]},c4:{grip:[0,-.02,.02],rot:[.35,0,0]},medkit:{grip:[0,-.02,.02],rot:[.35,0,0]},bandage:{grip:[0,-.03,.02],rot:[.12,0,0]}},Lv=new D(0,0,-1),Ba={x:-.34-.08,y:$t.y-.1,z:$t.z},Dv=new sr().setFromAxisAngle(new D(0,0,1),-.55);function Iv(n){const e=n.weapon;if(!e||!n.twoHanded||!n.weaponBase)return null;const t=n.foregripLocal?n.foregripLocal.clone().applyEuler(e.rotation).add(e.position):new D(n.leftHandHome.x,n.leftHandHome.y,n.leftHandHome.z);return n.rightArm.updateWorldMatrix(!0,!1),n.rig.worldToLocal(n.rightArm.localToWorld(t))}function Uv(n,e){const t=new D(Ba.x,Ba.y,Ba.z),i=e.clone().sub(t),o=Math.max(.3,i.length());n.leftArm.position.copy(t),n.leftArm.quaternion.setFromUnitVectors(Lv,i.normalize()),n.leftArm.quaternion.multiply(Dv);const r=n.leftArm.userData.forearm;r&&(r.scale.z=Kt.clamp(o/Bc,1,3));const s=n.leftArm.userData.fist;s&&(s.position.z=-o)}function ti(n,e){return new ie(n,e)}function ad(n,e){if(typeof n=="number"&&Number.isFinite(n))return new tt(n);if(typeof n=="string"){const t=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(t)||/^[0-9a-f]{3}$/i.test(t))return new tt(`#${t}`)}return new tt(e)}function cd(n,e=!1){const t=new me,i=new De({color:15186073,roughness:.82}),o=new De({color:n,roughness:.78}),r=new De({color:2377082,roughness:.7}),s=new De({color:15920608,roughness:.9}),a=new De({color:12597803,roughness:.6}),c=new De({color:3108804,roughness:.6}),l=e?-1:1,u=new me,d=ti(new Wi(.098,.16,6,14),o);d.rotation.x=Math.PI/2,d.position.z=-.14,u.add(d);const h=ti(new Pt(.104,.104,.045,14),r);h.rotation.x=Math.PI/2,h.position.z=-.26,u.add(h);const p=ti(new Wi(.072,.14,6,14),i);p.rotation.x=Math.PI/2,p.position.z=-.38,u.add(p);const g=ti(new Pt(.066,.066,.07,14),s);g.rotation.x=Math.PI/2,g.position.z=-.5,u.add(g);const _=ti(new Pt(.068,.068,.014,14),a);_.rotation.x=Math.PI/2,_.position.z=-.478,u.add(_);const m=ti(new Pt(.068,.068,.014,14),c);m.rotation.x=Math.PI/2,m.position.z=-.522,u.add(m),t.add(u);const f=new me;f.position.set(0,0,-.6);const E=ti(new Et(.088,16,12),i);E.scale.set(1,.92,1.08),f.add(E);for(let w=0;w<4;w+=1){const A=ti(new Et(.021,10,8),i);A.position.set((-.042+w*.028)*(e?-1:1),.042,-.055),f.add(A)}const b=new me;b.position.set(l*.072,.006,-.028);const v=ti(new Wi(.026,.05,6,10),i);v.rotation.x=Math.PI/2,v.rotation.z=l*.55,b.add(v);const R=ti(new Et(.026,10,8),i);return R.position.set(l*.018,0,-.052),b.add(R),f.add(b),t.add(f),t.userData.forearm=u,t.userData.fist=f,t.userData.thumb=b,t.userData.mirror=e,t.userData.materials={skin:i,cloth:o,clothDark:r},t}function Gt(n,e,t){const i=Kt.clamp((t-n)/(e-n),0,1);return i*i*(3-2*i)}function vr(n,e){const t=n.userData.fist;t&&t.scale.setScalar(1-e*.08);const i=n.userData.thumb;i&&(i.rotation.x=-e*.3)}function Nv(n,e=null){const t=new me,i=cd(3235228,!0),o=cd(3235228,!1);i.position.set(-.34,$t.y,$t.z),o.position.set($t.x,$t.y,$t.z),t.add(i,o),n.add(t);const r=s=>{const a=ad(s?.skinColor??s?.skin,15186073),c=ad(s?.shirtColor??s?.sleeve??s?.sleeveColor,3235228),l=c.clone().multiplyScalar(.62);for(const u of[i,o]){const d=u.userData.materials;d&&(d.skin.color.copy(a),d.cloth.color.copy(c),d.clothDark.color.copy(l))}};return e&&r(e),{rig:t,leftArm:i,rightArm:o,setPalette:r,action:"idle",actionStarted:0,combo:0,weapon:null,weaponBase:null,ads:0,bob:0,move:0,crouch:0,air:0,dashLean:0,swayX:0,swayY:0,twoHanded:!1,presetName:"item",hideLeftPreset:!1,dualParts:null,leftAnchorRot:null,reloadHand:0,leftHandHome:{x:-.34,y:$t.y,z:$t.z},lastShot:0,shotCount:0,spin:0,lastNow:performance.now(),setWeapon(s,a="item"){const c={gun1h:{scale:1.81,grip:[0,-.07,.05],rot:[.04,.08,.05],twoHanded:!1},gun2h:{scale:1.6,grip:[0,-.08,.12],foregrip:[0,-.01,-.36],rot:[.04,.08,.05],leftRot:[.14,-.55,-.28],twoHanded:!0},duals:{scale:1.81,grip:[.06,-.07,.045],foregrip:[-.06,-.07,.045],rot:[.04,.05,.05],twoHanded:!0},melee:{scale:1.19,grip:[0,-.06,.18],rot:[.42,-.2,.12],twoHanded:!1},melee2h:{scale:1.19,grip:[0,-.11,.1],foregrip:[0,-.13,.3],rot:[.35,-.3,.1],twoHanded:!0},chair:{scale:1,grip:[.17,.02,.06],foregrip:[-.17,.02,.06],rot:[.12,-.22,.04],twoHanded:!0},item:{scale:1.63,grip:[0,-.08,.02],rot:[.12,0,0],twoHanded:!1}},u={...c[a]??c.item};if(s&&s.userData.barrels&&(u.grip=[0,.08,.24],u.foregrip=[0,.14,.08]),this.weapon&&o.remove(this.weapon),this.weapon=s,this.presetName=a,this.twoHanded=!!u.twoHanded&&!!s,this.dualParts=null,this.hideLeftPreset=!!s&&(a==="gun1h"||a==="melee"||a==="item"),s&&s.userData.itemId&&sd[s.userData.itemId]){const d=sd[s.userData.itemId];u.grip=d.grip,u.rot=d.rot}if(this.leftAnchorRot=u.leftRot?new Dn(...u.leftRot):new Dn(.12,-.5,.15),s){s.scale.setScalar(u.scale);const d=rd(u.grip,u.scale,u.rot),h=[$t.x-d.x,$t.y-d.y,$t.z-Bc-d.z];if(s.position.set(...h),s.rotation.set(...u.rot),this.weaponBase={pos:h,rot:u.rot.slice()},u.foregrip){const p=rd(u.foregrip,u.scale,u.rot);this.leftHandHome={x:h[0]+p.x,y:h[1]+p.y,z:h[2]+p.z},this.foregripLocal=new D(...u.foregrip).multiplyScalar(u.scale)}else this.leftHandHome={x:-.34,y:$t.y,z:$t.z},this.foregripLocal=null;o.add(s),a==="duals"&&(this.dualParts=s.children.map(p=>({slide:p.userData.slide??null,slideHome:p.userData.slideHome??null,magazine:p.userData.magazine??null,magazineHome:p.userData.magazineHome??null})))}},play(s,a=performance.now()){s==="attack"&&(this.combo+=1),s==="reload"&&(this.reloadHand=(this.reloadHand??0)+1),s==="shoot"&&(this.lastShot=a,this.shotCount+=1),this.action=s,this.actionStarted=a},update(s=performance.now()){const a=Math.min(.05,Math.max(.001,(s-this.lastNow)/1e3));this.lastNow=s;const c=1e3/40;for(this.stepClock===void 0&&(this.stepClock=s-c,this.stepAccum=c),this.stepAccum=Math.min(this.stepAccum+a*1e3,c*3);this.stepAccum>=c;)this.stepAccum-=c,this.stepClock+=c;const l=this.stepClock,u=Math.max(0,(l-this.actionStarted)/1e3),h=Math.max(0,1-u/({block:.16,shoot:.16,equip:.35,attack:.3,land:.28,throw:.5,heal:1.05,detonate:.4,inspect:.4,celebrate:.35}[this.action]??.3)),p=this.action==="shoot"&&h>0?Math.sin(Math.min(1,u/.12)*Math.PI):0,g=Math.min(1,a*40);this.smoothFade=(this.smoothFade??0)+(h-(this.smoothFade??0))*g,this.smoothKick=(this.smoothKick??0)+(p-(this.smoothKick??0))*g;const _=this.smoothFade,m=this.smoothKick;this.leftArm.rotation.set(0,0,0),this.rightArm.rotation.set(0,0,0),this.leftArm.position.set(-.34,$t.y,$t.z),this.rightArm.position.set($t.x,$t.y,$t.z);for(const F of[this.leftArm,this.rightArm])F.userData.fist&&(F.userData.fist.rotation.z=0,F.userData.fist.position.z=-Bc),F.userData.forearm&&F.userData.forearm.scale.set(1,1,1);let f=0,E=0,b=0,v=1,R=0,w=0;const A=this.ads??0,I=Math.min(this.move??0,1.6),y=this.crouch??0,M=Math.min(1,I)*(1-.4*y),L=I>1.2?105:y>.5?220:165;this.cadence=(this.cadence??165)+(L-(this.cadence??165))*g;const z=l/this.cadence;this.action==="reload"&&(f=(Gt(0,.35,u)-Gt(1.15,1.4,u))*.55,E=Gt(.35,.7,u)*(1-Gt(.75,1.05,u)),w=Gt(1.05,1.2,u)*(1-Gt(1.25,1.38,u)),b=w,v=1-Gt(.35,.55,u)+Gt(.9,1.1,u),R=Gt(.3,.5,u)*(1-Gt(.8,1,u))),this.leftArm.visible=!this.hideLeftPreset||this.action==="reload"&&R>.02||this.action==="heal";const H=this.action==="reload"&&this.dualParts?(this.reloadHand%2===0?-1:1)*.22*(f/.55):0;if(this.weapon&&this.weaponBase){const F=this.weaponBase,oe=m*.007,_e=this.action==="reload"&&E>.3&&E<.95?Math.sin(l/24)*.006:0;this.weapon.position.x=F.pos[0]+(.02-F.pos[0])*A-this.swayX*4e-4,this.weapon.position.y=F.pos[1]+(.09-F.pos[1])*A+Math.sin(l/620)*.004,this.weapon.position.z=F.pos[2]+oe+Math.sin(z+Math.PI)*.025*M+_e,this.weapon.rotation.x=F.rot[0]+f-m*.012+this.swayY*8e-4,this.weapon.rotation.y=F.rot[1]*(1-A)+this.swayX*8e-4,this.weapon.rotation.z=F.rot[2]+.3*(this.action==="reload"?f/.55:0)*.5+H,this.weapon.visible=!(this.action==="throw"&&u>=.22)}if(this.action==="attack"&&_>0){const F=this.combo%2===0,oe=Math.sin(Math.min(1,u/.3)*Math.PI)*_;if(this.twoHanded&&this.weapon){const _e=oe;this.rightArm.position.z-=_e*.5,this.rightArm.position.y+=_e*.12,this.rightArm.rotation.x=-.85*_e,this.rightArm.rotation.z=-1.15*_e;const qe=this.leftArm.position;this.leftArm.position.set(qe.x,qe.y+_e*.1,qe.z-_e*.42),this.leftArm.rotation.set(-.75*_e,0,.85*_e),vr(this.rightArm,.9),vr(this.leftArm,.9)}else this.rightArm.position.z-=oe*.44,this.rightArm.rotation.y=(F?-.9:.2)*oe,this.rightArm.rotation.x=-.32*oe,this.rightArm.rotation.z=(F?-1.1:.4)*oe,this.leftArm.rotation.x=-.5*oe,this.leftArm.position.z-=.14*oe}else if(this.action==="block"&&_>0)this.leftArm.position.set(-.2,-.18,-.62),this.rightArm.position.set(.2,-.18,-.62),this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.45;else if(this.action==="shoot"&&_>0)this.rightArm.position.z+=.011*m,this.rightArm.rotation.x-=.032*m,this.leftArm.position.z+=.006*m,this.leftArm.rotation.x-=.017*m;else if(this.action==="equip"&&_>0){const F=Math.max(0,1-u/.32);this.rightArm.position.y-=.3*F,this.rightArm.rotation.x+=.95*F,this.leftArm.rotation.x+=.35*F}else if(this.action==="land"&&_>0){const F=Math.sin(Math.min(1,u/.28)*Math.PI)*_;this.rightArm.position.y-=.16*F,this.leftArm.position.y-=.16*F,this.rightArm.rotation.x+=.5*F,this.leftArm.rotation.x+=.5*F}else if(this.action==="reload"){const F=f/.55;this.rightArm.position.y-=.06*F,this.rightArm.rotation.z=.32*F,this.rightArm.rotation.x=.18*F;const oe=this.leftArm.position;this.leftArm.position.set(oe.x-.06*R,oe.y-.3*R-.12*(1-Gt(1.05,1.25,u))*Gt(1,1.1,u),oe.z-.1*R),this.leftArm.rotation.set(-.9*R+.5*w,0,0),u>1.38&&(this.action="idle")}else if(this.action==="throw"&&_>0){const F=Gt(0,.22,u)*(1-Gt(.22,.34,u)),oe=Gt(.24,.42,u);this.rightArm.position.z+=F*.28-oe*.6,this.rightArm.position.y+=F*.16-oe*.06,this.rightArm.rotation.x=.55*F-.75*oe,this.rightArm.rotation.z=-.35*F}else if(this.action==="detonate"&&_>0){const F=Math.sin(Math.min(1,u/.32)*Math.PI);this.rightArm.position.z-=.16*F,this.rightArm.position.y-=.04*F,this.rightArm.rotation.x=-.5*F}else if(this.action==="heal"&&_>0){const F=Gt(0,.3,u)*(1-Gt(.78,1.02,u));this.rightArm.position.set(.3-.18*F,-.3+.1*F,-.18-.3*F),this.leftArm.position.set(-.34+.18*F,-.3+.08*F,-.18-.32*F),this.rightArm.rotation.x=-.5*F,this.leftArm.rotation.x=-.55*F,this.leftArm.rotation.z=.3*F}else if(this.action==="emote"){const F=Math.sin(u*13),oe=1-Gt(1.55,1.8,u);this.rightArm.position.y+=.16*oe,this.rightArm.position.z+=.06*oe,this.rightArm.rotation.z=(-1.15+F*.5)*oe,this.leftArm.rotation.z=.4*oe,this.weapon&&(this.weapon.rotation.x+=.55*oe),u>1.8&&(this.action="idle")}else if(this.action==="inspect"){const F=Gt(.08,.4,u)*(1-Gt(1.7,2.05,u));this.weapon&&this.weaponBase&&(this.weapon.rotation.y=this.weaponBase.rot[1]+.95*F,this.weapon.rotation.z=this.weaponBase.rot[2]-.55*F,this.weapon.rotation.x=this.weaponBase.rot[0]+.3*F,this.weapon.position.x=this.weaponBase.pos[0]-.14*F,this.weapon.position.z=this.weaponBase.pos[2]+.12*F),this.rightArm.rotation.z=-.45*F,this.leftArm.rotation.z=.35*F,u>2.1&&(this.action="idle")}else if(this.action==="celebrate"){const F=Gt(0,.25,u)*(1-Gt(1.1,1.45,u)),oe=Math.sin(u*14)*.07*F;this.rightArm.position.y+=.32*F+oe,this.rightArm.position.z+=.1*F,this.rightArm.rotation.z=-.95*F,this.rightArm.rotation.x=-.4*F,this.leftArm.position.y+=.1*F,this.leftArm.rotation.z=-.35*F,u>1.5&&(this.action="idle")}else this.action!=="idle"&&(this.action="idle");const q=!["block","reload","attack","throw","heal","detonate","inspect","celebrate"].includes(this.action);if(this.weapon&&!this.twoHanded&&q&&(this.leftArm.position.set(-.42,-.6,-.28),this.leftArm.rotation.set(.4,.15,-.1),vr(this.leftArm,.5)),!this.weapon&&this.action==="idle"&&(this.rightArm.position.set(.3,-.58,-.2),this.leftArm.position.set(-.3,-.58,-.2),this.rightArm.rotation.x=.9,this.leftArm.rotation.x=.9,this.rightArm.rotation.z=-.15,this.leftArm.rotation.z=.15),(this.dashLean??0)!==0){const F=this.dashLean;this.rig.rotation.z+=-F*.09,this.rightArm.rotation.z-=.3*F,this.leftArm.rotation.z-=.3*F,this.rightArm.position.x+=.05*F,this.dashLean=Math.abs(F)<.01?0:F*Math.max(0,1-a*5)}const Z=this.air??0;Z>.01&&(this.leftArm.position.y+=.12*Z,this.rightArm.position.y+=.08*Z,this.leftArm.rotation.x-=.55*Z,this.rightArm.rotation.x-=.35*Z),y>.01&&(this.rig.position.y=-.16*y,this.rightArm.position.y-=.05*y,this.leftArm.position.y-=.05*y);const X=A*(1-E*.9);if(X>.001&&(this.rightArm.position.x+=(.1-this.rightArm.position.x)*X,this.rightArm.position.y+=.12*X,this.rightArm.position.z+=.08*X),M>.01){const F=Math.sin(z)*.05*M;this.leftArm.position.z+=F,this.rightArm.position.z-=F,this.leftArm.position.y+=Math.abs(Math.cos(z))*.02*M,this.rightArm.position.y+=Math.abs(Math.sin(z))*.02*M,this.leftArm.position.x+=Math.sin(z)*.045*M}this.leftArm.position.y+=Math.sin(l/900)*.006,this.rightArm.position.y+=Math.sin(l/900+.8)*.006;const ce=this.bob??0;if(this.rig.rotation.z=ce>0?Math.sin(l/190)*.012*ce:0,ce>0&&(this.leftArm.position.y+=Math.sin(l/95)*.03*ce,this.rightArm.position.y+=Math.sin(l/95+1.7)*.03*ce),this.rig.rotation.x=-this.swayY*.0016,this.rig.rotation.y=-this.swayX*.0016,q&&v>=1){const F=Iv(this);F&&Uv(this,F)}this.action!=="attack"&&(vr(this.rightArm,this.weapon?.78:.42),vr(this.leftArm,this.twoHanded&&this.action!=="block"?.78:.3));const W=this.weapon;if(W){const F=W.userData;if(this.dualParts){const oe=this.action==="reload"?this.reloadHand%2===0?1:0:-1;this.dualParts.forEach((_e,qe)=>{const pt=qe===oe;_e.magazine&&_e.magazineHome&&(_e.magazine.position.y=_e.magazineHome.y-(pt?E*.5:0),_e.magazine.position.z=_e.magazineHome.z+(pt?E*.12:0),_e.magazine.visible=!pt||E<.92),_e.slide&&_e.slideHome&&(_e.slide.position.z=_e.slideHome.z+(pt?b*.06:qe===0?m*.05:0))})}else F.magazine&&F.magazineHome&&(F.magazine.position.y=F.magazineHome.y-E*.5,F.magazine.position.z=F.magazineHome.z+E*.12,F.magazine.visible=E<.92),F.slide&&F.slideHome&&(F.slide.position.z=F.slideHome.z+Math.max(m*.05,b*.06));if(F.bolt&&F.boltHome&&(F.bolt.position.z=F.boltHome.z+b*.07),F.drum&&(F.drum.rotation.z=this.shotCount*1.05+b*1.2),F.barrels){const oe=s-this.lastShot<200?14:2;this.spin+=(oe-this.spin)*Math.min(1,a*6),F.barrels.rotation.z+=this.spin*a}F.flash&&this.action!=="shoot"&&(F.flash.visible=s-this.lastShot<60)}}}}function Fv({camera:n,playerRoot:e,head:t,canvas:i}){n.position.set(0,1.62,0),e.add(n),t&&(t.visible=!1);const o=Nv(n),r=76;let s=0,a=0,c=!1,l=0,u=0,d=!1,h=0,p=0,g=0,_=0,m=1;const f=v=>{c&&(s-=v.movementX*.0022*m,a=Kt.clamp(a-v.movementY*.002*m,-1.35,1.35),h+=v.movementX,p+=v.movementY,n.rotation.set(a,s,0,"YXZ"))},E=()=>{c=document.pointerLockElement===i},b=()=>{!("ontouchstart"in window)&&document.pointerLockElement!==i&&i.requestPointerLock()};return i.addEventListener("click",b),document.addEventListener("mousemove",f),document.addEventListener("pointerlockchange",E),{camera:n,rig:o,get yaw(){return s},set yaw(v){s=v,n.rotation.set(a,s,0,"YXZ")},lookBy(v,R){s-=v*.004*m,a=Kt.clamp(a-R*.004*m,-1.35,1.35),h+=v*2.5,p+=R*2.5,n.rotation.set(a,s,0,"YXZ")},get sensitivity(){return m},set sensitivity(v){m=Math.min(3,Math.max(.2,Number(v)||1))},setAim(v){l=v?1:0},setScope(v){d=!!v},getSway(){return{x:g,y:_}},updateView(v,R){u+=(l-u)*Math.min(1,v*10);const w=d?1:0,A=r-u*24-w*26+(R?5:0);Math.abs(n.fov-A)>.03&&(n.fov+=(A-n.fov)*Math.min(1,v*9),n.updateProjectionMatrix()),g+=(h-g)*Math.min(1,v*14),_+=(p-_)*Math.min(1,v*14),h*=Math.max(0,1-v*8),p*=Math.max(0,1-v*8)},dispose(){i.removeEventListener("click",b),document.removeEventListener("mousemove",f),document.removeEventListener("pointerlockchange",E),document.pointerLockElement===i&&document.exitPointerLock()}}}const _s=1e3/40,ld=4e4,ud="lucha-libre:trailer-v2",qt=(n,e,t)=>new D(n,e,t),ct=Kt.lerp,kc=n=>Math.min(1,Math.max(0,n)),Ml=n=>n*n*(3-2*n),Ni=(n,e,t)=>Ml(kc((n-e)/(t-e))),ko={x:.18,y:1.3,z:.45},Ho={x:.2,y:1.28,z:.45},Ov=[1800,5e3,5740,27450,27600,27750,30050,30200,30350];function dd(n,e,t){const i=new me,o=new ie(new at(.12,e,n),new De({color:t,roughness:.45,metalness:.55}));i.add(o);const r=new ie(new at(.09,.2,.1),new De({color:2895670,roughness:.8}));return r.position.set(0,-e/2-.08,n*.28),i.add(r),i}function hd(){const n=new me,e=new ie(new Wi(.13,.46,4,10),new De({color:3235228,roughness:.85}));e.position.y=-.26,e.castShadow=!0,n.add(e);const t=new ie(new Pt(.145,.13,.09,10),new De({color:2377082,roughness:.9}));t.position.y=-.5,n.add(t);const i=new ie(new Et(.14,12,10),new De({color:14989722,roughness:.7}));return i.position.y=-.6,i.castShadow=!0,n.add(i),n}function fd(n,e,t){if(n<=e[0][0]){t.pos.set(e[0][1],e[0][2],e[0][3]),t.rx=e[0][4],t.rz=e[0][5];return}for(let o=0;o<e.length-1;o+=1){const r=e[o],s=e[o+1];if(n>=r[0]&&n<=s[0]){const a=Ml((n-r[0])/(s[0]-r[0]));t.pos.set(ct(r[1],s[1],a),ct(r[2],s[2],a),ct(r[3],s[3],a)),t.rx=ct(r[4],s[4],a),t.rz=ct(r[5],s[5],a);return}}const i=e[e.length-1];t.pos.set(i[1],i[2],i[3]),t.rx=i[4],t.rz=i[5]}const zv=[[0,-.4,1.52,.02,.35,.12],[300,-.4,1.52,.02,.35,.12],[1100,-.34,1.35,.08,.05,.05],[1200,-.34,1.35,.08,.05,.05],[1800,-.25,1.52,.05,1.05,-.45],[2400,-.4,1.52,.02,.35,.12],[3e3,-.4,1.52,.02,.35,.12],[3400,-.34,1.35,.08,.05,.05],[3550,-.34,1.35,.08,.05,.05],[5e3,-.25,1.52,.05,1.05,-.45],[5300,-.05,1.55,.14,.35,-.6],[5480,-.05,1.55,.3,.3,-.6],[5750,-.4,1.52,.02,.35,.12],[6600,-.4,1.52,.02,.35,.12],[7e3,-.3,1.4,.06,.4,0],[7400,-.4,1.52,.02,.35,.12]],Bv=[[0,.42,1.45,.04,.25,-.15],[300,.36,1.44,.14,.85,-.2],[2400,.42,1.45,.04,.25,-.15],[3e3,.42,1.45,.04,.25,-.15],[3400,.36,1.44,.14,.85,-.2],[6600,.36,1.44,.14,.85,-.2],[6900,.42,1.45,.04,.25,-.15]],ka=qt(3,.35,-11),Ha=qt(-4.5,.35,-7);function kv({scene:n,camera:e,playerRoot:t,head:i,parachute:o,rig:r,onDone:s}){const a=document.querySelector("#cinema"),c=document.querySelector("#cinema-subtitle"),l=document.querySelector("#cinema-final"),u=document.querySelector("#cinema-skip");let d=!1,h=0,p=0,g=null,_=0,m=-1,f=null,E=e.fov,b=[],v=[];const R=dd(.34,.13,3356735),w=dd(.85,.15,4863268);R.position.set(ko.x,ko.y,ko.z),w.position.set(Ho.x,Ho.y,Ho.z),R.visible=!1,w.visible=!1,t.add(R,w);const A=hd(),I=hd();t.add(A,I);const y=new ie(new Et(.13,10,8),new De({color:5913130,roughness:.7,metalness:.3}));y.position.set(.28,1.34,.42),y.visible=!1,t.add(y);function M(Y,re){vv();const Q=new ie(new Et(.6,14,10),new It({color:16761963,transparent:!0,opacity:1}));Q.position.copy(Y),n.add(Q),v.push({mesh:Q,kind:"flash",born:re,growth:9,life:.45});for(let T=0;T<10;T+=1){const x=new ie(new Et(.7+Math.random()*.7,10,8),new De({color:3948616,transparent:!0,opacity:.75,roughness:1}));x.position.copy(Y).add(qt((Math.random()-.5)*2.4,.3+Math.random()*.6,(Math.random()-.5)*2.4)),n.add(x),v.push({mesh:x,kind:"smoke",born:re+Math.random()*500,drift:qt((Math.random()-.5)*.8,1.1+Math.random()*.9,(Math.random()-.5)*.8)})}}function L(Y){const re=new ie(new Et(.2,8,6),new It({color:16769696,transparent:!0,opacity:1}));re.position.copy(t.position).add(qt(.3,1.3,-.2)),n.add(re),v.push({mesh:re,kind:"flash",born:Y,growth:2.5,life:.16})}function z(Y,re,Q){const T=new Jt().setFromPoints([Y,re]),x=new cl(T,new Xs({color:16765562,transparent:!0,opacity:.95}));n.add(x),v.push({mesh:x,kind:"tracer",born:Q})}function H(Y){L(Y);const re=t.position.clone().add(qt(.3,1.2,-.2)),Q=[qt(2,.7,-9),qt(5,.6,-14),qt(-3,.9,-6),qt(0,1.4,-11.5)];for(let T=0;T<3;T+=1){const x=Q[Math.floor(Math.random()*Q.length)];z(re,x,Y+T*90)}gh("ak27")}function q(Y,re){const Q=new ie(new Et(.16,10,8),new De({color:5913130,roughness:.7,metalness:.3}));Q.position.copy(t.position).add(qt(0,1.4,0)),n.add(Q),b.push({mesh:Q,from:Q.position.clone(),to:Y,thrown:re})}const Z=[{at:120,run:()=>gl()},{at:300,run:()=>{R.visible=!0,vi("mag")}},{at:1100,run:()=>vi("mag")},{at:1800,run:()=>vi("mag")},{at:2400,run:()=>{R.visible=!1,vi("holster")}},{at:3e3,run:()=>{w.visible=!0,vi("draw")}},{at:3400,run:()=>vi("mag")},{at:5e3,run:()=>vi("mag")},{at:5300,run:()=>gv()},{at:7e3,run:()=>vi("mag")},{at:19200,run:()=>_v()},{at:24e3,run:()=>{o.visible=!0,od(),xv()}},{at:25500,run:()=>{y.visible=!0}},{at:26200,run:()=>{y.visible=!1,q(ka,26200)}},{at:26850,run:()=>M(ka,26850)},{at:27400,run:()=>H(27400)},{at:27950,run:()=>H(27950)},{at:29e3,run:()=>{y.visible=!0}},{at:29600,run:()=>{y.visible=!1,q(Ha,29600)}},{at:30250,run:()=>M(Ha,30250)},{at:30550,run:()=>H(30550)},{at:32500,run:()=>{l&&(l.textContent="🔥 ¡LA BATALLA COMIENZA AHORA! ÚNETE A TU EQUIPO, CONQUISTA EL RING Y CONVIÉRTETE EN LEYENDA 🏆"),l?.classList.add("show"),Sv()}},{at:35200,run:()=>{o.visible=!1;for(let Y=0;Y<4;Y+=1){const re=new ie(new Et(.4+Math.random()*.3,8,6),new De({color:9078135,transparent:!0,opacity:.5,roughness:1}));re.position.copy(t.position).add(qt((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4)),n.add(re),v.push({mesh:re,kind:"smoke",born:35200,drift:qt((Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2)})}}},{at:39200,run:()=>a?.classList.add("fade")}],X=[{at:0,text:"PREPÁRATE PARA EL COMBATE"},{at:10200,text:"ABORDA EL HELICÓPTERO DE DESPLIEGUE"},{at:18200,text:"SALTA, DOMINA EL CIELO Y LAS CALLES"},{at:31800,text:""}];function ce(Y,re){if(Y<1e4){re.pos.set(0,65,8),re.yaw=0;return}if(Y<13600){const Q=Ni(Y,1e4,13600);re.pos.set(ct(0,6.3,Q),65+Math.abs(Math.sin(Y/130))*.1,ct(8,2.2,Q)),re.yaw=ct(0,-Math.PI/2,Q);return}if(Y<18e3){re.pos.set(6.3,65+Math.sin(Y/420)*.03,2.2),re.yaw=-Math.PI/2;return}if(Y<19400){const Q=Ml(kc((Y-18e3)/1400));re.pos.set(ct(6.3,9.9,Q),65+Math.sin(Q*Math.PI)*.35,ct(2.2,-.9,Q)),re.yaw=-Math.PI/2;return}if(Y<24e3){const Q=(Y-19400)/4600;re.pos.set(ct(9.9,6.8,Q),65-27.5*Q*Q,ct(-.9,-7.5,Q)),re.yaw=Math.PI*.9;return}if(Y<32e3){const Q=(Y-24e3)/8e3;re.pos.set(ct(6.8,4,Q),37.5-33*Q,ct(-7.5,-12.5,Q)),re.yaw=Math.PI;return}if(Y<35200){const Q=(Y-32e3)/3200;re.pos.set(ct(4,4.4,Q),Math.max(0,4.5-4.5*Q),ct(-12.5,-13,Q)),re.yaw=Math.PI;return}re.pos.set(4.4,0,-13),re.yaw=Math.PI}function W(Y){let re=0;for(const Q of Ov){const T=(Y-Q)/260;T>0&&T<1&&(re=Math.max(re,Math.sin(T*Math.PI)))}return re}const F={pos:qt(0,0,0),rx:0,rz:0},oe={pos:qt(0,0,0),rx:0,rz:0};function _e(Y){const re=Y<1e4;A.visible=re,I.visible=re,re&&(fd(Y,zv,F),A.position.copy(F.pos),A.rotation.set(F.rx,0,F.rz),fd(Y,Bv,oe),I.position.copy(oe.pos),I.rotation.set(oe.rx,0,oe.rz))}function qe(Y){const re=W(Y);if(R.visible){const Q=Ni(Y,300,700);R.position.set(ko.x,ct(1.05,ko.y,Q)+Math.sin(Y/150)*.012,ko.z+re*.06),R.rotation.x=re*.14-(1-Q)*.5}if(w.visible){const Q=Ni(Y,3e3,3400);w.position.set(Ho.x,ct(.72,Ho.y,Q)+Math.sin(Y/170)*.014,ct(.6,Ho.z,Q)+re*.07),w.rotation.x=re*.12-(1-Q)*.6}}function pt(Y){for(const re of b){const Q=kc((Y-re.thrown)/1100);re.mesh.position.lerpVectors(re.from,re.to,Q),re.mesh.position.y+=Math.sin(Q*Math.PI)*3,re.mesh.rotation.x+=.22}}function At(Y){for(let re=v.length-1;re>=0;re-=1){const Q=v[re],T=(Y-Q.born)/1e3;T<0||(Q.kind==="flash"?(Q.mesh.scale.setScalar(1+T*(Q.growth??9)),Q.mesh.material.opacity=Math.max(0,1-T/(Q.life??.45)*1.15),T>(Q.life??.45)&&(n.remove(Q.mesh),v.splice(re,1))):Q.kind==="tracer"?(Q.mesh.material.opacity=Math.max(0,.95-T*4.5),T>.22&&(n.remove(Q.mesh),Q.mesh.geometry.dispose(),Q.mesh.material.dispose(),v.splice(re,1))):(Q.mesh.position.addScaledVector(Q.drift,_s/1e3),Q.mesh.scale.setScalar(1+T*.7),Q.mesh.material.opacity=Math.max(0,.75-T*.34),T>2.3&&(n.remove(Q.mesh),v.splice(re,1))))}}const dt={pos:qt(0,65,8),yaw:0},K=qt(0,0,0),te=qt(0,0,0),we=qt(0,0,0),ke=qt(0,0,0),Ue=qt(0,0,0);function ot(Y){ce(Y,dt),t.position.copy(dt.pos),t.rotation.y=dt.yaw,i&&(i.visible=Y>=1e4),_e(Y),qe(Y),pt(Y),At(Y);let re=58;if(Y<1e4){const Q=Math.sin(Y/620)*.03;K.copy(t.position).add(we.set(.02,1.66+Q*.4,-.32)),te.copy(t.position).add(ke.set(.12,1.18+Q,1.6)),re=64}else if(Y<14e3){const Q=Ni(Y,1e4,14e3);K.copy(t.position).add(we.set(ct(-3.1,-2.4,Q),ct(2,1.75,Q),ct(2.8,2,Q))),te.copy(t.position).add(ke.set(0,1.15,0)),re=58}else if(Y<18e3){const Q=Ni(Y,14e3,18e3);K.set(ct(10.5,15.5,Q),ct(66.6,69.2,Q),ct(5.5,-3.5,Q)),te.lerpVectors(Ue.set(6.3,66.3,2.2),ke.set(0,67.5,-3),Q),re=ct(58,66,Q)}else if(Y<19400){const Q=Ni(Y,18e3,19400);K.copy(t.position).add(we.set(ct(3.6,4.6,Q),ct(2.3,2,Q),ct(4.2,3.4,Q))),te.copy(t.position).add(ke.set(0,1.2,0)),re=62}else if(Y<24e3){const Q=Ni(Y,19400,24e3);K.copy(t.position).add(we.set(ct(5.5,4,Q),ct(3.2,2.2,Q),ct(7.5,5.5,Q))),te.copy(t.position),re=72}else if(Y<32e3)K.copy(t.position).add(we.set(4.6,2.4,6.2)),te.copy(t.position),Y>=26500&&Y<27700?te.lerp(ka,.65):Y>=29300&&Y<30500&&te.lerp(Ha,.65),re=68;else{const Q=Ni(Y,32e3,4e4),T=ct(2.3,3.9,Q),x=ct(6.2,7.4,Q);K.set(t.position.x+Math.sin(T)*x,t.position.y+ct(1.7,2.7,Q),t.position.z+Math.cos(T)*x),te.copy(t.position).add(ke.set(0,1.35,0)),re=50}K.x+=Math.sin(Y/700)*.06,K.y+=Math.sin(Y/560)*.05,e.position.copy(K),e.lookAt(te),Math.abs(e.fov-re)>.01&&(e.fov=re,e.updateProjectionMatrix())}function Qt(Y){let re=-1;for(let Q=X.length-1;Q>=0;Q-=1)if(Y>=X[Q].at){re=Q;break}if(!(re===m||!c)){if(m=re,re<0||!X[re].text){c.classList.remove("show");return}c.textContent=X[re].text,c.classList.add("show")}}function C(){for(const Y of v)n.remove(Y.mesh),Y.kind==="tracer"&&(Y.mesh.geometry.dispose(),Y.mesh.material.dispose());v=[];for(const Y of b)n.remove(Y.mesh);b=[]}function bt(){Ev(),od(),C(),t.remove(R,w,y,A,I),o.visible=!1,i&&(i.visible=!1),r&&(r.visible=!0),f&&(f.add(e),e.position.set(0,1.62,0),e.rotation.set(0,0,0),e.fov=E,e.updateProjectionMatrix()),t.position.set(0,65,8),t.rotation.set(0,0,0),a&&(a.hidden=!0,a.classList.remove("play","fade")),c?.classList.remove("show"),l?.classList.remove("show"),document.removeEventListener("keydown",$e),u?.removeEventListener("click",Be),d=!1,s?.()}function $e(Y){Y.code==="Space"&&(Y.preventDefault(),Be())}function Be(){d&&bt()}function Re(){try{return sessionStorage.getItem(ud)===null}catch{return!0}}function Rt(){if(!d){try{sessionStorage.setItem(ud,"1")}catch{}d=!0,h=0,p=0,g=null,_=0,m=-1,C(),E=e.fov,f=e.parent,i&&(i.visible=!0),r&&(r.visible=!1),n.attach(e),document.pointerLockElement&&document.exitPointerLock(),a&&(a.hidden=!1,requestAnimationFrame(()=>a.classList.add("play"))),document.addEventListener("keydown",$e),u?.addEventListener("click",Be)}}function Ce(Y){if(d)for(g===null&&(g=Y),p+=Math.min(200,Y-g),g=Y;p>=_s&&d;){p-=_s,h+=1;const re=h*_s;for(;_<Z.length&&re>=Z[_].at;)Z[_].run(),_+=1;Qt(re),ot(Math.min(re,ld)),re>=ld&&bt()}}return{get active(){return d},shouldPlay:Re,start:Rt,skip:Be,update:Ce}}const Hv=650,Gv=2200,pd=9,Vv=220,Wv=2500,md=13;function qv(n,e,{grounded:t,sprinting:i}){return!t||!i||e<n.slideReadyAt||e<n.slideUntil?!1:(n.slideUntil=e+Hv,n.slideReadyAt=e+Gv,!0)}function Xv(n,e){return e<n.dashReadyAt||e<n.dashUntil?!1:(n.dashUntil=e+Vv,n.dashReadyAt=e+Wv,!0)}const Yv="lucha-libre",$v="lucha-libre:",ht={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Xo=new Set,Ns=new Set,Kv=[],qn=new Map;let Ga={},gd=!1,bs=null,Hc=null;const Gc=new Set,Va=new Set;function cn(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Ji(n){return $v+n}function Wt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function _d(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function Vc(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n;return{skinColor:_d(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:_d(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor)}}function xd(n){if(!n||typeof n!="object"||!n.id)return null;const e=Vc(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return qn.set(n.id,{...qn.get(n.id)||{},...t}),t}function Sr(n){try{n?.game?.setRoomPlayers?.(Array.from(qn.values()))}catch{}}async function xh(){const n=cn();if(n){if(!gd)try{await n.init?.({gameSlug:Yv}),gd=!0}catch{}try{bs=n.env??(typeof n.getEnv=="function"?await n.getEnv():null)??null}catch{bs=n.env??null}try{await n.game?.loadingStart?.()}catch{}let e=null;try{e=await n.auth?.getUser?.()}catch{}if(!e)try{e=await n.auth?.getGuest?.()}catch{}e&&typeof e=="object"&&(ht.id=e.id??e.playerId??ht.id,ht.name=e.name??e.displayName??e.username??ht.name,ht.guest=!!(e.guest??e.isGuest??!1),ht.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const c=await n.avatar?.getOutfitKey?.();c&&(ht.outfit=c,await n.character?.dress?.(c))}catch{}let t=null;try{t=await n.avatar?.getOutfit?.()}catch{}const i={...Vc(e),...Vc(t)};i.skinColor!==null&&i.skinColor!==void 0&&(ht.skinColor=i.skinColor),i.shirtColor!==null&&i.shirtColor!==void 0&&(ht.shirtColor=i.shirtColor);try{const c=Wt(n.api,["loadData","getData","load","get"]),l=c?await c("profile"):null;l&&typeof l=="object"&&localStorage.getItem(Ji("profile"))===null&&localStorage.setItem(Ji("profile"),JSON.stringify(l))}catch{}try{n.chat?.onMessage?.(c=>{Kv.push({...typeof c=="object"?c:{text:String(c)},at:Date.now()})}),n.chat?.attachBubble?.(ht.id)}catch{}try{ht.env=bs}catch{}qn.set(ht.id,{id:ht.id,name:ht.name,outfit:ht.outfit,skinColor:ht.skinColor,shirtColor:ht.shirtColor}),Sr(n);const o=n.game??n,r=Wt(o,["onPlayerJoin","onPlayerJoined"]),s=Wt(o,["onPlayerLeave","onPlayerLeft"]),a=Wt(o,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(r)try{r(c=>{if(xd(c))for(const l of Xo)l(c);Sr(n)})}catch{}if(s)try{s(c=>{const l=typeof c=="object"?c?.id:c;if(l&&qn.delete(l))for(const u of Ns)u(c);Sr(n)})}catch{}if(a)try{a(c=>{if(!Array.isArray(c))return;const l=new Set([ht.id]);for(const u of c){const d=!qn.has(u?.id);if(xd(u)&&d&&u.id!==ht.id)for(const h of Xo)h(u);l.add(u.id)}for(const u of[...qn.keys()])if(!l.has(u)&&qn.delete(u))for(const d of Ns)d({id:u});Sr(n)})}catch{}try{await n.game?.loadingEnd?.(),n.game?.gameplayStart?.()}catch{}for(const c of Xo)c();return ht}for(const e of Xo)e();return ht}function vh(){return ht}function yl(n){return Xo.add(n),()=>Xo.delete(n)}function Mh(n){return Ns.add(n),()=>Ns.delete(n)}function yh(n){if(n&&typeof n=="object"&&n.id){const e=qn.get(n.id)||{};qn.set(n.id,{...e,...n,outfit:e.outfit??ht.outfit,skinColor:e.skinColor??ht.skinColor,shirtColor:e.shirtColor??ht.shirtColor})}return Ga={...Ga,...n},Sr(cn()),Ga}function Sl(){return Array.from(qn.values())}function Sh(n,e){localStorage.setItem(Ji(n),JSON.stringify(e));const t=Wt(cn()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function Eh(n,e=null){const t=localStorage.getItem(Ji(n));return t===null?e:JSON.parse(t)}function El(){return ht.creator||!1}function bh(n=0){const e=Wt(cn()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ji("leaderboard"))||"[]");t.push({id:ht.id,name:ht.name,kills:n,at:Date.now()}),t.sort((i,o)=>o.kills-i.kills),localStorage.setItem(Ji("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function wh(n={}){const e=Wt(cn()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ji("deaths"))||"[]");t.push({at:Date.now(),id:ht.id,...n}),localStorage.setItem(Ji("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function bl(){try{cn()?.game?.gameplayStart?.()}catch{}}function wl(){try{cn()?.game?.gameplayStop?.()}catch{}}function Zv(){return bs}function Th(){const n=cn(),e=Wt(n?.ui,["openMenu"])??Wt(n,["openMenu"]);if(e)try{return e(),Wc(!0),!0}catch{}const t=Wt(n?.portal,["showMenu"]);if(t)try{return t(!0),Wc(!0),!0}catch{}return!1}function Ah(){const n=cn(),e=Wt(n?.portal,["reportEscape","escape","onEscape"])??Wt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Rh(n=!0){const e=cn(),t=Wt(e?.portal,["showMenu"])??Wt(e?.ui,["showMenu"]);if(t)try{return t(!!n),Wc(!!n),!0}catch{}return Th()}function jv(){return ht.outfit??null}function Ch(){return{skinColor:ht.skinColor??null,shirtColor:ht.shirtColor??null,outfit:ht.outfit??null}}function Wc(n){try{Hc?.({open:n})}catch{}}function Ph(n){Hc=n;const e=cn(),t=e?.ui??e,i=Wt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(r=>n?.(typeof r=="object"?r:{open:!!r}))}catch{}const o=Wt(t,["onMenuClose"]);if(o)try{o(()=>n?.({open:!1}))}catch{}return()=>{Hc=null}}function Lh(n){Gc.add(n);const e=cn(),t=e?.character??e?.ui??e,i=Wt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>Jv())}catch{}return()=>Gc.delete(n)}function Jv(){for(const n of[...Gc])try{n()}catch{}}function Dh(n){Va.add(n);const e=cn(),t=e?.emotes??e?.character??e,i=Wt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(o=>{for(const r of[...Va])try{r(o)}catch{}})}catch{}return()=>Va.delete(n)}function Qs(n){const e=Wt(cn()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??ht.outfit}function qc(){const n=cn()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function Ih(n){const e=cn(),t=e?.settings??e,i=Wt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(o=>n?.(o??qc()))}catch{}try{n?.(qc())}catch{}return()=>{}}function Tl(n={}){const e=cn(),t=e?.stats;for(const[r,s]of Object.entries(n)){if(s==null)continue;const a=t?Wt(t,["report","increment","set","track"]):null;if(a)try{Promise.resolve(a(r,s)).catch(()=>{})}catch{}}const i=e?.leaderboard,o=i?Wt(i,["submit","report","setScore","update","post"]):null;if(o)try{Promise.resolve(o(n)).catch(()=>{})}catch{}return n}typeof window<"u"&&(window.Boxity={init:xh,getPlayer:vh,onPlayerJoin:yl,onPlayerLeave:Mh,sendPlayerState:yh,getRoomPlayers:Sl,saveData:Sh,loadData:Eh,isCreator:El,submitScore:bh,reportDeath:wh,gameplayStart:bl,gameplayStop:wl,getPlatformEnv:Zv,openMenu:Th,onMenu:Ph,onReset:Lh,onEmote:Dh,dressOutfit:Qs,getSettings:qc,onSettings:Ih,reportStats:Tl,reportEscape:Ah,showMenu:Rh,getOutfit:jv,getAppearance:Ch});const ki=document.createElement("div");ki.id="death-overlay";document.body.appendChild(ki);const vn=document.querySelector("#world"),bn=new Bx({canvas:vn,antialias:!0});bn.setPixelRatio(Math.min(window.devicePixelRatio,2));bn.shadowMap.enabled=!0;bn.shadowMap.type=zd;bn.outputColorSpace=En;const et=new V0;et.background=new tt(10213887);et.fog=new sl(10213887,90,260);const Yt=new On(76,1,.1,500);et.add(new j0(14217983,6967612,2.15));const ea=new ep(16774105,3.2);ea.position.set(-35,75,35);ea.castShadow=!0;ea.shadow.mapSize.set(2048,2048);et.add(ea);const Mn=(n,e=.82)=>new De({color:n,roughness:e}),Ye=(n,e,t,i,o={})=>{const r=new ie(new at(...e),Mn(t));return r.position.set(...i),r.castShadow=o.castShadow??!0,r.receiveShadow=o.receiveShadow??!0,n.add(r),r},Uh=(n,e,t,i)=>{const o=new ie(new Zi(...e),Mn(t));return o.rotation.x=-Math.PI/2,o.position.y=i,o.receiveShadow=!0,n.add(o),o},nt=new me,Ft=new me;et.add(nt,Ft);Uh(nt,[18,18],4871520,65);Ye(nt,[18,1.1,18],3752526,[0,64.35,0]);const eo=Mn(3042776);Ye(nt,[18,3.2,.5],3752526,[0,66.6,-8.9]);Ye(nt,[.5,3.2,17.8],3752526,[-8.9,66.6,0]);Ye(nt,[.5,3.2,6.3],3752526,[8.9,66.6,-5.75]);Ye(nt,[.5,3.2,6.3],3752526,[8.9,66.6,5.75]);Ye(nt,[18,.35,18],3752526,[0,68.35,0]);Ye(nt,[13.5,1.05,.14],10475759,[0,67.15,-8.6]);Ye(nt,[.14,1.05,12.5],10475759,[-8.6,67.15,0]);Ye(nt,[.14,1.05,4.2],10475759,[8.6,67.15,-6.3]);Ye(nt,[.14,1.05,4.2],10475759,[8.6,67.15,6.3]);Ye(nt,[.6,4,.35],eo,[8.9,66.9,-2.7]);Ye(nt,[.6,4,.35],eo,[8.9,66.9,2.7]);Ye(nt,[.35,.35,5.4],16734017,[8.9,68.1,0]);Ye(nt,[.24,.5,17.4],eo,[-9.1,67.5,0]);Ye(nt,[.24,.5,6],eo,[9.1,67.5,-5.7]);Ye(nt,[.24,.5,6],eo,[9.1,67.5,5.7]);Ye(nt,[6,2.3,2.4],3752526,[0,66.35,10.1]);Ye(nt,[4.4,1.15,.3],10475759,[0,66.95,11.25]);Ye(nt,[1.1,1.1,12.2],3752526,[0,66.9,-15.1]);Ye(nt,[.3,2.7,1.5],eo,[0,68.1,-20.7]);Ye(nt,[.2,.45,3.6],3752526,[0,69.1,-20.3]);for(const n of[-3.7,3.7])Ye(nt,[.32,.32,13.5],5660265,[n,63.5,.4]),Ye(nt,[.16,1.3,.16],5660265,[n,64.2,3.4]),Ye(nt,[.16,1.3,.16],5660265,[n,64.2,-2.6]);Ye(nt,[.55,1.1,.55],2304047,[0,69.05,0]);const ta=new me;for(let n=0;n<4;n+=1){const e=new ie(new at(.5,.08,11.2),Mn(1909030)),t=n*Math.PI/2;e.position.set(Math.sin(t)*5.4,0,Math.cos(t)*5.4),e.rotation.y=t,e.castShadow=!0,ta.add(e)}ta.position.set(0,69.65,0);nt.add(ta);const na=new me;for(const n of[-1,1]){const e=new ie(new at(.08,2.3,.28),Mn(1909030));e.position.y=n*1.05,na.add(e)}na.position.set(.62,67.7,-20.7);nt.add(na);function Qv(n){const e=new me;Ye(e,[3.4,2.6,7.5],3752526,[0,2.6,0]),Ye(e,[2.6,1.5,2.1],10475759,[0,3.35,4.1]),Ye(e,[.8,.8,6.5],3752526,[0,3,-6.2]),Ye(e,[.25,2.2,1.2],n,[0,4.3,-9]),Ye(e,[.2,.45,3.4],3752526,[0,5,-8.6]),Ye(e,[.4,.9,.4],2304047,[0,4.35,0]),Ye(e,[4.2,.5,.9],n,[0,3.3,.2]);for(const o of[-1.3,1.3])Ye(e,[.18,.18,6.2],5660265,[o,.95,.2]),Ye(e,[.14,1.2,.14],5660265,[o,1.55,2.1]),Ye(e,[.14,1.2,.14],5660265,[o,1.55,-1.7]);const t=new me;for(let o=0;o<4;o+=1){const r=new ie(new at(.36,.06,8.2),Mn(1909030)),s=o*Math.PI/2;r.position.set(Math.sin(s)*4,0,Math.cos(s)*4),r.rotation.y=s,t.add(r)}t.position.y=4.95,e.add(t);const i=new me;for(const o of[-1,1]){const r=new ie(new at(.07,1.9,.24),Mn(1909030));r.position.y=o*.9,i.add(r)}return i.position.set(.55,4.2,-9),e.add(i),{group:e,main:t,tail:i}}const ui=Qv(3042776);ui.group.position.set(27,60.5,-6);ui.group.rotation.y=.55;ui.group.visible=!1;et.add(ui.group);function eM(n,e,t,i=1){const o=new me,r=Mn(16055551);for(const[s,a,c,l]of[[0,0,0,2.8],[2.4,.2,.2,2.2],[-2.2,.1,.1,2.1],[.8,1.1,0,2.2]]){const u=new ie(new Et(l,14,11),r);u.position.set(s,a,c),o.add(u)}o.position.set(n,e,t),o.scale.setScalar(i),nt.add(o)}for(let n=0;n<17;n+=1){const e=n*Math.PI*2/17;eM(Math.cos(e)*47,49+n%3*3,Math.sin(e)*47,1.7)}Ye(nt,[.32,.32,.32],4474961,[-7,65.16,5]);const Al=new ie(new Pt(.4,.46,1.85,16),Mn(9517624));Al.position.set(-7,66.15,5);Al.castShadow=!0;nt.add(Al);const Nh=new ie(new Et(.4,16,10),Mn(9517624));Nh.position.set(-7,67.05,5);nt.add(Nh);Ye(nt,[1,.12,.12],7830403,[-7,67.17,5]);const Rl=[{shop:"guns",x:-6,z:-6.5,accent:"#7ec8ff",title:"🏪 ARMERÍA"},{shop:"supplies",x:0,z:-6.5,accent:"#7dffbd",title:"🎒 BOTIQUINES Y BOMBAS"},{shop:"abilities",x:6,z:-6.5,accent:"#d19bff",title:"⚡ TIENDA DE HABILIDADES"},{shop:"ammo",x:6,z:6.5,accent:"#ffd875",title:"🏪 TIENDA DE MUNICIÓN"}];function tM(n,e){const t=document.createElement("canvas");t.width=512,t.height=160;const i=t.getContext("2d");i.fillStyle="#101827",i.fillRect(0,0,512,160),i.strokeStyle=e,i.lineWidth=10,i.strokeRect(8,8,496,144),i.textAlign="center";let o=46;for(i.font=`bold ${o}px Inter, sans-serif`;i.measureText(n).width>470&&o>22;)o-=4,i.font=`bold ${o}px Inter, sans-serif`;i.fillStyle=e,i.fillText(n,256,72),i.fillStyle="#ffd875",i.font="bold 34px Inter, sans-serif",i.fillText("[E] Abrir tienda",256,126);const r=new $0(t);return r.colorSpace=En,r}for(const n of Rl){const e=new me;Ye(e,[2.9,1,1.9],6122322,[0,.5,0]),Ye(e,[2.9,1,1.9],6714714,[0,1.5,0]),Ye(e,[2.7,.9,1.7],5595979,[0,2.45,0]);for(const[i,o]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])Ye(e,[.16,.16,.16],3094056,[i,2.98,o]);const t=new ie(new Zi(3.1,1),new It({map:tM(n.title,n.accent),side:dn}));t.position.set(0,3.55,.1),t.rotation.x=-.22,e.add(t),e.position.set(n.x,65,n.z),nt.add(e)}for(const[n,e,t,i]of[[0,-8.85,18,.24],[0,8.85,18,.24],[-8.85,0,.24,18],[8.85,0,.24,18]])Ye(nt,[t,.22,i],14150133,[n,66.05,e]),Ye(nt,[t,.18,i],12573162,[n,65.55,e]),Ye(nt,[t,.85,i],15923452,[n,65.85,e]);const Wa=new Map;function Cl(n,e={}){const t=`${n}|${e.transparent?1:0}|${e.opacity??1}|${e.roughness??.82}|${e.metalness??.15}`;return Wa.has(t)||Wa.set(t,new De({color:n,roughness:e.roughness??.82,metalness:e.metalness??.15,transparent:!!e.transparent,opacity:e.opacity??1})),Wa.get(t)}function ge(n,e,t,i,o={}){const r=new ie(new at(...e),Cl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=o.receiveShadow??!0,n.add(r),r}function zn(n,e,t,i,o,r,s={}){const a=new ie(new Pt(e,t,i,s.segments??10),Cl(o,s));return a.position.set(...r),a.castShadow=s.castShadow??!1,a.receiveShadow=!0,n.add(a),a}function Fi(n,e,t,i,o={}){const r=new ie(new Et(e,o.segments??9,Math.max(6,(o.segments??9)-2)),Cl(t,o));return r.position.set(...i),r.castShadow=o.castShadow??!1,r.receiveShadow=!0,n.add(r),r}Uh(Ft,[200,200],6928482,0);Ye(Ft,[20,.14,20],15323798,[0,.07,0]);for(const[n,e]of[[-13,0],[13,0],[0,-13],[0,13]])Ye(Ft,[5,.1,5],13877401,[n,.08,e]);const Nt=new me;Nt.position.set(0,0,-25);ge(Nt,[11.6,.5,11.6],8014372,[0,.25,0],{castShadow:!0});ge(Nt,[11,.12,11],15128509,[0,.56,0],{castShadow:!0});ge(Nt,[2.6,.03,2.6],12729147,[0,.63,0]);ge(Nt,[1.5,.03,1.5],3027768,[0,.64,0]);for(const[n,e,t,i]of[[0,5.42,11,.36],[0,-5.42,11,.36],[5.42,0,.36,11],[-5.42,0,.36,11]])ge(Nt,[t,.56,i],11750214,[n,.28,e],{castShadow:!0});const Pl=[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]];for(const[n,e]of Pl){ge(Nt,[.34,2.6,.34],13189955,[n,1.86,e],{castShadow:!0}),ge(Nt,[.46,.16,.46],9383727,[n,3.2,e]);for(const t of[1.06,1.66,2.26])ge(Nt,[.42,.3,.42],2572687,[n,t,e])}for(const n of[1.05,1.65,2.25]){for(const e of[-5.2,5.2])ge(Nt,[10.4,.075,.075],15325373,[0,n,e]);for(const e of[-5.2,5.2])ge(Nt,[.075,.075,10.4],15325373,[e,n,0])}for(const[n,e]of Pl)ge(Nt,[.1,.1,.26],14147043,[n,1.66,e+.26]),ge(Nt,[.26,.1,.1],14147043,[n+.26,1.66,e]);ge(Nt,[.1,1,.1],7304057,[6.3,.5,6.26]);ge(Nt,[.1,1,.1],7304057,[7.3,.5,6.26]);for(let n=0;n<4;n+=1)ge(Nt,[.9,.06,.12],10133928,[6.8,.15+n*.15,6.5-n*.16]);ge(Nt,[.14,1.1,.14],3948616,[-5.2,3.7,-5.2]);ge(Nt,[.5,.34,.5],16765515,[-5.2,4.4,-5.2]);ge(Nt,[.2,.1,.2],3027768,[-5.2,4.62,-5.2]);for(const n of[-8.6,8.6])ge(Nt,[.18,4.6,.18],4869975,[n,2.3,5.2],{castShadow:!0}),ge(Nt,[1.5,.09,.09],4869975,[n+(n<0?.7:-.7),4.5,5.2]),ge(Nt,[.56,.3,.42],2830132,[n+(n<0?1.35:-1.35),4.4,5.2]),ge(Nt,[.4,.2,.06],16774084,[n+(n<0?1.35:-1.35),4.4,5.44]);Ft.add(Nt);const tn=new me;tn.position.set(0,0,12);ge(tn,[3.2,.35,3.2],10133928,[0,.17,0],{castShadow:!0});zn(tn,1.25,1.35,.5,12107461,[0,.55,0],{segments:14});zn(tn,1.1,1.1,.12,4831462,[0,.78,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});zn(tn,.16,.2,1.1,12107461,[0,1.2,0],{segments:10});zn(tn,.62,.68,.22,12107461,[0,1.8,0],{segments:14});zn(tn,.5,.5,.1,4831462,[0,1.94,0],{transparent:!0,opacity:.7,roughness:.2,segments:14});for(let n=0;n<3;n+=1){const e=zn(tn,.035,.035,.5,10213887,[Math.cos(n*2.1)*.18,2.2,Math.sin(n*2.1)*.18],{segments:6});e.rotation.x=Math.cos(n*2.1)*.25,e.rotation.z=Math.sin(n*2.1)*.25}for(let n=0;n<8;n+=1)ge(tn,[1.5,.07,1.05],n%2?11054515:10133928,[Math.sin(n*1.7)*2.6,.04,3.4+n*1.35]);for(const[n,e,t]of[[-2.6,-1.4,1.7],[2.6,-1.4,1.7],[-2.6,1.6,1.7],[2.6,1.6,1.7],[0,2.6,2.2],[0,-2.6,2.2]])ge(tn,[t,.66,.5],4160836,[n,.33,e],{castShadow:!0});for(const n of[-4.6,4.6])ge(tn,[.09,.44,.55],2830132,[n-.6,.22,0]),ge(tn,[.09,.44,.55],2830132,[n+.6,.22,0]),ge(tn,[1.7,.06,.16],10251069,[n,.45,-.14]),ge(tn,[1.7,.06,.16],10251069,[n,.45,.02]),ge(tn,[1.7,.06,.16],10251069,[n,.45,.18]),ge(tn,[1.7,.16,.06],10251069,[n,.72,-.24]),ge(tn,[1.7,.16,.06],10251069,[n,.92,-.24]);Ft.add(tn);for(const[n,e,t]of[[-10,16,1],[10,19,1.15],[-14,-2,.95]]){const i=new me;i.position.set(n,0,e),i.scale.setScalar(t),ge(i,[.3,.22,.5],6045736,[-.18,.08,.1]),ge(i,[.5,.22,.3],6045736,[.16,.08,-.12]),zn(i,.24,.34,1.5,7031343,[0,.95,0],{segments:8,castShadow:!0}),zn(i,.18,.26,1.3,7031343,[.07,2.2,.05],{segments:8,castShadow:!0}),Fi(i,.16,6045736,[-.2,1.5,.14],{segments:8});const o=ge(i,[1.5,.14,.14],7031343,[.5,2.9,.1]);o.rotation.z=-.5;const r=ge(i,[.14,.14,1.2],7031343,[-.35,2.7,-.1]);r.rotation.x=.45;const s=ge(i,[.9,.12,.12],7031343,[.9,3.3,.15]);s.rotation.z=-.8,Fi(i,1.15,4165450,[.1,3.7,0],{segments:10,castShadow:!0}),Fi(i,.85,5088090,[-.75,3.3,.2],{segments:9}),Fi(i,.8,3504705,[.75,3.25,-.15],{segments:9}),Fi(i,.5,5088090,[.15,4.4,.1],{segments:8}),Fi(i,.09,15227226,[-.5,3.1,.45],{segments:6}),Fi(i,.09,15905076,[.85,3.5,.4],{segments:6}),Ft.add(i)}for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]]){const t=new me;t.position.set(n,0,e),zn(t,.3,.4,.5,3948616,[0,.25,0],{segments:10}),zn(t,.09,.13,2.6,2830132,[0,1.75,0],{segments:10,castShadow:!0}),ge(t,[.44,.07,.16],2830132,[.22,2.95,0]),ge(t,[.4,.4,.4],1909030,[0,3.25,0]);for(const[r,s]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])ge(t,[.2,.3,.02],16771496,[r,3.25,s],{transparent:!0,opacity:.85,roughness:.3});const i=zn(t,.02,.3,.24,1909030,[0,3.56,0],{segments:4});i.rotation.y=Math.PI/4;const o=Fi(t,.07,16774084,[0,3.22,0],{segments:8});o.material=new It({color:16771496}),Ft.add(t)}const Ll=[],vd=[16747110,16042594,6924776,12684e3,7653524,15896495],Fh={transparent:!0,opacity:.6,roughness:.15,metalness:.4};function Go(n,e,t,i,o){const r=new me;ge(r,[.95,.95,.1],15984335,[0,0,0]),ge(r,[.72,.72,.06],10216179,[0,0,.05],Fh),ge(r,[1.14,.1,.16],13616043,[0,-.56,.06]),o&&(ge(r,[.28,.82,.05],7420448,[-.66,0,.05]),ge(r,[.28,.82,.05],7420448,[.66,0,.05])),r.position.set(e,2.45,t),r.rotation.y=i,n.add(r)}for(let n=0;n<16;n+=1){const e=n*Math.PI*2/16,t=Math.cos(e)*42,i=Math.sin(e)*42,o=n%3===0?9:7,r=n%3===0?8:7,s=3.5+n%3*.25,a=new me,c=s+.55;ge(a,[o+.35,.5,r+.35],9407364,[0,.25,0],{castShadow:!0}),ge(a,[o,s,r],vd[n%vd.length],[0,s/2+.5,0],{castShadow:!0});for(const h of[-1,1])for(const p of[-1,1])ge(a,[.3,s,.3],15984335,[h*(o/2-.15),s/2+.5,p*(r/2-.15)],{castShadow:!0});const l=r/2+.03;if(ge(a,[1.56,2.34,.14],7160867,[0,1.5,l],{castShadow:!0}),ge(a,[.68,2.12,.1],9067051,[-.37,1.45,l+.05]),ge(a,[.68,2.12,.1],9067051,[.37,1.45,l+.05]),ge(a,[.06,.22,.06],16765515,[-.13,1.4,l+.13]),ge(a,[.06,.22,.06],16765515,[.13,1.4,l+.13]),ge(a,[2.1,.16,1.1],11575434,[0,.58,l+.55],{castShadow:!0}),Go(a,-o*.31,r/2+.06,0,!0),Go(a,o*.31,r/2+.06,0,!0),Go(a,o/2+.06,r*.2,-Math.PI/2,!1),Go(a,o/2+.06,-r*.2,-Math.PI/2,!1),Go(a,-o/2-.06,r*.2,Math.PI/2,!1),Go(a,0,-r/2-.06,Math.PI,!1),n%3===0){ge(a,[1.7,.1,.9],9069112,[o*.31,1.85,r/2+.45],{castShadow:!0});for(let h=0;h<3;h+=1)ge(a,[.05,.4,.05],3948616,[o*.31-.7+h*.7,2.1,r/2+.86])}ge(a,[o+.5,.14,r+.5],10248010,[0,c-.07,0],{castShadow:!0});for(const[h,p,g,_]of[[0,(r+.5)/2-.09,o+.5,.18],[0,-((r+.5)/2-.09),o+.5,.18],[(o+.5)/2-.09,0,.18,r+.5],[-((o+.5)/2-.09),0,.18,r+.5]])ge(a,[g,.34,_],8733767,[h,c+.14,p]);ge(a,[.66,1.15,.66],10571839,[o*.24,c+.5,-r*.18],{castShadow:!0}),ge(a,[.8,.14,.8],7224110,[o*.24,c+1.1,-r*.18]),ge(a,[.16,.16,.5],8211002,[o*.24,c+.72,-r*.18-.4]);const u=4,d=r/2+.05;for(let h=0;h<5;h+=1){const p=c*(5-h)/5,g=d+(h+.5)*u/5;ge(a,[2.1,p,u/5+.04],11963232,[0,p/2,g],{castShadow:h===0})}for(const h of[-1,1])ge(a,[.08,.08,u],6042668,[h*1,c*.5+.45,d+u/2]);ge(a,[.1,.5,.1],3948616,[-o*.31,2.75,r/2+.62]),ge(a,[.6,.42,.05],3027768,[-o*.31,2.52,r/2+.66]),a.position.set(t,0,i),a.rotation.y=-e,Ft.add(a),Ll.push({x:t,z:i,angle:e,width:o,depth:r,roofHeight:c,stairLength:u})}const qa=js.filter(n=>n.type==="melee"&&n.id!=="fists");for(let n=0;n<qa.length;n+=1){const e=n*Math.PI*2/qa.length,t=qa[n],i=t.createMesh();i.scale.setScalar(.85),i.position.set(Math.cos(e)*15,.65,Math.sin(e)*15-5),i.rotation.y=e,i.userData.weaponId=t.id,Ft.add(i);const o=new ie(new Pt(.42,.42,.08,20),Mn(16766814));o.position.set(i.position.x,.05,i.position.z),Ft.add(o)}const Dl=[];function di(n,e){let t=0;for(const i of Ll){const o=n-i.x,r=e-i.z,s=Math.cos(i.angle),a=Math.sin(i.angle),c=o*s+r*a,l=-o*a+r*s;Math.abs(c)<=i.width/2&&Math.abs(l)<=i.depth/2&&(t=Math.max(t,i.roofHeight));const u=i.depth/2+.05,d=u+i.stairLength;if(Math.abs(c)<1.15&&l>=u&&l<=d){const h=(l-u)/i.stairLength;t=Math.max(t,i.roofHeight*(1-h))}}Math.abs(n)<5.8&&e<=-19.2&&e>=-30.8&&(t=Math.max(t,.6)),Math.abs(n)>6.2&&Math.abs(n)<7.4&&e<-17.6&&e>=-19.2&&(t=Math.max(t,.6*Math.min(1,(-17.6-e)/1.6)));for(const i of Dl)Math.abs(n-i.x)<=i.hx&&Math.abs(e-i.z)<=i.hz&&(t=Math.max(t,i.h));return t}const rn=.45,In=[],ur=[];for(const n of Rl)In.push({minX:n.x-1.5,maxX:n.x+1.5,minZ:n.z-1,maxZ:n.z+1,bottom:65,top:68.1});In.push({minX:-1.7,maxX:1.7,minZ:10.3,maxZ:13.7,bottom:0,top:.9});for(const n of[-4.6,4.6])In.push({minX:n-.95,maxX:n+.95,minZ:11.55,maxZ:12.45,bottom:0,top:1});for(const[n,e]of[[-10,16],[10,19],[-14,-2]])ur.push({x:n,z:e,r:.45,bottom:0,top:6});for(const[n,e]of[[-8,8],[8,8],[-8,-8],[8,-8]])ur.push({x:n,z:e,r:.3,bottom:0,top:3.7});for(const[n,e]of Pl)ur.push({x:n,z:e-25,r:.42,bottom:0,top:3.3});for(const n of[-8.6,8.6])ur.push({x:n,z:-19.8,r:.32,bottom:0,top:4.7});ur.push({x:-7,z:5,r:.6,bottom:65,top:67.2});const nM=3816770;function dr(n,e,t,i){ge(Ft,[t,.06,i],nM,[n,.03,e])}function kn(n,e,t,i){ge(Ft,[t,.1,i],11581117,[n,.05,e])}function Il(n,e,t){for(let i=n;i<=e;i+=3.4)ge(Ft,[1.7,.02,.2],15913547,[i,.07,t])}function Ul(n,e,t){for(let i=n;i<=e;i+=3.4)ge(Ft,[.2,.02,1.7],15913547,[t,.07,i])}dr(19.9,-25,28.2,6);dr(-19.9,-25,28.2,6);dr(0,24,68,6);dr(-34,-.5,6,55);dr(34,-.5,6,55);dr(0,-14.6,6,9.6);Il(7.4,33,-25);Il(-33,-7.4,-25);Il(-32,32,24);Ul(-26,25,-34);Ul(-26,25,34);Ul(-18,-11.5,0);kn(19.9,-28.7,28.2,1.3);kn(19.9,-21.3,28.2,1.3);kn(-19.9,-28.7,28.2,1.3);kn(-19.9,-21.3,28.2,1.3);kn(0,20.7,68,1.3);kn(0,27.3,68,1.3);kn(-36.6,-.5,1.3,55);kn(-30.3,-.5,1.3,55);kn(36.6,-.5,1.3,55);kn(30.3,-.5,1.3,55);kn(-3.7,-14.6,1.3,9.6);kn(3.7,-14.6,1.3,9.6);for(const[n,e,t,i]of[[0,-47.5,97,1],[0,47.5,97,1],[-47.5,0,1,97],[47.5,0,1,97]])ge(Ft,[t,3,i],9407364,[n,1.5,e],{castShadow:!0}),ge(Ft,[t+.2,.25,i+.2],7224110,[n,3.12,e]),In.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:3});function Oh(n,e,t,i,o,r){ge(Ft,[t,o,i],r,[n,o/2,e],{castShadow:!0}),ge(Ft,[t+.2,.14,i+.2],7224110,[n,o+.07,e]),In.push({minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2,bottom:0,top:o}),Dl.push({x:n,z:e,hx:t/2,hz:i/2,h:o})}for(const[n,e,t,i,o,r]of[[13,-25,5,.7,2.4,10248010],[-13,-25,5,.7,2.4,10248010],[22,-21.5,6,.7,1.35,11054515],[-22,-28.5,6,.7,1.35,11054515],[12,21.5,6,.7,1.35,11054515],[-12,26.5,6,.7,1.35,11054515],[30.9,-12,.7,5,2.4,10248010],[-30.9,10,.7,5,2.4,10248010],[16,8,4,.7,1.35,11054515],[-16,8,4,.7,1.35,11054515]])Oh(n,e,t,i,o,r);for(const[n,e]of[[8,-21.5],[-8,-28.5],[18,26.5],[-18,21.5],[31.5,16],[-31.5,-16],[-2.9,-17]])Oh(n,e,2.4,.55,.95,13225684);function Vr(n,e,t,i=!1){const o=new me;ge(o,[4.2,.72,1.8],t,[0,.66,0],{castShadow:!0}),ge(o,[2.2,.6,1.62],10216179,[-.1,1.28,0],Fh),ge(o,[2.3,.5,1.7],t,[-.1,1.66,0],{castShadow:!0});for(const[a,c]of[[1.35,.82],[-1.35,.82],[1.35,-.82],[-1.35,-.82]]){const l=zn(o,.33,.33,.24,1909030,[a,.33,c],{segments:10});l.rotation.x=Math.PI/2}ge(o,[.1,.16,.42],16774084,[2.12,.72,.55]),ge(o,[.1,.16,.42],16774084,[2.12,.72,-.55]),ge(o,[.1,.14,.42],12729147,[-2.12,.72,.55]),ge(o,[.1,.14,.42],12729147,[-2.12,.72,-.55]),o.position.set(n,0,e),i&&(o.rotation.y=Math.PI/2),Ft.add(o);const r=i?1.05:2.2,s=i?2.2:1.05;In.push({minX:n-r,maxX:n+r,minZ:e-s,maxZ:e+s,bottom:0,top:1.4}),Dl.push({x:n,z:e,hx:r,hz:s,h:1.4})}Vr(24,-26.9,12729147);Vr(-24,-23.1,3042776);Vr(28,25.8,15315516);Vr(-28,22.2,5088090);Vr(2.2,-12.4,3042776,!0);function iM(n){n.updateWorldMatrix(!0,!0);const e=new Map,t=[];n.traverse(i=>{i.isMesh&&!i.userData.weaponId&&t.push(i)});for(const i of t){const o=i.geometry.clone().applyMatrix4(i.matrixWorld),r=i.material.uuid;e.has(r)||e.set(r,{material:i.material,geometries:[],casts:!1});const s=e.get(r);s.geometries.push(o),s.casts=s.casts||i.castShadow}for(const i of t)i.removeFromParent(),i.geometry.dispose();for(const{material:i,geometries:o,casts:r}of e.values()){const s=o.length>1?kx(o):o[0];if(!s)continue;const a=new ie(s,i);a.castShadow=r,a.receiveShadow=!0,n.add(a);for(const c of o)c!==s&&c.dispose()}}iM(Ft);function Fs(n){const e=n.y+1.7;for(const t of In){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=Math.max(t.minX,Math.min(n.x,t.maxX)),o=Math.max(t.minZ,Math.min(n.z,t.maxZ)),r=n.x-i,s=n.z-o,a=r*r+s*s;if(!(a>=rn*rn))if(a>1e-6){const c=Math.sqrt(a);n.x=i+r/c*rn,n.z=o+s/c*rn}else{const c=n.x-t.minX,l=t.maxX-n.x,u=n.z-t.minZ,d=t.maxZ-n.z,h=Math.min(c,l,u,d);h===c?n.x=t.minX-rn:h===l?n.x=t.maxX+rn:h===u?n.z=t.minZ-rn:n.z=t.maxZ+rn}}for(const t of ur){if(n.y>=t.top-.55||e<=t.bottom)continue;const i=n.x-t.x,o=n.z-t.z,r=i*i+o*o,s=t.r+rn;if(r>=s*s||r<=1e-6)continue;const a=Math.sqrt(r);n.x=t.x+i/a*s,n.z=t.z+o/a*s}for(const t of Ll){if(n.y>=t.roofHeight-.55)continue;const i=n.x-t.x,o=n.z-t.z,r=Math.cos(t.angle),s=Math.sin(t.angle),a=i*r+o*s,c=-i*s+o*r,l=t.width/2,u=t.depth/2,d=Math.max(-l,Math.min(a,l)),h=Math.max(-u,Math.min(c,u)),p=a-d,g=c-h,_=p*p+g*g;if(_>=rn*rn)continue;let m=a,f=c;if(_>1e-6){const E=Math.sqrt(_);m=d+p/E*rn,f=h+g/E*rn}else{const E=l+rn-Math.abs(a),b=u+rn-Math.abs(c);E<b?m=(a<0?-1:1)*(l+rn):f=(c<0?-1:1)*(u+rn)}n.x=t.x+m*r-f*s,n.z=t.z+m*s+f*r}}function Nl(n=3503301,e=14989722){const t=new me,i=new ie(new Wi(.36,.58,5,10),Mn(n));i.position.y=1.03,i.castShadow=!0,t.add(i);const o=new ie(new Et(.28,16,12),Mn(e));o.position.y=1.8,o.castShadow=!0,t.add(o);const r=[];for(const s of[-1,1]){const a=new ie(new Wi(.14,.45,4,8),Mn(3160912));a.position.set(s*.2,.43,0),t.add(a),r.push(a)}return{root:t,head:o,body:i,legs:r}}function oM(){const n=new me,e=new ie(new Zi(1.1,.16),new It({color:2106412,transparent:!0,opacity:.85,side:dn,depthWrite:!1}));n.add(e);const t=new ie(new Zi(1.02,.1),new It({color:4906624,side:dn,depthWrite:!1}));return t.position.z=.012,t.renderOrder=1,n.add(t),{group:n,fill:t}}const Mi=await xh()??vh(),Xe=Eh("profile",{}),Pr={pistol:{mag:12,reserve:36},revolver:{mag:6,reserve:24},duals:{mag:24,reserve:72},ak27:{mag:30,reserve:90},shotgun:{mag:6,reserve:24},sniper:{mag:5,reserve:20},mg:{mag:100,reserve:200}},ws=["bandage","medkit"],rM=["grenade","bomb","molotov","c4"],Md=Array.isArray(Xe.ownedWeapons)?Xe.ownedWeapons:[],P={gameMode:Xe.gameMode==="teams"?"teams":"ffa",health:Number(Xe.health)||100,maxHealth:Number(Xe.maxHealth)||100,money:Number(Xe.money)||0,kills:Number(Xe.kills)||0,rebirths:Number(Xe.rebirths)||0,strength:Number(Xe.strength)||0,weaponId:nn[Xe.weaponId]?Xe.weaponId:"fists",ownedWeapons:Array.isArray(Xe.ownedWeapons)?[...new Set(["fists","pistol","ak27",...Xe.ownedWeapons])]:["fists","pistol","ak27"],ownedItems:Array.isArray(Xe.ownedItems)?[...new Set(["rookie-belt",...Xe.ownedItems])]:["rookie-belt"],itemId:Xe.itemId||"rookie-belt",supplies:{bandage:Math.max(0,Number(Xe.supplies?.bandage??0))||0,energy:Math.max(0,Number(Xe.supplies?.energy??0))||0,medkit:Math.max(0,Number(Xe.supplies?.medkit??1))||0,grenade:Math.max(0,Number(Xe.supplies?.grenade??0))||0,bomb:Math.max(0,Number(Xe.supplies?.bomb??1))||0,molotov:Math.max(0,Number(Xe.supplies?.molotov??0))||0,c4:Math.max(0,Number(Xe.supplies?.c4??0))||0,vest:Math.max(0,Number(Xe.supplies?.vest??0))||0},shield:Math.max(0,Number(Xe.shield??0))||0,abilities:Xe.abilities&&typeof Xe.abilities=="object"?{...Xe.abilities}:{},equippedAbility:vl[Xe.equippedAbility]?Xe.equippedAbility:null,specialty:["ammo","medic","shield","scout"].includes(Xe.specialty)?Xe.specialty:"scout",pistolId:nn[Xe.pistolId]?.category==="pistols"&&Md.includes(Xe.pistolId)?Xe.pistolId:"pistol",rifleId:nn[Xe.rifleId]?.category==="rifles"&&Md.includes(Xe.rifleId)?Xe.rifleId:"ak27",utilityId:ws.includes(Xe.utilityId)?Xe.utilityId:"medkit",explosiveId:Bn[Xe.explosiveId]?.slot==="explosive"?Xe.explosiveId:"bomb",slot:["melee","gun1","gun2","explosive","heal"].includes(Xe.slot)?Xe.slot:"gun1",ammo:Object.fromEntries(Object.entries(Pr).map(([n,e])=>[n,{mag:Math.min(e.mag,Math.max(0,Number(Xe.ammo?.[n]?.mag??e.mag)))||0,reserve:Math.max(0,Number(Xe.ammo?.[n]?.reserve??e.reserve))||0}]))};P.maxHealth=Math.max(100,P.maxHealth);P.health=Math.min(P.maxHealth,P.health);const Mo=Nl(Mi.shirtColor??3503301,Mi.skinColor??14989722);et.add(Mo.root);const be=Fv({camera:Yt,playerRoot:Mo.root,head:Mo.head,canvas:vn});function sM(){const n=Ch?.()??{},e=n.skinColor??Mi.skinColor,t=n.shirtColor??Mi.shirtColor;e!=null&&(Mi.skinColor=e),t!=null&&(Mi.shirtColor=t);for(const i of Mo.root.children)i.isMesh&&(i===Mo.head?i.material.color.set(e??i.material.color):i.material?.color?.getHexString?.()&&i.material.color.getHex()!==3160912&&i.material.color.set(t??i.material.color));be.rig.setPalette({skinColor:Mi.skinColor,shirtColor:Mi.shirtColor}),n.outfit&&Qs(n.outfit)}sM();const j=Mo.root;j.position.set(0,65,8);const jn=new me,aM=new ie(new Et(1.7,18,10,0,Math.PI*2,0,Math.PI/2),new De({color:16736109,roughness:.85,side:dn}));jn.add(aM);const zh=[];for(let n=0;n<6;n+=1){const e=n*Math.PI/3;zh.push(new D(Math.cos(e)*1.6,.1,Math.sin(e)*1.6),new D(0,-2.2,0))}jn.add(new Y0(new Jt().setFromPoints(zh),new Xs({color:2830132})));jn.position.y=3.6;jn.visible=!1;j.add(jn);const Ai=new ie(new li(.95,.06,10,32),new It({color:16777215,transparent:!0,opacity:.85}));Ai.rotation.x=-Math.PI/2;Ai.position.y=.18;Ai.visible=!1;j.add(Ai);const Lt=[];let Tt="sky",mn=0,sn=!1,yd=!1,Sd=0,Ed=0,bd=0,wd=0,Fl=!1,ho=!1,Yo=null,Td=0,Ol=!1,Hi=65,zi=!1,gn=null,Xa=0,Bh=0,Mr="pistols",zl=0,bi=1,Jn=!1,hr=!1,Os=!1,kh=0,Qn=new Map,bo=!1,Hh=0,Xi=!1,Xc=0,ai=!1,Er=0;const cM=24e4,ae={room:document.querySelector("#room-count"),status:document.querySelector("#room-status"),health:document.querySelector("#health"),damage:document.querySelector("#damage"),money:document.querySelector("#money"),kills:document.querySelector("#kills"),medkits:document.querySelector("#medkits"),bombs:document.querySelector("#bombs"),shield:document.querySelector("#shield"),ability:document.querySelector("#ability"),rebirths:document.querySelector("#rebirths"),rebirth:document.querySelector("#rebirth"),zone:document.querySelector("#zone"),weapon:document.querySelector("#weapon-label"),ammo:document.querySelector("#ammo"),shopModal:document.querySelector("#shop-modal"),shopTitle:document.querySelector("#shop-title"),shopTabs:document.querySelector("#shop-tabs"),shopItems:document.querySelector("#shop-items"),shopClose:document.querySelector("#shop-close"),training:document.querySelector("#training"),portal:document.querySelector("#portal"),toast:document.querySelector("#toast"),dev:document.querySelector("#dev-simulate"),hotbarSlots:Array.from(document.querySelectorAll(".hotbar-slot")),mute:document.querySelector("#mute"),crosshair:document.querySelector("#crosshair"),damageIndicator:document.querySelector("#damage-indicator"),damageVignette:document.querySelector("#damage-vignette"),roundClock:document.querySelector("#round-clock"),teamScore:document.querySelector("#team-score"),modePanel:document.querySelector("#mode-panel"),modeFfa:document.querySelector("#mode-ffa"),modeTeams:document.querySelector("#mode-teams"),podium:document.querySelector("#podium"),podiumList:document.querySelector("#podium-list"),podiumNext:document.querySelector("#podium-next"),minimap:document.querySelector("#minimap"),specHint:document.querySelector("#spec-hint")},lM={fists:"Puños",bat:"Bate",pipe:"Tubería",chair:"Silla",extinguisher:"Extintor",hammer:"Martillo",pistol:"Pistola",revolver:"Revólver",duals:"Duales",ak27:"AK-27",shotgun:"Escopeta",sniper:"Francotirador",mg:"Ametralladora",grenade:"Granada",bomb:"Dinamita",molotov:"Molotov",c4:"C4",bandage:"Vendas",medkit:"Botiquín"};for(const n of ae.hotbarSlots)n.addEventListener("click",()=>Bs(n.dataset.slot)),n.addEventListener("touchstart",e=>{e.preventDefault(),Bs(n.dataset.slot)},{passive:!1});ae.mute&&ae.mute.addEventListener("click",()=>{ae.mute.textContent=uv()?"🔇":"🔊"});ae.modeFfa&&ae.modeFfa.addEventListener("click",()=>Wh("ffa"));ae.modeTeams&&ae.modeTeams.addEventListener("click",()=>Wh("teams"));ae.podiumNext&&ae.podiumNext.addEventListener("click",qh);ae.modeFfa&&ae.modeFfa.classList.toggle("active",P.gameMode==="ffa");ae.modeTeams&&ae.modeTeams.classList.toggle("active",P.gameMode==="teams");function Ad(n){const e=P.ammo[n];return e?`${e.mag}/${e.reserve}`:""}function uM(){const n={melee:{id:P.weaponId,count:""},gun1:{id:P.pistolId,count:Ad(P.pistolId)},gun2:{id:P.rifleId,count:Ad(P.rifleId)},explosive:{id:P.explosiveId,count:`x${P.supplies[P.explosiveId]??0}`},heal:{id:P.utilityId,count:`x${P.supplies[P.utilityId]??0}`}};for(const e of ae.hotbarSlots){const t=n[e.dataset.slot];if(!t)continue;const i=e.querySelector(".slot-name"),o=e.querySelector(".slot-count");i&&(i.textContent=lM[t.id]??i.textContent),o&&(o.textContent=t.count),e.classList.toggle("active",P.slot===e.dataset.slot)}}function fe(n){ae.toast.textContent=n,ae.toast.classList.add("visible"),clearTimeout(wd),wd=setTimeout(()=>ae.toast.classList.remove("visible"),1800)}const zs={ammo:{icon:"🎖️",name:"Munición",cooldown:26e3,hint:"[H] Caja de Munición · recarga a tu equipo (18s)"},medic:{icon:"🏥",name:"Curador",cooldown:3e4,hint:"[H] Botiquín de Área · +12 HP/s (15s)"},shield:{icon:"🛡️",name:"Apoyo",cooldown:34e3,hint:"[H] Escudo Portátil · cobertura sólida (22s)"},scout:{icon:"📡",name:"Explorador",cooldown:0,hint:"Pasiva · marca enemigos a la vista (+$25)"}},Rd={F1:"ammo",F2:"medic",F3:"shield",F4:"scout"},Gh=Array.from(document.querySelectorAll(".spec-card"));let Ts=0,Cd=0,Pd=0;const Yi=[],Ya=new lh;function dM(){return P.gameMode!=="teams"?[]:Lt.filter(n=>n.alive&&n.team==="red")}function Yc(n){!zs[n]||P.specialty===n||(P.specialty=n,kt(),vi("draw"),ut())}function hM(){const n=performance.now();if(ai||gn||bo||Si.active)return;if(Tt!=="town"||!Jn&&!hr){fe("📡 Las especialidades se usan en combate (pueblo).");return}if(P.specialty==="scout"){fe("📡 El Explorador es pasivo: marca enemigos a la vista.");return}if(n<Ts){fe(`⏳ Especialidad lista en ${Math.ceil((Ts-n)/1e3)}s`);return}Ts=n+zs[P.specialty].cooldown;const e=di(j.position.x,j.position.z);P.specialty==="ammo"?fM(n,e):P.specialty==="medic"?pM(n,e):mM(n),wv(),ut()}function fM(n,e){const t=new me,i=new ie(new at(.92,.56,.62),new De({color:4156213,roughness:.7,metalness:.15}));i.position.y=.29,i.castShadow=!0,t.add(i);const o=new ie(new at(.98,.09,.68),new De({color:2903847,roughness:.6}));o.position.y=.6,t.add(o);const r=new ie(new at(.96,.58,.16),new De({color:14266954,metalness:.5,roughness:.4}));r.position.y=.29,t.add(r),t.position.set(j.position.x,e,j.position.z),et.add(t),Yi.push({kind:"ammo",group:t,until:n+18e3,tickAt:n,paid:new Set}),fe("🎖️ Caja de Munición desplegada (18s)")}function pM(n,e){const t=new me,i=new ie(new li(2.6,.1,10,42),new De({color:3526778,emissive:1866311,emissiveIntensity:.7,transparent:!0,opacity:.7}));i.rotation.x=-Math.PI/2,i.position.y=.12,t.add(i);const o=new ie(new at(.56,.36,.42),new De({color:15265522,roughness:.5}));o.position.y=.18,t.add(o);const r=new ie(new at(.3,.37,.44),new De({color:3056732,roughness:.5}));r.position.y=.18,t.add(r),t.position.set(j.position.x,e,j.position.z),et.add(t),Yi.push({kind:"medic",group:t,aura:i,until:n+15e3,tickAt:n,paid:new Set}),fe("🏥 Botiquín de Área desplegado (15s)")}function mM(n){const e=new me,t=new ie(new at(2.7,1.35,.18),new De({color:4872816,roughness:.55,metalness:.6}));t.position.y=.68,t.castShadow=!0,e.add(t);const i=new ie(new at(2.82,.12,.28),new De({color:3029578,metalness:.7,roughness:.35}));i.position.y=1.32,e.add(i);const o=i.clone();o.position.y=.06,e.add(o);for(const h of[-1.28,1.28]){const p=new ie(new at(.14,.12,.7),new De({color:2568253,metalness:.6,roughness:.5}));p.position.set(h,.06,.12),e.add(p)}const r=be.yaw,s=new D(-Math.sin(r),0,-Math.cos(r)),a=j.position.clone().addScaledVector(s,1.9),c=di(a.x,a.z);e.position.set(a.x,c,a.z),e.rotation.y=r,et.add(e);const l=Math.abs(Math.cos(r))*1.42+Math.abs(Math.sin(r))*.2,u=Math.abs(Math.sin(r))*1.42+Math.abs(Math.cos(r))*.2,d={minX:a.x-l,maxX:a.x+l,minZ:a.z-u,maxZ:a.z+u,bottom:c,top:c+1.35};In.push(d),Yi.push({kind:"shield",group:e,until:n+22e3,collider:d}),fe("🛡️ Escudo Portátil desplegado (22s)")}function gM(n,e){for(let t=Yi.length-1;t>=0;t-=1){const i=Yi[t];if(e>=i.until){if(i.kind==="shield"){const r=In.indexOf(i.collider);r>=0&&In.splice(r,1)}et.remove(i.group),Yi.splice(t,1);continue}if(i.kind==="medic"&&i.aura&&(i.aura.rotation.z+=n*1.2),e<i.tickAt)continue;i.tickAt=e+1e3;const o=[{isPlayer:!0,pos:j.position},...dM().map(r=>({isPlayer:!1,pos:r.root.position,bot:r}))];for(const r of o)if(!(Math.hypot(r.pos.x-i.group.position.x,r.pos.z-i.group.position.z)>(i.kind==="medic"?3.4:4.4)))if(i.kind==="ammo")if(r.isPlayer){if(i.paid.has("player"))continue;i.paid.add("player");for(const a of Object.keys(Pr)){const c=P.ammo[a];c.mag=Math.max(c.mag,Pr[a].mag),c.reserve+=Pr[a].mag}fe("🎖️ Cargadores y reserva rellenados")}else r.bot.magLeft=nn[r.bot.weaponId]?.mag??r.bot.magLeft,i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,fe("🎖️ Aliado abastecido +$40"),ut());else i.kind==="medic"&&(r.isPlayer?P.health<P.maxHealth&&(P.health=Math.min(P.maxHealth,P.health+12)):(r.bot.health=Math.min(r.bot.maxHealth??100,r.bot.health+12),i.paid.has(r.bot.id)||(i.paid.add(r.bot.id),P.money+=40,fe("🏥 Aliado curado +$40"),ut())))}}function _M(n){if(n.markMesh)return n.markMesh;const e=new ie(new ul(.28),new It({color:16723775,transparent:!0,opacity:.92,depthTest:!1}));return e.renderOrder=999,e.position.y=2.85,n.root.add(e),n.markMesh=e,e}function xM(n){if(P.specialty!=="scout"||Tt!=="town"||!Jn&&!hr||ai||n<Cd)return;Cd=n+600;const e=new D(j.position.x,j.position.y+1.6,j.position.z),t=new D(-Math.sin(be.yaw),0,-Math.cos(be.yaw));for(const i of Lt){if(!i.alive||i.isPlayer||P.gameMode==="teams"&&i.team==="red"||(i.markedUntil??0)>n)continue;const o=i.root.position.x-e.x,r=i.root.position.z-e.z,s=Math.hypot(o,r);if(s>65||s<2||t.dot(new D(o/s,0,r/s))<.42)continue;const a=new D(o,i.root.position.y+1.4-e.y,r).normalize();Ya.set(e,a),Ya.far=Math.max(1,s-.6),!Ya.intersectObject(Ft,!0).length&&(i.markedUntil=n+6e3,_M(i).visible=!0,P.money+=25,Tv(),fe("📡 Enemigo marcado +$25"),ut())}}function vM(n){for(const e of Lt){if(!e.markMesh)continue;const t=e.alive&&(e.markedUntil??0)>n;e.markMesh.visible=t,t&&(e.markMesh.rotation.y+=.035,e.markMesh.position.y=2.85+Math.sin(n/220)*.07)}}function MM(n){const e=ae.minimap?.getContext("2d");if(!e||Tt!=="town"||n-Pd<120)return;Pd=n;const t=150,i=t/2,o=(i-8)/55;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(13, 21, 38, 0.82)",e.fillRect(0,0,t,t);const r=j.position.x,s=j.position.z,a=be.yaw,c=Math.cos(a),l=Math.sin(a),u=(p,g)=>{const _=p-r,m=g-s;return[i+(_*c-m*l)*o,i+(_*l+m*c)*o]},[d,h]=u(0,-25);e.fillStyle="#fbbf24",e.fillRect(d-4,h-4,8,8),e.strokeStyle="#fbbf2466",e.strokeRect(d-6,h-6,12,12);for(const p of Lt){if(!p.alive||p.isPlayer)continue;const[g,_]=u(p.root.position.x,p.root.position.z);if(Math.hypot(g-i,_-i)>i-5)continue;if(P.gameMode==="teams"&&p.team==="red"){e.fillStyle="#4ade80",e.beginPath(),e.arc(g,_,3.2,0,Math.PI*2),e.fill();continue}const m=(p.markedUntil??0)>n,f=(p.lastShotAt??0)>n-1200;!m&&!f||(e.fillStyle=m?"#ff2f3f":"#fb923c",e.beginPath(),e.arc(g,_,m?3.8:3,0,Math.PI*2),e.fill(),m&&(e.strokeStyle="#ff2f3f88",e.beginPath(),e.arc(g,_,6.2,0,Math.PI*2),e.stroke()))}e.fillStyle="#f5f7fa",e.beginPath(),e.moveTo(i,i-6),e.lineTo(i-4.2,i+5),e.lineTo(i+4.2,i+5),e.closePath(),e.fill(),e.restore()}function yM(){for(const n of Yi){if(n.kind==="shield"){const e=In.indexOf(n.collider);e>=0&&In.splice(e,1)}et.remove(n.group)}Yi.length=0,Ts=0;for(const n of Lt)n.markedUntil=0,n.markMesh&&(n.markMesh.visible=!1)}for(const n of Gh)n.addEventListener("click",()=>Yc(n.dataset.spec)),n.addEventListener("touchstart",e=>{e.preventDefault(),Yc(n.dataset.spec)},{passive:!1});function Vh(){const n=nn[P.weaponId],e=ji.find(t=>t.id===P.itemId)??ji[0];return Math.round((n.damage+P.strength+(e.damage??0))*(1+P.rebirths*.2))}function SM(){return nn[P.weaponId]??nn.fists}function Wh(n){P.gameMode=n,kt(),ae.modeFfa&&ae.modeFfa.classList.toggle("active",n==="ffa"),ae.modeTeams&&ae.modeTeams.classList.toggle("active",n==="teams"),ui&&(ui.group.visible=n==="teams"),eo.color.setHex(n==="teams"?12729147:3042776),fe(n==="teams"?"🔴🔵 Modo Equipos: rojo vs azul, sin fuego amigo.":"⚔️ Modo Todos contra Todos seleccionado.")}function Bl(){Os=!0,bo=!1,yM(),ae.podium&&(ae.podium.hidden=!0),kh=performance.now()+cM,Qn=new Map([["player",0]]),Lt.forEach((n,e)=>{n.team=P.gameMode==="teams"?e%2===0?"blue":"red":null,ui&&(ui.group.visible=P.gameMode==="teams"),eo.color.setHex(P.gameMode==="teams"?12729147:3042776),n.displayColor=P.gameMode==="teams"?n.team==="red"?12729147:3042776:n.baseColor??12144465,n.body&&n.body.material.color.setHex(n.displayColor),Qn.set(n.id,0)}),ae.teamScore&&(ae.teamScore.hidden=P.gameMode!=="teams"),fe(P.gameMode==="teams"?"🔴🔵 ¡Ronda de Equipos: 4:00 minutos!":"⚔️ ¡Ronda Todos contra Todos: 4:00 minutos!")}function EM(){let n=0,e=0;for(const[t,i]of Qn)t==="player"||Lt.find(r=>r.id===t)?.team==="red"?n+=i:e+=i;ae.teamScore&&(ae.teamScore.textContent=`🔴 ${n} vs ${e} 🔵`)}function bM(n){Os=!1;const e=[{id:"player",name:"¡Tú!",team:"red",kills:Qn.get("player")??0}];for(const o of Lt)e.push({id:o.id,name:o.team==="red"?"Luchador Rojo":o.team==="blue"?"Luchador Azul":"Rival",team:o.team??null,kills:Qn.get(o.id)??0});e.sort((o,r)=>r.kills-o.kills);const t=[1e3,500,250],i=["🥇 1°","🥈 2°","🥉 3°"];if(ae.podiumList){ae.podiumList.replaceChildren();for(let o=0;o<3;o+=1){const r=e[o];if(!r)break;const s=document.createElement("div");s.className="podium-row";const a=r.id==="player"?` · +$${t[o]}`:"";s.textContent=`${i[o]} ${r.name} · ⚔️ ${r.kills} kills${a}`,ae.podiumList.append(s),r.id==="player"&&(P.money+=t[o])}if(P.gameMode==="teams"){const o=e.filter(c=>c.team==="red").reduce((c,l)=>c+l.kills,0),r=e.filter(c=>c.team==="blue").reduce((c,l)=>c+l.kills,0),s=o>=r?"red":"blue",a=document.createElement("div");a.className="podium-row team",a.textContent=s==="red"?`🔴 Equipo Rojo gana ${o} vs ${r} · +$400`:`🔵 Equipo Azul gana ${r} vs ${o}`,ae.podiumList.append(a),s==="red"&&(P.money+=400)}}kt(),ut(),ml(),bo=!0,Hh=n+9e3,ae.podium&&(ae.podium.hidden=!1)}function qh(){bo=!1,ae.podium&&(ae.podium.hidden=!0),Bl()}function wM(n){if(!Jn&&!hr){Os=!1,ae.roundClock&&(ae.roundClock.hidden=!0),ae.teamScore&&(ae.teamScore.hidden=!0);return}if(bo){n>=Hh&&qh();return}if(!Os){Bl();return}const e=Math.max(0,kh-n);if(ae.roundClock){ae.roundClock.hidden=!1;const t=Math.ceil(e/1e3),i=Math.floor(t/60),o=String(t%60).padStart(2,"0");ae.roundClock.textContent=`⏱ ${i}:${o}`}P.gameMode==="teams"&&EM(),e<=0&&bM(n)}function TM(){let n=null,e=14;for(const t of Lt){if(!t.alive)continue;const i=Math.hypot(t.root.position.x-j.position.x,t.root.position.z-j.position.z);i<e&&(e=i,n=t)}n&&Qn.set(n.id,(Qn.get(n.id)??0)+1)}function Xh(){if(ai)return;const n=keys.has("ShiftLeft")||keys.has("ShiftRight"),e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t=>keys.has(t))||["forward","back","left","right"].some(t=>touchKeys.has(t));if(n&&e){Xc=performance.now();return}Xi=!Xi,fe(Xi?"🩺 Agachado: más sigiloso y preciso.":"🪚 De pie.")}function kt(){Sh("profile",P)}function AM(n){gn=n,ae.shopTitle.textContent=n==="guns"?"🏪 Armería":n==="abilities"?"⚡ Tienda de Habilidades":n==="ammo"?"🏪 Tienda de Munición":"🎒 Botiquines y Bombas",wi(),ae.shopModal.hidden=!1,document.pointerLockElement&&document.exitPointerLock()}function kl(){gn=null,ae.shopModal.hidden=!0}function Sn(n,e,t){if(P.money<t){fe("No tienes suficiente dinero.");return}P.money-=t,P.ammo[n].reserve+=e,Gr(),kt(),ut(),wi(),fe(`Munición +${e} (reserva: ${P.ammo[n].reserve}).`)}function RM(n,e,t){if(t){fe(`🔒 Necesitas ${n.requiredKills.toLocaleString("es-ES")} kills para la ${n.name}.`);return}if(!e){if(P.money<n.price){fe("No tienes suficiente dinero.");return}P.money-=n.price,P.ownedWeapons.push(n.id);const i=Pr[n.id];i&&(P.ammo[n.id]={mag:i.mag,reserve:i.reserve}),Gr()}n.type==="gun"?n.category==="pistols"?(P.pistolId=n.id,P.slot="gun1"):(P.rifleId=n.id,P.slot="gun2"):(P.weaponId=n.id,P.slot="melee"),kt(),Zo(),ut(),wi(),fe(`${n.name} equipado.`)}function CM(n){if(n.price&&P.money<n.price){fe("No tienes suficiente dinero.");return}n.price&&(P.money-=n.price),P.abilities[n.id]=1,Gr(),P.equippedAbility=n.id,abilityState.readyAt=0,kt(),ut(),wi(),fe(`${n.name} comprada y equipada en [F] (3.0s).`)}function PM(n){P.equippedAbility=n.id,kt(),ut(),wi(),fe(`${n.name} equipada en [F].`)}function LM(n,e,t){if(P.money<t){fe("No tienes suficiente dinero.");return}P.money-=t,P.abilities[n.id]=e+1,Gr(),kt(),ut(),wi(),fe(`${n.name} mejorada a Nv${e+1} (${(Js(e+1)/1e3).toFixed(1)}s).`)}function wi(){if(ae.shopItems.replaceChildren(),!gn)return;const n=(e,t,i,o)=>{const r=document.createElement("div");r.className="catalog-item",o&&Object.assign(r.style,o);const s=document.createElement("span");s.textContent=e;const a=document.createElement("button");return a.textContent=t,a.addEventListener("click",i),r.append(s,a),ae.shopItems.append(r),r};if(gn==="guns"){ae.shopTabs.replaceChildren();for(const e of WEAPON_TABS){const t=document.createElement("button");t.textContent=e.label,t.className="shop-tab",Mr===e.id&&t.classList.add("active"),t.addEventListener("click",()=>{Mr=e.id,wi()}),ae.shopTabs.append(t)}for(const e of js.filter(t=>t.category===Mr)){const t=P.ownedWeapons.includes(e.id),i=e.category==="pistols"?P.pistolId===e.id:e.category==="rifles"?P.rifleId===e.id:P.weaponId===e.id,o=!!e.requiredKills&&P.kills<e.requiredKills,r=e.requiredKills?`⚔️ ${e.requiredKills.toLocaleString("es-ES")} Kills + $${e.price.toLocaleString("es-ES")}`:e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis";n(`${e.name} · ${r}${o?" · 🔒":""}`,i?"Equipado":t?"Equipar":"Comprar",()=>RM(e,t,o))}if(Mr==="melee")for(const e of ji.filter(t=>t.type==="belt")){const t=P.ownedItems.includes(e.id),i=P.itemId===e.id;n(`${e.name} · ${e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis"}`,i?"Equipado":t?"Equipar":"Comprar",()=>{if(!t){if(P.money<e.price){fe("No tienes suficiente dinero.");return}P.money-=e.price,P.ownedItems.push(e.id)}P.itemId=e.id,kt(),ut(),wi(),fe(`${e.name} equipado.`)})}else Mr==="pistols"?(n("🔩 Munición de Pistola (+36) · $60","Comprar",()=>Sn("pistol",36,60)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>Sn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>Sn("duals",72,130))):(n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>Sn("ak27",90,120)),n("🔩 Munición de Escopeta (+24) · $150","Comprar",()=>Sn("shotgun",24,150)),n("🔩 Munición de Francotirador (+20) · $200","Comprar",()=>Sn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>Sn("mg",200,300)))}else if(gn==="abilities")for(const e of _h){const t=P.abilities[e.id]??0,i=_l[e.rarity],o=P.equippedAbility===e.id,r=e.price?`$${e.price.toLocaleString("es-ES")}`:"Gratis",s=n(t?`${e.name} · ${i.name} · Nv${t} · ${(Js(t)/1e3).toFixed(1)}s`:`${e.name} · ${i.name} · ${r} · ${e.cooldown/1e3}s CD`,t===0?"Comprar":o?"Equipada [F]":"Equipar",()=>t===0?CM(e):PM(e),{borderColor:i.color}),a=document.createElement("span");if(a.className="ability-actions",t>=1)if(t<xl){const c=Pv(e,t),l=document.createElement("button");l.textContent=`⬆️ Mejorar (+1s) · $${c.toLocaleString("es-ES")}`,l.addEventListener("click",()=>LM(e,t,c)),a.append(l)}else{const c=document.createElement("span");c.textContent="⬆️ MÁX 7s",c.className="ability-max",a.append(c)}s.append(a)}else if(gn==="ammo")n("🔩 Caja de Balas de Pistola (+48) · $80","Comprar",()=>Sn("pistol",48,80)),n("🔩 Munición de Revólver (+24) · $100","Comprar",()=>Sn("revolver",24,100)),n("🔩 Munición de Pistolas Duales (+72) · $130","Comprar",()=>Sn("duals",72,130)),n("🔩 Munición de AK-27 (+90) · $120","Comprar",()=>Sn("ak27",90,120)),n("🔩 Cartuchos de Escopeta (+24) · $150","Comprar",()=>Sn("shotgun",24,150)),n("🔩 Balas de Francotirador (+20) · $200","Comprar",()=>Sn("sniper",20,200)),n("🔩 Munición de Ametralladora (+200) · $300","Comprar",()=>Sn("mg",200,300));else for(const e of ji.filter(t=>t.type==="tactic")){const t=e.id==="energy"||e.id==="vest",i=t?"":` · x${P.supplies[e.id]??0}`;n(`${e.name}${i} · $${e.price}`,t?"Comprar y usar":"Comprar +1",()=>{if(P.money<e.price){fe("No tienes suficiente dinero.");return}P.money-=e.price,t?e.id==="vest"?(P.shield=Math.min(100,P.shield+e.shield),fe(`${e.name}: escudo ${P.shield}.`)):(zl=performance.now()+e.speedBoost*1e3,fe(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):(P.supplies[e.id]=(P.supplies[e.id]??0)+1,Gr(),fe(`${e.name} comprado (llevas ${P.supplies[e.id]}).`)),kt(),ut(),wi()})}}function ir(){return P.slot==="gun1"?nn[P.pistolId]??null:P.slot==="gun2"?nn[P.rifleId]??null:null}function Bs(n){if(SLOTS.includes(n)){if(P.slot===n){if(n==="heal"){const e=ws[(ws.indexOf(P.utilityId)+1)%ws.length];P.utilityId=e,kt(),Zo(),be.rig.play("equip",performance.now()),ut(),fe(`Curación: ${Bn[e].name}`)}if(n==="explosive"){if(jo){tf(performance.now());return}const e=rM.filter(o=>(P.supplies[o]??0)>0);if(!e.length){fe("No tienes explosivos: cómpralos en la tienda.");return}const t=e.indexOf(P.explosiveId),i=e[(t+1)%e.length]??e[0];P.explosiveId=i,kt(),Zo(),be.rig.play("equip",performance.now()),ut(),fe(`Explosivo: ${Bn[i].name}`)}return}P.slot=n,kt(),Zo(),be.rig.play("equip",performance.now()),ut()}}function Zo(){const n=ir();if(n){const e=n.id==="duals"?"duals":n.category==="pistols"?"gun1h":"gun2h";be.rig.setWeapon(n.createMesh(),e)}else if(P.slot==="melee"){const e=P.weaponId,t=e==="bat"||e==="hammer"?"melee2h":e==="chair"?"chair":"melee";be.rig.setWeapon(e==="fists"?null:nn[e].createMesh(),t)}else if(P.slot==="explosive"){const e=Bn[P.explosiveId].createMesh();e.userData.itemId=P.explosiveId,be.rig.setWeapon(e,"item")}else if(P.slot==="heal"){const e=Bn[P.utilityId].createMesh();e.userData.itemId=P.utilityId,be.rig.setWeapon(e,"item")}else be.rig.setWeapon(null,"melee")}function ut(){const n=`${bi}/16`;ae.room.textContent=n,ae.status.textContent=Jn?"🔥 ¡Combate Todos contra Todos abierto en el pueblo!":`⏳ Esperando jugadores: ${bi}/3 mínimo para iniciar la pelea en el pueblo`,ae.health.textContent=`${Math.ceil(P.health)} / ${P.maxHealth}`,ae.damage.textContent=Vh(),ae.money.textContent=`$${P.money}`,ae.kills.textContent=P.kills,ae.medkits.textContent=P.supplies[P.utilityId]??0,ae.bombs.textContent=P.supplies[P.explosiveId]??0,ae.shield.textContent=P.shield??0,ae.rebirths.textContent=P.rebirths,ae.zone.textContent=Tt==="sky"?"🚁 Helicóptero de Despliegue":"Pueblo-Ciudad · y = 0";const e=ir(),t=e?P.ammo[e.id]:null;ae.ammo.textContent=t?`${t.mag} / ${t.reserve}`:"—";let i;e?i=`${e.name} · ${t.mag}/${t.reserve}`:P.slot==="melee"?i=`${nn[P.weaponId].name} · ${ji.find(o=>o.id===P.itemId)?.name??""}`:P.slot==="heal"?i=`${Bn[P.utilityId].name} · click para usar`:P.slot==="explosive"?i=`${Bn[P.explosiveId].name} · click para usar`:i="Puños · guardia de lucha",ae.weapon.textContent=i,ae.training.hidden=Tt!=="sky",document.body.classList.toggle("in-combat",Tt==="town");for(const o of Gh)o.classList.toggle("active",o.dataset.spec===P.specialty);ae.specHint&&(ae.specHint.textContent=Tt==="sky"?`${zs[P.specialty].icon} ${zs[P.specialty].hint}`:""),ae.modePanel&&(ae.modePanel.hidden=Tt!=="sky"||Jn),ae.portal.hidden=!0,ae.rebirth.disabled=P.money<1500,uM(),Qh()}const Ld=["bat","chair","pistol","ak27"];function Dd(n,e,t=!1){const i=[12144465,9197757,3249806][n%3],o=Nl(i);o.root.position.set(e.x,e.y,e.z);const r=oM();r.group.position.y=2.35,o.root.add(r.group);const s=nn[Ld[n%Ld.length]],a=s.createMesh();a.scale.setScalar(2.4),a.position.set(.42,1.12,-.22),a.rotation.set(.2,Math.PI,.12),o.root.add(a),et.add(o.root);const c=performance.now();Lt.push({id:t?`practice-bot-${n}`:`dev-bot-${n}`,root:o.root,head:o.head,body:o.body,legs:o.legs,weaponMesh:a,baseColor:i,displayColor:i,health:100,maxHealth:100,damage:Math.round(s.damage*(s.pellets??1)*(t?.22:.32)),yaw:0,nextAttack:0,nextShot:0,weaponId:s.id,ranged:s.type==="gun",respawnAt:0,alive:!0,isBot:!0,practice:t,bar:r,phase:Math.random()*10,strafePhase:Math.random()*Math.PI*2,healsLeft:1,lastHitAt:0,swapUntil:0,reloadUntil:0,burstLeft:0,state:null,stateUntil:0,coverSpot:null,coverUntil:0,grenadeAt:c+7e3+Math.random()*6e3,band:-1,magLeft:s.mag,visK:1,detourUntil:0,detourX:0,detourZ:0})}const Id=[["bat","chair","pipe"],["shotgun","bat","extinguisher"],["ak27","pistol","revolver","duals"],["sniper","mg","ak27"]];function DM(n,e){const t=Id[e]??Id[2];return t[Math.floor(n.phase*13+e)%t.length]}function IM(n,e,t){const i=nn[e];if(!i||n.weaponId===i.id)return;n.weaponId=i.id,n.ranged=i.type==="gun",n.damage=Math.round(i.damage*(i.pellets??1)*(n.practice?.22:.32)),n.magLeft=i.mag,n.burstLeft=0,n.weaponMesh&&n.root.remove(n.weaponMesh);const o=i.createMesh();o.scale.setScalar(2.4),o.position.set(.42,1.12,-.22),o.rotation.set(.2,Math.PI,.12),n.root.add(o),n.weaponMesh=o,n.state="swap",n.stateUntil=t+650,n.swapUntil=n.stateUntil}function Yh(){if(!Jn){Jn=!0,ml();for(let n=Lt.length-1;n>=0;n-=1)Lt[n].practice||(et.remove(Lt[n].root),Lt.splice(n,1));bi>=3&&El()&&(Dd(0,{x:4,y:0,z:-6}),Dd(1,{x:-5,y:0,z:-8})),fe("¡Combate abierto! Usa el portal para saltar al pueblo."),ut()}}function UM(n){Tt=n,zi=!1,jn.visible=!1,j.position.set(0,65,6),mn=0,sn=!0,Hi=65,P.health=P.maxHealth,gl(),fe("De vuelta en el helicóptero de despliegue."),ut()}function NM(){Tt="town",Bl(),zi=!1,jn.visible=!1,j.position.set(0,40,0),mn=-2,sn=!1,Hi=40,ut(),fe("🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.")}function FM(n=1/0){let e=null,t=n;for(const i of Lt){if(!i.alive||P.gameMode==="teams"&&i.team==="red")continue;const o=Math.hypot(i.root.position.x-j.position.x,i.root.position.z-j.position.z),r=new D(i.root.position.x-j.position.x,0,i.root.position.z-j.position.z).normalize(),s=new D(-Math.sin(be.yaw),0,-Math.cos(be.yaw));o<t&&(s.dot(r)>.1||o<1.25)&&(e=i,t=o)}return e?{opponent:e,distance:t}:null}function OM(){const n=performance.now(),e=SM(),t=ji.find(r=>r.id===P.itemId)??ji[0];if(n<Sd)return;Sd=n+Math.max(230,e.cooldown+(t.cooldown??0)),be.rig.play("attack",n),id(!1);const i=FM(e.reach+t.reach);if(!i||Tt!=="town")return;id(!0),Hs(i.opponent.root.position.clone().setY(i.opponent.root.position.y+1.1),12729147,8,2.4);let o=Vh();Ln("fury")&&(o=Math.round(o*1.5)),Ln("godmode")&&(o*=2),Qi(i.opponent,o,n)?(fe("¡Victoria! +$100"),ut()):(Ln("vampire")&&Gl(Math.round(o*.5)),fe(`Golpe: ${o} de daño`))}function zM(){const n=ir();if(n){$h(n);return}if(P.slot==="explosive"){ef(P.explosiveId);return}if(P.slot==="heal"){Zh(P.utilityId);return}OM()}function ks(n,e){const t=new cl(new Jt().setFromPoints([n,e]),new Xs({color:16769658,transparent:!0,opacity:.9}));et.add(t),tracers.push({line:t,expires:performance.now()+90})}const BM=new De({color:14263361,metalness:.9,roughness:.3});function kM(n,e){const t=new ie(new Pt(.018,.018,.055,8),BM);t.position.copy(n),t.rotation.z=Math.PI/2,et.add(t);const i=new D().crossVectors(e,new D(0,1,0)).normalize();visualEffects.push({mesh:t,expires:performance.now()+1400,growScale:1,sharedMaterial:!0,velocity:i.multiplyScalar(1.8+Math.random()*1.2).addScaledVector(e,.5).add(new D(0,1.7,0)),spin:new D(Math.random()*14,Math.random()*14,Math.random()*14)})}function $h(n){const e=performance.now();if(e<Xa||reloading)return;const t=P.ammo[n.id];if(t.mag<=0){Xa=e+320,fe(`${n.name} sin balas: pulsa R o compra munición.`);return}Xa=e+n.fireRate,t.mag-=1,t.mag<=0&&t.reserve>0&&Hl(),be.rig.play("shoot",e),gh(n.id);const i=new lh;i.far=n.range;const o=Yt.getWorldPosition(new D),r=Yt.getWorldDirection(new D),s=be.rig.weapon?.userData.flash,a=s?s.getWorldPosition(new D):o;s&&(s.visible=!0,activeFlashes.push({mesh:s,until:e+60}));const c=be.rig.weapon?.userData.eject;kM(c?c.getWorldPosition(new D):a.clone(),r);const l=n.pellets??1,u=new Map;for(let d=0;d<l;d+=1){const h=r.clone(),p=n.spread*(ho?.45:1);p&&d>0&&(h.x+=(Math.random()-.5)*p*2,h.y+=(Math.random()-.5)*p*2,h.z+=(Math.random()-.5)*p*2,h.normalize());const g=new qs(o,h);let _=null,m=n.range;for(const b of Lt){if(!b.alive||P.gameMode==="teams"&&b.team==="red")continue;const v=b.root.position.clone();if(v.y+=1.1,g.distanceToPoint(v)>.62)continue;const R=v.sub(o).dot(h);R>0&&R<m&&(_=b,m=R)}const f=o.clone().addScaledVector(h,m);if(!_&&Tt==="town"){i.set(o,h);const b=i.intersectObject(Ft,!0).find(v=>!v.object.userData.weaponId);b&&b.distance<m&&(m=b.distance,f.copy(b.point),Hs(b.point,16765515,6,3.2))}if(ks(a,f),!_)continue;let E=n.damage*(1+P.rebirths*.2);n.id==="shotgun"&&(E*=m<=8?1:Math.max(.35,1-(m-8)*.0325)),n.id==="sniper"&&(E*=m>=50?1.4:m<=15?.7:1),E=Math.round(E),Ln("fury")&&(E=Math.round(E*1.5)),Ln("godmode")&&(E*=2),u.set(_,(u.get(_)??0)+E)}for(const[d,h]of u){const p=Qi(d,h,e);if(Hs(d.root.position.clone().setY(d.root.position.y+1.1),12729147,8,2.6),pv(),Ln("vampire")&&Gl(Math.round(h*.5)),p?fe("¡Baja! +$100"):l===1&&fe(`Impacto: ${h} de daño`),Ln("explosive")){const g=new ie(new Et(.8,14,10),new It({color:16753981,transparent:!0,opacity:.8}));g.position.copy(d.root.position),g.position.y+=1.1,As(g,380,2.6);for(const _ of Lt)!_.alive||_===d||Math.hypot(_.root.position.x-d.root.position.x,_.root.position.z-d.root.position.z)<=3&&Qi(_,25,e)}}ut()}function Hl(){const n=ir();if(!n||reloading)return;const e=P.ammo[n.id];e.mag>=n.mag||e.reserve<=0||(reloading=!0,Bh=performance.now()+1400,be.rig.play("reload",performance.now()),hv(),fe("🔄 Recargando..."))}function $c(){P.health=P.maxHealth,kt(),UM("sky")}function Gl(n){P.health=Math.min(P.maxHealth,P.health+n)}function Or(n,e=null){if(!ai){if(fv(),GM(),VM(e),Ln("godmode")){ut();return}if(Ln("guard")&&(n*=.2),P.shield>0){const t=Math.min(P.shield,n);P.shield-=t,n-=t}P.health=Math.max(0,P.health-n),P.health<=0&&(wh({zone:Tt,kills:P.kills}),TM(),ai=!0,Er=performance.now(),bv(),ki.classList.add("active"),be.rig.rig&&(be.rig.rig.visible=!1),fe("💀 ¡Noqueado! Soltando el arma...")),ut()}}function Kh(n,e,t=!0){n.alive=!1,n.root.visible=!1,n.respawnAt=e+5e3,t&&(Qn.set("player",(Qn.get("player")??0)+1),be.rig.play("celebrate",e),P.kills+=1,P.money+=100,bh(P.kills),Tl({kills:P.kills,money:P.money}),kt())}function Qi(n,e,t,i=null){return!n||!n.alive||(n.health-=e,n.lastHitAt=t,n.health>0)?!1:(i&&Qn.set(i.id,(Qn.get(i.id)??0)+1),Kh(n,t,!i),!0)}function Zh(n){const e=Bn[n];if(e){if((P.supplies[n]??0)<=0){fe(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}if(e.heal&&P.health>=P.maxHealth){fe("Ya tienes la salud completa.");return}P.supplies[n]-=1,kt(),be.rig.play("heal"),e.shield?(P.shield=Math.min(100,P.shield+e.shield),fe(`${e.name}: escudo ${P.shield}.`)):e.speedBoost?(zl=performance.now()+e.speedBoost*1e3,fe(`⚡ Energía: +35% de velocidad por ${e.speedBoost}s.`)):e.heal&&(Gl(Math.round(P.maxHealth*e.heal)),fe(`${e.name} usado: ${Math.ceil(P.health)} / ${P.maxHealth} HP.`)),ut()}}function Ln(n,e=performance.now()){return abilityState.activeId===n&&e<abilityState.endsAt}function As(n,e,t=1){et.add(n),visualEffects.push({mesh:n,expires:performance.now()+e,growScale:t})}const $a=new Map;function HM(n,e=1){const t=`${n}|${e}`;return $a.has(t)||$a.set(t,new It({color:n,transparent:e<1,opacity:e})),$a.get(t)}function Hs(n,e,t,i){for(let o=0;o<t;o+=1){const r=new ie(new at(.06,.06,.06),HM(e));r.position.copy(n);const s=Math.random()*Math.PI*2;visualEffects.push({mesh:r,expires:performance.now()+380+Math.random()*280,velocity:new D(Math.cos(s)*i*Math.random(),1.6+Math.random()*2.6,Math.sin(s)*i*Math.random()),spin:new D(Math.random()*9,Math.random()*9,Math.random()*9),sharedMaterial:!0}),et.add(r)}}function jh(n,e,t){mv();const i=new ie(new dl(.6,1,28),new It({color:16769704,transparent:!0,opacity:.75,side:dn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n,e+.15,t),visualEffects.push({mesh:i,expires:performance.now()+480,growScale:7,fade:1.8}),et.add(i);for(let o=0;o<7;o+=1){const r=Math.random()*Math.PI*2,s=new ie(new Et(.32+Math.random()*.3,8,6),new It({color:5330524,transparent:!0,opacity:.55}));s.position.set(n+Math.cos(r)*.7,e+.6+Math.random()*.8,t+Math.sin(r)*.7),visualEffects.push({mesh:s,expires:performance.now()+900+Math.random()*500,growScale:2.2,velocity:new D(Math.cos(r)*1.6,1.4+Math.random()*1.2,Math.sin(r)*1.6),gravity:.6,fade:.7}),et.add(s)}Hs(new D(n,e+1,t),16753981,14,5)}function GM(){ae.damageVignette&&(ae.damageVignette.classList.add("active"),clearTimeout(ae.damageVignette._hideTimer),ae.damageVignette._hideTimer=setTimeout(()=>ae.damageVignette.classList.remove("active"),320))}function VM(n){if(!ae.damageIndicator||!n)return;const e=n.x-j.position.x,t=n.z-j.position.z,i=-Math.sin(be.yaw),o=-Math.cos(be.yaw),r=i*e+o*t,s=i*t-o*e;ae.damageIndicator.style.transform=`rotate(${Math.atan2(s,r)}rad)`,ae.damageIndicator.classList.add("visible"),clearTimeout(ae.damageIndicator._hideTimer),ae.damageIndicator._hideTimer=setTimeout(()=>ae.damageIndicator.classList.remove("visible"),650)}function WM(){return new D(-Math.sin(be.yaw),0,-Math.cos(be.yaw))}function Ka(n,e,t){n.health-=e,n.health<=0&&(Kh(n,t),fe("¡Baja! +$100"))}function Jh(){const n=performance.now(),e=P.equippedAbility?vl[P.equippedAbility]:null;if(!e){fe("No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.");return}if(abilityState.activeId){fe("Tu habilidad ya está activa.");return}if(n<abilityState.readyAt){fe(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt-n)/1e3)}s.`);return}if(!P.abilities[e.id]){fe("Primero compra la habilidad en la tienda.");return}abilityState.activeId=e.id,abilityState.data={},abilityState.endsAt=n+Js(P.abilities[e.id]),abilityState.readyAt=abilityState.endsAt+e.cooldown,Ai.material.color.set(_l[e.rarity].color),Ai.visible=!0,qM(e,n),kt(),ut()}function qM(n,e){const t=abilityState.endsAt;switch(n.id){case"dash":{const i=WM().multiplyScalar(7);j.position.add(i),j.position.x=Kt.clamp(j.position.x,-90,90),j.position.z=Kt.clamp(j.position.z,-90,90),fe("💨 ¡Embestida!");for(const o of Lt)o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=2.4&&Ka(o,25,e);break}case"quake":{const i=new ie(new li(1,.14,10,32),new It({color:16761963,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.25,j.position.z),As(i,600,8);for(const o of Lt){if(!o.alive)continue;const r=o.root.position.x-j.position.x,s=o.root.position.z-j.position.z,a=Math.hypot(r,s);a<=8&&(Ka(o,30,e),o.root.position.x+=r/(a||1)*4,o.root.position.z+=s/(a||1)*4)}fe("⚡ ¡Onda Sísmica!");break}case"smoke":{const i=new ie(new Et(3.2,14,10),new It({color:10133928,transparent:!0,opacity:.55}));i.position.set(j.position.x,1.4,j.position.z),As(i,Js(P.abilities[n.id])+400),abilityState.data.smokePos={x:i.position.x,z:i.position.z},fe("💨 Bomba de Humo: los bots se confunden.");break}case"grapple":{const i=Yt.getWorldDirection(new D),o=j.position.clone().addScaledVector(i,24);o.x=Kt.clamp(o.x,-90,90),o.z=Kt.clamp(o.z,-90,90),o.y=Tt==="town"?Math.max(di(o.x,o.z),o.y-6):65,ks(Yt.getWorldPosition(new D),j.position.clone().setY(j.position.y+1.4)),j.position.copy(o),fe("🧲 ¡Gancho de Cuerda!");break}case"paralyze":{const i=Lt.filter(o=>o.alive&&Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)<=15).sort((o,r)=>Math.hypot(o.root.position.x-j.position.x,o.root.position.z-j.position.z)-Math.hypot(r.root.position.x-j.position.x,r.root.position.z-j.position.z))[0];i&&(i.stunnedUntil=t,Ka(i,25,e),ks(j.position.clone().setY(j.position.y+1.5),i.root.position.clone().setY(i.root.position.y+1.2))),fe("⚡ Relámpago Paralizante.");break}case"decoy":{const i=Nl(8308991);i.root.position.copy(j.position),i.root.position.y=di(j.position.x,j.position.z),et.add(i.root),abilityState.data.decoy=i.root,fe("🪞 Clon Señuelo activo.");break}case"rocket":{mn=16,sn=!1,Hi=Math.max(Hi,j.position.y),fe("🚀 ¡Salto Cohete!");break}case"vortex":{const i=new ie(new li(2,.12,10,32),new It({color:10185727,transparent:!0,opacity:.9}));i.rotation.x=-Math.PI/2,i.position.set(j.position.x,.35,j.position.z),As(i,700,3);for(const o of Lt){if(!o.alive)continue;const r=j.position.x-o.root.position.x,s=j.position.z-o.root.position.z,a=Math.hypot(r,s);a<=15&&(o.root.position.x+=r/(a||1)*Math.max(0,a-3),o.root.position.z+=s/(a||1)*Math.max(0,a-3))}fe("🧲 ¡Vórtice de Atracción!");break}case"guard":fe("🛡️ Guardia Inquebrantable: daño recibido -80%.");break;case"frost":fe("❄️ Aura Congelante: los cercanos van lento.");break;case"vampire":fe("🩸 Vampiro del Ring: te curas al golpear.");break;case"fury":fe("🔥 Furia de Campeón: +50% de daño.");break;case"ghost":fe("👻 Paso Fantasma: los bots no te ven.");break;case"explosive":fe("🔫 Munición Explosiva: impactos con daño en área.");break;case"godmode":fe("👑 Modo Dios del Ring: invencible + doble daño.");break}}function XM(n){!abilityState.activeId||n<abilityState.endsAt||(abilityState.data.decoy&&et.remove(abilityState.data.decoy),abilityState.activeId=null,abilityState.data={},Ai.visible=!1,ut())}function Qh(n=performance.now()){if(!ae.ability)return;const e=P.equippedAbility?vl[P.equippedAbility]:null;if(!e||!(P.abilities[e.id]>0)){ae.ability.textContent="⚡ [F] —",ae.ability.style.color="";return}const t=_l[e.rarity];Ln(e.id,n)?(ae.ability.textContent=`${e.name} · ${((abilityState.endsAt-n)/1e3).toFixed(1)}s`,ae.ability.style.color=t.color):n<abilityState.readyAt?(ae.ability.textContent=`⏳ ${Math.ceil((abilityState.readyAt-n)/1e3)}s`,ae.ability.style.color="#94a3b8"):(ae.ability.textContent="⚡ [F] ✅",ae.ability.style.color=t.color)}let jo=null;const Rs=[],Cs=[];function ef(n){const e=Bn[n];if(e){if(n==="c4"&&jo){be.rig.play("detonate"),tf(performance.now());return}if((P.supplies[n]??0)<=0){fe(`No tienes ${e.name}. Cómpralo en la tienda de ítems.`);return}P.supplies[n]-=1,kt(),ut(),n==="bomb"?$M(e):YM(e)}}function YM(n){be.rig.play("throw");const e=be.yaw,t=j.position.x-Math.sin(e)*.9,i=j.position.z-Math.cos(e)*.9,o=Tt==="town"?di(t,i):65,r=n.createMesh();r.position.set(t,j.position.y+1.45,i),et.add(r),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(e)*6.5,4.4,-Math.cos(e)*6.5),ground:o,fuseEnd:n.fuse?performance.now()+n.fuse*1e3:0,zoneMesh:null,flash:null}),n.id==="grenade"?fe("🧨 Granada lanzada: explota en 2.5s, ¡aléjate!"):n.id==="molotov"?fe("🔥 Molotov lanzado: fuego en el área, ¡no pises las llamas!"):fe("📡 C4 lanzada: detona con Q o [4].")}function $M(n){be.rig.play("throw");const e=be.yaw,t=j.position.x-Math.sin(e)*1.1,i=j.position.z-Math.cos(e)*1.1,o=Tt==="town"?di(t,i):65,r=n.createMesh();r.position.set(t,j.position.y+1.45,i),et.add(r);const s=new ie(new Ys(n.blastRadius,36),new It({color:16723245,transparent:!0,opacity:.3,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,o+.04,i),et.add(s),bombs.push({mesh:r,itemId:n.id,velocity:new D(-Math.sin(e)*5,3.4,-Math.cos(e)*5),ground:o,fuseEnd:performance.now()+n.fuse*1e3,zoneMesh:s,flash:null}),fe("💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!")}function tf(n){if(!jo)return;const e=jo;jo=null,nf(e,n)}function KM(n,e,t,i,o){const r=new me;r.position.set(n,t+.05,e);const s=new ie(new Ys(i.burnRadius,30),new It({color:16743213,transparent:!0,opacity:.35,side:dn,depthWrite:!1}));s.rotation.x=-Math.PI/2,r.add(s);for(let a=0;a<7;a+=1){const c=new ie(new $s(.22+Math.random()*.14,.8+Math.random()*.7,8),new It({color:a%2?16753981:16733986,transparent:!0,opacity:.75})),l=Math.random()*Math.PI*2,u=Math.random()*i.burnRadius*.8;c.position.set(Math.cos(l)*u,.4,Math.sin(l)*u),r.add(c)}et.add(r),Rs.push({mesh:r,until:o+i.burnTime*1e3,nextTick:0,config:i})}function ZM(n,e){for(let t=Rs.length-1;t>=0;t-=1){const i=Rs[t];if(e>=i.until){et.remove(i.mesh),i.mesh.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()}),Rs.splice(t,1);continue}i.mesh.children[0].material.opacity=.26+.16*Math.abs(Math.sin(e/130));for(let r=1;r<i.mesh.children.length;r+=1)i.mesh.children[r].scale.y=.8+.35*Math.sin(e/90+r*1.7);if(e<i.nextTick)continue;i.nextTick=e+500;const o=i.mesh.position;Tt==="town"&&Math.hypot(j.position.x-o.x,j.position.z-o.z)<=i.config.burnRadius&&Math.abs(j.position.y-o.y)<2.2&&Or(i.config.burnDamage,o);for(const r of Lt)r.alive&&(P.gameMode==="teams"&&r.team==="red"||Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<=i.config.burnRadius&&Qi(r,i.config.burnDamage,e))}}function nf(n,e){const t=Bn[n.itemId]??Bn.bomb,i=(n.zoneMesh??n.mesh).position,o=new ie(new Et(1.1,20,14),new It({color:16757069,transparent:!0,opacity:.85}));o.position.set(i.x,i.y+.9,i.z),et.add(o),n.flash=o,jh(i.x,i.y,i.z),n.mesh.visible=!1,n.zoneMesh&&(n.zoneMesh.visible=!1);for(const s of Lt)!s.alive||P.gameMode==="teams"&&s.team==="red"||Math.hypot(s.root.position.x-i.x,s.root.position.z-i.z)>t.blastRadius||Qi(s,t.blastDamage,e);Math.hypot(j.position.x-i.x,j.position.z-i.z)<=t.blastRadius&&Or(t.blastDamage,i),kt(),ut(),fe(n.itemId==="c4"?"📡 ¡La C4 estalló!":"💥 ¡La explosión estalló!")}function jM(n,e){for(let t=bombs.length-1;t>=0;t-=1){const i=bombs[t];if(i.flash){i.flash.scale.addScalar(n*13),i.flash.material.opacity-=n*1.9,i.flash.material.opacity<=0&&(et.remove(i.flash,i.mesh),i.zoneMesh&&et.remove(i.zoneMesh),bombs.splice(t,1));continue}if(i.itemId==="c4"&&i.stuck){i.mesh.rotation.y+=n*2;continue}if(i.velocity.y-=18*n,i.mesh.position.addScaledVector(i.velocity,n),i.mesh.position.y<=i.ground+.14){if(i.mesh.position.y=i.ground+.14,i.velocity.set(0,0,0),i.itemId==="molotov"){KM(i.mesh.position.x,i.mesh.position.z,i.ground,Bn.molotov,e),et.remove(i.mesh),bombs.splice(t,1),fe("🔥 ¡El molotov prendió el suelo!");continue}if(i.itemId==="c4"){i.stuck=!0,jo=i,fe("📡 C4 adherida: pulsa Q o [4] para detonarla.");continue}}else i.zoneMesh&&(i.zoneMesh.position.x=i.mesh.position.x,i.zoneMesh.position.z=i.mesh.position.z);if(i.mesh.rotation.y+=n*5,i.zoneMesh){const o=.5+.5*Math.sin(e/110);i.zoneMesh.material.opacity=.16+o*.3,i.zoneMesh.scale.setScalar(.9+o*.1)}i.fuseEnd&&e>=i.fuseEnd&&nf(i,e)}}function Vl(){const n=performance.now();if(Tt==="sky"){for(const e of Rl)if(Math.hypot(j.position.x-e.x,j.position.z-e.z)<2.9){gn===e.shop?kl():AM(e.shop);return}}if(Tt==="sky"&&Math.hypot(j.position.x+7,j.position.z-5)<2.2&&n-Ed>1800){Ed=n,P.strength+=1,P.maxHealth+=5,P.health=Math.min(P.maxHealth,P.health+15),kt(),ut(),fe(`Entrenamiento: Fuerza ${P.strength} · Salud máxima ${P.maxHealth}`);return}if(Tt==="sky"&&Math.hypot(j.position.x-8.4,j.position.z)<3){Jn||hr?NM():fe("⏳ La compuerta se abre cuando haya 3 luchadores.");return}if(Tt==="town"){const e=JM();if(e){const t=js.find(i=>i.id===e.userData.weaponId);t&&P.ownedWeapons.includes(t.id)?(P.weaponId=t.id,P.slot="melee",kt(),Zo(),ut(),fe(`${t.name} recogido.`)):t&&fe(`Arma disponible en la armería: $${t.price}.`)}}}function JM(){let n=null,e=2.1;for(const t of Ft.children){if(!t.userData.weaponId)continue;const i=Math.hypot(t.position.x-j.position.x,t.position.z-j.position.z);i<e&&(n=t,e=i)}return n}function Ri(n,e){n==="attack"&&(Ol=e,e&&zM()),n==="aim"&&(Fl=e),n==="reload"&&e&&Hl(),n==="jump"&&e&&sn&&(Xi=!1,mn=7.5,sn=!1),n==="interact"&&e&&Vl(),n==="parachute"&&(e?touchKeys.add("parachute"):touchKeys.delete("parachute")),n==="slide"&&(e?(touchKeys.add("slide"),Xh()):touchKeys.delete("slide")),n==="dash"&&(e?touchKeys.add("dash"):touchKeys.delete("dash")),n==="slot"&&e&&Bs(SLOTS[(SLOTS.indexOf(P.slot)+1)%SLOTS.length]),n==="ability"&&e&&Jh()}const Ud={Digit1:"melee",Numpad1:"melee",Digit2:"gun1",Numpad2:"gun1",Digit3:"gun2",Numpad3:"gun2",Digit4:"explosive",Numpad4:"explosive",Digit5:"heal",Numpad5:"heal"};document.addEventListener("keydown",n=>{keys.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Vl(),n.code==="KeyC"&&!n.repeat&&Xh(),n.code==="KeyT"&&!n.repeat&&!gn&&be.rig.weapon&&be.rig.play("inspect",performance.now()),n.code==="KeyG"&&!n.repeat&&!gn&&(be.rig.play("celebrate",performance.now()),ml()),n.code==="KeyR"&&Hl(),n.code==="KeyQ"&&!n.repeat&&!gn&&Ri("attack",!0),n.code==="KeyF"&&!n.repeat&&Jh(),n.code==="KeyH"&&!n.repeat&&hM(),Rd[n.code]&&(n.preventDefault(),Yc(Rd[n.code])),n.code==="Escape"&&(gn?kl():Ah()&&Rh()&&document.pointerLockElement&&document.exitPointerLock()),Ud[n.code]&&Bs(Ud[n.code]),n.code==="Space"&&!n.repeat&&(Xi=!1,Ri("jump",!0))});document.addEventListener("keyup",n=>{keys.delete(n.code),n.code==="KeyQ"&&Ri("attack",!1)});window.addEventListener("blur",()=>{keys.clear(),touchKeys.clear(),Fl=!1,Ol=!1});vn.addEventListener("contextmenu",n=>n.preventDefault());vn.addEventListener("mousedown",()=>{if(window.focus(),!(gn||bo||Si.active||ai)&&!(window.matchMedia?.("(pointer: coarse)")?.matches&&!document.pointerLockElement)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});document.addEventListener("pointerdown",()=>window.focus(),{capture:!0});vn.addEventListener("mousedown",n=>{n.button===0&&Ri("attack",!0),n.button===2&&Ri("aim",!0)});window.addEventListener("mouseup",n=>{n.button===0&&Ri("attack",!1),n.button===2&&Ri("aim",!1)});const zr=document.querySelector("#move-pad"),of=document.querySelector("#joy-knob");let Br=null;function xs(n,e){e?touchKeys.add(n):touchKeys.delete(n)}function rf(n){const e=zr.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2,o=n.clientX-t,r=n.clientY-i,s=e.width/2,a=Math.hypot(o,r),c=Math.min(a,s),l=a>0?o/a:0,u=a>0?r/a:0;of.style.transform=`translate(${l*c*.6}px, ${u*c*.6}px)`;const d=s*.22;xs("forward",u<-d),xs("back",u>d),xs("left",l<-d),xs("right",l>d)}zr.addEventListener("pointerdown",n=>{n.preventDefault(),Br=n.pointerId,zr.setPointerCapture(Br),rf(n)});zr.addEventListener("pointermove",n=>{Br===n.pointerId&&rf(n)});for(const n of["pointerup","pointercancel"])zr.addEventListener(n,e=>{if(Br===e.pointerId){Br=null,of.style.transform="translate(0, 0)";for(const t of["forward","back","left","right"])touchKeys.delete(t)}});for(const n of document.querySelectorAll("[data-action]")){const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.preventDefault(),Ri(e,!0)});for(const t of["pointerup","pointercancel","pointerleave"])n.addEventListener(t,()=>Ri(e,!1))}for(const n of document.querySelectorAll("[data-supply]"))n.addEventListener("pointerdown",e=>{e.preventDefault(),n.dataset.supply==="medkit"?Zh(P.utilityId):ef(P.explosiveId)});let Gs=null;vn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(Gs=n.pointerId,Yo={x:n.clientX,y:n.clientY},vn.setPointerCapture(n.pointerId))});vn.addEventListener("pointermove",n=>{n.pointerId!==Gs||!Yo||(be.lookBy(n.clientX-Yo.x,n.clientY-Yo.y),Yo={x:n.clientX,y:n.clientY})});vn.addEventListener("pointerup",n=>{n.pointerId===Gs&&(Gs=null,Yo=null)});ae.training.addEventListener("click",Vl);ae.shopClose.addEventListener("click",kl);ae.dev.hidden=!El();ae.dev.addEventListener("click",()=>{Jn||(bi=3,ut(),Yh())});ae.rebirth.addEventListener("click",()=>{if(P.money<1500){fe("Necesitas $1500 para renacer.");return}P.money-=1500,P.rebirths+=1,P.maxHealth+=25,P.health=P.maxHealth,Tl({wins:P.rebirths,money:P.money}),kt(),ut(),fe("¡Renacimiento! Daño permanente +20% y salud máxima +25.")});yl(()=>{bi=Math.min(16,bi+1),bi>=3?Yh():ut()});Mh(()=>{bi=Math.max(1,bi-1),ut()});Ph(({open:n})=>{if(n)document.pointerLockElement&&document.exitPointerLock(),wl();else if(bl(),!("ontouchstart"in window)&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}});Lh(()=>{$c(),fe("🔄 Personaje reiniciado: de vuelta al Lobby.")});Dh(n=>{be.rig.play("emote",performance.now());const e=typeof n=="object"&&n?.playerId?(Sl?.()??[]).find(t=>t.id===n.playerId):null;e?.outfit&&Qs(e.outfit)});yl(n=>{const t=(Sl?.()??[]).find(i=>i.id===n?.id);t?.outfit&&Qs(t.outfit)});function QM(n={}){n.volume!==void 0&&dv(n.volume);const e=n.music??n.musicVolume;e!==void 0&&lv(e);const t=String(n.quality??"").toLowerCase();t==="low"?(bn.setPixelRatio(1),bn.shadowMap.enabled=!1):t==="medium"?(bn.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),bn.shadowMap.enabled=!0):t==="high"&&(bn.setPixelRatio(Math.min(window.devicePixelRatio,2)),bn.shadowMap.enabled=!0),n.sensitivity!==void 0&&(be.sensitivity=Number(n.sensitivity)||1)}Ih(QM);const Si=kv({scene:et,camera:Yt,playerRoot:j,head:Mo.head,parachute:jn,rig:be.rig.rig,onDone:()=>{be.yaw=0,window.focus(),e1(),bl()}});let Kc=0;function e1(){if(window.focus(),!(gn||bo||ai||Si.active)&&!window.matchMedia?.("(pointer: coarse)")?.matches&&document.pointerLockElement!==vn)try{vn.requestPointerLock()?.catch?.(()=>{})}catch{}}Si.shouldPlay()&&(wl(),Kc=performance.now(),Si.start());function sf(){const n=window.innerWidth,e=window.innerHeight;bn.setSize(n,e,!1),Yt.aspect=n/e,Yt.updateProjectionMatrix()}window.addEventListener("resize",sf);sf();Zo();ut();const t1=new np,af=[];for(const n of In){if(n.bottom!==0||n.top<1||n.top>2.6)continue;const e=(n.minX+n.maxX)/2,t=(n.minZ+n.maxZ)/2,i=(n.maxX-n.minX)/2+.85,o=(n.maxZ-n.minZ)/2+.85;af.push({x:e+i,z:t},{x:e-i,z:t},{x:e,z:t+o},{x:e,z:t-o})}function Nd(n,e,t=24){let i=null,o=1/0;for(const r of af){const s=Math.hypot(r.x-n.x,r.z-n.z);if(s>t)continue;const a=Math.hypot(r.x-e.x,r.z-e.z);if(a<5.5)continue;const c=s-Math.min(a,28)*.55;c<o&&(o=c,i=r)}return i}function br(n,e,t,i,o,r){const s=n.root.position;let a=e-s.x,c=t-s.z;const l=Math.hypot(a,c)||1,u=s.x,d=s.z;r<n.detourUntil?(a=n.detourX,c=n.detourZ):(a/=l,c/=l),s.x+=a*i*o,s.z+=c*i*o,s.x=Kt.clamp(s.x,-45,45),s.z=Kt.clamp(s.z,-45,45),Fs(s);const h=Math.hypot(s.x-u,s.z-d);if(i*o>.001&&h<i*o*.25&&r>=n.detourUntil){const p=n.strafePhase>Math.PI?1:-1,g=(e-s.x)/l,_=(t-s.z)/l;n.detourX=-_*p,n.detourZ=g*p,n.detourUntil=r+850}return s.y=di(s.x,s.z),l}function n1(n,e,t){const i=n.state==="cover"?.72:1;n.visK=(n.visK??1)+(i-(n.visK??1))*Math.min(1,t*7);const o=n.visK;n.body.scale.y=o,n.body.position.y=.35+.68*o+(n.state==="heal"?Math.abs(Math.sin(e/130))*.06:0),n.head.position.y=.55+1.25*o,n.bar.group.position.y=2.35-(1-o)*.55;for(const a of n.legs)a.visible=o>.92;const r=n.state==="reload"||n.state==="swap",s=n.state==="throw"?Math.max(0,1-(n.stateUntil-e)/700):0;if(n.weaponMesh){const a=r?.2+Math.sin(e/85)*.3:.2+s*.55;n.weaponMesh.rotation.x+=(a-n.weaponMesh.rotation.x)*Math.min(1,t*10);const c=1.12-(1-o)*.34-s*.12;n.weaponMesh.position.y+=(c-n.weaponMesh.position.y)*Math.min(1,t*10)}n.body.material.color.setHex(n.state==="heal"?4906624:n.displayColor??n.baseColor??12144465)}function i1(n,e){let t=null,i=1/0;if(!Ln("ghost",e)&&!(P.gameMode==="teams"&&n.team==="red")){const o=Math.hypot(j.position.x-n.root.position.x,j.position.z-n.root.position.z);o<i&&(i=o,t={isPlayer:!0,x:j.position.x,y:j.position.y,z:j.position.z})}for(const o of Lt){if(o===n||!o.alive||P.gameMode==="teams"&&o.team===n.team)continue;const r=Math.hypot(o.root.position.x-n.root.position.x,o.root.position.z-n.root.position.z);r<i&&(i=r,t={isPlayer:!1,bot:o,x:o.root.position.x,y:o.root.position.y,z:o.root.position.z})}return t?.isPlayer&&abilityState.data.decoy&&(t={...t,x:abilityState.data.decoy.position.x,z:abilityState.data.decoy.position.z}),t}function Fd(n,e,t,i,o){n.root.rotation.y=Math.atan2(e.x-n.root.position.x,e.z-n.root.position.z);const r=nn[n.weaponId];if(n.ranged){const s=-(e.z-n.root.position.z),a=e.x-n.root.position.x,c=Math.hypot(s,a)||1,l=Math.sin(i/430+n.strafePhase);if(n.root.position.x=Kt.clamp(n.root.position.x+s/c*l*o*2.3,-45,45),n.root.position.z=Kt.clamp(n.root.position.z+a/c*l*o*2.3,-45,45),Fs(n.root.position),n.root.position.y=di(n.root.position.x,n.root.position.z),n.magLeft<=0){n.state="reload",n.stateUntil=i+1700,n.reloadUntil=n.stateUntil;return}if(n.burstLeft<=0){i>=n.nextShot&&(n.burstLeft=3+Math.floor(Math.random()*3),n.nextShot=i+550+Math.random()*450);return}i>=n.nextShot&&(n.burstLeft-=1,n.magLeft-=1,n.nextShot=i+Math.max(160,r?.fireRate??400),n.lastShotAt=i,ks(n.root.position.clone().setY(n.root.position.y+1.3),new D(e.x,(e.y??0)+1.2,e.z)),e.isPlayer?abilityState.data.decoy||Or(n.damage,n.root.position):Qi(e.bot,n.damage,i,n))}else t>1.75?br(n,e.x,e.z,2.4,o,i):i>=n.nextAttack&&(n.nextAttack=i+(r?.cooldown??900)+300,e.isPlayer?abilityState.data.decoy||Or(n.damage,n.root.position):Qi(e.bot,n.damage,i,n))}function o1(n,e,t){const i=n.root.position.x,o=n.root.position.z,r=n.root.position.y+1.4,s=Math.hypot(e.x-i,e.z-o),a=new ie(new Et(.16,10,8),Mn(4018752));a.position.set(i,r,o),et.add(a),Cs.push({mesh:a,startX:i,startY:r,startZ:o,endX:Kt.clamp(e.x+(Math.random()-.5)*2,-45,45),endZ:Kt.clamp(e.z+(Math.random()-.5)*2,-45,45),startedAt:t,flightMs:550+s*45,team:n.team,thrower:n})}function r1(n,e){for(let t=Cs.length-1;t>=0;t-=1){const i=Cs[t],o=Math.min(1,(e-i.startedAt)/i.flightMs);i.mesh.position.x=i.startX+(i.endX-i.startX)*o,i.mesh.position.z=i.startZ+(i.endZ-i.startZ)*o;const r=di(i.endX,i.endZ);if(i.mesh.position.y=i.startY+Math.sin(o*Math.PI)*(2.4+o*3)-o*Math.max(0,i.startY-r),i.mesh.rotation.x+=n*9,o<1)continue;et.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Cs.splice(t,1),jh(i.endX,r,i.endZ);const s=3.4,a=45;for(const l of Lt)!l.alive||l===i.thrower||P.gameMode==="teams"&&l.team===i.team||Math.hypot(l.root.position.x-i.endX,l.root.position.z-i.endZ)<=s&&Qi(l,a,e,i.thrower);!(P.gameMode==="teams"&&i.team==="red")&&Math.hypot(j.position.x-i.endX,j.position.z-i.endZ)<=s&&Or(a,new D(i.endX,r,i.endZ))}}function s1(n,e){if(Tt!=="town"||!Jn&&!hr)return;const t=abilityState.data.smokePos;for(const i of Lt){i.bar.group.lookAt(Yt.position);const o=Math.max(0,Math.min(1,i.health/i.maxHealth));if(i.bar.fill.scale.x=Math.max(o,.001),i.bar.fill.position.x=-(1-o)*.53,!i.alive){e>=i.respawnAt&&(i.alive=!0,i.health=i.maxHealth,i.healsLeft=1,i.state=null,i.coverSpot=null,i.band=-1,i.lastHitAt=0,i.burstLeft=0,i.magLeft=nn[i.weaponId]?.mag??12,i.root.visible=!0,i.root.position.set(Math.random()*18-9,0,-Math.random()*16-4));continue}if(n1(i,e,n),i.stunnedUntil>e||t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<8)continue;const r=i1(i,e);if(i.state==="heal"||i.state==="reload"||i.state==="swap"||i.state==="throw"){if(e<i.stateUntil){i.state==="reload"&&i.coverSpot&&Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.4&&br(i,i.coverSpot.x,i.coverSpot.z,3.4,n,e),r&&(i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z));continue}i.state==="heal"&&(i.health=Math.min(i.maxHealth,i.health+40),i.healsLeft-=1),(i.state==="reload"||i.state==="swap")&&(i.magLeft=nn[i.weaponId]?.mag??12),i.state=null,i.coverSpot=null}if(i.state==="cover"){if(e>=i.coverUntil)i.state=null,i.coverSpot=null;else if(i.coverSpot){if(Math.hypot(i.coverSpot.x-i.root.position.x,i.coverSpot.z-i.root.position.z)>1.5)br(i,i.coverSpot.x,i.coverSpot.z,3.6,n,e);else if(r){const p=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z),g=nn[i.weaponId]?.range??40;p<=g&&Fd(i,r,p,e,n)}}continue}if(!r)continue;const s=Math.hypot(r.x-i.root.position.x,r.z-i.root.position.z);if(i.healsLeft>0&&i.health<i.maxHealth*.45){const h=Nd(i.root.position,{x:r.x,z:r.z});if(h&&Math.hypot(h.x-i.root.position.x,h.z-i.root.position.z)>1.4){br(i,h.x,h.z,3.6,n,e);continue}i.state="heal",i.stateUntil=e+2e3;continue}const a=s<3.2?0:s<9?1:s<30?2:3;if(a!==i.band&&e>=i.swapUntil){i.band=a,IM(i,DM(i,a),e);continue}const c=e-(i.lastHitAt??0)<2200,l=i.ranged&&i.magLeft<=0;if((c||l)&&e>=i.reloadUntil){const h=Nd(i.root.position,{x:r.x,z:r.z});if(h){i.coverSpot=h,l?(i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil):(i.state="cover",i.coverUntil=e+1500);continue}if(l){i.state="reload",i.stateUntil=e+1900,i.reloadUntil=i.stateUntil;continue}}if(e>=i.grenadeAt&&s<26&&s>6){i.grenadeAt=e+9e3+Math.random()*6e3,o1(i,r,e),i.state="throw",i.stateUntil=e+650;continue}const u=i.ranged?Math.min(20,(nn[i.weaponId]?.range??40)*.45):1.65;let d=2.5;Ln("frost",e)&&s<=6&&(d*=.3),s>u?(br(i,r.x,r.z,d,n,e),i.root.rotation.y=Math.atan2(r.x-i.root.position.x,r.z-i.root.position.z)):Fd(i,r,s,e,n)}}function cf(){requestAnimationFrame(cf);const n=Math.min(t1.getDelta(),.05),e=performance.now();if(Si.active){if(Kc&&e-Kc>46e3)try{Si.skip?.()}catch{}else try{Si.update(e)}catch{try{Si.skip?.()}catch{}}bn.render(et,Yt);return}if(ai){if(!Er||e-Er>3e3){ai=!1,Yt.rotation.z=0,ki.classList.remove("active"),ki.style.opacity="0",be.rig.rig&&(be.rig.rig.visible=!0),$c();return}const w=Math.min(1,(e-Er)/1100),A=w*w*(3-2*w);Yt.rotation.z=A*.5,Yt.position.y=Math.max(.42,Yt.position.y-n*1.15),ki.style.opacity=String(Math.min(1,w*1.35)),bn.render(et,Yt),e-Er>=1800&&(ai=!1,Yt.rotation.z=0,ki.classList.remove("active"),ki.style.opacity="0",be.rig.rig&&(be.rig.rig.visible=!0),$c());return}const t=keys.has("KeyW")||keys.has("ArrowUp")||touchKeys.has("forward"),i=keys.has("KeyS")||keys.has("ArrowDown")||touchKeys.has("back"),o=keys.has("KeyA")||keys.has("ArrowLeft")||touchKeys.has("left"),r=keys.has("KeyD")||keys.has("ArrowRight")||touchKeys.has("right"),s=Number(t)-Number(i),a=Number(r)-Number(o),c=ir();ho=(Fl||keys.has("KeyE"))&&!!c&&Tt==="town"&&!gn;const l=(keys.has("ShiftLeft")||keys.has("ShiftRight"))&&(s!==0||a!==0)&&!ho,u=5.5*(l?1.45:1)*(e<zl?1.35:1)*(Ln("godmode",e)?1.25:1)*(Xi?.55:1),d=Math.round(Math.max(3,4+(Math.abs(s)+Math.abs(a))*2.5+(l?4:0)+(be.rig.smoothKick??0)*9-(ho?3:0)));ae.crosshair&&ae.crosshair.style.setProperty("--gap",`${d}px`);const h=Math.hypot(s,a)||1,p=be.yaw,g=(-Math.sin(p)*s+Math.cos(p)*a)/h,_=(-Math.cos(p)*s-Math.sin(p)*a)/h;e-Xc<160&&qv(mov,e,{grounded:sn,sprinting:l})&&(mov.slideDir=g||_?{x:g,z:_}:{x:-Math.sin(p),z:-Math.cos(p)},Mv(),Xc=0,be.rig.dashLean=Math.sign(a||s*.2)||1);const m=e<mov.slideUntil;if(m?(j.position.x+=mov.slideDir.x*pd*n,j.position.z+=mov.slideDir.z*pd*n):(j.position.x+=g*u*n,j.position.z+=_*u*n),(keys.has("KeyV")||touchKeys.has("dash"))&&Xv(mov,e)){const w=Math.hypot(s,a)||1;mov.dashDir=s||a?{x:(-Math.sin(p)*s+Math.cos(p)*a)/w,z:(-Math.cos(p)*s-Math.sin(p)*a)/w}:{x:-Math.sin(p),z:-Math.cos(p)},yv(),be.rig.dashLean=Math.sign(a||1)}e<mov.dashUntil&&(j.position.x+=mov.dashDir.x*md*n,j.position.z+=mov.dashDir.z*md*n);const f=m?.95:Xi?1.05:1.62;if(Math.abs(Yt.position.y-f)>.01&&(Yt.position.y+=(f-Yt.position.y)*Math.min(1,n*9)),Tt==="town"){j.position.x=Kt.clamp(j.position.x,-90,90),j.position.z=Kt.clamp(j.position.z,-90,90),Fs(j.position);const w=di(j.position.x,j.position.z);zi=(keys.has("KeyE")||touchKeys.has("parachute"))&&!sn&&mn<0&&j.position.y>w+.5,jn.visible=zi,zi&&(jn.rotation.z=Math.sin(e/260)*.07),j.position.y>w||mn>0?(zi||(Hi=Math.max(Hi,j.position.y)),mn=zi?-4.5:mn-18*n,j.position.y+=mn*n,sn=!1,j.position.y<=w&&(j.position.y=w,mn=0,sn=!0,jn.visible=!1,Hi=w,zi&&fe("🪂 Aterrizaje suave y seguro: 0 de daño."))):(j.position.y=w,mn=0,sn=!0,Hi=w)}else{j.position.x=Kt.clamp(j.position.x,-8.4,8.4),j.position.z=Kt.clamp(j.position.z,-8.4,8.4),Fs(j.position);const w=65;j.position.y>w||mn>0?(mn-=18*n,j.position.y+=mn*n,j.position.y<=w?(j.position.y=w,mn=0,sn=!0):sn=!1):(j.position.y=w,sn=!0)}Tt==="sky"&&(Jn||hr)&&Math.hypot(j.position.x-8.4,j.position.z)<3&&e-bd>4500&&(bd=e,fe("🟡 [E] Saltar al Pueblo")),sn&&!yd&&be.rig.play("land",e),yd=sn,be.setAim(ho),be.setScope(ho&&c?.id==="sniper");const E=be.getSway();be.rig.swayX=E.x,be.rig.swayY=E.y,be.updateView(n,l),be.rig.ads+=((ho?1:0)-be.rig.ads)*Math.min(1,n*10),be.rig.bob=l?1:0;const b=Math.min(1,Math.hypot(s,a)),v=sn&&b>0?l?1.6:1:0;be.rig.move+=(v-be.rig.move)*Math.min(1,n*9),be.rig.crouch=(be.rig.crouch??0)+((Xi?1:0)-(be.rig.crouch??0))*Math.min(1,n*8),be.rig.air=(be.rig.air??0)+((sn?0:1)-(be.rig.air??0))*Math.min(1,n*6),be.rig.update(e),Tt==="sky"&&gl(),ta.rotation.y+=n*26,na.rotation.x+=n*44,ui.main.rotation.y+=n*26,ui.tail.rotation.x+=n*44,s1(n,e),r1(n,e),jM(n,e),ZM(n,e),wM(e),XM(e),gM(n,e),xM(e),vM(e),MM(e),Qh(e),jumpRing.scale.setScalar(1+Math.sin(e/300)*.04),Ai.visible&&(Ai.rotation.z+=n*1.5);const R=ir();if(Ol&&R?.auto&&$h(R),reloading&&e>=Bh){reloading=!1,be.rig.play("idle",e);const w=R;if(w?.type==="gun"){const A=P.ammo[w.id],I=Math.min(w.mag-A.mag,A.reserve);A.mag+=I,A.reserve-=I,kt(),fe(`🔄 Recargada: ${A.mag} / reserva ${A.reserve}`)}}for(let w=activeFlashes.length-1;w>=0;w-=1){const A=activeFlashes[w];e>=A.until&&(A.mesh.visible=!1,activeFlashes.splice(w,1))}for(let w=tracers.length-1;w>=0;w-=1){const A=tracers[w];e>=A.expires?(et.remove(A.line),A.line.geometry.dispose(),A.line.material.dispose(),tracers.splice(w,1)):A.line.material.opacity=Math.max(0,(A.expires-e)/90)*.9}for(let w=visualEffects.length-1;w>=0;w-=1){const A=visualEffects[w];e>=A.expires?(et.remove(A.mesh),A.mesh.geometry.dispose(),A.sharedMaterial||A.mesh.material.dispose(),visualEffects.splice(w,1)):(A.growScale>1&&A.mesh.scale.addScalar((A.growScale-1)*n*4),A.fade&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*A.fade)),A.velocity&&(A.velocity.y-=(A.gravity??9)*n,A.mesh.position.addScaledVector(A.velocity,n),A.mesh.rotation.x+=A.spin.x*n,A.mesh.rotation.y+=A.spin.y*n,A.mesh.rotation.z+=A.spin.z*n),A.mesh.material.transparent&&(A.mesh.material.opacity=Math.max(0,A.mesh.material.opacity-n*1.4)))}e-Td>100&&(yh({id:Mi?.id,position:{x:j.position.x,y:j.position.y,z:j.position.z},health:P.health,zone:Tt}),Td=e),bn.render(et,Yt)}cf();
