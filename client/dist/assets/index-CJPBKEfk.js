(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Kl="180",Sh=0,Wc=1,Eh=2,Ed=1,wh=2,ni=3,Ai=0,un=1,ri=2,wi=0,Er=1,Xc=2,qc=3,Yc=4,bh=5,Gi=100,Th=101,Ah=102,Rh=103,Ch=104,Ph=200,Lh=201,Dh=202,Ih=203,Ga=204,Va=205,Uh=206,Nh=207,Fh=208,Oh=209,Bh=210,zh=211,kh=212,Hh=213,Gh=214,Wa=0,Xa=1,qa=2,Ar=3,Ya=4,Ka=5,ja=6,Za=7,wd=0,Vh=1,Wh=2,bi=0,Xh=1,qh=2,Yh=3,Kh=4,jh=5,Zh=6,$h=7,bd=300,Rr=301,Cr=302,$a=303,Ja=304,Oo=306,Qa=1e3,Wi=1001,el=1002,xn=1003,Jh=1004,Ds=1005,Gn=1006,ta=1007,Xi=1008,qn=1009,Td=1010,Ad=1011,fs=1012,jl=1013,Yi=1014,Vn=1015,bs=1016,Zl=1017,$l=1018,hs=1020,Rd=35902,Cd=35899,Pd=1021,Ld=1022,Fn=1023,ps=1026,ms=1027,Jl=1028,Ql=1029,Dd=1030,ec=1031,tc=1033,fo=33776,ho=33777,po=33778,mo=33779,tl=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,ll=37808,cl=37809,ul=37810,dl=37811,fl=37812,hl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,vl=37819,yl=37820,Ml=37821,Sl=36492,El=36494,wl=36495,bl=36283,Tl=36284,Al=36285,Rl=36286,Qh=3200,ep=3201,Id=0,tp=1,Ei="",mn="srgb",Pr="srgb-linear",yo="linear",Mt="srgb",er=7680,Kc=519,np=512,ip=513,rp=514,Ud=515,sp=516,op=517,ap=518,lp=519,Cl=35044,jc="300 es",Wn=2e3,Mo=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const os=Math.PI/180,gs=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function nc(n,e){return(n%e+e)%e}function cp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function up(n,e,t){return n!==e?(t-n)/(e-n):0}function as(n,e,t){return(1-t)*n+t*e}function dp(n,e,t,i){return as(n,e,1-Math.exp(-t*i))}function fp(n,e=1){return e-Math.abs(nc(n,e*2)-e)}function hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gp(n,e){return n+Math.random()*(e-n)}function _p(n){return n*(.5-Math.random())}function xp(n){n!==void 0&&(Zc=n);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(n){return n*os}function yp(n){return n*gs}function Mp(n){return(n&n-1)===0&&n!==0}function Sp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ep(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wp(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*f,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function In(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ct={DEG2RAD:os,RAD2DEG:gs,generateUUID:oi,clamp:et,euclideanModulo:nc,mapLinear:cp,inverseLerp:up,lerp:as,damp:dp,pingpong:fp,smoothstep:hp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:_p,seededRandom:xp,degToRad:vp,radToDeg:yp,isPowerOfTwo:Mp,ceilPowerOfTwo:Sp,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:wp,normalize:mt,denormalize:In};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==p||f!==g){let m=1-a;const h=c*d+l*p+f*g+u*v,S=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const C=Math.sqrt(b),w=Math.atan2(C,h*S);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}const M=a*S;if(c=c*m+d*M,l=l*m+p*M,f=f*m+g*M,u=u*m+v*M,m===1-a){const C=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=C,l*=C,f*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*p-l*d,e[t+1]=c*g+f*d+l*u-a*p,e[t+2]=l*g+f*p+a*d-c*u,e[t+3]=f*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u+d*p*g;break;case"YZX":this._x=d*f*u+l*p*g,this._y=l*p*u+d*f*g,this._z=l*f*g-d*p*u,this._w=l*f*u-d*p*g;break;case"XZY":this._x=d*f*u-l*p*g,this._y=l*p*u-d*f*g,this._z=l*f*g+d*p*u,this._w=l*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,i=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new T,$c=new Ti;class Ye{constructor(e,t,i,r,s,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=r[0],m=r[3],h=r[6],S=r[1],b=r[4],M=r[7],C=r[2],w=r[5],A=r[8];return s[0]=o*v+a*S+c*C,s[3]=o*m+a*b+c*w,s[6]=o*h+a*M+c*A,s[1]=l*v+f*S+u*C,s[4]=l*m+f*b+u*w,s[7]=l*h+f*M+u*A,s[2]=d*v+p*S+g*C,s[5]=d*m+p*b+g*w,s[8]=d*h+p*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*s,p=l*s-o*c,g=t*u+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-f*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(f*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ia.makeScale(e,t)),this}rotate(e){return this.premultiply(ia.makeRotation(-e)),this}translate(e,t){return this.premultiply(ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ia=new Ye;function Nd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bp(){const n=_s("canvas");return n.style.display="block",n}const Jc={};function xs(n){n in Jc||(Jc[n]=!0,console.warn(n))}function Tp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Qc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){const n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?yo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:e,whitePoint:i,transfer:yo,toXYZ:Qc,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Qc,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const at=Ap();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class Rp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=_s("canvas")),tr.width=e.width,tr.height=e.height;const r=tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_s("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cp=0;class ic{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ra(r[o].image)):s.push(ra(r[o]))}else s=ra(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pp=0;const sa=new T;class jt extends kr{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=Wi,r=Wi,s=Gn,o=Xi,a=Fn,c=qn,l=jt.DEFAULT_ANISOTROPY,f=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=oi(),this.name="",this.source=new ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=bd;jt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,r=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,M=(p+1)/2,C=(h+1)/2,w=(f+d)/4,A=(u+v)/4,P=(g+m)/4;return b>M&&b>C?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=A/i):M>C?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=P/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=A/s,r=P/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-f)/S,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lp extends kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new jt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ic(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends Lp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fd extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dp extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Is.copy(i.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Us.subVectors(this.max,Wr),nr.subVectors(e.a,Wr),ir.subVectors(e.b,Wr),rr.subVectors(e.c,Wr),hi.subVectors(ir,nr),pi.subVectors(rr,ir),Ii.subVectors(nr,rr);let t=[0,-hi.z,hi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,hi.z,0,-hi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-hi.y,hi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return!oa(t,nr,ir,rr,Us)||(t=[1,0,0,0,1,0,0,0,1],!oa(t,nr,ir,rr,Us))?!1:(Ns.crossVectors(hi,pi),t=[Ns.x,Ns.y,Ns.z],oa(t,nr,ir,rr,Us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new T,new T,new T,new T,new T,new T,new T,new T],Cn=new T,Is=new zn,nr=new T,ir=new T,rr=new T,hi=new T,pi=new T,Ii=new T,Wr=new T,Us=new T,Ns=new T,Ui=new T;function oa(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ui.fromArray(n,s);const a=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),f=i.dot(Ui);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Ip=new zn,Xr=new T,aa=new T;class Hr{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ip.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const t=Xr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(aa)),this.expandByPoint(Xr.copy(e.center).sub(aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const $n=new T,la=new T,Fs=new T,mi=new T,ca=new T,Os=new T,ua=new T;class rc{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){la.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(la);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Fs),a=mi.dot(this.direction),c=-mi.dot(Fs),l=mi.lengthSq(),f=Math.abs(1-o*o);let u,d,p,g;if(f>0)if(u=o*c-a,d=o*a-c,g=s*f,u>=0)if(d>=-g)if(d<=g){const v=1/f;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(la).addScaledVector(Fs,d),p}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const i=$n.dot(this.direction),r=$n.dot($n)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,r,s){ca.subVectors(t,e),Os.subVectors(i,e),ua.crossVectors(ca,Os);let o=this.direction.dot(ua),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);const c=a*this.direction.dot(Os.crossVectors(mi,Os));if(c<0)return null;const l=a*this.direction.dot(ca.cross(mi));if(l<0||c+l>o)return null;const f=-a*mi.dot(ua);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,r,s,o,a,c,l,f,u,d,p,g,v,m){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,u,d,p,g,v,m)}set(e,t,i,r,s,o,a,c,l,f,u,d,p,g,v,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*f,p=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,p=c*u,g=l*f,v=l*u;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,p=c*u,g=l*f,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,p=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+v,t[5]=o*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*f,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Np)}lookAt(e,t,i){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),gi.crossVectors(i,hn),gi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),gi.crossVectors(i,hn)),gi.normalize(),Bs.crossVectors(hn,gi),r[0]=gi.x,r[4]=Bs.x,r[8]=hn.x,r[1]=gi.y,r[5]=Bs.y,r[9]=hn.y,r[2]=gi.z,r[6]=Bs.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],h=i[14],S=i[3],b=i[7],M=i[11],C=i[15],w=r[0],A=r[4],P=r[8],_=r[12],x=r[1],D=r[5],F=r[9],k=r[13],X=r[2],q=r[6],U=r[10],G=r[14],O=r[3],ie=r[7],pe=r[11],be=r[15];return s[0]=o*w+a*x+c*X+l*O,s[4]=o*A+a*D+c*q+l*ie,s[8]=o*P+a*F+c*U+l*pe,s[12]=o*_+a*k+c*G+l*be,s[1]=f*w+u*x+d*X+p*O,s[5]=f*A+u*D+d*q+p*ie,s[9]=f*P+u*F+d*U+p*pe,s[13]=f*_+u*k+d*G+p*be,s[2]=g*w+v*x+m*X+h*O,s[6]=g*A+v*D+m*q+h*ie,s[10]=g*P+v*F+m*U+h*pe,s[14]=g*_+v*k+m*G+h*be,s[3]=S*w+b*x+M*X+C*O,s[7]=S*A+b*D+M*q+C*ie,s[11]=S*P+b*F+M*U+C*pe,s[15]=S*_+b*k+M*G+C*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*p-i*c*p)+v*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*f-s*c*f)+m*(+t*l*u-t*a*p-s*o*u+i*o*p+s*a*f-i*l*f)+h*(-r*a*f-t*c*u+t*a*d+r*o*u-i*o*d+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],h=e[15],S=u*m*l-v*d*l+v*c*p-a*m*p-u*c*h+a*d*h,b=g*d*l-f*m*l-g*c*p+o*m*p+f*c*h-o*d*h,M=f*v*l-g*u*l+g*a*p-o*v*p-f*a*h+o*u*h,C=g*u*c-f*v*c-g*a*d+o*v*d+f*a*m-o*u*m,w=t*S+i*b+r*M+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=S*A,e[1]=(v*d*s-u*m*s-v*r*p+i*m*p+u*r*h-i*d*h)*A,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*h+i*c*h)*A,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*p-i*c*p)*A,e[4]=b*A,e[5]=(f*m*s-g*d*s+g*r*p-t*m*p-f*r*h+t*d*h)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*h-t*c*h)*A,e[7]=(o*d*s-f*c*s+f*r*l-t*d*l-o*r*p+t*c*p)*A,e[8]=M*A,e[9]=(g*u*s-f*v*s-g*i*p+t*v*p+f*i*h-t*u*h)*A,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*h+t*a*h)*A,e[11]=(f*a*s-o*u*s-f*i*l+t*u*l+o*i*p-t*a*p)*A,e[12]=C*A,e[13]=(f*v*r-g*u*r+g*i*d-t*v*d-f*i*m+t*u*m)*A,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*A,e[15]=(o*u*r-f*a*r+f*i*c-t*u*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,d=s*l,p=s*f,g=s*u,v=o*f,m=o*u,h=a*u,S=c*l,b=c*f,M=c*u,C=i.x,w=i.y,A=i.z;return r[0]=(1-(v+h))*C,r[1]=(p+M)*C,r[2]=(g-b)*C,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+h))*w,r[6]=(m+S)*w,r[7]=0,r[8]=(g+b)*A,r[9]=(m-S)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=sr.set(r[0],r[1],r[2]).length();const o=sr.set(r[4],r[5],r[6]).length(),a=sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pn.copy(this);const l=1/s,f=1/o,u=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Wn,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Wn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Mo)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Wn,c=!1){const l=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Wn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Mo)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sr=new T,Pn=new _t,Up=new T(0,0,0),Np=new T(1,1,1),gi=new T,Bs=new T,hn=new T,tu=new _t,nu=new Ti;class cn{constructor(e=0,t=0,i=0,r=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fp=0;const iu=new T,or=new Ti,Jn=new _t,zs=new T,qr=new T,Op=new T,Bp=new Ti,ru=new T(1,0,0),su=new T(0,1,0),ou=new T(0,0,1),au={type:"added"},zp={type:"removed"},ar={type:"childadded",child:null},da={type:"childremoved",child:null};class Pt extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new T,t=new cn,i=new Ti,r=new T(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ye}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(qr,zs,this.up):Jn.lookAt(zs,qr,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),or.setFromRotationMatrix(Jn),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Pt.DEFAULT_UP=new T(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new T,Qn=new T,fa=new T,ei=new T,lr=new T,cr=new T,lu=new T,ha=new T,pa=new T,ma=new T,ga=new St,_a=new St,xa=new St;class An{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ln.subVectors(e,t),r.cross(Ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ln.subVectors(r,t),Qn.subVectors(i,t),fa.subVectors(e,t);const o=Ln.dot(Ln),a=Ln.dot(Qn),c=Ln.dot(fa),l=Qn.dot(Qn),f=Qn.dot(fa),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(l*c-a*f)*d,g=(o*f-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return ga.setScalar(0),_a.setScalar(0),xa.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),xa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ga,s.x),o.addScaledVector(_a,s.y),o.addScaledVector(xa,s.z),o}static isFrontFacing(e,t,i,r){return Ln.subVectors(i,t),Qn.subVectors(e,t),Ln.cross(Qn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Ln.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return An.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;lr.subVectors(r,i),cr.subVectors(s,i),ha.subVectors(e,i);const c=lr.dot(ha),l=cr.dot(ha);if(c<=0&&l<=0)return t.copy(i);pa.subVectors(e,r);const f=lr.dot(pa),u=cr.dot(pa);if(f>=0&&u<=f)return t.copy(r);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(lr,o);ma.subVectors(e,s);const p=lr.dot(ma),g=cr.dot(ma);if(g>=0&&p<=g)return t.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(cr,a);const m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return lu.subVectors(s,r),a=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(lu,a);const h=1/(m+v+d);return o=v*h,a=d*h,t.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ks={h:0,s:0,l:0};function va(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=nc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=va(o,s,e+1/3),this.g=va(o,s,e),this.b=va(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=Od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return at.workingToColorSpace($t.copy(this),e),Math.round(et($t.r*255,0,255))*65536+Math.round(et($t.g*255,0,255))*256+Math.round(et($t.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace($t.copy(this),t);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=mn){at.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,r=$t.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ks);const i=as(_i.h,ks.h,t),r=as(_i.s,ks.s,t),s=as(_i.l,ks.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new nt;nt.NAMES=Od;let kp=0;class $i extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Er,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Va,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Va&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class oc extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new T,Hs=new Ge;let Hp=0;class vn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}}class Bd extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zd extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Gp=0;const bn=new _t,ya=new Pt,ur=new T,pn=new zn,Yr=new zn,qt=new T;class en extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nd(e)?zd:Bd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,i){return bn.makeTranslation(e,t,i),this.applyMatrix4(bn),this}scale(e,t,i){return bn.makeScale(e,t,i),this.applyMatrix4(bn),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(pn.min,Yr.min),pn.expandByPoint(qt),qt.addVectors(pn.max,Yr.max),pn.expandByPoint(qt)):(pn.expandByPoint(Yr.min),pn.expandByPoint(Yr.max))}pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)qt.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),qt.add(ur)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new T,c[P]=new T;const l=new T,f=new T,u=new T,d=new Ge,p=new Ge,g=new Ge,v=new T,m=new T;function h(P,_,x){l.fromBufferAttribute(i,P),f.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,_),g.fromBufferAttribute(s,x),f.sub(l),u.sub(l),p.sub(d),g.sub(d);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(D),a[P].add(v),a[_].add(v),a[x].add(v),c[P].add(m),c[_].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,_=S.length;P<_;++P){const x=S[P],D=x.start,F=x.count;for(let k=D,X=D+F;k<X;k+=3)h(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new T,M=new T,C=new T,w=new T;function A(P){C.fromBufferAttribute(r,P),w.copy(C);const _=a[P];b.copy(_),b.sub(C.multiplyScalar(C.dot(_))).normalize(),M.crossVectors(w,_);const D=M.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,D)}for(let P=0,_=S.length;P<_;++P){const x=S[P],D=x.start,F=x.count;for(let k=D,X=D+F;k<X;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new T,s=new T,o=new T,a=new T,c=new T,l=new T,f=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*f;for(let h=0;h<f;h++)d[g++]=l[p++]}return new vn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const d=l[f],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new _t,Ni=new rc,Gs=new Hr,uu=new T,Vs=new T,Ws=new T,Xs=new T,Ma=new T,qs=new T,du=new T,Ys=new T;class ce extends Pt{constructor(e=new en,t=new oc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(Ma.fromBufferAttribute(u,e),o?qs.addScaledVector(Ma,f):qs.addScaledVector(Ma.sub(t),f))}t.add(qs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(s),Ni.copy(e.ray).recast(e.near),!(Gs.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Gs,uu)===null||Ni.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(cu.copy(s).invert(),Ni.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],h=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,C=b;M<C;M+=3){const w=a.getX(M),A=a.getX(M+1),P=a.getX(M+2);r=Ks(this,h,e,i,l,f,u,w,A,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const S=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Ks(this,o,e,i,l,f,u,S,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],h=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,C=b;M<C;M+=3){const w=M,A=M+1,P=M+2;r=Ks(this,h,e,i,l,f,u,w,A,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const S=m,b=m+1,M=m+2;r=Ks(this,o,e,i,l,f,u,S,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Vp(n,e,t,i,r,s,o,a){let c;if(e.side===un?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ai,a),c===null)return null;Ys.copy(a),Ys.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ys);return l<t.near||l>t.far?null:{distance:l,point:Ys.clone(),object:n}}function Ks(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Vs),n.getVertexPosition(c,Ws),n.getVertexPosition(l,Xs);const f=Vp(n,e,t,i,Vs,Ws,Xs,du);if(f){const u=new T;An.getBarycoord(du,Vs,Ws,Xs,u),r&&(f.uv=An.getInterpolatedAttribute(r,a,c,l,u,new Ge)),s&&(f.uv1=An.getInterpolatedAttribute(s,a,c,l,u,new Ge)),o&&(f.normal=An.getInterpolatedAttribute(o,a,c,l,u,new T),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new T,materialIndex:0};An.getNormal(Vs,Ws,Xs,d.normal),f.face=d,f.barycoord=u}return f}class Je extends en{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(u,2));function g(v,m,h,S,b,M,C,w,A,P,_){const x=M/A,D=C/P,F=M/2,k=C/2,X=w/2,q=A+1,U=P+1;let G=0,O=0;const ie=new T;for(let pe=0;pe<U;pe++){const be=pe*D-k;for(let Xe=0;Xe<q;Xe++){const Ze=Xe*x-F;ie[v]=Ze*S,ie[m]=be*b,ie[h]=X,l.push(ie.x,ie.y,ie.z),ie[v]=0,ie[m]=0,ie[h]=w>0?1:-1,f.push(ie.x,ie.y,ie.z),u.push(Xe/A),u.push(1-pe/P),G+=1}}for(let pe=0;pe<P;pe++)for(let be=0;be<A;be++){const Xe=d+be+q*pe,Ze=d+be+q*(pe+1),xt=d+(be+1)+q*(pe+1),it=d+(be+1)+q*pe;c.push(Xe,Ze,it),c.push(Ze,xt,it),O+=6}a.addGroup(p,O,_),p+=O,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Lr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Lr(n[t]);for(const r in i)e[r]=i[r]}return e}function Wp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Xp={clone:Lr,merge:rn};var qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Hd extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new T,fu=new Ge,hu=new Ge;class gn extends Hd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,fu,hu),t.subVectors(hu,fu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(os*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,fr=1;class Kp extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(dr,fr,e,t);r.layers=this.layers,this.add(r);const s=new gn(dr,fr,e,t);s.layers=this.layers,this.add(s);const o=new gn(dr,fr,e,t);o.layers=this.layers,this.add(o);const a=new gn(dr,fr,e,t);a.layers=this.layers,this.add(a);const c=new gn(dr,fr,e,t);c.layers=this.layers,this.add(c);const l=new gn(dr,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gd extends jt{constructor(e=[],t=Rr,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jp extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new Ri({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:wi});s.uniforms.tEquirect.value=t;const o=new ce(r,s),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Gn),new Kp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class ht extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zp={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ac{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=i}clone(){return new ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $p extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Jp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new T;class So{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new So(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lc extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hr;const Kr=new T,pr=new T,mr=new T,gr=new Ge,jr=new Ge,Vd=new _t,js=new T,Zr=new T,Zs=new T,pu=new Ge,Ea=new Ge,mu=new Ge;class Wd extends Pt{constructor(e=new lc){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new en;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jp(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new So(i,3,0,!1)),hr.setAttribute("uv",new So(i,2,3,!1))}this.geometry=hr,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;$s(js.set(-.5,-.5,0),mr,o,pr,r,s),$s(Zr.set(.5,-.5,0),mr,o,pr,r,s),$s(Zs.set(.5,.5,0),mr,o,pr,r,s),pu.set(0,0),Ea.set(1,0),mu.set(1,1);let a=e.ray.intersectTriangle(js,Zr,Zs,!1,Kr);if(a===null&&($s(Zr.set(-.5,.5,0),mr,o,pr,r,s),Ea.set(0,1),a=e.ray.intersectTriangle(js,Zs,Zr,!1,Kr),a===null))return;const c=e.ray.origin.distanceTo(Kr);c<e.near||c>e.far||t.push({distance:c,point:Kr.clone(),uv:An.getInterpolation(Kr,js,Zr,Zs,pu,Ea,mu,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function $s(n,e,t,i,r,s){gr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(jr.x=s*gr.x-r*gr.y,jr.y=r*gr.x+s*gr.y):jr.copy(gr),n.copy(e),n.x+=jr.x,n.y+=jr.y,n.applyMatrix4(Vd)}class Qp extends jt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=xn,f=xn,u,d){super(null,o,a,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gu extends vn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _r=new _t,_u=new _t,Js=[],xu=new zn,em=new _t,$r=new ce,Jr=new Hr;class vu extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,em)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),xu.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Jr.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),_u.multiplyMatrices(i,_r),$r.matrixWorld=_u,$r.raycast(e,Js);for(let o=0,a=Js.length;o<a;o++){const c=Js[o];c.instanceId=s,c.object=this,t.push(c)}Js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qp(new Float32Array(r*this.count),r,this.count,Jl,Vn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wa=new T,tm=new T,nm=new Ye;class zi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=wa.subVectors(i,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(wa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||nm.getNormalMatrix(e),r=this.coplanarPoint(wa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new Hr,im=new Ge(.5,.5),Qs=new T;class cc{constructor(e=new zi,t=new zi,i=new zi,r=new zi,s=new zi,o=new zi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],p=s[7],g=s[8],v=s[9],m=s[10],h=s[11],S=s[12],b=s[13],M=s[14],C=s[15];if(r[0].setComponents(l-o,p-f,h-g,C-S).normalize(),r[1].setComponents(l+o,p+f,h+g,C+S).normalize(),r[2].setComponents(l+a,p+u,h+v,C+b).normalize(),r[3].setComponents(l-a,p-u,h-v,C-b).normalize(),i)r[4].setComponents(c,d,m,M).normalize(),r[5].setComponents(l-c,p-d,h-m,C-M).normalize();else if(r[4].setComponents(l-c,p-d,h-m,C-M).normalize(),t===Wn)r[5].setComponents(l+c,p+d,h+m,C+M).normalize();else if(t===Mo)r[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);const t=im.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xd extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Eo=new T,wo=new T,yu=new _t,Qr=new rc,eo=new Hr,ba=new T,Mu=new T;class rm extends Pt{constructor(e=new en,t=new Xd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Eo.fromBufferAttribute(t,r-1),wo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eo.distanceTo(wo);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;yu.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(yu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){const h=f.getX(v),S=f.getX(v+1),b=to(this,e,Qr,c,h,S,v);b&&t.push(b)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(p),h=to(this,e,Qr,c,v,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){const h=to(this,e,Qr,c,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){const v=to(this,e,Qr,c,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function to(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Eo.fromBufferAttribute(a,r),wo.fromBufferAttribute(a,s),t.distanceSqToSegment(Eo,wo,ba,Mu)>i)return;ba.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ba);if(!(l<e.near||l>e.far))return{distance:l,point:Mu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class qd extends jt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yd extends jt{constructor(e,t,i=Yi,r,s,o,a=xn,c=xn,l,f=ps,u=1){if(f!==ps&&f!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ic(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Kd extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bo extends en{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],f=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=i*2+s,v=r+1,m=new T,h=new T;for(let S=0;S<=g;S++){let b=0,M=0,C=0,w=0;if(S<=i){const _=S/i,x=_*Math.PI/2;M=-f-e*Math.cos(x),C=e*Math.sin(x),w=-e*Math.cos(x),b=_*u}else if(S<=i+s){const _=(S-i)/s;M=-f+_*t,C=e,w=0,b=u+_*d}else{const _=(S-i-s)/i,x=_*Math.PI/2;M=f+e*Math.sin(x),C=e*Math.cos(x),w=e*Math.sin(x),b=u+d+_*u}const A=Math.max(0,Math.min(1,b/p));let P=0;S===0?P=.5/r:S===g&&(P=-.5/r);for(let _=0;_<=r;_++){const x=_/r,D=x*Math.PI*2,F=Math.sin(D),k=Math.cos(D);h.x=-C*k,h.y=M,h.z=C*F,a.push(h.x,h.y,h.z),m.set(-C*k,w,C*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(x+P,A)}if(S>0){const _=(S-1)*v;for(let x=0;x<r;x++){const D=_+x,F=_+x+1,k=S*v+x,X=S*v+x+1;o.push(D,F,k),o.push(F,X,k)}}}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Kt extends en{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],p=[];let g=0;const v=[],m=i/2;let h=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function S(){const M=new T,C=new T;let w=0;const A=(t-e)/i;for(let P=0;P<=s;P++){const _=[],x=P/s,D=x*(t-e)+e;for(let F=0;F<=r;F++){const k=F/r,X=k*c+a,q=Math.sin(X),U=Math.cos(X);C.x=D*q,C.y=-x*i+m,C.z=D*U,u.push(C.x,C.y,C.z),M.set(q,A,U).normalize(),d.push(M.x,M.y,M.z),p.push(k,1-x),_.push(g++)}v.push(_)}for(let P=0;P<r;P++)for(let _=0;_<s;_++){const x=v[_][P],D=v[_+1][P],F=v[_+1][P+1],k=v[_][P+1];(e>0||_!==0)&&(f.push(x,D,k),w+=3),(t>0||_!==s-1)&&(f.push(D,F,k),w+=3)}l.addGroup(h,w,0),h+=w}function b(M){const C=g,w=new Ge,A=new T;let P=0;const _=M===!0?e:t,x=M===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),g++;const D=g;for(let F=0;F<=r;F++){const X=F/r*c+a,q=Math.cos(X),U=Math.sin(X);A.x=_*U,A.y=m*x,A.z=_*q,u.push(A.x,A.y,A.z),d.push(0,x,0),w.x=q*.5+.5,w.y=U*.5*x+.5,p.push(w.x,w.y),g++}for(let F=0;F<r;F++){const k=C+F,X=D+F;M===!0?f.push(X,X+1,k):f.push(X+1,X,k),P+=3}l.addGroup(h,P,M===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zo extends Kt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new zo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uc extends en{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),f(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new T,M=new T,C=new T;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],M),p(t[w+2],C),c(b,M,C,S)}function c(S,b,M,C){const w=C+1,A=[];for(let P=0;P<=w;P++){A[P]=[];const _=S.clone().lerp(M,P/w),x=b.clone().lerp(M,P/w),D=w-P;for(let F=0;F<=D;F++)F===0&&P===w?A[P][F]=_:A[P][F]=_.clone().lerp(x,F/D)}for(let P=0;P<w;P++)for(let _=0;_<2*(w-P)-1;_++){const x=Math.floor(_/2);_%2===0?(d(A[P][x+1]),d(A[P+1][x]),d(A[P][x])):(d(A[P][x+1]),d(A[P+1][x+1]),d(A[P+1][x]))}}function l(S){const b=new T;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(S),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function f(){const S=new T;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const M=m(S)/2/Math.PI+.5,C=h(S)/Math.PI+.5;o.push(M,1-C)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const b=o[S+0],M=o[S+2],C=o[S+4],w=Math.max(b,M,C),A=Math.min(b,M,C);w>.9&&A<.1&&(b<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function p(S,b){const M=S*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function g(){const S=new T,b=new T,M=new T,C=new T,w=new Ge,A=new Ge,P=new Ge;for(let _=0,x=0;_<s.length;_+=9,x+=6){S.set(s[_+0],s[_+1],s[_+2]),b.set(s[_+3],s[_+4],s[_+5]),M.set(s[_+6],s[_+7],s[_+8]),w.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),P.set(o[x+4],o[x+5]),C.copy(S).add(b).add(M).divideScalar(3);const D=m(C);v(w,x+0,S,D),v(A,x+2,b,D),v(P,x+4,M,D)}}function v(S,b,M,C){C<0&&S.x===1&&(o[b]=S.x-1),M.x===0&&M.z===0&&(o[b]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.vertices,e.indices,e.radius,e.details)}}class bo extends uc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bo(e.radius,e.detail)}}class ko extends en{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,d=t/c,p=[],g=[],v=[],m=[];for(let h=0;h<f;h++){const S=h*d-o;for(let b=0;b<l;b++){const M=b*u-s;g.push(M,-S,0),v.push(0,0,1),m.push(b/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let S=0;S<a;S++){const b=S+l*h,M=S+l*(h+1),C=S+1+l*(h+1),w=S+1+l*h;p.push(b,M,w),p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.width,e.height,e.widthSegments,e.heightSegments)}}class yn extends en{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new T,d=new T,p=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){const S=[],b=h/i;let M=0;h===0&&o===0?M=.5/t:h===i&&c===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){const w=C/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+M,1-b),S.push(l++)}f.push(S)}for(let h=0;h<i;h++)for(let S=0;S<t;S++){const b=f[h][S+1],M=f[h][S],C=f[h+1][S],w=f[h+1][S+1];(h!==0||o>0)&&p.push(b,M,w),(h!==i-1||c<Math.PI)&&p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dc extends en{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new T,u=new T,d=new T;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const v=g/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,S=(r+1)*p+g;o.push(v,m,S),o.push(m,h,S)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ie extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Id,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sm extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class om extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ta={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class am{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const lm=new am;class fc{constructor(e){this.manager=e!==void 0?e:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}fc.DEFAULT_MATERIAL_NAME="__DEFAULT";const xr=new WeakMap;class cm extends fc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ta.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=_s("img");function c(){f(),t&&t(this);const u=xr.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}xr.delete(this),s.manager.itemEnd(e)}function l(u){f(),r&&r(u),Ta.remove(`image:${e}`);const d=xr.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(u)}xr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ta.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class um extends fc{constructor(e){super(e)}load(e,t,i,r){const s=new jt,o=new cm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class hc extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dm extends hc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Aa=new _t,Su=new T,Eu=new T;class jd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wu=new _t,es=new T,Ra=new T;class fm extends jd{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),es.setFromMatrixPosition(e.matrixWorld),i.position.copy(es),Ra.copy(i.position),Ra.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ra),i.updateMatrixWorld(),r.makeTranslation(-es.x,-es.y,-es.z),wu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,i.coordinateSystem,i.reversedDepth)}}class pc extends hc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zd extends Hd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hm extends jd{constructor(){super(new Zd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pm extends hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new hm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mm extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bu=new _t;class Ho{constructor(e,t,i=0,r=1/0){this.ray=new rc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(e,t=!0,i=[]){return Pl(e,this,i,t),i.sort(Tu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Pl(e[r],this,i,t);return i.sort(Tu),i}}function Tu(n,e){return n.distance-e.distance}function Pl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Pl(s[o],e,t,!0)}}function Au(n,e,t,i){const r=gm(i);switch(t){case Pd:return n*e;case Jl:return n*e/r.components*r.byteLength;case Ql:return n*e/r.components*r.byteLength;case Dd:return n*e*2/r.components*r.byteLength;case ec:return n*e*2/r.components*r.byteLength;case Ld:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case tc:return n*e*4/r.components*r.byteLength;case fo:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case sl:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sl:case El:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(n){switch(n){case qn:case Td:return{byteLength:1,components:1};case fs:case Ad:case bs:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Yi:case jl:case Vn:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);function $d(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function _m(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:xm,alphahash_pars_fragment:vm,alphamap_fragment:ym,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:Em,aomap_fragment:wm,aomap_pars_fragment:bm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Hm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Zm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:u0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:r0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:h0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:x0,lights_fragment_end:v0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:E0,map_fragment:w0,map_pars_fragment:b0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:I0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:eg,shadowmap_vertex:tg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:rg,skinning_vertex:sg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:ug,transmission_fragment:dg,transmission_pars_fragment:fg,uv_pars_fragment:hg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:_g,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:Eg,depth_frag:wg,distanceRGBA_vert:bg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ig,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Hg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Zg},de={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Hn={basic:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:rn([de.common,de.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:rn([de.lights,de.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Hn.physical={uniforms:rn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const no={r:0,b:0,g:0},Oi=new cn,$g=new _t;function Jg(n,e,t,i,r,s,o){const a=new nt(0);let c=s===!0?0:1,l,f,u=null,d=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1;const C=g(b);C===null?h(a,c):C&&C.isColor&&(h(C,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){const C=g(M);C&&(C.isCubeTexture||C.mapping===Oo)?(f===void 0&&(f=new ce(new Je(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Lr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Oi.copy(M.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Oi)),f.material.toneMapped=at.getTransfer(C.colorSpace)!==Mt,(u!==C||d!==C.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ce(new ko(2,2),new Ri({name:"BackgroundMaterial",uniforms:Lr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(C.colorSpace)!==Mt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function h(b,M){b.getRGB(no,kd(n)),i.buffers.color.setClear(no.r,no.g,no.b,M,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,h(a,c)},render:v,addToRenderList:m,dispose:S}}function Qg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(x,D,F,k,X){let q=!1;const U=u(k,F,D);s!==U&&(s=U,l(s.object)),q=p(x,k,F,X),q&&g(x,k,F,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(x,D,F,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function f(x){return n.deleteVertexArray(x)}function u(x,D,F){const k=F.wireframe===!0;let X=i[x.id];X===void 0&&(X={},i[x.id]=X);let q=X[D.id];q===void 0&&(q={},X[D.id]=q);let U=q[k];return U===void 0&&(U=d(c()),q[k]=U),U}function d(x){const D=[],F=[],k=[];for(let X=0;X<t;X++)D[X]=0,F[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:k,object:x,attributes:{},index:null}}function p(x,D,F,k){const X=s.attributes,q=D.attributes;let U=0;const G=F.getAttributes();for(const O in G)if(G[O].location>=0){const pe=X[O];let be=q[O];if(be===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(be=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(be=x.instanceColor)),pe===void 0||pe.attribute!==be||be&&pe.data!==be.data)return!0;U++}return s.attributesNum!==U||s.index!==k}function g(x,D,F,k){const X={},q=D.attributes;let U=0;const G=F.getAttributes();for(const O in G)if(G[O].location>=0){let pe=q[O];pe===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor));const be={};be.attribute=pe,pe&&pe.data&&(be.data=pe.data),X[O]=be,U++}s.attributes=X,s.attributesNum=U,s.index=k}function v(){const x=s.newAttributes;for(let D=0,F=x.length;D<F;D++)x[D]=0}function m(x){h(x,0)}function h(x,D){const F=s.newAttributes,k=s.enabledAttributes,X=s.attributeDivisors;F[x]=1,k[x]===0&&(n.enableVertexAttribArray(x),k[x]=1),X[x]!==D&&(n.vertexAttribDivisor(x,D),X[x]=D)}function S(){const x=s.newAttributes,D=s.enabledAttributes;for(let F=0,k=D.length;F<k;F++)D[F]!==x[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function b(x,D,F,k,X,q,U){U===!0?n.vertexAttribIPointer(x,D,F,X,q):n.vertexAttribPointer(x,D,F,k,X,q)}function M(x,D,F,k){v();const X=k.attributes,q=F.getAttributes(),U=D.defaultAttributeValues;for(const G in q){const O=q[G];if(O.location>=0){let ie=X[G];if(ie===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),ie!==void 0){const pe=ie.normalized,be=ie.itemSize,Xe=e.get(ie);if(Xe===void 0)continue;const Ze=Xe.buffer,xt=Xe.type,it=Xe.bytesPerElement,Z=xt===n.INT||xt===n.UNSIGNED_INT||ie.gpuType===jl;if(ie.isInterleavedBufferAttribute){const ee=ie.data,$=ee.stride,xe=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<O.locationSize;ye++)h(O.location+ye,ee.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<O.locationSize;ye++)m(O.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let ye=0;ye<O.locationSize;ye++)b(O.location+ye,be/O.locationSize,xt,pe,$*it,(xe+be/O.locationSize*ye)*it,Z)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)h(O.location+ee,ie.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let ee=0;ee<O.locationSize;ee++)b(O.location+ee,be/O.locationSize,xt,pe,be*it,be/O.locationSize*ee*it,Z)}}else if(U!==void 0){const pe=U[G];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(O.location,pe);break;case 3:n.vertexAttrib3fv(O.location,pe);break;case 4:n.vertexAttrib4fv(O.location,pe);break;default:n.vertexAttrib1fv(O.location,pe)}}}}S()}function C(){P();for(const x in i){const D=i[x];for(const F in D){const k=D[F];for(const X in k)f(k[X].object),delete k[X];delete D[F]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const D=i[x.id];for(const F in D){const k=D[F];for(const X in k)f(k[X].object),delete k[X];delete D[F]}delete i[x.id]}function A(x){for(const D in i){const F=i[D];if(F[x.id]===void 0)continue;const k=F[x.id];for(const X in k)f(k[X].object),delete k[X];delete F[x.id]}}function P(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function e_(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];t.update(p,i,1)}function c(l,f,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!P)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:C,maxSamples:w}}function n_(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new zi,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const S=s?0:i,b=S*4;let M=h.clippingState||null;c.value=M,M=f(g,d,b,p);for(let C=0;C!==b;++C)M[C]=t[C];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=p+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,M=p;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function i_(n){let e=new WeakMap;function t(o,a){return a===$a?o.mapping=Rr:a===Ja&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===Ja)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jp(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const yr=4,Ru=[.125,.215,.35,.446,.526,.582],Vi=20,Ca=new Zd,Cu=new nt;let Pa=null,La=0,Da=0,Ia=!1;const ki=(1+Math.sqrt(5))/2,vr=1/ki,Pu=[new T(-ki,vr,0),new T(ki,vr,0),new T(-vr,0,ki),new T(vr,0,ki),new T(0,ki,-vr),new T(0,ki,vr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],r_=new T;class Lu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=r_}=s;Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ia,e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:bs,format:Fn,colorSpace:Pr,depthBuffer:!1},r=Du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(s)),this._blurMaterial=o_(s,e,t)}return r}_compileMaterial(e){const t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,r,s){const c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Cu),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new oc({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ce(new Je,v);let h=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,h=!0):(v.color.copy(Cu),h=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[b],s.y,s.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[b]));const C=this._cubeSize;io(r,M*C,b>2?C:0,C,C),u.setRenderTarget(r),h&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Rr||e.mapping===Cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;io(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ca)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Pu[(r-s-1)%Pu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ce(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Vi-1),v=s/g,m=isFinite(s)?1+Math.floor(f*v):Vi;m>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const h=[];let S=0;for(let A=0;A<Vi;++A){const P=A/v,_=Math.exp(-P*P/2);h.push(_),A===0?S+=_:A<m&&(S+=2*_)}for(let A=0;A<h.length;A++)h[A]=h[A]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const M=this._sizeLods[r],C=3*M*(r>b-yr?r-b+yr:0),w=4*(this._cubeSize-M);io(t,C,w,3*M,2*M),c.setRenderTarget(t),c.render(u,Ca)}}function s_(n){const e=[],t=[],i=[];let r=n;const s=n-yr+1+Ru.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-yr?c=Ru[o-n+yr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,v=3,m=2,h=1,S=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,P=w>2?0:-1,_=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(_,v*g*w),b.set(d,m*g*w);const x=[w,w,w,w,w,w];M.set(x,h*g*w)}const C=new en;C.setAttribute("position",new vn(S,v)),C.setAttribute("uv",new vn(b,m)),C.setAttribute("faceIndex",new vn(M,h)),e.push(C),r>yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Du(n,e,t){const i=new Ki(n,e,t);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function o_(n,e,t){const i=new Float32Array(Vi),r=new T(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Iu(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Uu(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function a_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===Ja,f=c===Rr||c===Cr;if(l||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Lu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new Lu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function l_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c_(n,e,t,i){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let b=0,M=S.length;b<M;b+=3){const C=S[b+0],w=S[b+1],A=S[b+2];d.push(C,w,w,A,A,C)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,M=S.length/3-1;b<M;b+=3){const C=b+0,w=b+1,A=b+2;d.push(C,w,w,A,A,C)}}else return;const m=new(Nd(d)?zd:Bd)(d,1);m.version=v;const h=s.get(u);h&&e.remove(h),s.set(u,m)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function u_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function f(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(d,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/o,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,v,0,g);let h=0;for(let S=0;S<g;S++)h+=p[S]*v[S];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function d_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f_(n,e,t){const i=new WeakMap,r=new St;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let C=a.attributes.position.count*M,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*w*4*u),P=new Fd(A,C,w,u);P.type=Vn,P.needsUpdate=!0;const _=M*4;for(let D=0;D<u;D++){const F=h[D],k=S[D],X=b[D],q=C*w*4*D;for(let U=0;U<F.count;U++){const G=U*_;g===!0&&(r.fromBufferAttribute(F,U),A[q+G+0]=r.x,A[q+G+1]=r.y,A[q+G+2]=r.z,A[q+G+3]=0),v===!0&&(r.fromBufferAttribute(k,U),A[q+G+4]=r.x,A[q+G+5]=r.y,A[q+G+6]=r.z,A[q+G+7]=0),m===!0&&(r.fromBufferAttribute(X,U),A[q+G+8]=r.x,A[q+G+9]=r.y,A[q+G+10]=r.z,A[q+G+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:P,size:new Ge(C,w)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function h_(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Jd=new jt,Nu=new Yd(1,1),Qd=new Fd,ef=new Dp,tf=new Gd,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Gr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Fu[r];if(s===void 0&&(s=new Float32Array(r),Fu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Go(n,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function g_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function __(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function x_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;ku.set(i),n.uniformMatrix2fv(this.addr,!1,ku),Vt(t,i)}}function v_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;zu.set(i),n.uniformMatrix3fv(this.addr,!1,zu),Vt(t,i)}}function y_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;Bu.set(i),n.uniformMatrix4fv(this.addr,!1,Bu),Vt(t,i)}}function M_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function E_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function w_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function b_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function A_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function R_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function C_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Nu.compareFunction=Ud,s=Nu):s=Jd,t.setTexture2D(e||s,r)}function P_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ef,r)}function L_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tf,r)}function D_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qd,r)}function I_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return x_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return E_;case 35669:case 35673:return w_;case 5125:return b_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(n,e){n.uniform1fv(this.addr,e)}function N_(n,e){const t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){const t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){const t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){const t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){const t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k_(n,e){const t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function G_(n,e){n.uniform2iv(this.addr,e)}function V_(n,e){n.uniform3iv(this.addr,e)}function W_(n,e){n.uniform4iv(this.addr,e)}function X_(n,e){n.uniform1uiv(this.addr,e)}function q_(n,e){n.uniform2uiv(this.addr,e)}function Y_(n,e){n.uniform3uiv(this.addr,e)}function K_(n,e){n.uniform4uiv(this.addr,e)}function j_(n,e,t){const i=this.cache,r=e.length,s=Go(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Jd,s[o])}function Z_(n,e,t){const i=this.cache,r=e.length,s=Go(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ef,s[o])}function $_(n,e,t){const i=this.cache,r=e.length,s=Go(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tf,s[o])}function J_(n,e,t){const i=this.cache,r=e.length,s=Go(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Qd,s[o])}function Q_(n){switch(n){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}class ex{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}}class tx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q_(t.type)}}class nx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Hu(n,e){n.seq.push(e),n.map[e.id]=e}function ix(n,e,t){const i=n.name,r=i.length;for(Ua.lastIndex=0;;){const s=Ua.exec(i),o=Ua.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Hu(t,l===void 0?new ex(a,n,e):new tx(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new nx(a),Hu(t,u)),t=u}}}class go{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ix(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Gu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const rx=37297;let sx=0;function ox(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Vu=new Ye;function ax(n){at._getMatrix(Vu,at.workingColorSpace,n);const e=`mat3( ${Vu.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case yo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ox(n.getShaderSource(e),a)}else return s}function lx(n,e){const t=ax(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cx(n,e){let t;switch(e){case Xh:t="Linear";break;case qh:t="Reinhard";break;case Yh:t="Cineon";break;case Kh:t="ACESFilmic";break;case Zh:t="AgX";break;case $h:t="Neutral";break;case jh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ro=new T;function ux(){at.getLuminanceCoefficients(ro);const n=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function fx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function is(n){return n!==""}function Xu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(px,gx)}const mx=new Map;function gx(n,e){let t=je[e];if(t===void 0){const i=mx.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}const _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(n){return n.replace(_x,xx)}function xx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ku(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ed?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function yx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Cr:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Sx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wd:e="ENVMAP_BLENDING_MULTIPLY";break;case Vh:e="ENVMAP_BLENDING_MIX";break;case Wh:e="ENVMAP_BLENDING_ADD";break}return e}function Ex(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vx(t),l=yx(t),f=Mx(t),u=Sx(t),d=Ex(t),p=dx(t),g=fx(s),v=r.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),h.length>0&&(h+=`
`)):(m=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),h=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?je.tonemapping_pars_fragment:"",t.toneMapping!==bi?cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),o=Ll(o),o=Xu(o,t),o=qu(o,t),a=Ll(a),a=Xu(a,t),a=qu(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=S+m+o,M=S+h+a,C=Gu(r,r.VERTEX_SHADER,b),w=Gu(r,r.FRAGMENT_SHADER,M);r.attachShader(v,C),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(D){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(C)||"",X=r.getShaderInfoLog(w)||"",q=F.trim(),U=k.trim(),G=X.trim();let O=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,w);else{const pe=Wu(r,C,"vertex"),be=Wu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+pe+`
`+be)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(U===""||G==="")&&(ie=!1);ie&&(D.diagnostics={runnable:O,programLog:q,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:h}})}r.deleteShader(C),r.deleteShader(w),P=new go(r,v),_=hx(r,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,rx)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}let bx=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ax(e),t.set(e,i)),i}}class Ax{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}}function Rx(n,e,t,i,r,s,o){const a=new sc,c=new Tx,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,D,F,k){const X=F.fog,q=k.geometry,U=_.isMeshStandardMaterial?F.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),O=G&&G.mapping===Oo?G.image.height:null,ie=g[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=pe!==void 0?pe.length:0;let Xe=0;q.morphAttributes.position!==void 0&&(Xe=1),q.morphAttributes.normal!==void 0&&(Xe=2),q.morphAttributes.color!==void 0&&(Xe=3);let Ze,xt,it,Z;if(ie){const ft=Hn[ie];Ze=ft.vertexShader,xt=ft.fragmentShader}else Ze=_.vertexShader,xt=_.fragmentShader,c.update(_),it=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);const ee=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),xe=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,Ve=!!_.map,Wt=!!_.matcap,I=!!G,At=!!_.aoMap,We=!!_.lightMap,Fe=!!_.bumpMap,Ee=!!_.normalMap,Rt=!!_.displacementMap,we=!!_.emissiveMap,Ke=!!_.metalnessMap,Xt=!!_.roughnessMap,zt=_.anisotropy>0,R=_.clearcoat>0,y=_.dispersion>0,H=_.iridescence>0,j=_.sheen>0,te=_.transmission>0,Y=zt&&!!_.anisotropyMap,Ce=R&&!!_.clearcoatMap,ae=R&&!!_.clearcoatNormalMap,Te=R&&!!_.clearcoatRoughnessMap,Ae=H&&!!_.iridescenceMap,se=H&&!!_.iridescenceThicknessMap,me=j&&!!_.sheenColorMap,Ne=j&&!!_.sheenRoughnessMap,Re=!!_.specularMap,fe=!!_.specularColorMap,qe=!!_.specularIntensityMap,N=te&&!!_.transmissionMap,oe=te&&!!_.thicknessMap,le=!!_.gradientMap,ve=!!_.alphaMap,ne=_.alphaTest>0,J=!!_.alphaHash,Se=!!_.extensions;let ke=bi;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ke=n.toneMapping);const wt={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:xt,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:xe,instancingColor:xe&&k.instanceColor!==null,instancingMorph:xe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Pr,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:Wt,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:O,aoMap:At,lightMap:We,bumpMap:Fe,normalMap:Ee,displacementMap:d&&Rt,emissiveMap:we,normalMapObjectSpace:Ee&&_.normalMapType===tp,normalMapTangentSpace:Ee&&_.normalMapType===Id,metalnessMap:Ke,roughnessMap:Xt,anisotropy:zt,anisotropyMap:Y,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:y,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:se,sheen:j,sheenColorMap:me,sheenRoughnessMap:Ne,specularMap:Re,specularColorMap:fe,specularIntensityMap:qe,transmission:te,transmissionMap:N,thicknessMap:oe,gradientMap:le,opaque:_.transparent===!1&&_.blending===Er&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:ne,alphaHash:J,combine:_.combine,mapUv:Ve&&v(_.map.channel),aoMapUv:At&&v(_.aoMap.channel),lightMapUv:We&&v(_.lightMap.channel),bumpMapUv:Fe&&v(_.bumpMap.channel),normalMapUv:Ee&&v(_.normalMap.channel),displacementMapUv:Rt&&v(_.displacementMap.channel),emissiveMapUv:we&&v(_.emissiveMap.channel),metalnessMapUv:Ke&&v(_.metalnessMap.channel),roughnessMapUv:Xt&&v(_.roughnessMap.channel),anisotropyMapUv:Y&&v(_.anisotropyMap.channel),clearcoatMapUv:Ce&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(_.sheenRoughnessMap.channel),specularMapUv:Re&&v(_.specularMap.channel),specularColorMapUv:fe&&v(_.specularColorMap.channel),specularIntensityMapUv:qe&&v(_.specularIntensityMap.channel),transmissionMapUv:N&&v(_.transmissionMap.channel),thicknessMapUv:oe&&v(_.thicknessMap.channel),alphaMapUv:ve&&v(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ee||zt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ve||ve),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Xe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ri,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function h(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)x.push(D),x.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(S(x,_),b(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function S(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function b(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const x=g[_.type];let D;if(x){const F=Hn[x];D=Xp.clone(F.uniforms)}else D=_.uniforms;return D}function C(_,x){let D;for(let F=0,k=f.length;F<k;F++){const X=f[F];if(X.cacheKey===x){D=X,++D.usedTimes;break}}return D===void 0&&(D=new wx(n,x,_,s),f.push(D)),D}function w(_){if(--_.usedTimes===0){const x=f.indexOf(_);f[x]=f[f.length-1],f.pop(),_.destroy()}}function A(_){c.remove(_)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:P}}function Cx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ju(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,p,g,v,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=v,h.group=m),e++,h}function a(u,d,p,g,v,m){const h=o(u,d,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(u,d,p,g,v,m){const h=o(u,d,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,d){t.length>1&&t.sort(u||Px),i.length>1&&i.sort(d||ju),r.length>1&&r.sort(d||ju)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function Lx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Zu,n.set(i,[o])):r>=s.length?(o=new Zu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new nt};break;case"SpotLight":t={position:new T,direction:new T,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function Ix(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ux=0;function Nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fx(n){const e=new Dx,t=Ix(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new T);const r=new T,s=new _t,o=new _t;function a(l){let f=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,S=0,b=0,M=0,C=0,w=0,A=0;l.sort(Nx);for(let _=0,x=l.length;_<x;_++){const D=l[_],F=D.color,k=D.intensity,X=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=F.r*k,u+=F.g*k,d+=F.b*k;else if(D.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(D.sh.coefficients[U],k);A++}else if(D.isDirectionalLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=D.shadow.matrix,S++}i.directional[p]=U,p++}else if(D.isSpotLight){const U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(F).multiplyScalar(k),U.distance=X,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,i.spot[v]=U;const G=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,G.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[v]=G.matrix,D.castShadow){const O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=q,M++}v++}else if(D.isRectAreaLight){const U=e.get(D);U.color.copy(F).multiplyScalar(k),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=U,m++}else if(D.isPointLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){const G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=U,g++}else if(D.isHemisphereLight){const U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(k),U.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[h]=U,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=A,i.version=Ux++)}function c(l,f){let u=0,d=0,p=0,g=0,v=0;const m=f.matrixWorldInverse;for(let h=0,S=l.length;h<S;h++){const b=l[h];if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function $u(n){const e=new Fx(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ox(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new $u(n),e.set(r,[a])):s>=o.length?(a=new $u(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function kx(n,e,t){let i=new cc;const r=new Ge,s=new Ge,o=new St,a=new sm({depthPacking:ep}),c=new om,l={},f=t.maxTextureSize,u={[Ai]:un,[un]:Ai,[ri]:ri},d=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let h=this.type;this.render=function(w,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const _=n.getRenderTarget(),x=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(wi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=h!==ni&&this.type===ni,X=h===ni&&this.type!==ni;for(let q=0,U=w.length;q<U;q++){const G=w[q],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const ie=O.getFrameExtents();if(r.multiply(ie),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ie.x),r.x=s.x*ie.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ie.y),r.y=s.y*ie.y,O.mapSize.y=s.y)),O.map===null||k===!0||X===!0){const be=this.type!==ni?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new Ki(r.x,r.y,be),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const pe=O.getViewportCount();for(let be=0;be<pe;be++){const Xe=O.getViewport(be);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),F.viewport(o),O.updateMatrices(G,be),i=O.getFrustum(),M(A,P,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===ni&&S(O,P),O.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(_,x,D)};function S(w,A){const P=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ki(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,P,p,v,null)}function b(w,A,P,_){let x=null;const D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)x=D;else if(x=P.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=x.uuid,k=A.uuid;let X=l[F];X===void 0&&(X={},l[F]=X);let q=X[k];q===void 0&&(q=x.clone(),X[k]=q,A.addEventListener("dispose",C)),x=q}if(x.visible=A.visible,x.wireframe=A.wireframe,_===ni?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=n.properties.get(x);F.light=P}return x}function M(w,A,P,_,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===ni)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const k=e.update(w),X=w.material;if(Array.isArray(X)){const q=k.groups;for(let U=0,G=q.length;U<G;U++){const O=q[U],ie=X[O.materialIndex];if(ie&&ie.visible){const pe=b(w,ie,_,x);w.onBeforeShadow(n,w,A,P,k,pe,O),n.renderBufferDirect(P,null,k,pe,w,O),w.onAfterShadow(n,w,A,P,k,pe,O)}}}else if(X.visible){const q=b(w,X,_,x);w.onBeforeShadow(n,w,A,P,k,q,null),n.renderBufferDirect(P,null,k,q,w,null),w.onAfterShadow(n,w,A,P,k,q,null)}}const F=w.children;for(let k=0,X=F.length;k<X;k++)M(F[k],A,P,_,x)}function C(w){w.target.removeEventListener("dispose",C);for(const P in l){const _=l[P],x=w.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const Hx={[Wa]:Xa,[qa]:ja,[Ya]:Za,[Ar]:Ka,[Xa]:Wa,[ja]:qa,[Za]:Ya,[Ka]:Ar};function Gx(n,e){function t(){let N=!1;const oe=new St;let le=null;const ve=new St(0,0,0,0);return{setMask:function(ne){le!==ne&&!N&&(n.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){N=ne},setClear:function(ne,J,Se,ke,wt){wt===!0&&(ne*=ke,J*=ke,Se*=ke),oe.set(ne,J,Se,ke),ve.equals(oe)===!1&&(n.clearColor(ne,J,Se,ke),ve.copy(oe))},reset:function(){N=!1,le=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,oe=!1,le=null,ve=null,ne=null;return{setReversed:function(J){if(oe!==J){const Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=J;const ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return oe},setTest:function(J){J?ee(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(J){le!==J&&!N&&(n.depthMask(J),le=J)},setFunc:function(J){if(oe&&(J=Hx[J]),ve!==J){switch(J){case Wa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case qa:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=J}},setLocked:function(J){N=J},setClear:function(J){ne!==J&&(oe&&(J=1-J),n.clearDepth(J),ne=J)},reset:function(){N=!1,le=null,ve=null,ne=null,oe=!1}}}function r(){let N=!1,oe=null,le=null,ve=null,ne=null,J=null,Se=null,ke=null,wt=null;return{setTest:function(ft){N||(ft?ee(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(ft){oe!==ft&&!N&&(n.stencilMask(ft),oe=ft)},setFunc:function(ft,jn,kn){(le!==ft||ve!==jn||ne!==kn)&&(n.stencilFunc(ft,jn,kn),le=ft,ve=jn,ne=kn)},setOp:function(ft,jn,kn){(J!==ft||Se!==jn||ke!==kn)&&(n.stencilOp(ft,jn,kn),J=ft,Se=jn,ke=kn)},setLocked:function(ft){N=ft},setClear:function(ft){wt!==ft&&(n.clearStencil(ft),wt=ft)},reset:function(){N=!1,oe=null,le=null,ve=null,ne=null,J=null,Se=null,ke=null,wt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,h=null,S=null,b=null,M=null,C=null,w=null,A=new nt(0,0,0),P=0,_=!1,x=null,D=null,F=null,k=null,X=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=G>=2);let ie=null,pe={};const be=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),Ze=new St().fromArray(be),xt=new St().fromArray(Xe);function it(N,oe,le,ve){const ne=new Uint8Array(4),J=n.createTexture();n.bindTexture(N,J),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<le;Se++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(oe+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return J}const Z={};Z[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Ar),Fe(!1),Ee(Wc),ee(n.CULL_FACE),At(wi);function ee(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function $(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function xe(N,oe){return u[N]!==oe?(n.bindFramebuffer(N,oe),u[N]=oe,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ye(N,oe){let le=p,ve=!1;if(N){le=d.get(oe),le===void 0&&(le=[],d.set(oe,le));const ne=N.textures;if(le.length!==ne.length||le[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Se=ne.length;J<Se;J++)le[J]=n.COLOR_ATTACHMENT0+J;le.length=ne.length,ve=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ve=!0);ve&&n.drawBuffers(le)}function Ve(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Wt={[Gi]:n.FUNC_ADD,[Th]:n.FUNC_SUBTRACT,[Ah]:n.FUNC_REVERSE_SUBTRACT};Wt[Rh]=n.MIN,Wt[Ch]=n.MAX;const I={[Ph]:n.ZERO,[Lh]:n.ONE,[Dh]:n.SRC_COLOR,[Ga]:n.SRC_ALPHA,[Bh]:n.SRC_ALPHA_SATURATE,[Fh]:n.DST_COLOR,[Uh]:n.DST_ALPHA,[Ih]:n.ONE_MINUS_SRC_COLOR,[Va]:n.ONE_MINUS_SRC_ALPHA,[Oh]:n.ONE_MINUS_DST_COLOR,[Nh]:n.ONE_MINUS_DST_ALPHA,[zh]:n.CONSTANT_COLOR,[kh]:n.ONE_MINUS_CONSTANT_COLOR,[Hh]:n.CONSTANT_ALPHA,[Gh]:n.ONE_MINUS_CONSTANT_ALPHA};function At(N,oe,le,ve,ne,J,Se,ke,wt,ft){if(N===wi){v===!0&&($(n.BLEND),v=!1);return}if(v===!1&&(ee(n.BLEND),v=!0),N!==bh){if(N!==m||ft!==_){if((h!==Gi||M!==Gi)&&(n.blendEquation(n.FUNC_ADD),h=Gi,M=Gi),ft)switch(N){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,b=null,C=null,w=null,A.set(0,0,0),P=0,m=N,_=ft}return}ne=ne||oe,J=J||le,Se=Se||ve,(oe!==h||ne!==M)&&(n.blendEquationSeparate(Wt[oe],Wt[ne]),h=oe,M=ne),(le!==S||ve!==b||J!==C||Se!==w)&&(n.blendFuncSeparate(I[le],I[ve],I[J],I[Se]),S=le,b=ve,C=J,w=Se),(ke.equals(A)===!1||wt!==P)&&(n.blendColor(ke.r,ke.g,ke.b,wt),A.copy(ke),P=wt),m=N,_=!1}function We(N,oe){N.side===ri?$(n.CULL_FACE):ee(n.CULL_FACE);let le=N.side===un;oe&&(le=!le),Fe(le),N.blending===Er&&N.transparent===!1?At(wi):At(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ve=N.stencilWrite;a.setTest(ve),ve&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),we(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(N){x!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),x=N)}function Ee(N){N!==Sh?(ee(n.CULL_FACE),N!==D&&(N===Wc?n.cullFace(n.BACK):N===Eh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),D=N}function Rt(N){N!==F&&(U&&n.lineWidth(N),F=N)}function we(N,oe,le){N?(ee(n.POLYGON_OFFSET_FILL),(k!==oe||X!==le)&&(n.polygonOffset(oe,le),k=oe,X=le)):$(n.POLYGON_OFFSET_FILL)}function Ke(N){N?ee(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function Xt(N){N===void 0&&(N=n.TEXTURE0+q-1),ie!==N&&(n.activeTexture(N),ie=N)}function zt(N,oe,le){le===void 0&&(ie===null?le=n.TEXTURE0+q-1:le=ie);let ve=pe[le];ve===void 0&&(ve={type:void 0,texture:void 0},pe[le]=ve),(ve.type!==N||ve.texture!==oe)&&(ie!==le&&(n.activeTexture(le),ie=le),n.bindTexture(N,oe||Z[N]),ve.type=N,ve.texture=oe)}function R(){const N=pe[ie];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(N){Ze.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ze.copy(N))}function Ne(N){xt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function Re(N,oe){let le=l.get(oe);le===void 0&&(le=new WeakMap,l.set(oe,le));let ve=le.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(oe,N.name),le.set(N,ve))}function fe(N,oe){const ve=l.get(oe).get(N);c.get(oe)!==ve&&(n.uniformBlockBinding(oe,ve,N.__bindingPointIndex),c.set(oe,ve))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ie=null,pe={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,h=null,S=null,b=null,M=null,C=null,w=null,A=new nt(0,0,0),P=0,_=!1,x=null,D=null,F=null,k=null,X=null,Ze.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:$,bindFramebuffer:xe,drawBuffers:ye,useProgram:Ve,setBlending:At,setMaterial:We,setFlipSided:Fe,setCullFace:Ee,setLineWidth:Rt,setPolygonOffset:we,setScissorTest:Ke,activeTexture:Xt,bindTexture:zt,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:Ae,texImage3D:se,updateUBOMapping:Re,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Te,texSubImage2D:j,texSubImage3D:te,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ce,scissor:me,viewport:Ne,reset:qe}}function Vx(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):_s("canvas")}function v(R,y,H){let j=1;const te=zt(R);if((te.width>H||te.height>H)&&(j=H/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(j*te.width),Ce=Math.floor(j*te.height);u===void 0&&(u=g(Y,Ce));const ae=y?g(Y,Ce):u;return ae.width=Y,ae.height=Ce,ae.getContext("2d").drawImage(R,0,0,Y,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Y+"x"+Ce+")."),ae}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,y,H,j,te=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=y;if(y===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),y===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){const Ce=te?yo:at.getTransfer(j);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Ce===Mt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(R,y){let H;return R?y===null||y===Yi||y===hs?H=n.DEPTH24_STENCIL8:y===Vn?H=n.DEPTH32F_STENCIL8:y===fs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===hs?H=n.DEPTH_COMPONENT24:y===Vn?H=n.DEPTH_COMPONENT32F:y===fs&&(H=n.DEPTH_COMPONENT16),H}function C(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==Gn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){const y=R.target;y.removeEventListener("dispose",w),P(y),y.isVideoTexture&&f.delete(y)}function A(R){const y=R.target;y.removeEventListener("dispose",A),x(y)}function P(R){const y=i.get(R);if(y.__webglInit===void 0)return;const H=R.source,j=d.get(H);if(j){const te=j[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(R),Object.keys(j).length===0&&d.delete(H)}i.remove(R)}function _(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const H=R.source,j=d.get(H);delete j[y.__cacheKey],o.memory.textures--}function x(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let te=0;te<y.__webglFramebuffer[j].length;te++)n.deleteFramebuffer(y.__webglFramebuffer[j][te]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=R.textures;for(let j=0,te=H.length;j<te;j++){const Y=i.get(H[j]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(H[j])}i.remove(R)}let D=0;function F(){D=0}function k(){const R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),D+=1,R}function X(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function q(R,y){const H=i.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,R,y);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function U(R,y){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Z(H,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function G(R,y){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Z(H,R,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function O(R,y){const H=i.get(R);if(R.version>0&&H.__version!==R.version){ee(H,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const ie={[Qa]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},pe={[xn]:n.NEAREST,[Jh]:n.NEAREST_MIPMAP_NEAREST,[Ds]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[ta]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},be={[np]:n.NEVER,[lp]:n.ALWAYS,[ip]:n.LESS,[Ud]:n.LEQUAL,[rp]:n.EQUAL,[ap]:n.GEQUAL,[sp]:n.GREATER,[op]:n.NOTEQUAL};function Xe(R,y){if(y.type===Vn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Gn||y.magFilter===ta||y.magFilter===Ds||y.magFilter===Xi||y.minFilter===Gn||y.minFilter===ta||y.minFilter===Ds||y.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ie[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ie[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ie[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pe[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,be[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xn||y.minFilter!==Ds&&y.minFilter!==Xi||y.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(R,y){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",w));const j=y.source;let te=d.get(j);te===void 0&&(te={},d.set(j,te));const Y=X(y);if(Y!==R.__cacheKey){te[Y]===void 0&&(te[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[Y].usedTimes++;const Ce=te[R.__cacheKey];Ce!==void 0&&(te[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&_(y)),R.__cacheKey=Y,R.__webglTexture=te[Y].texture}return H}function xt(R,y,H){return Math.floor(Math.floor(R/H)/y)}function it(R,y,H,j){const Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,j,y.data);else{Y.sort((se,me)=>se.start-me.start);let Ce=0;for(let se=1;se<Y.length;se++){const me=Y[Ce],Ne=Y[se],Re=me.start+me.count,fe=xt(Ne.start,y.width,4),qe=xt(me.start,y.width,4);Ne.start<=Re+1&&fe===qe&&xt(Ne.start+Ne.count-1,y.width,4)===fe?me.count=Math.max(me.count,Ne.start+Ne.count-me.start):(++Ce,Y[Ce]=Ne)}Y.length=Ce+1;const ae=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let se=0,me=Y.length;se<me;se++){const Ne=Y[se],Re=Math.floor(Ne.start/4),fe=Math.ceil(Ne.count/4),qe=Re%y.width,N=Math.floor(Re/y.width),oe=fe,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,qe,N,oe,le,H,j,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(R,y,H){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);const te=Ze(R,y),Y=y.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+H);const Ce=i.get(Y);if(Y.version!==Ce.__version||te===!0){t.activeTexture(n.TEXTURE0+H);const ae=at.getPrimaries(at.workingColorSpace),Te=y.colorSpace===Ei?null:at.getPrimaries(y.colorSpace),Ae=y.colorSpace===Ei||ae===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let se=v(y.image,!1,r.maxTextureSize);se=Xt(y,se);const me=s.convert(y.format,y.colorSpace),Ne=s.convert(y.type);let Re=b(y.internalFormat,me,Ne,y.colorSpace,y.isVideoTexture);Xe(j,y);let fe;const qe=y.mipmaps,N=y.isVideoTexture!==!0,oe=Ce.__version===void 0||te===!0,le=Y.dataReady,ve=C(y,se);if(y.isDepthTexture)Re=M(y.format===ms,y.type),oe&&(N?t.texStorage2D(n.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,me,Ne,null));else if(y.isDataTexture)if(qe.length>0){N&&oe&&t.texStorage2D(n.TEXTURE_2D,ve,Re,qe[0].width,qe[0].height);for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],N?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,me,Ne,fe.data);y.generateMipmaps=!1}else N?(oe&&t.texStorage2D(n.TEXTURE_2D,ve,Re,se.width,se.height),le&&it(y,se,me,Ne)):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,me,Ne,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Re,qe[0].width,qe[0].height,se.depth);for(let ne=0,J=qe.length;ne<J;ne++)if(fe=qe[ne],y.format!==Fn)if(me!==null)if(N){if(le)if(y.layerUpdates.size>0){const Se=Au(fe.width,fe.height,y.format,y.type);for(const ke of y.layerUpdates){const wt=fe.data.subarray(ke*Se/fe.data.BYTES_PER_ELEMENT,(ke+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ke,fe.width,fe.height,1,me,wt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,me,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Re,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,me,Ne,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Re,fe.width,fe.height,se.depth,0,me,Ne,fe.data)}else{N&&oe&&t.texStorage2D(n.TEXTURE_2D,ve,Re,qe[0].width,qe[0].height);for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],y.format!==Fn?me!==null?N?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,ne,Re,fe.width,fe.height,0,me,Ne,fe.data)}else if(y.isDataArrayTexture)if(N){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Re,se.width,se.height,se.depth),le)if(y.layerUpdates.size>0){const ne=Au(se.width,se.height,y.format,y.type);for(const J of y.layerUpdates){const Se=se.data.subarray(J*ne/se.data.BYTES_PER_ELEMENT,(J+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,me,Ne,Se)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Ne,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,me,Ne,se.data);else if(y.isData3DTexture)N?(oe&&t.texStorage3D(n.TEXTURE_3D,ve,Re,se.width,se.height,se.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Ne,se.data)):t.texImage3D(n.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,me,Ne,se.data);else if(y.isFramebufferTexture){if(oe)if(N)t.texStorage2D(n.TEXTURE_2D,ve,Re,se.width,se.height);else{let ne=se.width,J=se.height;for(let Se=0;Se<ve;Se++)t.texImage2D(n.TEXTURE_2D,Se,Re,ne,J,0,me,Ne,null),ne>>=1,J>>=1}}else if(qe.length>0){if(N&&oe){const ne=zt(qe[0]);t.texStorage2D(n.TEXTURE_2D,ve,Re,ne.width,ne.height)}for(let ne=0,J=qe.length;ne<J;ne++)fe=qe[ne],N?le&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me,Ne,fe):t.texImage2D(n.TEXTURE_2D,ne,Re,me,Ne,fe);y.generateMipmaps=!1}else if(N){if(oe){const ne=zt(se);t.texStorage2D(n.TEXTURE_2D,ve,Re,ne.width,ne.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ne,se)}else t.texImage2D(n.TEXTURE_2D,0,Re,me,Ne,se);m(y)&&h(j),Ce.__version=Y.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ee(R,y,H){if(y.image.length!==6)return;const j=Ze(R,y),te=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const Y=i.get(te);if(te.version!==Y.__version||j===!0){t.activeTexture(n.TEXTURE0+H);const Ce=at.getPrimaries(at.workingColorSpace),ae=y.colorSpace===Ei?null:at.getPrimaries(y.colorSpace),Te=y.colorSpace===Ei||Ce===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Ae&&!se?me[J]=v(y.image[J],!0,r.maxCubemapSize):me[J]=se?y.image[J].image:y.image[J],me[J]=Xt(y,me[J]);const Ne=me[0],Re=s.convert(y.format,y.colorSpace),fe=s.convert(y.type),qe=b(y.internalFormat,Re,fe,y.colorSpace),N=y.isVideoTexture!==!0,oe=Y.__version===void 0||j===!0,le=te.dataReady;let ve=C(y,Ne);Xe(n.TEXTURE_CUBE_MAP,y);let ne;if(Ae){N&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,qe,Ne.width,Ne.height);for(let J=0;J<6;J++){ne=me[J].mipmaps;for(let Se=0;Se<ne.length;Se++){const ke=ne[Se];y.format!==Fn?Re!==null?N?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,ke.width,ke.height,Re,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,qe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,ke.width,ke.height,Re,fe,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,qe,ke.width,ke.height,0,Re,fe,ke.data)}}}else{if(ne=y.mipmaps,N&&oe){ne.length>0&&ve++;const J=zt(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,qe,J.width,J.height)}for(let J=0;J<6;J++)if(se){N?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Re,fe,me[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,me[J].width,me[J].height,0,Re,fe,me[J].data);for(let Se=0;Se<ne.length;Se++){const wt=ne[Se].image[J].image;N?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,wt.width,wt.height,Re,fe,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,qe,wt.width,wt.height,0,Re,fe,wt.data)}}else{N?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,fe,me[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Re,fe,me[J]);for(let Se=0;Se<ne.length;Se++){const ke=ne[Se];N?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Re,fe,ke.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,qe,Re,fe,ke.image[J])}}}m(y)&&h(n.TEXTURE_CUBE_MAP),Y.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function $(R,y,H,j,te,Y){const Ce=s.convert(H.format,H.colorSpace),ae=s.convert(H.type),Te=b(H.internalFormat,Ce,ae,H.colorSpace),Ae=i.get(y),se=i.get(H);if(se.__renderTarget=y,!Ae.__hasExternalTextures){const me=Math.max(1,y.width>>Y),Ne=Math.max(1,y.height>>Y);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Y,Te,me,Ne,y.depth,0,Ce,ae,null):t.texImage2D(te,Y,Te,me,Ne,0,Ce,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),we(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,te,se.__webglTexture,0,Rt(y)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,te,se.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(R,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const j=y.depthTexture,te=j&&j.isDepthTexture?j.type:null,Y=M(y.stencilBuffer,te),Ce=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=Rt(y);we(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Y,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{const j=y.textures;for(let te=0;te<j.length;te++){const Y=j[te],Ce=s.convert(Y.format,Y.colorSpace),ae=s.convert(Y.type),Te=b(Y.internalFormat,Ce,ae,Y.colorSpace),Ae=Rt(y);H&&we(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Te,y.width,y.height):we(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Te,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const te=j.__webglTexture,Y=Rt(y);if(y.depthTexture.format===ps)we(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(y.depthTexture.format===ms)we(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ve(R){const y=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=j}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?ye(y.__webglFramebuffer[0],R):ye(y.__webglFramebuffer,R)}else if(H){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),xe(y.__webglDepthbuffer[j],R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),xe(y.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(R,y,H){const j=i.get(R);y!==void 0&&$(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ve(R)}function I(R){const y=R.texture,H=i.get(R),j=i.get(y);R.addEventListener("dispose",A);const te=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ae]=[];for(let Te=0;Te<y.mipmaps.length;Te++)H.__webglFramebuffer[ae][Te]=n.createFramebuffer()}else H.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)H.__webglFramebuffer[ae]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ae=0,Te=te.length;ae<Te;ae++){const Ae=i.get(te[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){const Te=te[ae];H.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ae]);const Ae=s.convert(Te.format,Te.colorSpace),se=s.convert(Te.type),me=b(Te.internalFormat,Ae,se,Te.colorSpace,R.isXRRenderTarget===!0),Ne=Rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,H.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)$(H.__webglFramebuffer[ae][Te],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else $(H.__webglFramebuffer[ae],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,Te=te.length;ae<Te;ae++){const Ae=te[ae],se=i.get(Ae);let me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,se.__webglTexture),Xe(me,Ae),$(H.__webglFramebuffer,R,Ae,n.COLOR_ATTACHMENT0+ae,me,0),m(Ae)&&h(me)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,j.__webglTexture),Xe(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)$(H.__webglFramebuffer[Te],R,y,n.COLOR_ATTACHMENT0,ae,Te);else $(H.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,ae,0);m(y)&&h(ae),t.unbindTexture()}R.depthBuffer&&Ve(R)}function At(R){const y=R.textures;for(let H=0,j=y.length;H<j;H++){const te=y[H];if(m(te)){const Y=S(R),Ce=i.get(te).__webglTexture;t.bindTexture(Y,Ce),h(Y),t.unbindTexture()}}}const We=[],Fe=[];function Ee(R){if(R.samples>0){if(we(R)===!1){const y=R.textures,H=R.width,j=R.height;let te=n.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),ae=y.length>1;if(ae)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const se=i.get(y[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,te,n.NEAREST),c===!0&&(We.length=0,Fe.length=0,We.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(We.push(Y),Fe.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const se=i.get(y[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Rt(R){return Math.min(r.maxSamples,R.samples)}function we(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ke(R){const y=o.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function Xt(R,y){const H=R.colorSpace,j=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Pr&&H!==Ei&&(at.getTransfer(H)===Mt?(j!==Fn||te!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Wt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=$,this.useMultisampledRTT=we}function Wx(n,e){function t(i,r=Ei){let s;const o=at.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Td)return n.BYTE;if(i===Ad)return n.SHORT;if(i===fs)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===bs)return n.HALF_FLOAT;if(i===Pd)return n.ALPHA;if(i===Ld)return n.RGB;if(i===Fn)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Dd)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===fo||i===ho||i===po||i===mo)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===ol||i===al)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===ol)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===al)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===ul||i===dl||i===fl||i===hl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===yl||i===Ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ll)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===El||i===wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sl)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Tl||i===Al||i===Rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`;class Yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Kd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ri({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new ko(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kx extends kr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Yx,h={},S=t.getContextAttributes();let b=null,M=null;const C=[],w=[],A=new Ge;let P=null;const _=new gn;_.viewport=new St;const x=new gn;x.viewport=new St;const D=[_,x],F=new mm;let k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=C[Z];return ee===void 0&&(ee=new Sa,C[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=C[Z];return ee===void 0&&(ee=new Sa,C[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=C[Z];return ee===void 0&&(ee=new Sa,C[Z]=ee),ee.getHandSpace()};function q(Z){const ee=w.indexOf(Z.inputSource);if(ee===-1)return;const $=C[ee];$!==void 0&&($.update(Z.inputSource,Z.frame,l||o),$.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<C.length;Z++){const ee=w[Z];ee!==null&&(w[Z]=null,C[Z].disconnect(ee))}k=null,X=null,m.reset();for(const Z in h)delete h[Z];e.setRenderTarget(b),p=null,d=null,u=null,r=null,M=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,xe=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=S.stencil?ms:ps,xe=S.stencil?hs:Yi);const Ve={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ki(d.textureWidth,d.textureHeight,{format:Fn,type:qn,depthTexture:new Yd(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ki(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Z){for(let ee=0;ee<Z.removed.length;ee++){const $=Z.removed[ee],xe=w.indexOf($);xe>=0&&(w[xe]=null,C[xe].disconnect($))}for(let ee=0;ee<Z.added.length;ee++){const $=Z.added[ee];let xe=w.indexOf($);if(xe===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=w.length){w.push($),xe=Ve;break}else if(w[Ve]===null){w[Ve]=$,xe=Ve;break}if(xe===-1)break}const ye=C[xe];ye&&ye.connect($)}}const O=new T,ie=new T;function pe(Z,ee,$){O.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition($.matrixWorld);const xe=O.distanceTo(ie),ye=ee.projectionMatrix.elements,Ve=$.projectionMatrix.elements,Wt=ye[14]/(ye[10]-1),I=ye[14]/(ye[10]+1),At=(ye[9]+1)/ye[5],We=(ye[9]-1)/ye[5],Fe=(ye[8]-1)/ye[0],Ee=(Ve[8]+1)/Ve[0],Rt=Wt*Fe,we=Wt*Ee,Ke=xe/(-Fe+Ee),Xt=Ke*-Fe;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Xt),Z.translateZ(Ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const zt=Wt+Ke,R=I+Ke,y=Rt-Xt,H=we+(xe-Xt),j=At*I/R*zt,te=We*I/R*zt;Z.projectionMatrix.makePerspective(y,H,j,te,zt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function be(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,$=Z.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&($=m.depthFar)),F.near=x.near=_.near=ee,F.far=x.far=_.far=$,(k!==F.near||X!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,X=F.far),F.layers.mask=Z.layers.mask|6,_.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;const xe=Z.parent,ye=F.cameras;be(F,xe);for(let Ve=0;Ve<ye.length;Ve++)be(ye[Ve],xe);ye.length===2?pe(F,_,x):F.projectionMatrix.copy(_.projectionMatrix),Xe(Z,F,xe)};function Xe(Z,ee,$){$===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy($.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return h[Z]};let Ze=null;function xt(Z,ee){if(f=ee.getViewerPose(l||o),g=ee,f!==null){const $=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let xe=!1;$.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let I=0;I<$.length;I++){const At=$[I];let We=null;if(p!==null)We=p.getViewport(At);else{const Ee=u.getViewSubImage(d,At);We=Ee.viewport,I===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let Fe=D[I];Fe===void 0&&(Fe=new gn,Fe.layers.enable(I),Fe.viewport=new St,D[I]=Fe),Fe.matrix.fromArray(At.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(At.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(We.x,We.y,We.width,We.height),I===0&&(F.matrix.copy(Fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push(Fe)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const I=u.getDepthInformation($[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<$.length;I++){const At=$[I].camera;if(At){let We=h[At];We||(We=new Kd,h[At]=We);const Fe=u.getCameraImage(At);We.sourceTexture=Fe}}}}for(let $=0;$<C.length;$++){const xe=w[$],ye=C[$];xe!==null&&ye!==void 0&&ye.update(xe,ee,l||o)}Ze&&Ze(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const it=new $d;it.setAnimationLoop(xt),this.setAnimationLoop=function(Z){Ze=Z},this.dispose=function(){}}}const Bi=new cn,jx=new _t;function Zx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,kd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,b,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,S,b):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===un&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===un&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),b=S.envMap,M=S.envMapRotation;b&&(m.envMap.value=b,Bi.copy(M),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Bi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,S,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $x(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){const M=b.program;i.uniformBlockBinding(S,M)}function l(S,b){let M=r[S.id];M===void 0&&(g(S),M=f(S),r[S.id]=M,S.addEventListener("dispose",m));const C=b.program;i.updateUBOMapping(S,C);const w=e.render.frame;s[S.id]!==w&&(d(S),s[S.id]=w)}function f(S){const b=u();S.__bindingPointIndex=b;const M=n.createBuffer(),C=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=r[S.id],M=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=M.length;w<A;w++){const P=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,x=P.length;_<x;_++){const D=P[_];if(p(D,w,_,C)===!0){const F=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let q=0;q<k.length;q++){const U=k[q],G=v(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,F+X,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,X),X+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,b,M,C){const w=S.value,A=b+"_"+M;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{const P=C[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(S){const b=S.uniforms;let M=0;const C=16;for(let A=0,P=b.length;A<P;A++){const _=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,D=_.length;x<D;x++){const F=_[x],k=Array.isArray(F.value)?F.value:[F.value];for(let X=0,q=k.length;X<q;X++){const U=k[X],G=v(U),O=M%C,ie=O%G.boundary,pe=O+ie;M+=ie,pe!==0&&C-pe<G.storage&&(M+=C-pe),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=G.storage}}}const w=M%C;return w>0&&(M+=C-w),S.__size=M,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}class Jx{constructor(e={}){const{canvas:t=bp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let C=!1;this._outputColorSpace=mn;let w=0,A=0,P=null,_=-1,x=null;const D=new St,F=new St;let k=null;const X=new nt(0);let q=0,U=t.width,G=t.height,O=1,ie=null,pe=null;const be=new St(0,0,U,G),Xe=new St(0,0,U,G);let Ze=!1;const xt=new cc;let it=!1,Z=!1;const ee=new _t,$=new T,xe=new St,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function Wt(){return P===null?O:1}let I=i;function At(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kl}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){const B="webgl2";if(I=At(B,E),I===null)throw At(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Fe,Ee,Rt,we,Ke,Xt,zt,R,y,H,j,te,Y,Ce,ae,Te,Ae,se,me,Ne,Re,fe,qe;function N(){We=new l_(I),We.init(),Re=new Wx(I,We),Fe=new t_(I,We,e,Re),Ee=new Gx(I,We),Fe.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Rt=new d_(I),we=new Cx,Ke=new Vx(I,We,Ee,we,Fe,Re,Rt),Xt=new i_(M),zt=new a_(M),R=new _m(I),fe=new Qg(I,R),y=new c_(I,R,Rt,fe),H=new h_(I,y,R,Rt),se=new f_(I,Fe,Ke),ae=new n_(we),j=new Rx(M,Xt,zt,We,Fe,fe,ae),te=new Zx(M,we),Y=new Lx,Ce=new Ox(We),Ae=new Jg(M,Xt,zt,Ee,H,p,c),Te=new kx(M,H,Fe),qe=new $x(I,Rt,Fe,Ee),me=new e_(I,We,Rt),Ne=new u_(I,We,Rt),Rt.programs=j.programs,M.capabilities=Fe,M.extensions=We,M.properties=we,M.renderLists=Y,M.shadowMap=Te,M.state=Ee,M.info=Rt}N();const oe=new Kx(M,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(U,G,!1))},this.getSize=function(E){return E.set(U,G)},this.setSize=function(E,B,V=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,G=B,t.width=Math.floor(E*O),t.height=Math.floor(B*O),V===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(U*O,G*O).floor()},this.setDrawingBufferSize=function(E,B,V){U=E,G=B,O=V,t.width=Math.floor(E*V),t.height=Math.floor(B*V),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,B,V,W){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,B,V,W),Ee.viewport(D.copy(be).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,B,V,W){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,B,V,W),Ee.scissor(F.copy(Xe).multiplyScalar(O).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){Ee.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,V=!0){let W=0;if(E){let z=!1;if(P!==null){const re=P.texture.format;z=re===tc||re===ec||re===Ql}if(z){const re=P.texture.type,he=re===qn||re===Yi||re===fs||re===hs||re===Zl||re===$l,Me=Ae.getClearColor(),_e=Ae.getClearAlpha(),Ue=Me.r,Oe=Me.g,Pe=Me.b;he?(g[0]=Ue,g[1]=Oe,g[2]=Pe,g[3]=_e,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ue,v[1]=Oe,v[2]=Pe,v[3]=_e,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}B&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),Y.dispose(),Ce.dispose(),we.dispose(),Xt.dispose(),zt.dispose(),H.dispose(),fe.dispose(),qe.dispose(),j.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",kn),oe.removeEventListener("sessionend",Bc),Li.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=Rt.autoReset,B=Te.enabled,V=Te.autoUpdate,W=Te.needsUpdate,z=Te.type;N(),Rt.autoReset=E,Te.enabled=B,Te.autoUpdate=V,Te.needsUpdate=W,Te.type=z}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){const B=E.target;B.removeEventListener("dispose",J),Se(B)}function Se(E){ke(E),we.remove(E)}function ke(E){const B=we.get(E).programs;B!==void 0&&(B.forEach(function(V){j.releaseProgram(V)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,V,W,z,re){B===null&&(B=ye);const he=z.isMesh&&z.matrixWorld.determinant()<0,Me=gh(E,B,V,W,z);Ee.setMaterial(W,he);let _e=V.index,Ue=1;if(W.wireframe===!0){if(_e=y.getWireframeAttribute(V),_e===void 0)return;Ue=2}const Oe=V.drawRange,Pe=V.attributes.position;let Qe=Oe.start*Ue,vt=(Oe.start+Oe.count)*Ue;re!==null&&(Qe=Math.max(Qe,re.start*Ue),vt=Math.min(vt,(re.start+re.count)*Ue)),_e!==null?(Qe=Math.max(Qe,0),vt=Math.min(vt,_e.count)):Pe!=null&&(Qe=Math.max(Qe,0),vt=Math.min(vt,Pe.count));const Ft=vt-Qe;if(Ft<0||Ft===1/0)return;fe.setup(z,W,Me,V,_e);let Tt,Et=me;if(_e!==null&&(Tt=R.get(_e),Et=Ne,Et.setIndex(Tt)),z.isMesh)W.wireframe===!0?(Ee.setLineWidth(W.wireframeLinewidth*Wt()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(z.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ee.setLineWidth(Le*Wt()),z.isLineSegments?Et.setMode(I.LINES):z.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else z.isPoints?Et.setMode(I.POINTS):z.isSprite&&Et.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Et.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Lt=z._multiDrawCounts,ot=z._multiDrawCount,dn=_e?R.get(_e).bytesPerElement:1,Qi=we.get(W).currentProgram.getUniforms();for(let fn=0;fn<ot;fn++)Qi.setValue(I,"_gl_DrawID",fn),Et.render(Le[fn]/dn,Lt[fn])}else if(z.isInstancedMesh)Et.renderInstances(Qe,Ft,z.count);else if(V.isInstancedBufferGeometry){const Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,Le);Et.renderInstances(Qe,Ft,Lt)}else Et.render(Qe,Ft)};function wt(E,B,V){E.transparent===!0&&E.side===ri&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,Ls(E,B,V),E.side=Ai,E.needsUpdate=!0,Ls(E,B,V),E.side=ri):Ls(E,B,V)}this.compile=function(E,B,V=null){V===null&&(V=E),h=Ce.get(V),h.init(B),b.push(h),V.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),E!==V&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const W=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const re=z.material;if(re)if(Array.isArray(re))for(let he=0;he<re.length;he++){const Me=re[he];wt(Me,V,z),W.add(Me)}else wt(re,V,z),W.add(re)}),h=b.pop(),W},this.compileAsync=function(E,B,V=null){const W=this.compile(E,B,V);return new Promise(z=>{function re(){if(W.forEach(function(he){we.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){z(E);return}setTimeout(re,10)}We.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ft=null;function jn(E){ft&&ft(E)}function kn(){Li.stop()}function Bc(){Li.start()}const Li=new $d;Li.setAnimationLoop(jn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){ft=E,oe.setAnimationLoop(E),E===null?Li.stop():Li.start()},oe.addEventListener("sessionstart",kn),oe.addEventListener("sessionend",Bc),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,B,P),h=Ce.get(E,b.length),h.init(B),b.push(h),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),xt.setFromProjectionMatrix(ee,Wn,B.reversedDepth),Z=this.localClippingEnabled,it=ae.init(this.clippingPlanes,Z),m=Y.get(E,S.length),m.init(),S.push(m),oe.enabled===!0&&oe.isPresenting===!0){const re=M.xr.getDepthSensingMesh();re!==null&&Qo(re,B,-1/0,M.sortObjects)}Qo(E,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ie,pe),Ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ve&&Ae.addToRenderList(m,E),this.info.render.frame++,it===!0&&ae.beginShadows();const V=h.state.shadowsArray;Te.render(V,E,B),it===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(h.setupLights(),B.isArrayCamera){const re=B.cameras;if(z.length>0)for(let he=0,Me=re.length;he<Me;he++){const _e=re[he];kc(W,z,E,_e)}Ve&&Ae.render(E);for(let he=0,Me=re.length;he<Me;he++){const _e=re[he];zc(m,E,_e,_e.viewport)}}else z.length>0&&kc(W,z,E,B),Ve&&Ae.render(E),zc(m,E,B);P!==null&&A===0&&(Ke.updateMultisampleRenderTarget(P),Ke.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(M,E,B),fe.resetDefaultState(),_=-1,x=null,b.pop(),b.length>0?(h=b[b.length-1],it===!0&&ae.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Qo(E,B,V,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||xt.intersectsSprite(E)){W&&xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);const he=H.update(E),Me=E.material;Me.visible&&m.push(E,he,Me,V,xe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||xt.intersectsObject(E))){const he=H.update(E),Me=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xe.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),xe.copy(he.boundingSphere.center)),xe.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(Me)){const _e=he.groups;for(let Ue=0,Oe=_e.length;Ue<Oe;Ue++){const Pe=_e[Ue],Qe=Me[Pe.materialIndex];Qe&&Qe.visible&&m.push(E,he,Qe,V,xe.z,Pe)}}else Me.visible&&m.push(E,he,Me,V,xe.z,null)}}const re=E.children;for(let he=0,Me=re.length;he<Me;he++)Qo(re[he],B,V,W)}function zc(E,B,V,W){const z=E.opaque,re=E.transmissive,he=E.transparent;h.setupLightsView(V),it===!0&&ae.setGlobalState(M.clippingPlanes,V),W&&Ee.viewport(D.copy(W)),z.length>0&&Ps(z,B,V),re.length>0&&Ps(re,B,V),he.length>0&&Ps(he,B,V),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function kc(E,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new Ki(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?bs:qn,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const re=h.state.transmissionRenderTarget[W.id],he=W.viewport||D;re.setSize(he.z*M.transmissionResolutionScale,he.w*M.transmissionResolutionScale);const Me=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ue=M.getActiveMipmapLevel();M.setRenderTarget(re),M.getClearColor(X),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Ae.render(V);const Oe=M.toneMapping;M.toneMapping=bi;const Pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),it===!0&&ae.setGlobalState(M.clippingPlanes,W),Ps(E,V,W),Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re),We.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let vt=0,Ft=B.length;vt<Ft;vt++){const Tt=B[vt],Et=Tt.object,Le=Tt.geometry,Lt=Tt.material,ot=Tt.group;if(Lt.side===ri&&Et.layers.test(W.layers)){const dn=Lt.side;Lt.side=un,Lt.needsUpdate=!0,Hc(Et,V,W,Le,Lt,ot),Lt.side=dn,Lt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re))}M.setRenderTarget(Me,_e,Ue),M.setClearColor(X,q),Pe!==void 0&&(W.viewport=Pe),M.toneMapping=Oe}function Ps(E,B,V){const W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,re=E.length;z<re;z++){const he=E[z],Me=he.object,_e=he.geometry,Ue=he.group;let Oe=he.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),Me.layers.test(V.layers)&&Hc(Me,B,V,_e,Oe,Ue)}}function Hc(E,B,V,W,z,re){E.onBeforeRender(M,B,V,W,z,re),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(M,B,V,W,E,re),z.transparent===!0&&z.side===ri&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,M.renderBufferDirect(V,B,W,z,E,re),z.side=Ai,z.needsUpdate=!0,M.renderBufferDirect(V,B,W,z,E,re),z.side=ri):M.renderBufferDirect(V,B,W,z,E,re),E.onAfterRender(M,B,V,W,z,re)}function Ls(E,B,V){B.isScene!==!0&&(B=ye);const W=we.get(E),z=h.state.lights,re=h.state.shadowsArray,he=z.state.version,Me=j.getParameters(E,z.state,re,B,V),_e=j.getProgramCacheKey(Me);let Ue=W.programs;W.environment=E.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(E.isMeshStandardMaterial?zt:Xt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",J),Ue=new Map,W.programs=Ue);let Oe=Ue.get(_e);if(Oe!==void 0){if(W.currentProgram===Oe&&W.lightsStateVersion===he)return Vc(E,Me),Oe}else Me.uniforms=j.getUniforms(E),E.onBeforeCompile(Me,M),Oe=j.acquireProgram(Me,_e),Ue.set(_e,Oe),W.uniforms=Me.uniforms;const Pe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Vc(E,Me),W.needsLights=xh(E),W.lightsStateVersion=he,W.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Oe,W.uniformsList=null,Oe}function Gc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=go.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Vc(E,B){const V=we.get(E);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function gh(E,B,V,W,z){B.isScene!==!0&&(B=ye),Ke.resetTextureUnits();const re=B.fog,he=W.isMeshStandardMaterial?B.environment:null,Me=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Pr,_e=(W.isMeshStandardMaterial?zt:Xt).get(W.envMap||he),Ue=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,vt=!!V.morphAttributes.color;let Ft=bi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const Tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Et=Tt!==void 0?Tt.length:0,Le=we.get(W),Lt=h.state.lights;if(it===!0&&(Z===!0||E!==x)){const tn=E===x&&W.id===_;ae.setState(W,E,tn)}let ot=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Lt.state.version||Le.outputColorSpace!==Me||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==_e||W.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==Oe||Le.morphTargets!==Pe||Le.morphNormals!==Qe||Le.morphColors!==vt||Le.toneMapping!==Ft||Le.morphTargetsCount!==Et)&&(ot=!0):(ot=!0,Le.__version=W.version);let dn=Le.currentProgram;ot===!0&&(dn=Ls(W,B,z));let Qi=!1,fn=!1,Vr=!1;const Dt=dn.getUniforms(),En=Le.uniforms;if(Ee.useProgram(dn.program)&&(Qi=!0,fn=!0,Vr=!0),W.id!==_&&(_=W.id,fn=!0),Qi||x!==E){Ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Dt.setValue(I,"projectionMatrix",E.projectionMatrix),Dt.setValue(I,"viewMatrix",E.matrixWorldInverse);const an=Dt.map.cameraPosition;an!==void 0&&an.setValue(I,$.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,fn=!0,Vr=!0)}if(z.isSkinnedMesh){Dt.setOptional(I,z,"bindMatrix"),Dt.setOptional(I,z,"bindMatrixInverse");const tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Dt.setValue(I,"boneTexture",tn.boneTexture,Ke))}z.isBatchedMesh&&(Dt.setOptional(I,z,"batchingTexture"),Dt.setValue(I,"batchingTexture",z._matricesTexture,Ke),Dt.setOptional(I,z,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",z._indirectTexture,Ke),Dt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",z._colorsTexture,Ke));const wn=V.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&se.update(z,V,dn),(fn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Dt.setValue(I,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(En.envMap.value=_e,En.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),fn&&(Dt.setValue(I,"toneMappingExposure",M.toneMappingExposure),Le.needsLights&&_h(En,Vr),re&&W.fog===!0&&te.refreshFogUniforms(En,re),te.refreshMaterialUniforms(En,W,O,G,h.state.transmissionRenderTarget[E.id]),go.upload(I,Gc(Le),En,Ke)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(go.upload(I,Gc(Le),En,Ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Dt.setValue(I,"center",z.center),Dt.setValue(I,"modelViewMatrix",z.modelViewMatrix),Dt.setValue(I,"normalMatrix",z.normalMatrix),Dt.setValue(I,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const tn=W.uniformsGroups;for(let an=0,ea=tn.length;an<ea;an++){const Di=tn[an];qe.update(Di,dn),qe.bind(Di,dn)}}return dn}function _h(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function xh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,B,V){const W=we.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),we.get(E.texture).__webglTexture=B,we.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const V=we.get(E);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const vh=I.createFramebuffer();this.setRenderTarget=function(E,B=0,V=0){P=E,w=B,A=V;let W=!0,z=null,re=!1,he=!1;if(E){const _e=we.get(E);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ke.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(he=!0);const Oe=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?z=Oe[B][V]:z=Oe[B],re=!0):E.samples>0&&Ke.useMultisampledRTT(E)===!1?z=we.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[V]:z=Oe,D.copy(E.viewport),F.copy(E.scissor),k=E.scissorTest}else D.copy(be).multiplyScalar(O).floor(),F.copy(Xe).multiplyScalar(O).floor(),k=Ze;if(V!==0&&(z=vh),Ee.bindFramebuffer(I.FRAMEBUFFER,z)&&W&&Ee.drawBuffers(E,z),Ee.viewport(D),Ee.scissor(F),Ee.setScissorTest(k),re){const _e=we.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,V)}else if(he){const _e=B;for(let Ue=0;Ue<E.textures.length;Ue++){const Oe=we.get(E.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,V,_e)}}else if(E!==null&&V!==0){const _e=we.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,V)}_=-1},this.readRenderTargetPixels=function(E,B,V,W,z,re,he,Me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){Ee.bindFramebuffer(I.FRAMEBUFFER,_e);try{const Ue=E.textures[Me],Oe=Ue.format,Pe=Ue.type;if(!Fe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&V>=0&&V<=E.height-z&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(B,V,W,z,Re.convert(Oe),Re.convert(Pe),re))}finally{const Ue=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,B,V,W,z,re,he,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e)if(B>=0&&B<=E.width-W&&V>=0&&V<=E.height-z){Ee.bindFramebuffer(I.FRAMEBUFFER,_e);const Ue=E.textures[Me],Oe=Ue.format,Pe=Ue.type;if(!Fe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(B,V,W,z,Re.convert(Oe),Re.convert(Pe),0);const vt=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,vt);const Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tp(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Qe),I.deleteSync(Ft),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,V=0){const W=Math.pow(2,-V),z=Math.floor(E.image.width*W),re=Math.floor(E.image.height*W),he=B!==null?B.x:0,Me=B!==null?B.y:0;Ke.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,he,Me,z,re),Ee.unbindTexture()};const yh=I.createFramebuffer(),Mh=I.createFramebuffer();this.copyTextureToTexture=function(E,B,V=null,W=null,z=0,re=null){re===null&&(z!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let he,Me,_e,Ue,Oe,Pe,Qe,vt,Ft;const Tt=E.isCompressedTexture?E.mipmaps[re]:E.image;if(V!==null)he=V.max.x-V.min.x,Me=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Oe=V.min.y,Pe=V.isBox3?V.min.z:0;else{const wn=Math.pow(2,-z);he=Math.floor(Tt.width*wn),Me=Math.floor(Tt.height*wn),E.isDataArrayTexture?_e=Tt.depth:E.isData3DTexture?_e=Math.floor(Tt.depth*wn):_e=1,Ue=0,Oe=0,Pe=0}W!==null?(Qe=W.x,vt=W.y,Ft=W.z):(Qe=0,vt=0,Ft=0);const Et=Re.convert(B.format),Le=Re.convert(B.type);let Lt;B.isData3DTexture?(Ke.setTexture3D(B,0),Lt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),Lt=I.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),Lt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ot=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qi=I.getParameter(I.UNPACK_SKIP_PIXELS),fn=I.getParameter(I.UNPACK_SKIP_ROWS),Vr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);const Dt=E.isDataArrayTexture||E.isData3DTexture,En=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const wn=we.get(E),tn=we.get(B),an=we.get(wn.__renderTarget),ea=we.get(tn.__renderTarget);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,an.__webglFramebuffer),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Di=0;Di<_e;Di++)Dt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(E).__webglTexture,z,Pe+Di),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(B).__webglTexture,re,Ft+Di)),I.blitFramebuffer(Ue,Oe,he,Me,Qe,vt,he,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||we.has(E)){const wn=we.get(E),tn=we.get(B);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,yh),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mh);for(let an=0;an<_e;an++)Dt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,z,Pe+an):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,z),En?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,re,Ft+an):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,re),z!==0?I.blitFramebuffer(Ue,Oe,he,Me,Qe,vt,he,Me,I.COLOR_BUFFER_BIT,I.NEAREST):En?I.copyTexSubImage3D(Lt,re,Qe,vt,Ft+an,Ue,Oe,he,Me):I.copyTexSubImage2D(Lt,re,Qe,vt,Ue,Oe,he,Me);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else En?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Lt,re,Qe,vt,Ft,he,Me,_e,Et,Le,Tt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Lt,re,Qe,vt,Ft,he,Me,_e,Et,Tt.data):I.texSubImage3D(Lt,re,Qe,vt,Ft,he,Me,_e,Et,Le,Tt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,re,Qe,vt,he,Me,Et,Le,Tt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,re,Qe,vt,Tt.width,Tt.height,Et,Tt.data):I.texSubImage2D(I.TEXTURE_2D,re,Qe,vt,he,Me,Et,Le,Tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qi),I.pixelStorei(I.UNPACK_SKIP_ROWS,fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Vr),re===0&&B.generateMipmaps&&I.generateMipmap(Lt),Ee.unbindTexture()},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&Ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ke.setTextureCube(E,0):E.isData3DTexture?Ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ke.setTexture2DArray(E,0):Ke.setTexture2D(E,0),Ee.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,Ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function Qt(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new en;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(const f in s){const u=Ju(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<o[f].length;++v)p.push(o[f][v][d]);const g=Ju(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Ju(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new vn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,p=f.count;d<p;d++)for(let g=0;g<t;g++){const v=f.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const nf=[{id:"knife",name:"Cuchillo Táctico",slot:"melee",price:0,dmg:30,rpm:190,range:2.2,twoHanded:!1},{id:"fists",name:"Puños / Muñequeras",slot:"melee",price:0,dmg:12,rpm:150,range:2.6,twoHanded:!0},{id:"bat",name:"Bate de Béisbol",slot:"melee",price:100,dmg:26,rpm:90,range:3.2,twoHanded:!0},{id:"pipe",name:"Tubería de Acero",slot:"melee",price:180,dmg:22,rpm:110,range:3,twoHanded:!1},{id:"chair",name:"Silla Metálica",slot:"melee",price:320,dmg:34,rpm:60,range:3,twoHanded:!0},{id:"extinguisher",name:"Extintor",slot:"melee",price:520,dmg:28,rpm:80,range:3,twoHanded:!1},{id:"hammer",name:"Martillo de Campeón",slot:"melee",price:10500,dmg:60,rpm:45,range:3.4,twoHanded:!0},{id:"pistol",name:"Pistola",slot:"gun1",price:0,dmg:16,rpm:300,mag:12,reserve:120,spread:.014,range:55,auto:!1,twoHanded:!1},{id:"revolver",name:"Revólver Pesado",slot:"gun1",price:450,dmg:38,rpm:110,mag:6,reserve:120,spread:.008,range:65,auto:!1,twoHanded:!1},{id:"duals",name:"Pistolas Duales",slot:"gun1",price:980,dmg:14,rpm:420,mag:24,reserve:120,spread:.03,range:45,auto:!1,twoHanded:!0},{id:"ak27",name:"AK-27",slot:"gun2",price:0,dmg:22,rpm:600,mag:30,reserve:120,spread:.02,range:90,auto:!0,twoHanded:!0},{id:"shotgun",name:"Escopeta de Corredera",slot:"gun2",price:1750,dmg:14,pellets:7,rpm:70,mag:6,reserve:120,spread:.07,range:30,auto:!1,twoHanded:!0},{id:"sniper",name:"Rifle Francotirador",slot:"gun2",price:4200,dmg:95,rpm:40,mag:5,reserve:120,spread:.001,range:220,auto:!1,twoHanded:!0,scope:!0},{id:"mg",name:"Ametralladora Pesada",slot:"gun2",price:7e4,killsReq:2e3,dmg:18,rpm:900,mag:100,reserve:200,spread:.035,range:100,auto:!0,twoHanded:!0}],Vo=Object.fromEntries(nf.map(n=>[n.id,n])),Na={};function Yn(n,e,t={}){return Na[n]||(Na[n]=new Ie({color:e,roughness:t.rough??.5,metalness:t.metal??.4,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1})),Na[n]}const Bt=()=>Yn("steel",3817286,{rough:.35,metal:.85}),tt=()=>Yn("dark",2303531,{rough:.45,metal:.7}),Bn=()=>Yn("wood",8015656,{rough:.65,metal:.05}),li=()=>Yn("poly",3027768,{rough:.7,metal:.15}),Kn=()=>Yn("gold",13214247,{rough:.3,metal:.9}),Dr=()=>Yn("glow",6750054,{emissive:2271778,emissiveIntensity:2,rough:.4}),rf=()=>Yn("redglow",16733508,{emissive:11149841,emissiveIntensity:1.6});function ge(n,e,t,i,r=0,s=0,o=0,a=null){const c=new ce(new Je(n,e,t),i);return c.position.set(r,s,o),a&&c.rotation.set(a[0]||0,a[1]||0,a[2]||0),c}function ut(n,e,t,i,r=0,s=0,o=0,a=12,c=null){const l=new ce(new Kt(n,e,t,a),i);return l.position.set(r,s,o),c&&l.rotation.set(c[0]||0,c[1]||0,c[2]||0),l}function Sn(n,e,t){const i=new Pt;if(i.name="rightGrip",i.position.copy(e),n.add(i),n.userData.rightGrip=i,t){const r=new Pt;r.name="leftGrip",r.position.copy(t),n.add(r),n.userData.leftGrip=r}}function Ji(n,e){const t=new Pt;t.name="muzzle",t.position.copy(e),n.add(t),n.userData.muzzle=t}function Dl(){const n=new ht,e=ge(.07,.075,.34,Bt(),0,.05,-.06);e.name="slide",n.add(e);for(let r=0;r<4;r++)n.add(ge(.074,.008,.02,tt(),0,.05,-.16+r*.06));n.add(ut(.018,.018,.36,tt(),0,.05,-.06,10,[Math.PI/2,0,0])),n.add(ge(.02,.025,.03,tt(),0,.095,-.2)),n.add(ge(.02,.025,.03,tt(),0,.095,.06)),n.add(ge(.008,.012,.008,Dr(),0,.112,-.2)),n.add(ge(.012,.012,.012,Dr(),0,.106,.06));const t=ge(.065,.17,.09,li(),0,-.07,.08,[.25,0,0]);n.add(t),n.add(ge(.07,.05,.095,Bn(),0,-.12,.1,[.25,0,0])),n.add(ge(.06,.02,.1,tt(),0,-.015,.03)),n.add(ge(.018,.05,.02,tt(),0,-.03,.01)),n.add(ge(.03,.02,.05,Bt(),0,-.005,.02,[0,0,.6]));const i=ge(.05,.12,.07,tt(),0,-.1,.09);return i.name="mag",n.add(i),Sn(n,new T(0,-.06,.08),null),Ji(n,new T(0,.05,-.25)),n.userData.slide=e,n.userData.mag=i,n}function Qx(){const n=new ht;n.add(ge(.06,.07,.26,Bt(),0,.06,-.1)),n.add(ut(.016,.016,.3,tt(),0,.06,-.12,10,[Math.PI/2,0,0]));const e=ut(.05,.05,.11,Bt(),0,.05,.06,8);e.rotation.x=Math.PI/2,e.name="cyl",n.add(e);for(let t=0;t<6;t++){const i=t/6*Math.PI*2;n.add(ut(.012,.012,.115,tt(),Math.cos(i)*.028,.05+Math.sin(i)*.028,.06,6,[Math.PI/2,0,0]))}return n.add(ge(.018,.024,.03,tt(),0,.1,-.2)),n.add(ge(.008,.012,.01,Dr(),0,.116,-.2)),n.add(ge(.06,.16,.08,Bn(),0,-.06,.1,[.35,0,0])),n.add(ge(.065,.045,.085,Kn(),0,-.1,.12,[.35,0,0])),n.add(ge(.016,.045,.016,Bt(),0,-.01,.02,[0,0,.3])),Sn(n,new T(0,-.05,.1),null),Ji(n,new T(0,.06,-.28)),n.userData.cyl=e,n}function ev(){const n=new ht,e=Dl();e.position.set(0,0,-.02),n.add(e);const t=Dl();return t.scale.x=-1,t.position.set(-.28,-.02,-.02),n.add(t),n.userData.primary=e,n.userData.secondary=t,n.userData.slide=e.userData.slide,n.userData.mag=e.userData.mag,Sn(n,new T(0,-.06,.06),new T(-.28,-.08,.06)),Ji(n,new T(0,.05,-.27)),n}function tv(){const n=new ht,e=ge(.08,.09,.5,Bt(),0,.02,-.05);n.add(e),n.add(ut(.02,.02,.5,tt(),0,.05,-.5,10,[Math.PI/2,0,0])),n.add(ut(.032,.032,.1,tt(),0,.05,-.68,10,[Math.PI/2,0,0])),n.add(ge(.07,.07,.22,Bn(),0,.045,-.42));for(let r=0;r<3;r++)n.add(ge(.075,.012,.015,tt(),0,.045,-.48+r*.055));const t=ge(.05,.05,.2,tt(),0,.085,-.1);t.name="slide",n.add(t),n.add(ge(.05,.06,.06,Kn(),0,.085,-.22)),n.add(ge(.02,.04,.02,tt(),0,.1,-.7)),n.add(ge(.014,.02,.014,Dr(),0,.125,-.7)),n.add(ge(.09,.16,.1,li(),0,-.09,.12,[.3,0,0])),n.add(ge(.1,.06,.12,Bn(),0,-.05,.04));const i=ge(.055,.2,.09,li(),0,-.13,-.08,[.35,0,0]);return i.name="mag",n.add(i),n.add(ge(.07,.14,.22,Bn(),0,-.01,.32,[-.12,0,0])),n.add(ge(.02,.05,.02,tt(),0,-.03,.02)),Sn(n,new T(0,-.09,.14),new T(0,-.02,-.42)),Ji(n,new T(0,.05,-.74)),n.userData.slide=t,n.userData.mag=i,n}function nv(){const n=new ht;n.add(ge(.075,.09,.45,Bt(),0,.02,-.02)),n.add(ut(.026,.026,.62,tt(),0,.06,-.42,10,[Math.PI/2,0,0])),n.add(ut(.02,.02,.5,tt(),0,.02,-.38,10,[Math.PI/2,0,0]));const e=ge(.08,.07,.16,Bn(),0,.02,-.38);n.add(e),n.add(ge(.09,.15,.11,Bn(),0,-.05,.14,[.32,0,0])),n.add(ge(.08,.12,.24,Bn(),0,0,.34,[-.1,0,0])),n.add(ge(.016,.022,.016,Dr(),0,.08,-.7));const t=ge(.035,.035,.06,Kn(),.05,.02,.16);return t.name="bolt",n.add(t),n.add(ge(.02,.05,.02,tt(),0,-.03,.05)),Sn(n,new T(0,-.06,.16),new T(0,0,-.38)),Ji(n,new T(0,.06,-.74)),n.userData.pump=e,n.userData.bolt=t,n}function iv(){const n=new ht;n.add(ge(.07,.085,.55,Bt(),0,.02,-.05)),n.add(ut(.018,.018,.7,tt(),0,.05,-.6,10,[Math.PI/2,0,0])),n.add(ut(.03,.03,.08,tt(),0,.05,-.9,10,[Math.PI/2,0,0]));const e=ut(.045,.045,.34,tt(),0,.13,-.12,14,[Math.PI/2,0,0]);n.add(e),n.add(ut(.052,.052,.05,tt(),0,.13,-.28,14,[Math.PI/2,0,0])),n.add(ut(.008,.008,.01,Dr(),0,.13,-.3,8,[Math.PI/2,0,0])),n.add(ge(.02,.05,.02,tt(),0,.08,.02)),n.add(ge(.02,.05,.02,tt(),0,.08,-.26));const t=ut(.014,.014,.09,Kn(),.06,.04,.1,8,[0,0,Math.PI/2]);t.name="bolt",n.add(t),n.add(ge(.085,.16,.1,li(),0,-.09,.14,[.28,0,0]));const i=ge(.05,.12,.1,tt(),0,-.09,-.06);return i.name="mag",n.add(i),n.add(ge(.08,.13,.26,li(),0,-.01,.36,[-.08,0,0])),n.add(ge(.1,.02,.3,li(),0,-.03,.42)),n.add(ge(.02,.05,.02,tt(),0,-.03,.03)),Sn(n,new T(0,-.09,.16),new T(0,-.02,-.4)),Ji(n,new T(0,.05,-.95)),n.userData.bolt=t,n.userData.mag=i,n}function rv(){const n=new ht;n.add(ge(.14,.16,.5,tt(),0,0,-.05));const e=new ht;e.name="barrels",e.position.set(0,.02,-.4);for(let t=0;t<6;t++){const i=t/6*Math.PI*2,r=ut(.022,.022,.6,Bt(),Math.cos(i)*.045,Math.sin(i)*.045,-.3,8,[Math.PI/2,0,0]);e.add(r)}return n.add(e),n.add(ut(.09,.09,.1,Bt(),0,.02,-.36,12,[Math.PI/2,0,0])),n.add(ge(.06,.08,.2,tt(),0,.14,-.3)),n.add(ge(.05,.14,.08,li(),0,.2,-.2)),n.add(ge(.12,.18,.12,li(),0,-.12,.12,[.3,0,0])),n.add(ge(.14,.2,.18,Kn(),0,-.06,-.05,[.25,0,0])),n.add(ge(.05,.16,.06,tt(),0,-.02,.06)),n.add(ge(.1,.14,.2,li(),0,-.02,.3,[-.1,0,0])),Sn(n,new T(0,-.1,.14),new T(0,.17,-.3)),Ji(n,new T(0,.02,-.72)),n.userData.barrels=e,n}function sv(){const n=new ht;n.add(ut(.035,.045,.3,tt(),0,-.15,0,10)),n.add(ut(.045,.065,.5,Bn(),0,.25,0,12));const e=new ce(new yn(.065,12,10),Bn());return e.position.set(0,.5,0),n.add(e),n.add(ut(.037,.037,.04,Kn(),0,.02,0,10)),Sn(n,new T(0,-.12,0),new T(0,-.24,0)),n}function ov(){const n=new ht;n.add(ut(.028,.028,.85,Bt(),0,.1,0,10)),n.add(ut(.036,.036,.08,Bt(),0,.5,0,10)),n.add(ut(.036,.036,.08,Bt(),0,-.28,0,10));for(let e=0;e<3;e++)n.add(ut(.03,.03,.03,tt(),0,-.05+e*.09,0,10));return Sn(n,new T(0,-.2,0),null),n}function av(){const n=new ht,e=Yn("chairseat",4878245,{rough:.5,metal:.5});n.add(ge(.5,.04,.45,e,0,0,0)),n.add(ge(.5,.55,.04,e,0,.3,-.22));for(const[t,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(ge(.04,.45,.04,Bt(),t*.22,-.25,i*.18));return n.add(ge(.52,.05,.05,Bt(),0,.02,-.2)),n.add(ge(.52,.05,.05,Bt(),0,.02,.2)),Sn(n,new T(.24,.02,.16),new T(-.24,.02,.16)),n}function lv(){const n=new ht,e=ut(.09,.09,.45,Yn("ext",12729134,{rough:.4,metal:.5}),0,.08,0,14);n.add(e);const t=new ce(new yn(.09,14,8,0,Math.PI*2,0,Math.PI/2),Yn("ext",12729134,{rough:.4,metal:.5}));t.position.set(0,.3,0),n.add(t),n.add(ut(.025,.025,.08,Bt(),0,.38,0,10)),n.add(ge(.1,.03,.04,Bt(),.05,.42,0)),n.add(ge(.03,.08,.03,tt(),.09,.38,0));const i=ut(.012,.012,.3,tt(),-.08,.28,0,8,[0,0,.5]);return n.add(i),n.add(ge(.06,.05,.02,rf(),0,.12,.09)),Sn(n,new T(0,-.12,0),null),n}function cv(){const n=new ht;return n.add(ut(.03,.035,.55,Bn(),0,.05,0,10)),n.add(ge(.3,.13,.13,Bt(),0,.38,0)),n.add(ge(.1,.15,.15,tt(),.17,.38,0)),n.add(ut(.045,.045,.02,Kn(),-.16,.38,0,12,[0,0,Math.PI/2])),n.add(ut(.032,.032,.06,Kn(),0,-.22,0,10)),Sn(n,new T(0,-.05,0),new T(0,-.2,0)),n}function uv(){const n=new ht;n.add(ut(.022,.026,.16,tt(),0,-.1,0,10));for(let r=0;r<3;r++)n.add(ut(.024,.024,.008,Kn(),0,-.04-r*.045,0,10));n.add(ge(.085,.022,.05,Bt(),0,.02,0));const e=ge(.016,.3,.045,Bt(),0,.18,0);n.add(e);const t=ge(.01,.28,.012,Kn(),0,.17,-.026);n.add(t);const i=new ce(new zo(.023,.08,4),Bt());return i.position.set(0,.37,0),n.add(i),n.add(ge(.004,.26,.008,rf(),0,.18,.026)),Sn(n,new T(0,-.1,0),null),n}const dv={knife:uv,pistol:Dl,revolver:Qx,duals:ev,ak27:tv,shotgun:nv,sniper:iv,mg:rv,bat:sv,pipe:ov,chair:av,extinguisher:lv,hammer:cv};function fv(n){const e=dv[n],t=e?e():new ht;return t.traverse(i=>{i.frustumCulled=!1}),t}const sf=[{id:"grenade",name:"🧨 Granada",slot:"explosive",price:125,desc:"Explota a los 2.5s con daño en área.",stack:3},{id:"dynamite",name:"💣 Dinamita",slot:"explosive",price:175,desc:"Se planta en el suelo y explota a los 3s.",stack:3},{id:"molotov",name:"🔥 Molotov",slot:"explosive",price:210,desc:"Zona de fuego durante 5s.",stack:2},{id:"c4",name:"📡 C4",slot:"explosive",price:320,desc:"Se pega y detonas con [B] o [4].",stack:2},{id:"bandage",name:"🩹 Vendas",slot:"heal",price:55,desc:"+25% de HP al usar.",stack:4},{id:"medkit",name:"🏥 Botiquín",slot:"heal",price:140,desc:"+60% de HP al usar.",stack:2}],vs=Object.fromEntries(sf.map(n=>[n.id,n])),Ot=(n,e={})=>new Ie({color:n,roughness:e.rough??.6,metalness:e.metal??.2,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1});function ti(n,e,t,i,r=0,s=0,o=0){const a=new ce(new Je(n,e,t),i);return a.position.set(r,s,o),a.castShadow=!1,a}function Tn(n,e,t,i,r=0,s=0,o=0,a=12){const c=new ce(new Kt(n,e,t,a),i);return c.position.set(r,s,o),c}function gc(n){const e=new ht,t=new Pt;if(t.name="grip",n==="grenade"){const i=new ce(new yn(.09,14,12),Ot(4152634,{rough:.5}));i.scale.y=1.25,e.add(i),e.add(Tn(.028,.028,.05,Ot(9080728,{metal:.8}),0,.13,0)),e.add(Tn(.014,.014,.07,Ot(12172999,{metal:.9}),.035,.15,0)),e.add(new ce(new dc(.03,.008,8,14),Ot(12172999,{metal:.9})).translateX(.05).translateY(.17))}else if(n==="dynamite"){const i=Ot(10234659,{rough:.55});for(let s=0;s<3;s++)e.add(Tn(.035,.035,.3,i,(s-1)*.075,0,0));e.add(ti(.24,.06,.09,Ot(8022610),0,-.02,0));const r=Tn(.006,.006,.12,Ot(14274472),0,.2,0);r.rotation.z=.3,e.add(r)}else if(n==="molotov"){const i=new Ie({color:8367722,transparent:!0,opacity:.75,roughness:.2});e.add(Tn(.06,.075,.26,i,0,0,0)),e.add(Tn(.035,.035,.08,Ot(9067051),0,.17,0));const r=Tn(.014,.014,.12,Ot(15262415),.02,.26,0);r.rotation.z=.4,e.add(r);const s=Tn(.05,.065,.14,Ot(13073198,{emissive:5579264}),0,-.04,0);e.add(s)}else if(n==="c4"){e.add(ti(.22,.1,.12,Ot(9407094,{rough:.8}))),e.add(ti(.1,.05,.02,Ot(2237996,{rough:.4}),0,.02,.065)),e.add(ti(.02,.03,.02,Ot(16729156,{emissive:8917265}),.035,.02,.08)),e.add(ti(.02,.03,.02,Ot(4521796,{emissive:1131537}),-.035,.02,.08));const i=Tn(.005,.005,.2,Ot(14505301),.12,-.02,0);i.rotation.z=Math.PI/2,e.add(i)}else n==="medkit"?(e.add(ti(.26,.18,.14,Ot(15263976,{rough:.45}))),e.add(ti(.14,.04,.02,Ot(13644844),0,.03,.075)),e.add(ti(.04,.12,.02,Ot(13644844),0,.03,.075)),e.add(ti(.28,.03,.16,Ot(13224393),0,.105,0))):(e.add(Tn(.05,.05,.18,Ot(15787730,{rough:.85}))),e.add(Tn(.052,.052,.03,Ot(14207920),0,.075,0)),e.add(Tn(.052,.052,.03,Ot(14207920),0,-.045,0)));return e.add(t),e.userData.grip=t,e}const hv=[{id:"common",name:"Común",color:"#9ca3af",mult:1},{id:"rare",name:"Raro",color:"#60a5fa",mult:1.25},{id:"epic",name:"Épico",color:"#c084fc",mult:1.5},{id:"legendary",name:"Legendario",color:"#fbbf24",mult:2}];Object.fromEntries(hv.map(n=>[n.id,n]));const pv=3e3,mv=[{id:"fury",name:"Furia",icon:"🔥",rarity:"rare",price:300,desc:"+40% de daño durante unos segundos."},{id:"speed",name:"Adrenalina",icon:"💨",rarity:"common",price:200,desc:"+50% de velocidad de movimiento."},{id:"armor",name:"Piel de Acero",icon:"🛡️",rarity:"epic",price:650,desc:"-50% de daño recibido."},{id:"regen",name:"Segundo Aire",icon:"❤️",rarity:"rare",price:400,desc:"Regenera 15 HP/s mientras dura."},{id:"leap",name:"Salto del Campeón",icon:"🦵",rarity:"common",price:250,desc:"Súper salto inmediato."},{id:"ghost",name:"Espectro",icon:"👻",rarity:"legendary",price:1200,desc:"Los bots te pierden de vista."},{id:"magnet",name:"Imán de Monedas",icon:"🧲",rarity:"common",price:180,desc:"Doble dinero por eliminación."},{id:"quake",name:"Sismo",icon:"🌋",rarity:"epic",price:700,desc:"Onda de choque que empuja y daña alrededor."}],gv=Object.fromEntries(mv.map(n=>[n.id,n]));function _v(n=1){return pv+(Math.max(1,n)-1)*750}let vi=null,si=null,ls=null,cs=!1,of=!1,_c=.8,Il=.5,Mr=null;function Ir(){if(typeof window>"u")return null;if(!vi){const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;vi=new n,si=vi.createGain(),si.gain.value=cs?0:_c,si.connect(vi.destination),ls=vi.createGain(),ls.gain.value=Il,ls.connect(si)}return vi.state==="suspended"&&vi.resume().catch(()=>{}),vi}function af(n,e,t,i,r){const s=n.gain;s.setValueAtTime(1e-4,e),s.linearRampToValueAtTime(t,e+i),s.exponentialRampToValueAtTime(1e-4,e+i+r)}function bt({freq:n=440,freqEnd:e=null,type:t="square",peak:i=.2,attack:r=.005,decay:s=.15,delay:o=0,dest:a=null}){const c=Ir();if(!c)return;const l=c.currentTime+o,f=c.createOscillator(),u=c.createGain();f.type=t,f.frequency.setValueAtTime(n,l),e!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+r+s),af(u,l,i,r,s),f.connect(u).connect(a||si),f.start(l),f.stop(l+r+s+.05)}function ln({peak:n=.25,attack:e=.002,decay:t=.12,delay:i=0,filterFreq:r=1800,type:s="lowpass",q:o=.8,dest:a=null}){const c=Ir();if(!c)return;const l=c.currentTime+i,f=e+t+.05,u=c.createBuffer(1,Math.ceil(c.sampleRate*f),c.sampleRate),d=u.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1;const p=c.createBufferSource();p.buffer=u;const g=c.createBiquadFilter();g.type=s,g.frequency.value=r,g.Q.value=o;const v=c.createGain();af(v,l,n,e,t),p.connect(g).connect(v).connect(a||si),p.start(l)}function xc(){si&&(si.gain.value=cs||of?0:_c)}function lf(n){of=!!n,xc()}function xv(n){_c=Math.max(0,Math.min(1,Number(n)||0)),xc()}function vv(n){Il=Math.max(0,Math.min(1,Number(n)||0)),ls&&(ls.gain.value=Il)}function yv(){return cs=!cs,xc(),cs}function Mv(){Ir()}function cf(n="pistol"){switch(n){case"ak27":ln({peak:.3,decay:.09,filterFreq:2200}),bt({freq:160,freqEnd:70,type:"sawtooth",peak:.22,decay:.09});break;case"shotgun":ln({peak:.4,decay:.22,filterFreq:1200}),bt({freq:110,freqEnd:45,type:"sawtooth",peak:.3,decay:.2});break;case"sniper":ln({peak:.42,decay:.3,filterFreq:3200,type:"highpass"}),bt({freq:220,freqEnd:50,type:"sawtooth",peak:.3,decay:.28});break;case"mg":ln({peak:.26,decay:.06,filterFreq:2600}),bt({freq:180,freqEnd:80,type:"square",peak:.18,decay:.06});break;case"revolver":ln({peak:.34,decay:.16,filterFreq:1800}),bt({freq:140,freqEnd:60,type:"sawtooth",peak:.24,decay:.15});break;default:ln({peak:.28,decay:.1,filterFreq:2400}),bt({freq:190,freqEnd:80,type:"square",peak:.2,decay:.09})}}function Sv(){uf("mag"),bt({freq:320,type:"square",peak:.12,decay:.06,delay:.12}),Ev()}function uf(n="mag"){n==="bolt"?(ln({peak:.16,decay:.07,filterFreq:3e3,type:"highpass"}),bt({freq:520,type:"square",peak:.1,decay:.05})):(ln({peak:.14,decay:.06,filterFreq:2400,type:"highpass"}),bt({freq:420,type:"square",peak:.09,decay:.05}))}function Ev(){ln({peak:.2,decay:.08,filterFreq:2800,type:"highpass"}),bt({freq:300,freqEnd:140,type:"square",peak:.14,decay:.08})}function Ul(n=!1){ln({peak:.2,decay:.08,filterFreq:1400}),n&&bt({freq:240,freqEnd:90,type:"sawtooth",peak:.24,decay:.12})}function wv(){bt({freq:220,freqEnd:90,type:"sawtooth",peak:.22,decay:.2}),ln({peak:.14,decay:.15,filterFreq:900})}function bv(){bt({freq:880,type:"square",peak:.1,decay:.06}),bt({freq:1320,type:"square",peak:.08,decay:.08,delay:.05})}function vc(){ln({peak:.5,decay:.5,filterFreq:700}),bt({freq:90,freqEnd:30,type:"sawtooth",peak:.4,decay:.5})}function ys(){bt({freq:1180,type:"sine",peak:.24,decay:.9}),bt({freq:1570,type:"sine",peak:.16,decay:1.1,delay:.02})}function Wo(){bt({freq:660,type:"square",peak:.14,decay:.08}),bt({freq:990,type:"square",peak:.14,decay:.12,delay:.08})}function Nl(){bt({freq:200,type:"sawtooth",peak:.16,decay:.18}),bt({freq:150,type:"sawtooth",peak:.16,decay:.22,delay:.1})}function Tv(){ln({peak:.16,decay:.3,filterFreq:800})}function Av(n=!1){bt({freq:n?1050:740,type:"square",peak:.12,decay:n?.2:.09})}function Rv(){ln({peak:.3,attack:.01,decay:.5,filterFreq:1e3})}function Cv(){bt({freq:60,type:"sine",peak:.3,decay:.18}),bt({freq:55,type:"sine",peak:.26,decay:.16,delay:.24})}function df(){bt({freq:520,type:"square",peak:.14,decay:.1}),bt({freq:780,type:"square",peak:.14,decay:.16,delay:.1})}function Pv(){const n=Ir();if(!n||Mr)return;const e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let o=0;o<t.length;o++)t[o]=Math.random()*2-1;const i=n.createBufferSource();i.buffer=e,i.loop=!0;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=600;const s=n.createGain();s.gain.value=.12,i.connect(r).connect(s).connect(si),i.start(),Mr={src:i,g:s}}function Lv(){if(Mr){try{Mr.g.gain.setTargetAtTime(1e-4,Ir().currentTime,.2),Mr.src.stop(Ir().currentTime+.6)}catch{}Mr=null}}const Dv=1/40;function Sr(n,e={}){return new Ie({color:n,roughness:e.rough??.6,metalness:e.metal??.1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1})}function Qu(n,e=1){const t=new ht,i=Sr(n.skin,{rough:.55}),r=new ce(new yn(.055,12,10),i);r.scale.set(1,.85,1.05),t.add(r);const s=new ce(new Bo(.018,.045,4,8),i);s.position.set(e*.045,.012,.01),s.rotation.z=e*.9,t.add(s);for(let l=0;l<3;l++){const f=new ce(new yn(.014,8,6),i);f.position.set((l-1)*.03,.035,-.035),t.add(f)}const o=new ce(new Kt(.052,.052,.05,12),Sr(12729147,{rough:.7}));o.position.y=-.06,t.add(o);const a=new ce(new Kt(.053,.053,.012,12),Sr(15921906,{rough:.7}));a.position.y=-.05,t.add(a);const c=new ce(new Kt(.053,.053,.012,12),Sr(3235228,{rough:.7}));return c.position.y=-.072,t.add(c),t.userData.skin=i,t}function ed(n){const e=new ce(new Bo(.052,1,4,10),Sr(n.sleeve,{rough:.75}));e.geometry.translate(0,.5,0);const t=new ce(new Kt(.058,.058,.05,12),Sr(15921906,{rough:.8}));return t.position.y=1,e.add(t),e}function Iv(n,e=null,t={}){const i={skin:"#"+(e?.skinColor!=null?e.skinColor.toString(16).padStart(6,"0"):"e7b899"),sleeve:"#"+(e?.shirtColor!=null?e.shirtColor.toString(16).padStart(6,"0"):"315d9c")},r=new ht;r.name="fpRig",n.add(r);const s=new T(.26,-.34,.08),o=new T(-.26,-.34,.08),a=Qu(i,1),c=Qu(i,-1);r.add(a),r.add(c);const l=ed(i),f=ed(i);r.add(l),r.add(f);const u=new ht;u.name="weaponRig",r.add(u);const d={moving:0,sprinting:!1,crouch:!1,airborne:!1,aiming:!1,aimBlend:0,dying:!1,slotKind:"melee",oneHanded:!1,weapon:null,parts:{},swayX:0,swayY:0,bobT:0,recoil:0,spinSpeed:0,airBlend:0,landK:0,action:null,actionStart:0,actionDur:0,leftForceVisible:!1,slideTilt:0},p={pos:new T(.26,-.3,-.6),rot:new cn(.03,.16,-.02)},g={pos:new T(0,-.125,-.5),rot:new cn(0,0,0)},v={pos:new T(.24,-.28,-.5),rot:new cn(.15,-.25,.1)},m={pos:new T(.18,-.26,-.42),rot:new cn(.1,.15,0)};let h=v,S=g;function b(){d.weapon&&(u.remove(d.weapon),d.weapon.traverse(U=>{U.geometry&&U.geometry.dispose()}),d.weapon=null,d.parts={})}function M(U){const G={};if(U.traverse(O=>{O.name==="slide"&&(G.slide=O),O.name==="mag"&&(G.mag=O),O.name==="cyl"&&(G.cyl=O),O.name==="barrels"&&(G.barrels=O),O.name==="bolt"&&(G.bolt=O),O.name==="pump"&&(G.pump=O),O.name==="rightGrip"&&(G.rightGrip=O),O.name==="leftGrip"&&(G.leftGrip=O),O.name==="grip"&&(G.rightGrip=O),O.name==="muzzle"&&(G.muzzle=O)}),!G.rightGrip){const O=new Pt;U.add(O),G.rightGrip=O}return G}function C(U,G="gun",{oneHanded:O=!1}={}){b(),d.slotKind=G,d.oneHanded=!!O,U&&(d.weapon=U,d.parts=M(U),u.add(U)),G==="gun"?(h=p,S=g):G==="item"?(h=m,S=m):(h=v,S=v),d.action=null}function w(U,G){d.action=U,d.actionStart=performance.now(),d.actionDur=Math.max(100,G||500)}const A=new T,P=new T,_=new Ti,x=new Ti,D=new T(0,1,0);function F(U,G,O,ie,pe,be){U.position.copy(ie),pe&&U.quaternion.copy(pe),A.copy(O).sub(ie);const Xe=Math.max(.12,A.length());G.position.copy(ie),_.setFromUnitVectors(D,A.normalize()),G.quaternion.copy(_),G.scale.set(1,Xe,1),G.visible=!0,U.visible=!0,G.userData.side=be}function k(U,G=performance.now()){const O=Math.min(U,.1);n.updateMatrixWorld(),d.aimBlend+=((d.aiming&&d.slotKind==="gun"?1:0)-d.aimBlend)*Math.min(1,O*12),d.recoil=Math.max(0,d.recoil-O*6),d.spinSpeed=Math.max(0,d.spinSpeed-O*30),d.swayX*=Math.max(0,1-O*6),d.swayY*=Math.max(0,1-O*6),d.airBlend+=((d.airborne?1:0)-d.airBlend)*Math.min(1,O*9),d.landK=Math.max(0,d.landK-O*4);const ie=d.moving*(d.sprinting?.03:.016)*(1-d.aimBlend*.7);d.bobT+=O*(d.sprinting?13:9)*Math.max(.3,d.moving);const pe=Math.cos(d.bobT)*ie,be=Math.abs(Math.sin(d.bobT))*ie*.8,Xe=Math.sin(G*.0016)*.0035*(1-d.aimBlend*.5);u.position.lerpVectors(h.pos,S.pos,d.aimBlend),u.rotation.set(Ct.lerp(h.rot.x,S.rot.x,d.aimBlend),Ct.lerp(h.rot.y,S.rot.y,d.aimBlend),Ct.lerp(h.rot.z,S.rot.z,d.aimBlend)),u.position.x+=pe-d.swayX*.02,u.position.y+=be+Xe-d.swayY*.02-(d.crouch?.03:0)-d.slideTilt*.05-d.airBlend*.045-d.landK*.09,u.position.z+=d.recoil*.07,u.rotation.x-=d.recoil*.14-d.airBlend*.1-d.landK*.22,u.rotation.z+=d.slideTilt*.25;let Ze=-1;if(d.action&&(Ze=Math.min(1,(G-d.actionStart)/d.actionDur),Ze>=1&&(d.action=null)),d.action==="reload"&&d.weapon){const $=Ze;u.rotation.z+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.55,u.rotation.x+=Math.sin(Math.min($*4,1)*Math.PI*.5)*.2;const xe=d.parts.mag;if(xe){const Ve=xe.userData.homeY??(xe.userData.homeY=xe.position.y);if($<.35)xe.visible=!0,xe.position.y=Ve-$/.35*.3;else if($<.65){xe.visible=$>.45;const Wt=Math.max(0,($-.45)/.2);xe.position.y=Ve-(1-Wt)*.3}else xe.visible=!0,xe.position.y=Ve}const ye=d.parts.slide||d.parts.bolt;if(ye&&$>.72){const Ve=($-.72)/.28;ye.userData.homeZ??=ye.position.z,ye.position.z=ye.userData.homeZ+Math.sin(Ve*Math.PI)*.09}if(d.parts.pump&&$>.72){const Ve=($-.72)/.28;d.parts.pump.userData.homeZ??=d.parts.pump.position.z,d.parts.pump.position.z=d.parts.pump.userData.homeZ+Math.sin(Ve*Math.PI)*.12}d.parts.cyl&&(d.parts.cyl.rotation.z+=O*18)}else if(d.action==="melee"&&d.weapon){const $=Ze,xe=$<.3?-($/.3)*.6:$<.6?-.6+($-.3)/.3*1.6:1-($-.6)/.4;u.rotation.x+=xe*.9,u.rotation.z+=xe*.4,u.position.z+=($<.3?$/.3:1-($-.3)/.7)*.12}else if(d.action==="throw"){const $=Ze,xe=$<.35?$/.35*1:1-($-.35)/.65*1.4;u.rotation.x+=xe*.8,u.position.z+=$<.35?$/.35*.18:Math.max(-.3,.18-($-.35)/.3*.55),d.weapon&&$>.5&&(d.weapon.visible=!1)}else if(d.action==="heal"){const $=Ze;u.position.y+=Math.sin($*Math.PI)*.22,u.position.z+=Math.sin($*Math.PI)*.08,u.rotation.z+=Math.sin($*Math.PI)*.35,u.rotation.x+=Math.sin($*Math.PI)*.55}else if(d.action==="draw"){const $=Ze,xe=1-Math.min(1,$*2.2);u.position.y-=xe*.32,u.rotation.x-=xe*.85,u.rotation.z+=Math.sin(Math.min($*1.6,1)*Math.PI)*.38}else if(d.action==="inspect"){const $=Ze;u.rotation.y+=Math.sin($*Math.PI)*1.4,u.rotation.x+=Math.sin($*Math.PI*2)*.3,u.position.z+=Math.sin($*Math.PI)*.1}else if(d.action==="celebrate"){const $=Ze;u.position.y+=Math.sin($*Math.PI)*.3,u.rotation.x-=Math.sin($*Math.PI)*.8}else if(d.action==="dash"){const $=Ze;u.position.x+=Math.sin($*Math.PI)*.12,u.rotation.z+=Math.sin($*Math.PI)*.4}d.weapon&&(d.weapon.visible=d.weapon.visible&&!(d.action==="throw"&&Ze>.5)),d.parts.barrels&&(d.parts.barrels.rotation.z+=O*(8+d.spinSpeed*40)),n.updateMatrixWorld(),u.updateWorldMatrix(!0,!0);let xt=A.set(.18,-.22,-.4),it=x.identity();d.weapon&&d.parts.rightGrip&&(d.parts.rightGrip.getWorldPosition(xt),n.worldToLocal(xt),d.parts.rightGrip.getWorldQuaternion(it),it.premultiply(n.quaternion.clone().invert())),F(a,l,s,xt,it,1);const Z=!d.dying&&(!d.oneHanded||d.action==="reload");let ee=null;if(Z&&d.weapon&&d.parts.leftGrip){ee=new T,d.parts.leftGrip.getWorldPosition(ee),n.worldToLocal(ee);const $=new Ti;d.parts.leftGrip.getWorldQuaternion($),$.premultiply(n.quaternion.clone().invert()),F(c,f,o,ee,$,-1)}else if(Z&&!d.weapon){const $=new T(-.22,-.3+Math.sin(G*.0016)*.006,-.42);F(c,f,o,$,null,-1)}else c.visible=!1,f.visible=!1;t.onUpdate&&t.onUpdate(O)}function X(){d.recoil=Math.min(1,d.recoil+(d.slotKind==="gun"?.5:.2)),d.spinSpeed=Math.min(1.5,d.spinSpeed+.4);const U=d.parts.slide||d.parts.bolt;U&&(U.userData.homeZ??=U.position.z,U.position.z=U.userData.homeZ+.05,setTimeout(()=>{U&&(U.position.z=U.userData.homeZ??U.position.z)},90)),d.parts.muzzle&&t.onMuzzle&&(d.parts.muzzle.getWorldPosition(P),t.onMuzzle(P.clone())),t.onShell&&d.slotKind==="gun"&&(P.set(.3,-.15,-.3),t.onShell(P.clone()))}function q(U,G){d.swayX=Ct.clamp(d.swayX+U*.02,-1,1),d.swayY=Ct.clamp(d.swayY+G*.02,-1,1)}return{rig:r,setWeapon:C,setPalette(U){if(U&&(U.skinColor!=null&&(a.userData.skin.color.set(U.skinColor),c.userData.skin.color.set(U.skinColor)),U.shirtColor!=null&&(l.material.color.set(U.shirtColor),f.material.color.set(U.shirtColor)),U.skinTexture))try{const G=new um().load(U.skinTexture);G.colorSpace=mn;for(const O of[a,c])O.userData.skin.map=G,O.userData.skin.color.set(16777215),O.userData.skin.needsUpdate=!0}catch(G){console.warn("[rig] skin texture",G)}},setState(U={}){Object.assign(d,{moving:U.moving??d.moving,sprinting:U.sprinting??d.sprinting,crouch:U.crouch??d.crouch,airborne:U.airborne??d.airborne,aiming:U.aiming??d.aiming,dying:U.dying??d.dying}),U.slideTilt!=null&&(d.slideTilt=U.slideTilt)},playShot:X,playDraw:(U=300)=>w("draw",U),playReload:(U=1600)=>w("reload",U),playMelee:(U=450)=>w("melee",U),playThrow:(U=600)=>w("throw",U),playHeal:(U=1400)=>w("heal",U),playInspect:(U=1800)=>w("inspect",U),playCelebrate:(U=1200)=>w("celebrate",U),playDash:(U=300)=>w("dash",U),playLand(U=.6){d.landK=Ct.clamp(d.landK+U,0,1)},addSway:q,isBusy:()=>!!d.action,update:k,FP_STEP:Dv}}const td=1.309,nd=-.436;function Uv({camera:n,playerRoot:e,head:t,canvas:i,hooks:r={}}){n.position.set(0,1.62,-.22),n.rotation.set(0,0,0,"YXZ"),e.add(n),t&&(t.visible=!1);const s={yaw:0,pitch:0};let o=!1;const a=Iv(n,r.palette??null,r);function c(){s.pitch=Ct.clamp(s.pitch,nd,td),n.rotation.set(s.pitch,s.yaw,0,"YXZ")}function l(m){if(!o)return;const h=.0022*(r.sensitivity??1);s.yaw-=m.movementX*h,s.pitch-=m.movementY*h,c(),a.addSway(m.movementX,m.movementY)}function f(){o=document.pointerLockElement===i,r.onLockChange&&r.onLockChange(o)}document.addEventListener("mousemove",l),document.addEventListener("pointerlockchange",f);function u(){if(document.pointerLockElement!==i)try{i.requestPointerLock()}catch{}}function d(){document.pointerLockElement===i&&document.exitPointerLock()}function p(m,h){const S=.006*(r.sensitivity??1);s.yaw-=m*S,s.pitch-=h*S,c()}function g(m,h){a.update(m,h)}function v(m){s.pitch=Ct.clamp(s.pitch+m,nd,td),c()}return{vision:s,rig:a,applyLook:c,recoilKick:v,requestLock:u,exitLock:d,isLocked:()=>o,touchLook:p,update:g,setPalette:m=>a.setPalette(m),dispose(){document.removeEventListener("mousemove",l),document.removeEventListener("pointerlockchange",f)}}}const Nv=650,Fv=2200,Ov=9;function Bv(){return{slideUntil:0,slideReadyAt:0}}function zv(n,e,{grounded:t,sprinting:i}){return!t||e<n.slideReadyAt?!1:(n.slideUntil=e+(i?Nv:380),n.slideReadyAt=e+Fv,!0)}const kv="lucha-libre",Hv="lucha-libre:",De={id:`local-${Math.random().toString(36).slice(2,9)}`,name:"Luchador",guest:!0,outfit:null,skinColor:15186073,shirtColor:3235228,creator:!1},Fl=new Set,To=new Set,Gv=[],Un=new Map;let Fa={},id=!1,Si=null,Ol=null;const Bl=new Set,Oa=new Set;function Nt(){return typeof window<"u"&&window.Legion&&window.Legion.SDK||null}function Vv(){try{return typeof document>"u"?!1:document.querySelector('script[src*="bloxity"], script[src*="legion"]')?!0:Object.prototype.hasOwnProperty.call(window,"Legion")}catch{return!1}}function Ts(n=4e3){const e=Nt();return e||!Vv()?Promise.resolve(e):new Promise(t=>{const i=Date.now(),r=setInterval(()=>{const s=Nt();(s||Date.now()-i>=n)&&(clearInterval(r),t(s))},100)})}function Ci(n){return Hv+n}function gt(n,e){for(const t of e)if(typeof n?.[t]=="function")return n[t].bind(n);return null}function ts(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){const e=n.trim().replace("#","");if(/^[0-9a-f]{6}$/i.test(e))return Number.parseInt(e,16);if(/^[0-9a-f]{3}$/i.test(e))return Number.parseInt(e.split("").map(t=>t+t).join(""),16)}return null}function zl(n){if(!n||typeof n!="object")return null;const e=n.avatar&&typeof n.avatar=="object"?n.avatar:n,t=Number(e.armScale??e.armSize??e.avatarScale??e.scale);return{skinColor:ts(e.skinColor??e.skin??e.skinTone??e.bodyColor),shirtColor:ts(e.shirtColor??e.shirt??e.sleeveColor??e.torsoColor??e.topColor),sleeveColor:ts(e.sleeveColor??e.sleeve),gloveColor:ts(e.gloveColor??e.gloves??e.glove),pantsColor:ts(e.pantsColor??e.pants??e.legColor??e.legsColor),armScale:Number.isFinite(t)&&t>0?Math.min(1.3,Math.max(.8,t)):null}}function rd(n){if(!n||typeof n!="object"||!n.id)return null;const e=zl(n)??{},t={id:n.id,name:n.name??n.displayName??n.username??"Luchador",outfit:n.outfit??n.outfitKey??null,skinColor:e.skinColor,shirtColor:e.shirtColor};return e.sleeveColor!=null&&(t.sleeveColor=e.sleeveColor),e.gloveColor!=null&&(t.gloveColor=e.gloveColor),e.pantsColor!=null&&(t.pantsColor=e.pantsColor),e.armScale!=null&&(t.armScale=e.armScale),Un.set(n.id,{...Un.get(n.id)||{},...t}),t}function rs(n){try{n?.game?.setRoomPlayers?.(Array.from(Un.values()))}catch{}}function so(n){for(const e of Fl)try{e(n)}catch(t){console.warn("[Boxity] onPlayerJoin listener",t)}}function Wv(){try{const n=new URLSearchParams(window.location.search),e=n.get("gameSlug")??n.get("game")??n.get("slug")??n.get("gameId");if(e)return e;const t=window.location.pathname.match(/games\/([\w-]+)/);if(t)return t[1]}catch{}return kv}async function ff(){const n=await Ts();if(n){if(!id)try{const l=Wv();window.Legion.SDK.init({gameSlug:l,gameId:l}),id=!0}catch{}try{const l=window.Legion.SDK.environment();Si=l&&typeof l=="object"?{...l}:n.environment??n.env??null;const f=n.portal??{},u=typeof f.isInIframe=="function"?f.isInIframe():typeof window<"u"&&window.self!==window.top,d=typeof f.isEmbeddedInLegion=="function"?f.isEmbeddedInLegion():!!u;Si={...Si??{},inIframe:!!u,embeddedInLegion:!!d}}catch{Si=n.env??null}try{window.Legion.SDK.onEnvironmentChanged?.(l=>{Si={...Si??{},...l&&typeof l=="object"?l:{}}})}catch{}try{await n.game?.loadingStart?.()}catch{}let e=null;const t=n.auth??n;for(const l of["getUser","getCurrentUser","user","me"])try{if(typeof t?.[l]=="function"){if(e=await t[l](),e)break}else if(t?.[l]&&typeof t[l]=="object"){e=t[l];break}}catch{}if(!e)for(const l of["getGuest","getGuestUser","guest"])try{if(typeof t?.[l]=="function"&&(e=await t[l](),e))break}catch{}try{window.Legion.SDK.auth.onUserChanged(l=>{if(l&&typeof l=="object")De.id=l.id??l._id??De.id,De.name=l.displayName??l.username??l.name??De.name,De.guest=!1;else{try{const f=window.Legion.SDK.auth.getGuest();f&&(De.name=f.name??f.displayName??f.username??De.name)}catch{}De.guest=!0}})}catch{}e&&typeof e=="object"&&(De.id=e.id??e.playerId??De.id,De.name=e.name??e.displayName??e.username??De.name,De.guest=!!(e.guest??e.isGuest??!1),De.creator=!!(e.isCreator??e.creator??e.role==="creator"));try{const l=await n.avatar?.getOutfitKey?.();l&&(De.outfit=l,await n.character?.dress?.(l))}catch{}let i=null;try{i=await n.avatar?.getOutfit?.()}catch{}const r={...zl(e),...zl(i)};for(const l of["skinColor","shirtColor","sleeveColor","gloveColor","pantsColor","armScale"])r[l]!==null&&r[l]!==void 0&&(De[l]=r[l]);try{const l=gt(n.api,["loadData","getData","load","get"]),f=l?await l("profile"):null;f&&typeof f=="object"&&localStorage.getItem(Ci("profile"))===null&&localStorage.setItem(Ci("profile"),JSON.stringify(f))}catch{}try{n.chat?.onMessage?.(l=>{Gv.push({...typeof l=="object"?l:{text:String(l)},at:Date.now()})}),n.chat?.attachBubble?.(De.id)}catch{}try{De.env=Si}catch{}Un.set(De.id,{id:De.id,name:De.name,outfit:De.outfit,skinColor:De.skinColor,shirtColor:De.shirtColor}),rs(n);const s=n.game??n,o=gt(s,["onPlayerJoin","onPlayerJoined"]),a=gt(s,["onPlayerLeave","onPlayerLeft"]),c=gt(s,["onPlayersChanged","onRoomPlayers","onRoomUpdate"]);if(o)try{o(l=>{rd(l)&&so(l),rs(n)})}catch{}if(a)try{a(l=>{const f=typeof l=="object"?l?.id:l;if(f&&Un.delete(f))for(const u of To)u(l);rs(n)})}catch{}if(c)try{c(l=>{if(!Array.isArray(l))return;const f=new Set([De.id]);for(const u of l){const d=!Un.has(u?.id);rd(u)&&d&&u.id!==De.id&&so(u),f.add(u.id)}for(const u of[...Un.keys()])if(!f.has(u)&&Un.delete(u))for(const d of To)d({id:u});rs(n)})}catch{}try{await n.game?.loadingEnd?.()}catch{}return so(),De}return so(),De}function kl(){return De}function hf(n){return Fl.add(n),()=>Fl.delete(n)}function pf(n){return To.add(n),()=>To.delete(n)}function mf(n){if(n&&typeof n=="object"&&n.id){const e=Un.get(n.id)||{};Un.set(n.id,{...e,...n,outfit:e.outfit??De.outfit,skinColor:e.skinColor??De.skinColor,shirtColor:e.shirtColor??De.shirtColor})}return Fa={...Fa,...n},rs(Nt()),Fa}function Xv(){return Array.from(Un.values())}function gf(n,e){localStorage.setItem(Ci(n),JSON.stringify(e));const t=gt(Nt()?.api,["saveData","setData","save","put"]);if(t)try{Promise.resolve(t(n,e)).catch(()=>{})}catch{}}function _f(n,e=null){const t=localStorage.getItem(Ci(n));return t===null?e:JSON.parse(t)}function qv(){return De.creator||!1}function yc(n=0){try{window.Legion.SDK.leaderboard.submit("kills",n)}catch{}const e=gt(Nt()?.api,["submitScore","sendScore","reportScore"]);if(e)try{Promise.resolve(e("kills",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ci("leaderboard"))||"[]");t.push({id:De.id,name:De.name,kills:n,at:Date.now()}),t.sort((i,r)=>r.kills-i.kills),localStorage.setItem(Ci("leaderboard"),JSON.stringify(t.slice(0,50)))}catch{}return n}function xf(n={}){const e=gt(Nt()?.api,["reportDeath","reportEvent"]);if(e)try{Promise.resolve(e("death",n)).catch(()=>{})}catch{}try{const t=JSON.parse(localStorage.getItem(Ci("deaths"))||"[]");t.push({at:Date.now(),id:De.id,...n}),localStorage.setItem(Ci("deaths"),JSON.stringify(t.slice(-50)))}catch{}return!0}function Ms(){try{window.Legion.SDK.game.gameplayStart()}catch{}try{Nt()?.game?.gameplayStart?.()}catch{}}function Pi(){try{window.Legion.SDK.game.gameplayStop()}catch{}try{Nt()?.game?.gameplayStop?.()}catch{}}function Yv(){return Si}function Mc(){try{return window.Legion.SDK.portal.showMenu(!0),us(!0),!0}catch{}const n=Nt(),e=gt(n?.game,["openMenu"])??gt(n?.ui,["openMenu"])??gt(n,["openMenu"]);if(e)try{return e(),us(!0),!0}catch{}const t=gt(n?.portal,["showMenu"]);if(t)try{return t(!0),us(!0),!0}catch{}return!1}function vf(){try{return window.Legion.SDK.portal.reportEscape(),!0}catch{}const n=Nt(),e=gt(n?.portal,["reportEscape","escape","onEscape"])??gt(n,["reportEscape"]);if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}return!0}function Kv(n=!0){try{return window.Legion.SDK.portal.showMenu(!!n),us(!!n),!0}catch{}const e=Nt(),t=gt(e?.portal,["showMenu"])??gt(e?.ui,["showMenu"]);if(t)try{return t(!!n),us(!!n),!0}catch{}return Mc()}function yf(){return De.outfit??null}function Ur(){return{skinColor:De.skinColor??null,shirtColor:De.shirtColor??null,sleeveColor:De.sleeveColor??null,gloveColor:De.gloveColor??null,pantsColor:De.pantsColor??null,armScale:De.armScale??null,outfit:De.outfit??null}}function us(n){try{Ol?.({open:n})}catch{}}function Mf(n){Ol=n;const e=Nt(),t=e?.ui??e,i=gt(t,["onMenuToggle","onMenuChange","onMenu"]);if(i)try{i(s=>n?.(typeof s=="object"?s:{open:!!s}))}catch{}const r=gt(t,["onMenuClose"]);if(r)try{r(()=>n?.({open:!1}))}catch{}return()=>{Ol=null}}function Sf(n){Bl.add(n);const e=Nt(),t=e?.character??e?.ui??e,i=gt(t,["onReset","onCharacterReset","onResetCharacter"]);if(i)try{i(()=>jv())}catch{}return()=>Bl.delete(n)}function jv(){for(const n of[...Bl])try{n()}catch{}}function Ef(n){Oa.add(n);const e=Nt(),t=e?.emotes??e?.character??e,i=gt(t,["onEmote","onEmoteTriggered","onEmoteSelect"]);if(i)try{i(r=>{for(const s of[...Oa])try{s(r)}catch{}})}catch{}return()=>Oa.delete(n)}function Zv(n){const e=gt(Nt()?.character,["dress"]);if(e&&n)try{Promise.resolve(e(n)).catch(()=>{})}catch{}return n??De.outfit}async function Sc(n=null){const e=Nt(),t=gt(e?.character,["create","createCharacter","spawn","instantiate"]);if(!t)return null;const i=n??De.outfit;let r=null;try{r=await t(i?{outfit:i,outfitKey:i}:{})}catch{try{r=await t()}catch{return null}}if(r==null)return null;if(i){const s=gt(r,["dress"]);if(s)try{await s(i)}catch{}try{await Promise.resolve(e?.character?.dress?.(i))}catch{}}return r}function Hl(){const n=Nt()?.settings;if(!n)return{};if(typeof n.get=="function")try{return n.get()??{}}catch{return{}}return typeof n=="object"?n:{}}function wf(n){const e=Nt(),t=e?.settings??e,i=gt(t,["onChange","onUpdate","onSettingsChange","subscribe"]);if(i)try{i(r=>n?.(r??Hl()))}catch{}try{n?.(Hl())}catch{}return()=>{}}function Ec(n={}){const e=Nt(),t=e?.stats;for(const[s,o]of Object.entries(n)){if(o==null)continue;const a=t?gt(t,["report","send","increment","set","record","track"]):null;if(a)try{Promise.resolve(a(s,o)).catch(()=>{})}catch{}}const i=e?.leaderboard,r=i?gt(i,["submitScore","submit","report","setScore","update","post"]):null;if(r)try{Promise.resolve(r(n)).catch(()=>{})}catch{}return n}function wc(){try{return window.Legion.SDK.game.gameplayEnd(),!0}catch{}const n=Nt(),e=gt(n?.game,["gameplayEnd","endGame"]);if(e)try{return Promise.resolve(e()).catch(()=>{}),!0}catch{}try{n?.game?.gameplayStop?.()}catch{}return!1}async function bf(){const n=Nt(),e=n?.ads??n,t=gt(e,["showInterstitial","showInterstitialAd","interstitial"]);if(!t)return!1;try{return await Promise.resolve(t()),!0}catch{return!1}}function Tf(){try{if(window.Legion.SDK.ads.isAvailable&&!window.Legion.SDK.ads.isAvailable())return Promise.resolve(!1)}catch{}const n=Nt(),e=n?.ads??n,t=gt(e,["showRewarded","showRewardedAd","rewarded"])??(typeof window.Legion?.SDK?.ads?.showRewarded=="function"?window.Legion.SDK.ads.showRewarded.bind(window.Legion.SDK.ads):null);return t?new Promise(i=>{let r=!1;const s=o=>{r||(r=!0,i(!!o))};try{Promise.resolve(t(()=>s(!0))).then(o=>{o&&typeof o=="object"?s(o.status!=null?o.status==="completed":!!(o.reward??o.rewarded??o.success??!0)):o===!0&&s(!0)}).catch(()=>s(!1)),setTimeout(()=>s(!1),12e4)}catch{s(!1)}}):Promise.resolve(!1)}const oo=new Set;function Af(n){typeof n=="function"&&oo.add(n);try{window.Legion.SDK.player.onRespawnRequest(()=>{for(const r of[...oo])try{r()}catch{}})}catch{}const e=Nt(),t=e?.player??e?.game??e,i=gt(t,["onRespawnRequest","onRespawn","onPlayerRespawn"]);if(i)try{i(()=>{for(const r of[...oo])try{r()}catch{}})}catch{}return()=>oo.delete(n)}const Ao=new Set;let sd=!1;function Ba(n){if(n)for(const e of Ao)try{e(n)}catch{}}async function $v(){if(sd)return;sd=!0;const n=await Ts(),e=n?.game;if(e)for(const t of["onPlayerState","onPlayerUpdate","onStateUpdate","onRemoteState"]){const i=e[t];if(typeof i=="function")try{i.call(e,r=>Ba(r))}catch{}}setInterval(()=>{if(!Ao.size)return;const t=n?.game??n?.api;for(const i of["getPlayerStates","getStates","getRoomState","getPlayersState"]){const r=t?.[i];if(typeof r=="function"){try{Promise.resolve(r.call(t)).then(s=>{if(Array.isArray(s))for(const o of s)Ba(o);else s&&typeof s=="object"&&Ba(s)}).catch(()=>{})}catch{}break}}},500)}function Rf(n){return typeof n=="function"&&Ao.add(n),$v(),()=>Ao.delete(n)}const Jv=["master_volume","music_volume","graphics_quality","camera_sensitivity"];async function Cf(n){const e=await Ts(6e3);if(!e||!e.settings)return()=>{};for(const t of Jv)try{window.Legion.SDK.settings.listen(t,i=>{try{n({[t]:i})}catch{}})}catch{}try{window.Legion.SDK.settings.triggerAll?.()}catch{}return()=>{}}function Pf(n={}){const e=typeof n.onStart=="function"?n.onStart:null,t=typeof n.onEnd=="function"?n.onEnd:null;try{window.Legion.SDK.ads.onBreakStart(()=>{try{e?.()}catch{}})}catch{}try{window.Legion.SDK.ads.onBreakEnd(()=>{try{t?.()}catch{}})}catch{}return()=>{}}function Lf(n){try{return window.Legion.SDK.ads.declareScreens(n),!0}catch{}return!1}function As(n){try{return n==="menu"?(window.Legion.SDK.ads.screen("menu"),!0):n==="results"?(window.Legion.SDK.ads.screen("results"),!0):n==="panel"?(window.Legion.SDK.ads.screen("panel"),!0):n==="gameplay"?(window.Legion.SDK.ads.screen("gameplay"),!0):(window.Legion.SDK.ads.screen(n),!0)}catch{}return!1}function Xo(){try{return window.Legion.SDK.ads.hideScreen(),!0}catch{}return!1}function Df(){try{return window.Legion.SDK.ads.isAvailable?!!window.Legion.SDK.ads.isAvailable():!0}catch{}return!0}function If(n){try{const e=window.Legion.SDK.registerFeature??window.Legion.SDK.features?.registerFeature??null;typeof e=="function"&&e("emotes")}catch{}try{window.Legion.SDK.player.onEvent(e=>{const t=e?.type??e?.name??e?.event??null;try{n(t,e)}catch{}})}catch{}return()=>{}}async function Uf(){if(!await Ts(6e3))return!1;try{return window.Legion.SDK.leaderboard.define([{id:"kills",label:"Bajas",order:"desc",mode:"best",format:"number",reset:"weekly"}]),!0}catch{}return!1}function Nf(n){if(typeof n!="function")return()=>{};try{window.Legion.SDK.avatar.onAvatarChanged(e=>{try{n(e??null)}catch{}})}catch{}return()=>{}}function Qv(n,e){try{return window.Legion.SDK.avatar.characterAccessoryMatrix(n,e)??null}catch{}return null}typeof window<"u"&&(window.Boxity={init:ff,getPlayer:kl,onPlayerJoin:hf,onPlayerLeave:pf,sendPlayerState:mf,getRoomPlayers:Xv,saveData:gf,loadData:_f,isCreator:qv,submitScore:yc,reportDeath:xf,gameplayStart:Ms,gameplayStop:Pi,gameplayEnd:wc,showInterstitialAd:bf,showRewardedAd:Tf,onRespawnRequest:Af,getPlatformEnv:Yv,openMenu:Mc,onMenu:Mf,onReset:Sf,onEmote:Ef,dressOutfit:Zv,createCharacter:Sc,getSettings:Hl,onSettings:wf,reportStats:Ec,onPlayerState:Rf,listenPortalSettings:Cf,onAdBreak:Pf,declareAdScreens:Lf,showAdScreen:As,hideAdScreen:Xo,isRewardedAvailable:Df,onPlayerEvent:If,defineLeaderboard:Uf,onAvatarChanged:Nf,getAccessoryMatrix:Qv,reportEscape:vf,showMenu:Kv,getOutfit:yf,getAppearance:Ur,getAvatarSpec:Gl});async function Gl(){let n=null;try{n=await Ts(6e3)}catch{}const e=n?.avatar??null;let t=null;try{const c=await window.Legion.SDK.avatar.getEquipped();c&&typeof c=="object"&&(t=c)}catch{}!t&&De.outfit&&(t={outfitKey:De.outfit});let i=null;try{const c=e&&typeof e.getProportions=="function"?await e.getProportions():null;c&&typeof c=="object"&&(i={height:Number(c.height)>0?Number(c.height):1.8,shoulderWidth:Number(c.shoulderWidth)>0?Number(c.shoulderWidth):.5,armLength:Number(c.armLength)>0?Number(c.armLength):.75})}catch{}if(!i){const c=Number(De.armScale)>0?Number(De.armScale):1;i={height:1.8,shoulderWidth:.5*c,armLength:.75*c}}let r=[];try{r=e&&typeof e.getAccessorySlots=="function"?await e.getAccessorySlots()??[]:[]}catch{}let s=[];if(t&&e&&typeof e.getAccessoryUrls=="function")for(const c of r){const l=t?.[c?.field];if(!(!l||l==="-1"||l==="undefined"))try{const f=await e.getAccessoryUrls(c.field,l);f&&s.push({...c,id:l,urls:f})}catch{}}let o=null;try{o=(t?await window.Legion.SDK.avatar.getSkinTextureUrlFor(t):await window.Legion.SDK.avatar.getSkinTextureUrl())??null}catch{}let a=null;try{a=t&&typeof window.Legion.SDK.avatar.getCharacterFor=="function"?await window.Legion.SDK.avatar.getCharacterFor(t)??null:null}catch{}return{equipped:t,proportions:i,skinTextureUrl:o,accessorySlots:r,accessoryUrls:s,character:a,colors:Ur()}}const ey=240,rt=65,Ro=new T(-38,rt,0),$e=new T(2e3,0,0),ty=new T($e.x,48,$e.z),Ff=new T($e.x,52,-40),Of=new T($e.x-60,52,0),Bf=new T($e.x+60,52,0),Vl=1.62,zf=1.05,Ss=22,K={};for(const n of["hud","room-count","room-status","health","damage","money","kills","medkits","bombs","ability","ammo","mute","zone","weapon-label","round-clock","team-score","shop-modal","shop-title","shop-tabs","shop-items","shop-close","shop-ad","quick-bar","mode-panel","mode-ffa","mode-teams","simulate-16","deploy-countdown","hotbar","touch-controls","move-pad","joy-knob","minimap","damage-vignette","damage-indicator","crosshair","toast","podium","podium-list","podium-next"]){const e=document.getElementById(n);K[n]=e,K[n.replace(/-([a-z])/g,(t,i)=>i.toUpperCase())]=e}const Co=document.getElementById("world"),ao=K.toast;let od=0;function dt(n,e=2200){ao&&(ao.textContent=n,ao.classList.add("show"),clearTimeout(od),od=setTimeout(()=>ao.classList.remove("show"),e))}const ji=new Jx({canvas:Co,antialias:!0});ji.setSize(window.innerWidth,window.innerHeight);ji.setPixelRatio(Math.min(window.devicePixelRatio,2));const ue=new $p;ue.background=new nt(9357807);ue.fog=new ac(9357807,90,260);const Yt=new gn(75,window.innerWidth/window.innerHeight,.08,400);Yt.rotation.order="YXZ";window.addEventListener("resize",()=>{Yt.aspect=window.innerWidth/window.innerHeight,Yt.updateProjectionMatrix(),ji.setSize(window.innerWidth,window.innerHeight)});ue.add(new dm(13625599,5331050,1.05));const kf=new pm(16774102,1.15);kf.position.set(40,90,30);ue.add(kf);const Ht=[];function Dn(n,e){Ht.push({min:n.clone(),max:e.clone()})}function bc(n){n.updateMatrixWorld(!0);const e=new zn().setFromObject(n);Ht.push({min:e.min.clone(),max:e.max.clone()})}function yt(n,e,t,i,r,s){Ht.push({min:new T(i-n/2,r-e/2,s-t/2),max:new T(i+n/2,r+e/2,s+t/2)})}function ds(){const n=[];return{add(e,t,i,r,s,o,a=0,c=0){const l=new Je(e,t,i);c&&l.rotateZ(c),a&&l.rotateY(a),l.translate(r,s,o),n.push(l)},addCyl(e,t,i,r,s,o,a=10){const c=new Kt(e,t,i,a);c.translate(r,s,o),n.push(c)},count(){return n.length},flush(e,{metalness:t=.1,emissive:i=0,emissiveIntensity:r=1,rough:s=.85}={}){if(!n.length)return null;const o=Qt(n,!1);n.length=0;const a=new ce(o,new Ie({color:e,roughness:s,metalness:t,emissive:i,emissiveIntensity:r}));return ue.add(a),a}}}function st(n,e,t,i,r,s,o,{collide:a=!0,rotY:c=0}={}){const l=new ce(new Je(n,e,t),new Ie({color:i,roughness:.85}));return l.position.set(r,s,o),l.rotation.y=c,ue.add(l),a&&bc(l),l}function Hf(n,e,t,i,r){const s=new ht,o=[],a=[],c=[],l=(w,A,P,_,x,D,F,k=0)=>{const X=new Je(A,P,_);k&&X.rotateY(k),X.translate(x,D,F),w.push(X)},f=(w,A,P,_,x,D,F,k=10)=>{const X=new Kt(A,P,_,k);X.translate(x,D,F),w.push(X)};l(o,5,2.2,7,0,2.1,0),l(o,4.6,1.2,6.4,0,.9,0),l(o,3.6,1.5,1.7,0,1.95,-4.05),l(o,4.9,.28,7.1,0,3.32,0),l(o,.7,.7,5,0,2.4,5.4),l(o,.22,1.9,1,0,3.45,7.4),l(o,3.2,.14,.55,0,2.95,6.9),l(o,.5,.4,1.2,0,.75,3.6);for(const w of[-1,1])l(a,.1,1.4,.1,w*2.48,1.6,-1.2),l(a,.1,1.4,.1,w*2.48,1.6,1.6),l(a,.1,.1,2.9,w*2.48,2.25,.2),l(a,.1,.1,2.9,w*2.48,.95,.2),l(a,.7,.08,.5,w*2.2,.06,-1.9);const u=new Ie({color:10475759,roughness:.1,metalness:.6,transparent:!0,opacity:.5}),d=new ce(new Je(4.1,1.5,.12),u);d.position.set(0,2.35,-3.15),d.rotation.x=-.28,s.add(d);for(const w of[-1,1]){const A=new ce(new Je(.08,1.1,2.7),u);A.position.set(w*2.5,1.62,.2),s.add(A)}const p=new ce(new Je(3.4,.08,1.4),u);p.position.set(0,3.28,-2.3),s.add(p);for(const[w,A]of[[-.95,-1.7],[.95,-1.7],[-.95,.9],[.95,.9]])l(a,.85,.14,.85,w,1.05,A),l(a,.85,.75,.14,w,1.5,A+.38);l(a,3.4,.1,3.4,0,.55,-.4);for(const w of[-1,1])l(a,.22,.22,5.6,w*1.7,.1,.2),l(a,.14,.85,.14,w*1.7,.6,-1.6),l(a,.14,.85,.14,w*1.7,.6,1.8);f(a,.16,.2,.7,0,3.65,0,8),f(a,.42,.42,.22,0,3.98,0,12);const g=[];for(let w=0;w<4;w++){const A=new Je(9.4,.09,.46);A.rotateY(w/4*Math.PI*2),g.push(A)}const v=new ce(Qt(g,!1),new Ie({color:2369324,roughness:.6}));v.position.y=4.12,s.add(v);const m=[];for(let w=0;w<3;w++){const A=new Je(.07,2.3,.26);A.rotateX(w/3*Math.PI),m.push(A)}const h=new ce(Qt(m,!1),new Ie({color:2369324,roughness:.6}));h.position.set(.52,3.45,7.4),s.add(h),l(c,.05,1.1,.05,.8,4.3,2.2),f(c,.16,.2,.24,0,.45,-4.3,10);for(const w of[-1,1])f(a,.14,.14,1,w*1.6,.95,3.4,8);const S=new ce(Qt(o,!1),new Ie({color:r,roughness:.5,metalness:.4})),b=new ce(Qt(a,!1),new Ie({color:2896184,roughness:.65,metalness:.3})),M=new ce(Qt(c,!1),new Ie({color:14209988,roughness:.7}));s.add(S,b,M);const C=new ce(new yn(.16,10,8),new Ie({color:16773824,emissive:16769162,emissiveIntensity:1.6}));return C.position.set(0,.62,-4.45),s.add(C),s.position.set(e,t,i),s.traverse(w=>{w.frustumCulled=!1}),n.add(s),{body:s,rotor:v,tailRotor:h}}const Tc=[],Zi={};function Ac(n,e,t){const i=Hf(ue,e.x,e.y,e.z,t);i.key=n,i.floor={min:new T(e.x-2.5,e.y-1,e.z-3.3),max:new T(e.x+2.5,e.y+.2,e.z+3.3)},Ht.push(i.floor),i.walls=[];const r=[[5.2,.9,.3,e.x,e.y+.65,e.z-3.25],[5.2,.9,.3,e.x,e.y+.65,e.z+3.25],[.3,.9,6.8,e.x-2.45,e.y+.65,e.z],[.3,.9,6.8,e.x+2.45,e.y+.65,e.z]];for(const[s,o,a,c,l,f]of r){const u={min:new T(c-s/2,l-o/2,f-a/2),max:new T(c+s/2,l+o/2,f+a/2)};Ht.push(u),i.walls.push(u)}Zi[n]=i,Tc.push(i)}Ac("ffa",Ff,11747375);Ac("blue",Of,3104179);Ac("red",Bf,11747375);function ny(){for(const n of Object.keys(Zi)){const e=Zi[n],t=on==="teams"?n!=="ffa":n==="ffa";e.body.visible=t;const i=[e.floor,...e.walls??[]];for(const r of i){const s=Ht.indexOf(r);t&&s<0?Ht.push(r):!t&&s>=0&&Ht.splice(s,1)}}}const Wl=[{x:-.95,y:1.35,z:-1.7,pilot:!0},{x:.95,y:1.35,z:-1.7},{x:-.95,y:1.35,z:.9},{x:.95,y:1.35,z:.9}],fi=[],ad=400,qo=[];function Es(n){const e=n.heliCol;if(!e)return;if(!n.alive){e.min.set(0,-9999,0),e.max.set(0,-9999,0);return}const t=n.body.position,i=8.4,r=3.2,s=Math.abs(Math.sin(n.yaw)),o=Math.abs(Math.cos(n.yaw)),a=s*i+o*r,c=o*i+s*r;e.min.set(t.x-a,t.y-.2,t.z-c),e.max.set(t.x+a,t.y+4.4,t.z+c)}function iy(){const n=document.createElement("canvas");n.width=256,n.height=40;const e=new qd(n),t=new Wd(new lc({map:e,transparent:!0,depthTest:!1}));return t.scale.set(5,.78,1),t.renderOrder=5,{spr:t,cnv:n,tex:e}}function Rc(n,e,t){const i=n.cnv.getContext("2d");i.clearRect(0,0,256,40),i.fillStyle="#0b0f14d0",i.beginPath(),i.roundRect(2,2,252,36,9),i.fill(),i.strokeStyle="#ffffff70",i.lineWidth=3,i.stroke();const r=Math.max(0,Math.min(1,e))*236;i.fillStyle=t,i.beginPath(),i.roundRect(10,8,r,24,6),i.fill(),n.tex.needsUpdate=!0}function Gf(n,e,t,i,r){const s=$e.x+n,o=$e.z+e,a=new ht,c=[],l=[],f=[],u=(M,C,w,A,P,_,x)=>{const D=new Je(C,w,A);D.translate(P,_,x),M.push(D)},d=(M,C,w,A,P,_,x=8)=>{const D=new Kt(C,C,w,x);D.translate(A,P,_),M.push(D)};u(c,16,.5,16,0,.25,0),u(c,17,.34,.7,0,.17,-8.2),u(c,17,.34,.7,0,.17,8.2),u(c,.7,.34,17,-8.2,.17,0),u(c,.7,.34,17,8.2,.17,0),u(c,13,.1,1.1,0,.55,-6.4),u(l,1.4,.09,10,-2.7,.54,0),u(l,1.4,.09,10,2.7,.54,0),u(l,4,.09,1.4,0,.54,0);for(const[M,C]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]])d(f,.14,1.2,M,.9,C),Dn(new T(s+M-.2,0,o+C-.2),new T(s+M+.2,1.5,o+C+.2));const p=new ce(Qt(c,!1),new Ie({color:3817544,roughness:.9})),g=new ce(Qt(l,!1),new Ie({color:15922422,roughness:.7})),v=new ce(Qt(f,!1),new Ie({color:2237995,roughness:.6,metalness:.3}));a.add(p,g,v);const m=new Ie({color:r,emissive:r,emissiveIntensity:1.4}),h=[];for(const[M,C]of[[-7.4,-7.4],[7.4,-7.4],[-7.4,7.4],[7.4,7.4]]){const w=new yn(.22,8,6);w.translate(M,1.56,C),h.push(w)}a.add(new ce(Qt(h,!1),m)),a.position.set(s,0,o),ue.add(a),Dn(new T(s-8.5,0,o-8.5),new T(s+8.5,.5,o+8.5));const S=Hf(ue,s,1.15,o,i);S.id=t,S.combat=!0,S.team=n<0?"blue":"red",S.barColor=r,S.maxHp=ad,S.hp=ad,S.alive=!0,S.pad={x:s,y:1.15,z:o},S.baseYaw=n<0?Math.PI*1.25:Math.PI*.25,S.yaw=S.baseYaw,S.speed=0,S.vy=0,S.tilt={pitch:0,roll:0},S.engine=0,S.seats=Wl.map(()=>null),S.body.rotation.y=S.yaw;const b=iy();return b.spr.position.y=5.2,S.body.add(b.spr),Rc(b,1,r),S.bar=b,S.heliCol={min:new T,max:new T},Ht.push(S.heliCol),Es(S),fi.push(S),Tc.push(S),qo.push({id:t,group:a,heli:S}),S}Gf(-55,-55,"heli-pad-blue",3104179,"#4d8bff");Gf(55,55,"heli-pad-red",11747375,"#ff5d3a");function Yo(n,e){!n.combat||!n.alive||(n.hp-=e,Rc(n.bar,n.hp/n.maxHp,n.barColor),n.hp<=0&&sy(n))}function ry(n){vc(),ci(n.clone(),16752698,34,10,.16,.8),ci(n.clone(),3356733,20,5,.25,1.4);const e=new pc(16746547,40,26);e.position.copy(n),ue.add(e),setTimeout(()=>ue.remove(e),140)}function sy(n){n.alive&&(n.alive=!1,n.hp=0,ry(n.body.position),n.body.visible=!1,n.respawnAt=performance.now()+3e4,L.heli===n&&Vf(),n.seats=n.seats.map(()=>null),Es(n))}function oy(n){const e=on==="teams";for(const t of qo){const i=t.heli;if(t.group.visible=e,!e){i.body.visible=!1,i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0);continue}!i.alive&&n>=i.respawnAt&&(i.alive=!0,i.hp=i.maxHp,i.body.position.set(i.pad.x,i.pad.y,i.pad.z),i.yaw=i.baseYaw,i.speed=0,i.vy=0,i.tilt.pitch=0,i.tilt.roll=0,i.engine=0,i.body.rotation.set(0,i.yaw,0),i.seats=i.seats.map(()=>null),Rc(i.bar,1,i.barColor),Es(i)),i.body.visible=i.alive,i.alive?Es(i):(i.heliCol.min.set(0,-9999,0),i.heliCol.max.set(0,-9999,0))}}function Cc(n,e){const t=Wl[e]??Wl[1];return new T(t.x,t.y??1.35,t.z).applyAxisAngle(new T(0,1,0),n.yaw)}function ay(){if(L.heli)return!1;const n=ze.position;let e=null,t=5;for(const r of fi){if(r.combat&&!r.alive)continue;const s=Math.hypot(n.x-r.body.position.x,n.z-r.body.position.z)+Math.abs(n.y-r.body.position.y)*.4;s<t&&(t=s,e=r)}if(!e)return!1;let i=e.seats.findIndex(r=>r==null);return i<0?(dt("🚁 Helicóptero lleno (4 asientos)"),!0):(e.seats[i]=1,L.heli=e,L.heliSeat=i,L.aiming=!1,L.attackHeli=!0,dt(i===0?"🚁 ¡Piloto! W/S acelerar · A/D girar · Espacio subir · C bajar · F salir":"🚁 Pasajero a bordo · sin disparar dentro · F para saltar"),!0)}function Vf(){const n=L.heli;if(!n)return;L.heliSeat>=0&&L.heliSeat<n.seats.length&&(n.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1;const e=new T(Math.cos(n.yaw),0,-Math.sin(n.yaw)).multiplyScalar(5);ze.position.copy(n.body.position).add(e).add(new T(0,.8,0)),L.vel.set(n.speed*-Math.sin(n.yaw)*.4,-1,n.speed*-Math.cos(n.yaw)*.4),L.zone="town",K.zone&&(K.zone.textContent="Cayendo al Pueblo")}function Wf(n,e,t){const i=new T(n-3.2,e-.5,t-8.4),r=new T(n+3.2,e+4.4,t+8.4);for(const s of Ht)if(!fi.some(o=>o.heliCol===s)&&!(s.max.y<=i.y||s.min.y>=r.y)&&!(s.max.x<=i.x||s.min.x>=r.x)&&!(s.max.z<=i.z||s.min.z>=r.z))return!0;return!1}function ly(n,e){const t=L.heli;if(!t)return;const i=ze.position;if(Math.hypot(i.x-t.body.position.x,i.z-t.body.position.z)>7||Math.abs(i.y-t.body.position.y)>6){L.heliSeat>=0&&L.heliSeat<t.seats.length&&(t.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1,L.zone="town",K.zone&&(K.zone.textContent="Cayendo al Pueblo");return}const s=L.heliSeat===0;if(s){const o=(lt.has("keyw")?1:0)-(lt.has("keys")?1:0),a=(lt.has("keya")?1:0)-(lt.has("keyd")?1:0);if(t.yaw+=a*1.3*n,o>0){let p=He.vision.yaw-t.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;t.yaw+=Ct.clamp(p,-1.1*n,1.1*n)}t.speed+=(o*24-t.speed)*Math.min(1,n*1.4);let c=0;lt.has("space")?c=9:(lt.has("keyc")||lt.has("controlleft"))&&(c=-8),t.vy+=(c-t.vy)*Math.min(1,n*3);const l=-Math.sin(t.yaw),f=-Math.cos(t.yaw),u=t.body.position.x+l*t.speed*n,d=t.body.position.z+f*t.speed*n;Wf(u,t.body.position.y,d)?(Math.abs(t.speed)>8&&Yo(t,Math.abs(t.speed)*1.2),t.speed*=-.25):(t.body.position.x=u,t.body.position.z=d),t.body.position.y=Ct.clamp(t.body.position.y+t.vy*n,.9,150),t.body.position.x=Ct.clamp(t.body.position.x,$e.x-95,$e.x+95),t.body.position.z=Ct.clamp(t.body.position.z,$e.z-95,$e.z+95),t.tilt.pitch=Ct.lerp(t.tilt.pitch,-t.speed/24*.2,Math.min(1,n*3)),t.tilt.roll=Ct.lerp(t.tilt.roll,a*.16,Math.min(1,n*3)),t.body.rotation.set(t.tilt.pitch,t.yaw,t.tilt.roll,"YXZ"),t.engine=1}else t.engine=Math.max(t.engine,.5);ze.position.copy(t.body.position).add(Cc(t,L.heliSeat)),L.vel.set(0,0,0),L.grounded=!1,L.parachuteOpen=!1,K.zone&&(K.zone.textContent=s?"🚁 Pilotando helicóptero":"🚁 Pasajero")}const cy=[];function ld(n,e){const t=document.createElement("canvas");t.width=512,t.height=128;const i=t.getContext("2d");i.fillStyle="#111827e0",i.roundRect(6,6,500,116,26),i.fill(),i.strokeStyle=e,i.lineWidth=8,i.roundRect(6,6,500,116,26),i.stroke(),i.fillStyle=e,i.font="bold 72px Inter, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,256,68);const r=new qd(t),s=new Wd(new lc({map:r,transparent:!0}));return s.scale.set(6.4,1.6,1),s}const Pc=[{x:-50,z:7.5,color:11747375,sign:"ARMAS",label:"🔫 Tienda de Armas [F]",kind:"weapons"},{x:-36,z:8.5,color:4025302,sign:"EQUIPAMIENTO",label:"🎒 Tienda de Equipamiento [F]",kind:"gear"},{x:-23.5,z:7.5,color:4040299,sign:"MEJORAS",label:"⚙️ Tienda de Mejoras [F]",kind:"perks"}];function uy(){st(40,1,26,10134189,-38,rt-.5,0),st(40,.35,.5,14146787,-38,rt+.1,-12.9),st(40,.35,.5,14146787,-38,rt+.1,12.9),st(.5,.35,26,14146787,-57.9,rt+.1,0),st(.5,.35,26,14146787,-18.1,rt+.1,0);const n=[{name:"NORTE",x:-38,z:-10.5,color:14826299,css:"#ff7b7b"},{name:"SUR",x:-38,z:10.5,color:4025302,css:"#7fb2ff"},{name:"ESTE",x:-21,z:0,color:4040299,css:"#7fe0a8"},{name:"OESTE",x:-55,z:0,color:15975741,css:"#ffd24b"}];for(const i of n){const r=new ce(new Je(.6,2.6,.6),new Ie({color:i.color,roughness:.5}));r.position.set(i.x,rt+1.3,i.z),ue.add(r),Dn(new T(i.x-.4,rt,i.z-.4),new T(i.x+.4,rt+2.6,i.z+.4));const s=ld(i.name,i.css);s.position.set(i.x,rt+3.6,i.z),ue.add(s),cy.push({name:i.name,x:i.x,z:i.z})}for(const[i,r,s,o]of[[-38,-12.7,40,.5],[-38,12.7,40,.5],[-57.7,0,.5,26],[-18.3,0,.5,26]])st(s,1.05,o,3818834,i,rt+.52,r),st(s===.5?.7:s,.16,o===.5?.7:o,15975741,i,rt+1.12,r,{collide:!1});const e=[[-46,-6,1.6,9071423],[-44.2,-6.4,1.1,10123850],[-45.3,-4.9,.8,8018995],[-30,7,1.8,9071423],[-27.9,7.4,1.2,10123850],[-33,-6,1.4,9071423],[-50,6,1.5,9071423],[-25,-3,1.1,10123850]];for(const[i,r,s,o]of e)st(s,s,s,o,i,rt+s/2,r);const t=new ce(new Je(1.4,6.5,1.4),new Ie({color:4871528,roughness:.6}));t.position.set(-38,rt+3.25,-4.5),ue.add(t),Dn(new T(-38.7,rt,-5.2),new T(-37.3,rt+6.5,-3.8));for(const i of Pc){const r=ds(),s=ds(),o=ds();r.add(3,.14,1.2,i.x,rt+1.02,i.z),s.add(3,.95,.1,i.x,rt+.5,i.z+.55);for(const l of[-1.32,1.32])for(const f of[-.45,.45])s.add(.12,.95,.12,i.x+l,rt+.48,i.z+f);for(const l of[-1.42,1.42])r.add(.12,2.3,.34,i.x+l,rt+1.15,i.z+.85);for(const l of[.62,1.2,1.78])r.add(2.85,.09,.34,i.x,rt+l,i.z+.85);for(let l=0;l<6;l++)o.add(.36,.26,.24,i.x-.95+l%3*.95,rt+[.8,1.38][Math.floor(l/3)],i.z+.85);for(const l of[-1.5,1.5])s.add(.1,2.7,.1,i.x+l,rt+1.35,i.z+.92);for(let l=0;l<4;l++)(l%2?o:r).add(.8,.1,1.75,i.x-1.2+l*.8,rt+2.8,i.z+.25,0,.1);r.add(.8,.6,.8,i.x+2.15,rt+.3,i.z-.4),r.add(.6,.45,.6,i.x+2.15,rt+.83,i.z-.4),s.add(.08,1.6,.08,i.x-2.1,rt+.8,i.z+.92),s.add(.5,.08,.08,i.x-1.88,rt+1.58,i.z+.92),Dn(new T(i.x-1.6,rt,i.z-.7),new T(i.x+1.6,rt+1.1,i.z+1.1)),r.flush(8018995),s.flush(2896184,{metalness:.3}),o.flush(i.color);const a=new ce(new yn(.13,10,8),new Ie({color:16773824,emissive:16769162,emissiveIntensity:1.8}));a.position.set(i.x-1.88,rt+1.42,i.z+.92),ue.add(a);const c=ld(i.sign+" [F]","#ffd24b");c.position.set(i.x,rt+3.5,i.z),ue.add(c)}}const Rs=[];function dy(n,e,t,i=5323302){const r=new ht;r.position.set(n,0,e),r.rotation.y=t;const s=new ce(new Je(1.3,2.2,.12),new Ie({color:i,roughness:.8}));s.position.set(.65,1.1,0),r.add(s);const o=new ce(new yn(.07,8,8),new Ie({color:14200906,metalness:.7,roughness:.3}));o.position.set(1.08,1.1,.1),r.add(o),ue.add(r),r.updateMatrixWorld(!0);const a=new zn().setFromObject(r),c={min:a.min.clone(),max:a.max.clone()};Ht.push(c),Rs.push({pivot:r,baseRotY:t,open:!1,target:null,col:c,closedMin:a.min.clone(),closedMax:a.max.clone()})}function Xf(){const n=ze.position;let e=null,t=2.8;for(const r of Rs){const s=Math.hypot(n.x-r.wx,n.z-r.wz);s<t&&(t=s,e=r)}if(!e)return;e.open=!e.open,e.target=e.open?e.baseRotY+1.9:e.baseRotY;const i=Ht.indexOf(e.col);e.open?i>=0&&Ht.splice(i,1):i<0&&(e.col.min.copy(e.closedMin),e.col.max.copy(e.closedMax),Ht.push(e.col));try{uf("bolt")}catch(r){console.warn("[doors]",r)}}function fy(n){for(const e of Rs){if(e.target==null)continue;const t=e.pivot.rotation.y+(e.target-e.pivot.rotation.y)*Math.min(1,n*6);Math.abs(e.target-t)<.015?(e.pivot.rotation.y=e.target,e.target=null):e.pivot.rotation.y=t}}function yi(n,e,t,i,r=!1){const s=t?n+6.85:n-6.85,o=t?n-6.85:n+6.85,a=[],c=[],l=[],f=[],u=(d,p,g,v,m,h,S,b=0)=>{const M=new Je(p,g,v);b&&M.rotateZ(b),M.translate(m,h,S),d.push(M)};if(r){u(a,.3,3,10,s,1.5,e),yt(.3,3,10,s,1.5,e);for(let d=0;d<3;d++)u(l,2.2,.28,.14,s,.75+d*.75,e-.24,.14*(d-1)),u(l,2.2,.28,.14,s,.7+d*.75,e+.24,-.12*(d-1));for(let d=0;d<4;d++){const[p,g]=[[-5.2,1],[5.2,1],[-5.2,-1],[5.2,-1]][d];u(l,2.1,.26,.12,o,1.6,e+g*3.1,.1*(d-1.5))}}else u(a,.3,3,4.25,s,1.5,e-2.875),yt(.3,3,4.25,s,1.5,e-2.875),u(a,.3,3,4.25,s,1.5,e+2.875),yt(.3,3,4.25,s,1.5,e+2.875),u(a,.3,.8,1.5,s,2.6,e),yt(.3,.8,1.5,s,2.6,e);u(a,.3,1,10,o,.5,e),yt(.3,1,10,o,.5,e),u(a,.3,.8,10,o,2.6,e),yt(.3,.8,10,o,2.6,e),u(a,.3,1.2,4.1,o,1.6,e-2.95),yt(.3,1.2,4.1,o,1.6,e-2.95),u(a,.3,1.2,4.1,o,1.6,e+2.95),yt(.3,1.2,4.1,o,1.6,e+2.95),u(c,.38,.12,1.9,o,1.02,e),u(c,.38,.12,1.9,o,2.18,e),u(c,.38,1.28,.12,o,1.6,e-.95),u(c,.38,1.28,.12,o,1.6,e+.95);for(const d of[-1,1])u(a,13.4,1,.3,n,.5,e+d*4.85),yt(13.4,1,.3,n,.5,e+d*4.85),u(a,13.4,.8,.3,n,2.6,e+d*4.85),yt(13.4,.8,.3,n,2.6,e+d*4.85),u(a,5.8,1.2,.3,n-3.8,1.6,e+d*4.85),yt(5.8,1.2,.3,n-3.8,1.6,e+d*4.85),u(a,5.8,1.2,.3,n+3.8,1.6,e+d*4.85),yt(5.8,1.2,.3,n+3.8,1.6,e+d*4.85),u(c,1.9,.12,.38,n,1.02,e+d*4.85),u(c,1.9,.12,.38,n,2.18,e+d*4.85),u(c,.12,1.28,.38,n-.95,1.6,e+d*4.85),u(c,.12,1.28,.38,n+.95,1.6,e+d*4.85);if(ue.add(new ce(Qt(a,!1),new Ie({color:i,roughness:.85}))),ue.add(new ce(Qt(c,!1),new Ie({color:7033395,roughness:.8}))),r)u(f,14,.25,10,n,3.125,e),yt(14,.25,10,n,3.125,e),u(f,1.2,.7,1.2,n-3,3.6,e-2),u(f,1.2,.7,1.2,n+3,3.6,e+2),u(f,.9,1.4,.9,n+4,3.9,e-3);else{u(f,8.2,.25,10,n-2.9,3.125,e),yt(8.2,.25,10,n-2.9,3.125,e),u(f,2.3,.25,10,n+5.85,3.125,e),yt(2.3,.25,10,n+5.85,3.125,e),u(f,3.5,.25,.3,n+2.95,3.125,e-4.85),yt(3.5,.25,.3,n+2.95,3.125,e-4.85),u(f,3.5,.25,8.2,n+2.95,3.125,e+.9),yt(3.5,.25,8.2,n+2.95,3.125,e+.9);const d=[];for(let p=0;p<8;p++){const g=.35*(p+1);u(d,.6,g,1.3,n+6-p*.6,g/2,e-4),yt(.6,g,1.3,n+6-p*.6,g/2,e-4)}ue.add(new ce(Qt(d,!1),new Ie({color:9405816,roughness:.9}))),u(l,1.7,.1,.95,n-2,.78,e+1.2);for(const[p,g]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])u(l,.1,.72,.1,n-2+p,.37,e+1.2+g);yt(1.7,1,.95,n-2,.5,e+1.2);for(const p of[-3.5,-.6])u(l,.48,.07,.48,n+p,.47,e+1.2),u(l,.48,.58,.08,n+p,.76,e+1.43),u(l,.44,.42,.4,n+p,.24,e+1.2);u(l,1.6,.09,.42,n+4.5,.6,e+4.4),u(l,1.6,.09,.42,n+4.5,1.2,e+4.4),u(l,1.6,.09,.42,n+4.5,1.8,e+4.4);for(const p of[-.78,.78])u(l,.09,2,.42,n+4.5+p,1,e+4.4);yt(1.7,2,.46,n+4.5,1,e+4.4);for(let p=0;p<4;p++)u(l,.34,.26,.3,n+3.95+p%2*1.1,[.79,1.39][Math.floor(p/2)],e+4.4);u(l,2.1,.42,1.15,n-4.5,.21,e-3.6),yt(2.1,.6,1.15,n-4.5,.3,e-3.6),u(l,2,.2,1.05,n-4.5,.52,e-3.6),u(c,.55,.14,.85,n-5.2,.68,e-3.6),u(l,.85,.6,.85,n+1.5,.3,e+3.4),yt(.85,.6,.85,n+1.5,.3,e+3.4),u(l,.65,.5,.65,n+1.5,.85,e+3.4),u(l,.75,.55,.75,n+2.6,.28,e+3.2),yt(.75,.55,.75,n+2.6,.28,e+3.2),u(c,.06,.5,.06,n-1,2.75,e+.5)}u(f,.25,.5,10,n-6.875,3.5,e),yt(.25,.5,10,n-6.875,3.5,e),u(f,.25,.5,10,n+6.875,3.5,e),yt(.25,.5,10,n+6.875,3.5,e),u(f,14,.5,.25,n,3.5,e-4.875),yt(14,.5,.25,n,3.5,e-4.875),u(f,14,.5,.25,n,3.5,e+4.875),yt(14,.5,.25,n,3.5,e+4.875),ue.add(new ce(Qt(f,!1),new Ie({color:9059118,roughness:.85}))),ue.add(new ce(Qt(l,!1),new Ie({color:8018995,roughness:.85}))),r||dy(s,e-.75,-Math.PI/2)}function cd(n,e,t,i){const r=new Ie({color:10133670,roughness:.9}),s=[[t,2,n,e-i/2+1],[t,2,n,e+i/2-1],[2,i-4,n-t/2+1,e],[2,i-4,n+t/2-1,e]];for(const[o,a,c,l]of s){const f=new ce(new Je(o,.14,a),r);f.position.set(c,.07,l),ue.add(f),bc(f)}}function ns(n,e,t,i,r,s){const o=ds(),a=ds();o.add(t,i,r,n,i/2,e),yt(t,i,r,n,i/2,e),o.add(t*.92,.5,r*.92,n,i+.25,e);for(const[c,l,f,u]of[[0,-r/2,t,.3],[0,r/2,t,.3],[-t/2,0,.3,r],[t/2,0,.3,r]])a.add(f,.35,u,n+c,i+.62,e+l);a.add(1.4,2.3,.16,n,1.15,e+r/2+.06),a.add(1.9,.16,.9,n,.08,e+r/2+.55),a.add(1.9,.1,1.2,n,1.5,e-r/2-.3);for(let c=1;c*2.6<i-1;c++){const l=c*2.6;for(const f of[-t*.28,t*.28])a.add(1.3,1.2,.12,n+f,l,e+r/2+.07),a.add(1.3,1.2,.12,n+f,l,e-r/2-.07),a.add(1.44,.1,1.3,n+f,l-.62,e+r/2+.07),a.add(1.44,.1,1.3,n+f,l+.62,e+r/2+.07),a.add(.12,1.2,1.3,n+t/2+.07,l,e),a.add(.12,1.2,1.3,n-t/2-.07,l,e)}a.add(1,.7,.9,n-t*.3,i+.85,e-r*.2),a.add(.8,.6,.8,n+t*.25,i+.8,e+r*.25),o.addCyl(.14,.14,i*.8,n-t/2-.22,i*.4,e-r/4,8),o.addCyl(.12,.12,i*.6,n+t/2+.2,i*.3,e+r/4,8),o.flush(s),a.flush(3818834)}function hy(n,e){const o=n-12,a=n+24/2,c=e-24/2,l=e+24/2,f=o+.3,u=f+3.2,d=l-.3,p=d-6.9,g=10260352,v=7301731,m=9405816,h=(b,M,C,w,A)=>{st(C-b,.25,w-M,v,(b+C)/2,A-.125,(M+w)/2)};for(let b=1;b<=3;b++){const M=b*3.6;h(o,c,a,p,M),h(u,p,a,l,M)}for(let b=0;b<3;b++){const M=b*3.6;for(let C=0;C<4;C++){const w=C===0,A=C===1,P=C===2,_=24,x=(k,X,q,U)=>{const G=X-k;if(G<=.05||U-q<=.05)return;const O=(k+X)/2,ie=U-q;w?st(G,ie,.3,g,o+O,q+ie/2,c):A?st(G,ie,.3,g,o+O,q+ie/2,l):P?st(.3,ie,G,g,o,q+ie/2,c+O):st(.3,ie,G,g,a,q+ie/2,c+O)};let D=P&&b===0?[[_/2-1.2,_/2+1.2]]:[],F=[[0,_]];for(const[k,X]of D){const q=[];for(const[U,G]of F){if(X<=U||k>=G){q.push([U,G]);continue}k>U&&q.push([U,k]),X<G&&q.push([X,G])}F=q}for(const[k,X]of F)x(k,X,M,M+1);x(0,_,M+2.4,M+3.6);for(let k=-9;k<=9;k+=4.5){const X=_/2+k-.3,q=_/2+k+.3;D.some(([U,G])=>q>U&&X<G)||x(X,q,M+1,M+2.4)}}st(.3,2.6,24/2-2.4,g,n,M+1.3,c+(24/2-2.4)/2),st(.3,2.6,24/2-2.4,g,n,M+1.3,l-(24/2-2.4)/2)}for(let b=0;b<3;b++){const M=b*3.6;for(let C=0;C<12;C++){const w=.3*(C+1);st(u-f,w,.55,m,(f+u)/2,M+w/2,d-.275-C*.55)}}const S=3*3.6;st(.3,.9,24,g,o+.15,S+.45,e),st(.3,.9,24,g,a-.15,S+.45,e),st(24,.9,.3,g,n,S+.45,c+.15),st(24,.9,.3,g,n,S+.45,l-.15),st(.15,.9,d-p,6116940,f+.075,S+.45,(p+d)/2),st(u-f,.9,.15,6116940,(f+u)/2,S+.45,d-.075)}function py(){const n=new ce(new Je(200,1,200),new Ie({color:7306580,roughness:.95}));n.position.set(0,-.5,0),ue.add(n),Dn(new T(-100,-2,-100),new T(100,0,100));const e=new Ie({color:3882821,roughness:.9}),t=new Ie({color:15258447,roughness:.8}),i=new Ie({color:14672872,roughness:.85});for(const w of[-45,45]){const A=new ce(new Je(12,.06,200),e);A.position.set(w,.03,0),ue.add(A);const P=new ce(new Je(200,.06,12),e);P.position.set(0,.035,w),ue.add(P);for(let _=-66;_<=66;_+=8){if([-45,45].some(F=>Math.abs(_-F)<8))continue;const x=new ce(new Je(.3,.02,2.4),t);x.position.set(w,.065,_),ue.add(x);const D=new ce(new Je(2.4,.02,.3),t);D.position.set(_,.07,w),ue.add(D)}}for(const[w,A]of[[45,33],[-45,-33],[33,-45],[-33,45]])for(let P=-2;P<=2;P++){const _=new ce(new Je(.8,.02,10),i);_.position.set(w+P*1.6,.075,A+8),ue.add(_);const x=new ce(new Je(10,.02,.8),i);x.position.set(w+8,.075,A+P*1.6),ue.add(x)}cd(0,0,38,38);for(const[w,A]of[[55,0],[-55,0],[0,55],[0,-55],[55,55],[-55,55],[55,-55],[-55,-55]])cd(w,A,26,26);const r=new ce(new Je(34,.12,34),new Ie({color:5143098,roughness:.95}));r.position.set(0,.06,0),ue.add(r),bc(r);const s=new ce(new Kt(4,4.4,.7,20),new Ie({color:9278363,roughness:.8}));s.position.set(0,.35,0),ue.add(s),Dn(new T(-4,0,-4),new T(4,.7,4));const o=new ce(new Kt(3.4,3.4,.1,20),new Ie({color:4165567,roughness:.2,transparent:!0,opacity:.75}));o.position.set(0,.72,0),ue.add(o);const a=new ce(new Kt(.5,.7,2.6,12),new Ie({color:11120824,roughness:.7}));a.position.set(0,1.8,0),ue.add(a),Dn(new T(-.8,0,-.8),new T(.8,3.2,.8));const c=new ce(new yn(.7,12,10),new Ie({color:14200906,metalness:.6,roughness:.3}));c.position.set(0,3.5,0),ue.add(c);const l=[[-13,-13],[-6,-14],[6,-14],[13,-12],[-14,-4],[14,-4],[-14,2],[13,5],[6,13],[-6,13],[12,12],[0,-9],[-9,-3],[8,-2]],f=new vu(new Kt(.35,.5,3,7),new Ie({color:7031339,roughness:.9}),l.length),u=new vu(new bo(2.4,0),new Ie({color:4157231,roughness:.95}),l.length),d=new _t;l.forEach(([w,A],P)=>{d.makeTranslation(w,1.5,A),f.setMatrixAt(P,d),d.makeTranslation(w,4.1,A),u.setMatrixAt(P,d),Dn(new T(w-.55,0,A-.55),new T(w+.55,3,A+.55))}),ue.add(f),ue.add(u);for(const[w,A]of[[12,2],[-4,-12],[2,12],[-14,-10]])st(1.8,.45,.6,8016432,w,.35,A),st(1.8,.5,.15,8016432,w,.75,A-.25,{collide:!1});const p=new Ie({color:3498537,roughness:.95});for(const[w,A]of[[-10,8],[10,-8],[-4,14],[14,6],[-14,-8],[4,-14]]){const P=new ce(new bo(1.1,0),p);P.position.set(w,.7,A),P.rotation.y=Math.random()*Math.PI,ue.add(P),Dn(new T(w-1,0,A-1),new T(w+1,1.4,A+1))}for(const[w,A]of[[16,0],[-16,0]]){const P=[],_=(F,k,X,q,U,G)=>{const O=new Je(F,k,X);O.translate(q,U,G),P.push(O)};_(.18,2.6,.18,-1.1,1.3,-1.1),_(.18,2.6,.18,1.1,1.3,-1.1),_(.18,2.6,.18,-1.1,1.3,1.1),_(.18,2.6,.18,1.1,1.3,1.1),_(.24,1,2.4,w>0?.7:-.7,.5,0);const x=new ce(Qt(P,!1),new Ie({color:3027768,roughness:.6,metalness:.3}));x.position.set(w,0,A),ue.add(x);const D=new ce(new zo(2.2,.9,4),new Ie({color:11747375,roughness:.8}));D.position.set(w,3.1,A),D.rotation.y=Math.PI/4,ue.add(D),Dn(new T(w-1.6,0,A-1.6),new T(w+1.6,1.1,A+1.6))}const g=-8,v=8;st(12,1.1,7,3027768,g,.55,v);const m=new ce(new Je(11.2,.12,6.2),new Ie({color:14212580,roughness:.7}));m.position.set(g,1.16,v),ue.add(m);for(const[w,A]of[[-5.5,-3],[5.5,-3],[-5.5,3],[5.5,3]]){const P=new ce(new Kt(.2,.2,3.4,10),new Ie({color:10134189,metalness:.6,roughness:.4}));P.position.set(g+w,2.8,v+A),ue.add(P)}const h=new Ie({color:13777723});for(const[w,A,P,_]of[[0,-3,11,0],[0,3,11,0],[-5.5,0,6,Math.PI/2]]){const x=new ce(new Je(P,.08,.08),h);x.position.set(g+w,3.9,v+A),x.rotation.y=_,ue.add(x)}st(2.4,.36,.8,10134189,g,.18,v+4.7),st(2.4,.72,.8,10134189,g,.36,v+3.9);const S=[11569512,9284036,12887181,10268552];yi(55,0,!1,S[0]),yi(-55,0,!0,S[1]),yi(0,55,!0,S[2]),yi(0,-55,!1,S[3]);const b=[11569512,9284036,12887181,10268552];yi(28,28,!1,b[0]),yi(-28,28,!0,b[1]),yi(28,-28,!0,b[2]),yi(-28,-28,!1,b[3]),hy(55,-55),ns(-55,55,14,5,14,10784420),ns(26,0,10,4,12,9284036),ns(-26,0,10,4,12,11569512),ns(0,26,12,4,10,10268552),ns(0,-26,12,4,10,12887181);const M=[10894653,4025254,13224393,4040299];[[20,-20,.4],[-20,20,1.2],[45,-14,1.2],[-45,14,.4],[14,45,.4],[-14,-45,1.2],[38,10,1.2],[-38,-10,.4]].forEach(([w,A,P],_)=>{st(4.2,1.3,2,M[_%4],w,.75,A,{rotY:P}),st(2.2,.9,1.8,2895668,w,1.75,A,{rotY:P,collide:!1})});const C=[[20,-12,6,.6,1.35],[-20,12,6,.6,1.35],[12,20,.6,6,1.35],[-12,-20,.6,6,1.35],[44,44,.6,6,2.4],[-44,-44,.6,6,2.4],[56,-20,6,.6,2.4],[-56,20,6,.6,2.4]];for(const[w,A,P,_,x]of C)st(P,x,_,8221802,w,x/2,A);st(2,6,140,6116940,-69,3,0),st(2,6,140,6116940,69,3,0),st(140,6,2,6116940,0,3,-69),st(140,6,2,6116940,0,3,69)}uy();const ss=new ht;{const n=ue.children.length,e=Ht.length;py();const t=ue.children.splice(n,ue.children.length-n);ss.add(...t),ss.position.copy($e),ss.updateMatrixWorld(!0),ue.add(ss);for(let i=e;i<Ht.length;i++)Ht[i].min.add($e),Ht[i].max.add($e);for(const i of Rs)i.wx=i.pivot.position.x+$e.x,i.wz=i.pivot.position.z+$e.z,i.closedMin.add($e),i.closedMax.add($e)}const ze=new ht;ue.add(ze);const Q={money:0,kills:0,rebirths:0,owned:{melee:["knife","fists"],gun1:["pistol"],gun2:["ak27"],explosive:["grenade"],heal:["medkit"]},ammo:{},items:{grenade:0,dynamite:0,molotov:0,c4:0,bandage:0,medkit:2},abilities:{},abilityLevels:{},perks:{fastReload:!1,lightSprint:!1,vest:!1},bombUnlock:!1},my=[{id:"fastReload",name:"⚡ Recarga Rápida",desc:"Recargas un 35% más rápido.",price:300},{id:"lightSprint",name:"🏃 Sprint Ligero",desc:"Corres un 12% más rápido.",price:250},{id:"vest",name:"🦺 Chaleco Antibalas",desc:"+25 HP de vida máxima.",price:400}];let _o=0;function ui(){_o=1.2}function gy(){try{gf("profile",{money:Q.money,kills:Q.kills,rebirths:Q.rebirths,owned:Q.owned,ammo:Q.ammo,items:Q.items,abilities:Q.abilities,abilityLevels:Q.abilityLevels,perks:Q.perks,bombUnlock:Q.bombUnlock})}catch(n){console.warn("[Boxity] save",n)}}const L={hp:100,maxHp:100,vel:new T,grounded:!1,crouch:!1,sliding:!1,dying:!1,zone:"lobby",team:"red",activeSlot:0,slotIdx:{melee:0,gun1:0,gun2:0},activeItem:{explosive:"grenade",heal:"medkit"},aiming:!1,parachuteOpen:!1,heli:null,heliSeat:-1,lastShotAt:0,reloadUntil:0,meleeUntil:0,useUntil:0},qf=Bv(),lt=new Set;let Mn=!1;const ct={id:null,kind:null,spec:null,model:null};function Nr(n){const e=Vo[n];if(!e||e.mag==null)return null;Q.ammo[n]||(Q.ammo[n]={mag:e.mag,reserve:Math.max(120,e.reserve??120)});const t=Q.ammo[n];return t.reserve=Math.max(120,Number(t.reserve)||0),t.mag==null&&(t.mag=e.mag),t}function _y(){const n=Cs[L.activeSlot];if(n==="heal"||n==="explosive")return L.activeItem[n];const e=Q.owned[n];return e[L.slotIdx[n]%Math.max(1,e.length)]??null}let Yf=!1;const Kf={palette:Ur(),sensitivity:1,onLockChange:()=>{document.pointerLockElement&&(Yf=!0),lt.clear(),Mn=!1,L.aiming=!1},onMuzzle:n=>xy(n),onShell:n=>My(n)},He=Uv({camera:Yt,playerRoot:ze,canvas:Co,hooks:Kf}),Cs=["gun2","gun1","melee","heal","explosive"];function Po(){const n=_y();if(!n||ct.id===n)return;ct.id=n,ct.model&&ze.remove(ct.model);const e=Cs[L.activeSlot];if(e==="heal"||e==="explosive"){const t=vs[n],i=gc(n);ct.model=i,ct.kind="item",ct.spec=t,He.rig.setWeapon(i,"item",{oneHanded:!0})}else{const t=Vo[n],i=fv(n);ct.model=i,ct.kind=e==="melee"?"melee":"gun",ct.spec=t,He.rig.setWeapon(i,e==="melee"?"melee":"gun",{oneHanded:!t.twoHanded})}He.rig.playDraw?.(ct.id==="pistol"?240:360),Rn()}function Ko(n){const e=Cs[n];if(e){if(e==="heal"||e==="explosive"){const t=Q.owned[e].filter(i=>(Q.items[i]??0)>0);if(!t.length){dt("🎒 Sin "+(e==="explosive"?"bombas":"curaciones")),Nl();return}if(L.activeSlot===n){const i=t.indexOf(L.activeItem[e]);L.activeItem[e]=t[(i+1)%t.length]}else t.includes(L.activeItem[e])||(L.activeItem[e]=t[0])}else{const t=Q.owned[e];if(!t.length){Nl();return}L.activeSlot===n&&(L.slotIdx[e]=(L.slotIdx[e]+1)%t.length)}L.activeSlot=n,ct.id=null,Po()}}function xy(n){const e=new pc(16764006,14,9);e.position.copy(n),ue.add(e),setTimeout(()=>ue.remove(e),60)}const br=[],vy=new Kt(.014,.014,.05,6),yy=new Ie({color:13214247,metalness:.9,roughness:.3});function My(n){const e=new ce(vy,yy);e.position.copy(n),e.userData.vel=new T((Math.random()-.2)*2.2,1.6+Math.random(),(Math.random()-.5)*1.2),e.userData.spin=new T(Math.random()*12,Math.random()*12,Math.random()*12),e.userData.life=1.1,ue.add(e),br.push(e),br.length>40&&ue.remove(br.shift())}const xo=[];function jf(n,e,t=16769162){const i=new en().setFromPoints([n.clone(),e.clone()]),r=new rm(i,new Xd({color:t,transparent:!0,opacity:.85}));ue.add(r),xo.push({line:r,life:.09})}const Tr=[];function ci(n,e,t=12,i=5,r=.08,s=.5){for(let o=0;o<t;o++){const a=new ce(new yn(r,6,5),new oc({color:e}));a.position.copy(n),a.userData.vel=new T((Math.random()-.5)*i,Math.random()*i*.8+1,(Math.random()-.5)*i),a.userData.life=s*(.6+Math.random()*.8),ue.add(a),Tr.push(a)}for(;Tr.length>220;)ue.remove(Tr.shift())}function Lc(n={},e={}){const t=new ht,i=new Ie({color:n.skinColor??15186073,roughness:.6}),r=new Ie({color:n.shirtColor??3235228,roughness:.7}),s=new Ie({color:n.pantsColor??2895672,roughness:.8}),o=new ce(new Je(.7,.75,.4),r);o.position.y=1.12,t.add(o);const a=new ce(new Je(.42,.42,.42),i);a.name="head",a.position.y=1.72,t.add(a);const c=Number(e.shoulderWidth)>0?Number(e.shoulderWidth)/.5:1,l=Number(e.armLength)>0?Number(e.armLength)/.7:1;for(const f of[-1,1]){const u=new ce(new Je(.2,.7,.2),r);u.scale.y=l,u.position.set(f*.47*c,1.49-.35*l,0),u.name=f<0?"armL":"armR",t.add(u);const d=new ce(new Je(.24,.75,.24),s);d.position.set(f*.18,.37,0),d.userData.leg=f,d.name=f<0?"legL":"legR",t.add(d)}return t.traverse(f=>{f.frustumCulled=!1}),t}function Zf(n,e={}){const t=Number(e?.height)>0?Number(e.height):1.8;try{const i=new zn().setFromObject(n),r=Math.max(.01,i.max.y-i.min.y);n.scale.multiplyScalar(t/r);const s=new zn().setFromObject(n);n.position.y-=s.min.y}catch(i){console.warn("[avatar] proportions",i)}}async function Sy(n){let e=null;try{e=await Sc(n.outfit??null)}catch(t){console.warn("[Boxity] avatar",t)}if(!e||!e.isObject3D)e=Lc(n??{},n?.proportions??{});else try{Zf(e,n?.proportions??{}),e.traverse(t=>{t.name&&/head|cara|face/i.test(t.name)&&(t.visible=!1)})}catch(t){console.warn("[Boxity] normalize",t)}return e}const pt=[],ud=["Rayo","Tornado","Cóndor","Relámpago","Titán","Vórtice","Furia","Sombra","Coloso","Cometa","Puma","Trueno","Halcón","Dinamo","Machete"],Fr=[[-25,0],[25,0],[-52,0],[52,0],[0,-25],[0,25],[0,-52],[0,52],[-25,-25],[25,25],[-25,25],[25,-25],[-45,-45],[45,45],[-45,45],[45,-45]],Ey=[13777723,3894226,3920491,13808187,10173394,13790011,3920580,11680722,13777802,7066171,3902162,13804091,9059282,3920477,13786427],dd=[15186073,13208927,9263675,15913392,7029801],fd=[2895672,2042167,3813926,2503229,3615805],wy=[[25,25],[-25,25],[25,-25],[-25,-25],[55,8],[-55,-8],[8,55],[-8,-55],[20,-12],[-20,12],[12,20],[-12,-20],[44,44],[-44,-44],[56,-20],[-56,20],[0,-32],[0,32],[-28,-28],[28,28],[28,-28],[-28,28],[-44,44],[44,-44]];function $f(n,e=null){const t=pt.length%ud.length,i=Lc({shirtColor:Ey[t],skinColor:dd[(t*3+1)%dd.length],pantsColor:fd[(t*2+1)%fd.length]}),r={name:ud[t],team:e??(on==="teams"?pt.length%2===0?"blue":"red":null),hp:100,alive:!0,weapon:"ak27",mesh:i,pos:new T($e.x+Fr[t][0],0,$e.z+Fr[t][1]),yaw:Math.random()*Math.PI*2,nextShot:0,nextThink:0,strafe:Math.random()<.5?1:-1,respawnAt:0,roundKills:0,markedUntil:0,engaged:!1,marker:null,ammo:{ak27:30,pistol:12},slot:"ak27",burstLeft:0,zone:"town",dropAt:0,target:null,targetIsPlayer:!1,lastKnown:new T,lastSeenAt:-999999,seesPlayer:!1,grenadeCd:0,healUntil:0,nextHealTick:0,reloadAt:0,hitAt:0,jumpCd:0,jumpUntil:0,dashCd:0,dashUntil:0,dashDir:{x:0,z:0},heli:null,heliSeat:-1,heliUntil:0,speedMul:.85+Math.random()*.3,accuracyMul:.6+Math.random()*.4,lastPlayerHitAt:0,walkT:Math.random()*10,legL:null,legR:null,armL:null,armR:null};return i.traverse(s=>{s.name==="legL"?r.legL=s:s.name==="legR"?r.legR=s:s.name==="armL"?r.armL=s:s.name==="armR"&&(r.armR=s)}),ue.add(r.mesh),pt.push(r),r}const sn=new Map,Jf=new Map;function hd(n,e){if(sn.has(n))return;const t=new ht;ue.add(t);const i={root:t,mesh:null,target:{x:Ro.x,y:rt,z:Ro.z+2,yaw:0,crouch:!1,zone:"lobby"}};sn.set(n,i),Sy(e??{}).then(r=>{sn.has(n)&&(i.mesh=r,t.add(r))})}function by(n){const e=sn.get(n);e&&(ue.remove(e.root),sn.delete(n),Jf.delete(n))}let on="ffa",Or=!1,Qf=0,di=!1,_n=null;const Nn={active:!1,endsAt:0,lastBeep:99};function Ty(){Or=!0,Qf=performance.now()+ey*1e3,K.roundClock&&(K.roundClock.hidden=!1),ys()}function Ay(){Nn.active||(Nn.active=!0,Nn.endsAt=performance.now()+1e4,Nn.lastBeep=10,K.deployCountdown&&(K.deployCountdown.hidden=!1),K.modePanel&&(K.modePanel.hidden=!0))}function Ry(n){if(!Nn.active)return;const e=Math.max(0,Nn.endsAt-n),t=Math.ceil(e/1e3);K.deployCountdown&&(K.deployCountdown.textContent="⏳ Iniciando partida en 0:"+String(Math.min(10,t)).padStart(2,"0")+"..."),t<=3&&t<Nn.lastBeep&&(Nn.lastBeep=t,Av(t===1)),e<=0&&(Nn.active=!1,K.deployCountdown&&(K.deployCountdown.hidden=!0),jo())}function jo(){L.dying=!1,L.hp=L.maxHp,L.aiming=!1,L.rmbAim=!1,L.parachuteOpen=!1,L.vel.set(0,0,0),Q.items.grenade=Q.bombUnlock?vs.grenade?.stack??3:0,Q.items.medkit=vs.medkit?.stack??2,L.activeItem.explosive="grenade",L.activeItem.heal="medkit";const n=on==="teams"?L.team==="blue"?Of:Bf:Ff;ze.position.copy(n).add(new T(0,.3,1.5)),He.vision.yaw=Math.PI,He.applyLook(),L.zone="plane";for(const e of pt)e.pos.set(n.x+(Math.random()-.5)*3,n.y+.4,n.z+2+(Math.random()-.5)*3),e.alive=!0,e.hp=100,e.mesh.visible=!0;for(const[,e]of sn)e.target.x=n.x+(Math.random()-.5)*3,e.target.y=n.y+.4,e.target.z=n.z+2+(Math.random()-.5)*3,e.target.zone="lobby";df();try{As("gameplay")}catch{}dt("🚁 Salta por la compuerta con [E]!"),K.zone&&(K.zone.textContent="Avión de Despliegue (inmune)"),Ty()}function Cy(){ze.position.copy(ty),L.vel.set(0,0,0),L.zone="town",L.parachuteOpen=!1,He.vision.yaw=0,He.applyLook(),K.zone&&(K.zone.textContent="Cayendo al Pueblo"),Pv(),pt.forEach((n,e)=>{const t=Fr[e%Fr.length];n.pos.set($e.x+t[0]+(Math.random()-.5)*8,0,$e.z+t[1]+(Math.random()-.5)*8)})}function vo(){if(L.heli){const n=L.heli;L.heliSeat>=0&&L.heliSeat<n.seats.length&&(n.seats[L.heliSeat]=null),L.heli=null,L.heliSeat=-1}L.dying=!1,L.hp=L.maxHp,L.vel.set(0,0,0),L.parachuteOpen=!1,L.zone="lobby",jo()}function eh(){for(const n of pt)n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),ue.remove(n.mesh);pt.length=0,K.roomCount&&(K.roomCount.textContent=1+sn.size+"/16")}function Py(){eh();const n=Math.max(0,Math.min(15,15-sn.size));for(let t=0;t<n;t++){const i=on==="teams"?t<8?"blue":"red":null;$f(null,i)}const e=performance.now();pt.forEach((t,i)=>{const r=on==="teams"?Zi[t.team==="blue"?"blue":"red"]:Zi.ffa;t.zone="plane",t.dropAt=e+1200+i*220,t.pos.set(r.body.position.x+(Math.random()-.5)*2.5,r.body.position.y+.3,r.body.position.z+1.2+(Math.random()-.5)*2.4),t.mesh.visible=!0})}function th(){if(pt.length>0){eh(),dt("🤖 Bots simulados retirados de la sala");return}Py(),dt("🤖 Sala llena: tú + 15 bots Pro IA"),!Or&&!Nn.active&&Ay()}function Ly(){const n=Math.max(0,Math.min(15,15-sn.size));for(;pt.length<n;)$f(null,on==="teams"?pt.length%2===0?"blue":"red":null)}function nh(n){if(on=n,n==="teams")L.team="red",pt.forEach((e,t)=>{e.team=t%2===0?"blue":"red"}),dt("🔴🔵 TEAM VS TEAM: 2 aviones de bando");else{for(const e of pt)e.team=null;dt("⚔️ TODOS CONTRA TODOS: avión central")}Ly(),ny(),K.modePanel&&(K.modePanel.hidden=!0),jo()}K.modeFfa&&K.modeFfa.addEventListener("click",()=>nh("ffa"));K.modeTeams&&K.modeTeams.addEventListener("click",()=>nh("teams"));K["simulate-16"]&&K["simulate-16"].addEventListener("click",th);let On=null;function Lo(n,e=null){if(L.dying||L.hp<=0||L.zone==="plane")return;let t=n;On&&On.id==="armor"&&performance.now()<On.until&&(t*=.5),L.hp=Math.max(0,L.hp-t),wv(),K.damageVignette&&(K.damageVignette.classList.add("hit"),setTimeout(()=>K.damageVignette.classList.remove("hit"),350)),e&&Dy(e),L.hp<=0&&Iy()}function Dy(n){if(!K.damageIndicator)return;const e=n.x-ze.position.x,t=n.z-ze.position.z,i=Math.atan2(e,t)-He.vision.yaw+Math.PI;K.damageIndicator.style.transform="translate(-50%, -50%) rotate("+i*180/Math.PI+"deg)",K.damageIndicator.classList.add("show"),clearTimeout(K.damageIndicator._t),K.damageIndicator._t=setTimeout(()=>K.damageIndicator.classList.remove("show"),700)}function Iy(){if(!L.dying){L.dying=!0;try{xf({zone:L.zone})}catch(n){console.warn("[Boxity]",n)}try{mh()||(Fc(),Promise.resolve(bf?.()).catch(()=>{}).finally(()=>Oc()))}catch{}document.body.classList.add("in-death"),Cv(),setTimeout(()=>{document.body.classList.remove("in-death"),vo()},1800)}}function ih(){const n=performance.now();if(L.dying||n<L.lastShotAt||n<L.reloadUntil)return;if((L.zone==="plane"||L.heli&&!L.heli.combat)&&L.activeSlot!==3){(!L.blockedFireToastAt||n-L.blockedFireToastAt>2500)&&(L.blockedFireToastAt=n,dt("🚫 Sin disparar a bordo · sáltate con [F] para atacar"));return}if(L.activeSlot===4){Oy();return}if(L.activeSlot===3){zy();return}if(L.activeSlot===2){Fy(n);return}const t=ct.spec;if(!t||ct.kind!=="gun")return;const i=Nr(t.id);if(!i)return;if(i.mag<=0){Zo();return}L.lastShotAt=n+6e4/t.rpm,i.mag-=1,cf(t.id),He.rig.playShot(),He.recoilKick(.0045+Math.random()*.003);const r=t.pellets??1,s=Ic(),o=s.origin,a=s.dir,c=L.aiming?.35:1;for(let l=0;l<r;l++){const f=a.clone();f.x+=(Math.random()-.5)*t.spread*2*c,f.y+=(Math.random()-.5)*t.spread*2*c,f.z+=(Math.random()-.5)*t.spread*2*c,f.normalize(),Uy(o,f,t)}ui(),Rn()}function Xl(n){for(const e of pt){let t=n;for(;t;){if(e.mesh===t)return e;t=t.parent}}return null}function ql(n){let e=n;for(;e;){for(const t of fi)if(t.body===e)return t;e=e.parent}return null}function rh(n){let e=n;for(;e;){if(e===ze||e===Yt)return!0;e=e.parent}return!1}function Uy(n,e,t){const i=new Ho(n,e,.1,t.range),r=pt.filter(u=>u.alive&&Do(u)).map(u=>u.mesh),s=i.intersectObjects(r,!0),o=i.intersectObjects(ue.children,!0).filter(u=>!r.includes(u.object)&&!Xl(u.object)&&!rh(u.object)&&ql(u.object)!==L.heli),a=o.length?o[0]:null,c=s.length?s[0]:null,l=a?ql(a.object):null;if(l&&l.combat&&l.alive&&l.team!==L.team&&(!c||a.distance<c.distance)){Yo(l,t.dmg),ci(a.point,16765562,6,3.4,.05,.35);return}const f=c&&(!a||c.distance<a.distance)?c.point:a?a.point:n.clone().addScaledVector(e,t.range);if(jf(n,f),c&&(!a||c.distance<a.distance)){const u=Xl(c.object);if(u){let d=t.id==="ak27"?18:t.dmg;const p=c.distance;t.id==="shotgun"&&(d*=p<=8?1:Math.max(.15,1-(p-8)/12)),t.id==="sniper"&&(d*=p>=20?1.25:1);const g=c.object.name==="head";g&&(d*=2),sh(g),Br(u,d,null,g),ci(c.point,13777723,6,3,.05,.4),bv()}}else a&&ci(a.point,16765562,5,3,.04,.3)}function Do(n){return on!=="teams"?!0:n.team!==L.team}function Br(n,e,t=null,i=!1){if(n.alive&&(n.hp-=e,n.hitAt=performance.now(),t||(n.lastPlayerHitAt=performance.now()),n.hp<=0)){if(n.alive=!1,n.mesh.visible=!1,n.heli&&n.heliSeat>=0&&n.heliSeat<n.heli.seats.length&&(n.heli.seats[n.heliSeat]=null),n.heli=null,n.heliSeat=-1,t)t.roundKills+=1,n.lastPlayerHitAt&&performance.now()-n.lastPlayerHitAt<5e3&&(Q.money+=40,ui(),dt("🤝 Asistencia en "+n.name+" (+$40)"));else{L.kills+=1,i&&(Q.headshots=(Q.headshots??0)+1);const r=On?.id==="magnet"&&performance.now()<On.until?2:1,s=(100+(i?50:0))*r;Q.money+=s,ui(),ys(),dt(i?"🎯 Headshot a "+n.name+" (+$"+s+")":"💥 Eliminaste a "+n.name+" (+$"+s+")");try{yc(Q.kills),Ec({kills:Q.kills,money:Q.money,headshots:Q.headshots??0})}catch(o){console.warn("[Boxity]",o)}Rn()}n.zone==="town"&&Ny(n.pos),n.respawnAt=performance.now()+6e3}}let pd=0;function sh(n){const e=document.getElementById("crosshair");e&&(e.classList.remove("hit","head"),e.offsetWidth,e.classList.add(n?"head":"hit"),clearTimeout(pd),pd=setTimeout(()=>e.classList.remove("hit","head"),120))}const qi=[];function Ny(n){if(qi.length>=12){const i=qi.shift();ue.remove(i.mesh)}const e=Math.random()<.5?"ammo":"medkit",t=new ce(new Je(.5,.5,.5),new Ie({color:e==="ammo"?4040299:13777723,emissive:e==="ammo"?2055224:6037279,emissiveIntensity:.7}));t.position.set(n.x,.6,n.z),ue.add(t),qi.push({mesh:t,kind:e,until:performance.now()+3e4})}function Fy(n){n<L.meleeUntil||(L.meleeUntil=n+450,He.rig.playMelee(),Ul(!1),setTimeout(()=>{const e=Ic(),t=e.origin,i=e.dir,r=ct.spec??Vo.fists,s=(r.range??2.6)+.5,o=new Ho(t,i,.1,s),a=pt.filter(f=>f.alive&&Do(f)).map(f=>f.mesh),c=o.intersectObjects(a,!0);let l=c.length?Xl(c[0].object):null;if(!l){const f=ze.position,u=new T(i.x,0,i.z).normalize();for(const d of pt){if(!d.alive||!Do(d)||d.pos.distanceTo(f)>s+.8)continue;if(new T(d.pos.x-f.x,0,d.pos.z-f.z).normalize().dot(u)>.55){l=d;break}}}if(l){const f=!!(c.length&&c[0].object.name==="head");sh(f),Br(l,(r.dmg??12)*(f?2:1),null,f),Ul(!0)}},140))}function Zo(){const n=ct.spec;if(!n||ct.kind!=="gun"||n.mag==null)return;const e=performance.now();if(e<L.reloadUntil)return;const t=Nr(n.id);if(!t||t.reserve<=0||t.mag>=n.mag)return;L.aiming=!1;const i=Q.perks.fastReload?1100:1700;L.reloadUntil=e+i,Sv(),He.rig.playReload(i),setTimeout(()=>{const r=Math.min(n.mag-t.mag,t.reserve);t.mag+=r,t.reserve-=r,Rn(),ui()},i-200)}const Xn=[],lo=[];function Oy(){const n=performance.now();if(n<L.useUntil)return;const e=L.activeItem.explosive;if((Q.items[e]??0)<=0)return;L.useUntil=n+700,Q.items[e]-=1,He.rig.playThrow(600);const t=Ic(),i=t.origin,r=t.dir,s=gc(e);s.position.copy(i).addScaledVector(r,.5),ue.add(s),e==="c4"?(Xn.push({mesh:s,kind:"c4",vel:r.clone().multiplyScalar(9).add(new T(0,3,0)),bornAt:n,stuck:!1,done:!1}),dt("📡 C4 lanzado — detonas con [Q]")):e==="dynamite"?(s.position.set(ze.position.x,Math.max(.1,ze.position.y-1.4),ze.position.z),Xn.push({mesh:s,kind:"dynamite",bornAt:n,fuse:3e3,done:!1}),dt("💣 Dinamita plantada (3s)")):Xn.push({mesh:s,kind:e,vel:r.clone().multiplyScalar(13).add(new T(0,5,0)),bornAt:n,fuse:e==="grenade"?2500:1500,done:!1}),Rn(),ui()}function By(){const n=Xn.find(e=>e.kind==="c4"&&!e.done);n&&(Io(n.mesh.position,130,7),ue.remove(n.mesh),n.done=!0)}function Io(n,e,t,i=null){vc(),ci(n,16752698,26,9,.14,.7),ci(n,5592405,16,4,.22,1.2);const r=new pc(16755268,30,t*4);r.position.copy(n),ue.add(r),setTimeout(()=>ue.remove(r),120);for(const o of pt){if(!o.alive)continue;const a=o.pos.distanceTo(n);a<t&&Br(o,e*(1-a/t),i)}for(const o of fi){if(!o.combat||!o.alive||o.team&&o.team===L.team)continue;const a=o.body.position.distanceTo(n),c=t+3;a<c&&Yo(o,e*(1-a/c))}const s=ze.position.distanceTo(n);s<t&&Lo(e*(1-s/t),n)}function zy(){const n=performance.now();if(n<L.useUntil)return;const e=L.activeItem.heal;(Q.items[e]??0)<=0||(L.useUntil=n+1600,He.rig.playHeal(1400),setTimeout(()=>{Q.items[e]-=1;const t=e==="medkit"?.6:.25;L.hp=Math.min(L.maxHp,L.hp+L.maxHp*t),Wo(),dt("🏥 +"+Math.round(L.maxHp*t)+" HP"),Rn(),ui()},1300))}function oh(){const n=Object.keys(Q.abilities);if(!n.length){dt("⚡ Compra una habilidad en la tienda");return}const e=n[L.abilityIdx??0]??n[0],t=gv[e];if(!t)return;const i=performance.now(),r=_v(Q.abilityLevels[e]??1);On&&i<On.until&&On.id===e||(On={id:e,until:i+r},df(),dt(t.icon+" "+t.name+" activa ("+Math.round(r/1e3)+"s)"),e==="quake"&&Io(ze.position.clone(),40,8),e==="leap"&&(L.vel.y=14),K.ability&&(K.ability.textContent="⚡ [F] "+t.name))}const ky=Pc.map(n=>({x:n.x,y:rt,z:n.z,r:2.8,label:n.label,kind:n.kind}));let It=null;function Hy(){It=null;const n=ze.position;for(const t of ky)if(Math.hypot(n.x-t.x,n.z-t.z)+Math.abs(n.y-t.y)*.5<t.r){It=t;break}if(!It&&L.zone==="plane"&&(It={label:"🪂 Saltar al Pueblo [E]",kind:"jump"}),!It&&!L.heli)for(const t of fi){if(t.combat&&!t.alive)continue;if(Math.hypot(n.x-t.body.position.x,n.z-t.body.position.z)+Math.abs(n.y-t.body.position.y)*.4<5){It={label:"🚁 Abordar helicóptero [F]",kind:"info"};break}}if(L.heli&&(It={label:"🚁 [F] Saltar del helicóptero",kind:"info"}),!It){for(const t of Rs)if(Math.hypot(n.x-t.wx,n.z-t.wz)<2.4){It={label:t.open?"🚪 Cerrar puerta [F]":"🚪 Abrir puerta [F]",kind:"door"};break}}const e=Yf?"":"🎥 Haz clic para capturar el mouse · WASD moverse · Shift correr · Espacio saltar";K.roomStatus&&(K.roomStatus.textContent=e+(It?(e?" · ":"")+It.label:""))}function Gy(){return Nn.active?"⏳ Iniciando partida...":Or?"🔥 ¡Combate abierto!":"⏳ Esperando jugadores: "+(pt.length+1+sn.size)+"/16 — pulsa [B]"}function ah(n){_n=n;try{As("panel")}catch{}K.shopModal&&(K.shopModal.hidden=!1),K.shopTitle&&(K.shopTitle.textContent=n==="weapons"?"🔫 Tienda de Armas":n==="gear"?"🎒 Tienda de Equipamiento":"⚙️ Tienda de Mejoras"),Hi=n==="weapons"?"gun1":n==="gear"?"explosive":"perks",Dc(),He.exitLock(),lt.clear(),Mn=!1}function Uo(){_n=null;try{Xo()}catch{}K.shopModal&&(K.shopModal.hidden=!0)}K.shopClose&&K.shopClose.addEventListener("click",Uo);let Hi="gun1";function Dc(){if(!K.shopTabs||!K.shopItems)return;const n=K.shopTabs,e=K.shopItems;n.innerHTML="",e.innerHTML="";const t=_n==="weapons"?[["melee","👊 Lucha"],["gun1","🔫 Pistolas"],["gun2","🔥 Armas"],["ammo","🧰 Munición"]]:_n==="gear"?[["explosive","💣 Bombas"],["heal","🏥 Curaciones"]]:[["perks","⚙️ Mejoras"]];for(const[r,s]of t){const o=document.createElement("button");o.className="shop-tab"+(Hi===r?" active":""),o.textContent=s,o.addEventListener("click",()=>{Hi=r,Dc()}),n.appendChild(o)}const i=[];if(_n==="perks")for(const r of my)i.push({kind:"perk",id:r.id,label:r.name,price:r.price,spec:r});else if(_n==="weapons")if(Hi==="ammo")i.push({kind:"ammoBuy",id:"pistol",label:"Caja Balas de Pistola (+90)",price:40},{kind:"ammoBuy",id:"ak27",label:"Munición Rifle/Ametralladora (+120)",price:80},{kind:"ammoBuy",id:"shotgun",label:"Cartuchos de Escopeta (+60)",price:60},{kind:"ammoBuy",id:"sniper",label:"Balas de Francotirador (+40)",price:100});else for(const r of nf.filter(s=>s.slot===Hi))i.push({kind:"weapon",id:r.id,label:r.name,price:r.price,spec:r});else{_n==="gear"&&Hi==="explosive"&&!Q.bombUnlock&&i.push({kind:"bombUnlock",id:"bombs",label:"💣 Desbloquear Bombas (permanente)",price:150,spec:{desc:"Reapareces siempre con bombas recargadas gratis."}});for(const r of sf.filter(s=>s.slot===Hi))i.push({kind:"item",id:r.id,label:r.name,price:r.price,spec:r})}for(const r of i){const s=document.createElement("div");s.className="shop-row";const o=document.createElement("div");o.className="shop-info";const a=document.createElement("b");if(a.textContent=r.label,o.appendChild(a),r.spec?.desc){const u=document.createElement("span");u.textContent=r.spec.desc,o.appendChild(u)}s.appendChild(o);const c=document.createElement("button");c.className="small-button";const l=r.kind==="weapon"&&Q.owned[r.spec.slot]?.includes(r.id),f=r.kind==="perk"&&Q.perks[r.id]||r.kind==="bombUnlock"&&Q.bombUnlock;l?(c.textContent="Equipar",c.addEventListener("click",()=>{const u=["melee","gun1","gun2"].indexOf(r.spec.slot);L.slotIdx[r.spec.slot]=Q.owned[r.spec.slot].indexOf(r.id),L.activeSlot=u,ct.id=null,Po(),Uo()})):f?(c.textContent="✓ Comprado",c.disabled=!0):(c.textContent="$"+r.price,c.disabled=Q.money<r.price,c.addEventListener("click",()=>Vy(r))),s.appendChild(c),e.appendChild(s)}}function Vy(n){if(Q.money<n.price){Nl();return}if(Q.money-=n.price,Wo(),n.kind==="weapon"){Q.owned[n.spec.slot].includes(n.id)||Q.owned[n.spec.slot].push(n.id);const e=Nr(n.id);e&&(e.reserve=Math.max(120,e.reserve)),dt("🔓 Compraste "+n.label)}else if(n.kind==="item")Q.items[n.id]=Math.min(n.spec.stack??3,(Q.items[n.id]??0)+1),Q.owned[n.spec.slot].includes(n.id)||Q.owned[n.spec.slot].push(n.id),dt("🎒 "+n.label+" x"+Q.items[n.id]);else if(n.kind==="perk")Q.perks[n.id]=!0,n.id==="vest"&&(L.maxHp=125,L.hp=Math.min(L.maxHp,L.hp+25)),dt("⚙️ Perk activado: "+n.label);else if(n.kind==="bombUnlock")Q.bombUnlock=!0,Q.items.grenade=vs.grenade?.stack??3,Q.owned.explosive.includes("grenade")||Q.owned.explosive.push("grenade"),dt("💣 ¡Bombas desbloqueadas para siempre! Reapareces con ellas recargadas.");else if(n.kind==="ammoBuy"){const e=Nr(n.id);e&&(e.reserve=Math.max(120,e.reserve+(n.id==="ak27"?120:n.id==="sniper"?40:n.id==="shotgun"?60:90))),dt("🧰 Munición comprada")}ui(),Rn(),Dc()}function Rn(){if(!K.hotbar)return;const n=Cs;for(let t=0;t<n.length;t++){const i=K.hotbar.querySelector('[data-slot="'+n[t]+'"]');if(!i)continue;i.classList.toggle("active",L.activeSlot===t);const r=i.querySelector(".slot-count");n[t]==="explosive"?r.textContent="x"+(Q.items[L.activeItem.explosive]??0):n[t]==="heal"?r.textContent="x"+(Q.items[L.activeItem.heal]??0):r.textContent=""}const e=ct.spec;if(ct.kind==="gun"&&e?.mag!=null){const t=Nr(e.id);K.ammo&&(K.ammo.textContent=t?t.mag+" / "+t.reserve:"—")}else ct.kind==="item"&&K.ammo?K.ammo.textContent="x"+(Q.items[ct.id]??0):K.ammo&&(K.ammo.textContent="—");K.weaponLabel&&(K.weaponLabel.textContent=ct.id?Vo[ct.id]?.name??vs[ct.id]?.name??ct.id:"Puños / Muñequeras")}function No(){if(K.health&&(K.health.textContent=Math.round(L.hp)+" / "+L.maxHp),K.money&&(K.money.textContent="$"+Q.money),K.kills&&(K.kills.textContent=String(Q.kills)),K.roomCount&&(K.roomCount.textContent=pt.length+1+sn.size+"/16"),K.medkits&&(K.medkits.textContent=String(Q.items.medkit??0)),K.bombs&&(K.bombs.textContent=String(Q.items.grenade??0)),Or){const n=Math.max(0,Qf-performance.now()),e=Math.floor(n/6e4),t=Math.floor(n%6e4/1e3);K.roundClock&&(K.roundClock.textContent="⏱ "+e+":"+String(t).padStart(2,"0")),n<=0&&Wy()}if(on==="teams"&&Or){const n=pt.filter(t=>t.team==="red").reduce((t,i)=>t+i.roundKills,0),e=pt.filter(t=>t.team==="blue").reduce((t,i)=>t+i.roundKills,0);K.teamScore&&(K.teamScore.hidden=!1,K.teamScore.textContent="🔴 "+n+" vs "+e+" 🔵")}else K.teamScore&&(K.teamScore.hidden=!0)}function Wy(){Or=!1;const n=[{name:"TÚ (Jugador)",kills:Q.kills,me:!0},...pt.map(t=>({name:t.name,kills:t.roundKills,me:!1}))];n.sort((t,i)=>i.kills-t.kills);const e=[1e3,500,250];K.podiumList&&(K.podiumList.innerHTML="",n.slice(0,3).forEach((t,i)=>{const r=document.createElement("div");r.className="podium-row place-"+(i+1),r.textContent=["🥇","🥈","🥉"][i]+" "+t.name+" — "+t.kills+" kills",K.podiumList.appendChild(r)})),n.slice(0,3).forEach((t,i)=>{t.me&&e[i]&&(Q.money+=e[i],dt("🏆 Premio: +$"+e[i]))}),ui(),K.podium&&(K.podium.hidden=!1),di=!0;try{As("results")}catch{}He.exitLock();try{yc(Q.kills),Ec({kills:Q.kills,money:Q.money,round:"ended"})}catch(t){console.warn("[Boxity]",t)}}K.podiumNext&&K.podiumNext.addEventListener("click",()=>{K.podium&&(K.podium.hidden=!0),di=!1;try{Xo()}catch{}for(const n of pt)n.roundKills=0;jo()});function md(n,e,t=.35,i=1.7){for(const r of["x","z","y"]){n[r]+=e[r];for(const s of Ht)n.x+t>s.min.x&&n.x-t<s.max.x&&n.z+t>s.min.z&&n.z-t<s.max.z&&n.y+i>s.min.y&&n.y<s.max.y&&(r==="y"?e.y<=0?(n.y=s.max.y,L.vel.y=0,L.grounded=!0):(n.y=s.min.y-i,L.vel.y=0):r!=="y"&&s.max.y-n.y<=.55&&L.vel.y<=.1?(n.y=s.max.y,L.vel.y=0,L.grounded=!0):e[r]>0?n[r]=s.min[r]-t:n[r]=s.max[r]+t)}}const ii={active:!1,x:0,y:0};function Xy(){return on==="teams"?Zi[L.team==="blue"?"blue":"red"]:Zi.ffa}function qy(n,e){if(L.dying)return;if(L.zone==="plane"&&!L.heli){const v=Xy();if(v){const m=ze.position;m.x>v.floor.min.x-.7&&m.x<v.floor.max.x+.7&&m.z>v.floor.min.z-.7&&m.z<v.floor.max.z+.7&&m.y>v.floor.min.y-2&&m.y<v.floor.max.y+3.5||(L.zone="town",K.zone&&(K.zone.textContent="Cayendo al Pueblo"))}}if(L.heli){ly(n);return}const t=lt.has("shiftleft")||lt.has("shiftright");t&&L.aiming&&(lt.has("keyw")||lt.has("keya")||lt.has("keys")||lt.has("keyd"))&&(L.aiming=!1);let i=0,r=0;lt.has("keyw")&&(r-=1),lt.has("keys")&&(r+=1),lt.has("keya")&&(i-=1),lt.has("keyd")&&(i+=1),ii.active&&(i+=ii.x,r+=ii.y);const s=Math.hypot(i,r);s>1&&(i/=s,r/=s);const o=e<qf.slideUntil;L.sliding=o;let a=(L.crouch?2.6:t?Q.perks.lightSprint?9.4:8.4:5.2)*(On?.id==="speed"&&e<On.until?1.5:1);o&&(a=Ov),L.aiming&&(a*=.6);const c=Math.sin(He.vision.yaw),l=Math.cos(He.vision.yaw),f=(i*l+r*c)*a*n,u=(r*l-i*c)*a*n,d=L.grounded,p=L.vel.y;L.grounded=!1,md(ze.position,new T(f,0,u)),L.vel.y-=Ss*n,L.parachuteOpen&&(L.vel.y=Math.max(L.vel.y,-4.5)),lt.has("keye")&&!L.grounded&&!L.parachuteOpen&&ze.position.y<60&&L.vel.y<-3&&(L.parachuteOpen=!0,Rv(),Lv(),dt("🪂 ¡Paracaídas abierto!")),md(ze.position,new T(0,L.vel.y*n,0)),L.grounded&&!d&&p<-4&&He.rig.playLand(Math.min(1,-p/16)),ze.position.y<-10&&(ze.position.copy(Ro),L.vel.set(0,0,0)),L.grounded&&L.parachuteOpen&&(L.parachuteOpen=!1,dt("🛬 Aterrizaje seguro")),lt.has("space")&&L.grounded&&!_n&&!di&&(L.vel.y=8.6,L.crouch=!1);const g=s>.1||o?t?1:.6:0;He.rig.setState({moving:g,sprinting:t&&g>0,crouch:L.crouch,airborne:!L.grounded,aiming:L.aiming,dying:L.dying,slideTilt:o?1:0}),Mn&&ct.kind==="gun"&&ct.spec?.auto&&ih()}let za=null;async function gd(){za&&ze.remove(za);let n=null;try{n=await Sc(yf()??null)}catch{}if(!n||!n.isObject3D)n=Lc(Ur()??{},ws?.proportions??{});else try{Zf(n,ws?.proportions??{})}catch{}n.name="localAvatar",n.visible=!1,n.traverse(e=>{e.frustumCulled=!1,e.visible=!1}),ze.add(n),za=n}function Ic(){const n=Yt.getWorldPosition(new T),e=Yt.getWorldDirection(new T);let t=null;try{const o=new Ho(n,e,.3,300).intersectObjects(ue.children,!0).filter(a=>!rh(a.object)&&ql(a.object)!==L.heli);o.length&&(t=o[0].point)}catch{}t||(t=n.clone().addScaledVector(e,250));const i=ze.position.clone().add(new T(0,L.crouch?zf:Vl,0)),r=t.clone().sub(i);return r.lengthSq()<.001&&r.copy(e),r.normalize(),{origin:i,dir:r}}function _d(n){const e=[];!L.dying&&L.zone==="town"&&(on!=="teams"||L.team!==n.team)&&e.push({pos:ze.position,isPlayer:!0});for(const t of pt)t===n||!t.alive||t.zone!=="town"||on==="teams"&&t.team===n.team||e.push({pos:t.pos,isPlayer:!1,bot:t});return e}const co=new Ho;function lh(n,e){const t=new T().subVectors(e,n),i=t.length();return i<1?!0:(co.set(n,t.normalize()),co.near=.1,co.far=Math.max(.2,i-.6),co.intersectObject(ss,!0).length===0)}function Yy(n){let e=null,t=1/0;for(const[i,r]of wy){const s=$e.x+i,o=$e.z+r,a=Math.hypot(s-n.pos.x,o-n.pos.z);a<t&&(t=a,e={x:s,z:o})}return e}function xd(n,e,t){if(!e)return;const i=.4,r=t==="x"?n.pos.x+e:n.pos.x,s=t==="z"?n.pos.z+e:n.pos.z;for(const o of Ht)if(r+i>o.min.x&&r-i<o.max.x&&s+i>o.min.z&&s-i<o.max.z&&o.max.y>.3&&o.min.y<1.7)return;t==="x"?n.pos.x=Ct.clamp(r,$e.x-92,$e.x+92):n.pos.z=Ct.clamp(s,$e.z-92,$e.z+92)}function vd(n,e){n.grenadeCd=e+9e3;const t=gc("grenade"),i=n.pos.clone().add(new T(0,1.6,0));t.position.copy(i),ue.add(t);const r=n.lastKnown.clone().add(new T(0,.3,0)),s=i.distanceTo(r),o=new T().subVectors(r,i).normalize().multiplyScalar(Math.min(16,6+s*.45));o.y=Math.max(4,s*.35),Xn.push({mesh:t,kind:"grenade",vel:o,bornAt:e,fuse:2500,done:!1,killerBot:n})}function ch(n,e){n.strafe=Math.random()<.5?1:-1;const t=_d(n),i=n.pos.clone().add(new T(0,1.55,0));let r=null,s=1/0;for(const o of t){const a=n.pos.distanceTo(o.pos);a<s&&a<65&&lh(i,o.pos.clone().add(new T(0,1.3,0)))&&(s=a,r=o)}if(n.target=r,n.targetIsPlayer=r?r.isPlayer:!1,n.seesPlayer=!!r,r&&(n.lastKnown.copy(r.pos),n.lastSeenAt=e),!n.heli&&(n.hp<38&&e>n.healUntil&&(!r||s>9)?(n.healUntil=e+2600,n.slot="heal"):n.slot==="heal"&&e>n.healUntil&&(n.slot=n.ammo.ak27>0?"ak27":"pistol"),n.slot==="pistol"&&n.ammo.pistol<=0&&(n.slot="melee",n.reloadAt=e+2200),n.reloadAt&&e>=n.reloadAt&&(n.ammo.ak27=30,n.reloadAt=0,n.slot!=="heal"&&(n.slot="ak27")),!n.seesPlayer&&e-n.lastSeenAt<2600&&e>=n.grenadeCd&&n.pos.distanceTo(n.lastKnown)<34?vd(n,e):r&&e>=n.grenadeCd&&Math.random()<.25&&_d(n).filter(a=>a.pos.distanceTo(r.pos)<8).length>=2&&s>9&&(n.lastKnown.copy(r.pos),vd(n,e)),on==="teams"&&Math.random()<.05))for(const o of qo){const a=o.heli;if(!a.alive||n.pos.distanceTo(a.body.position)>42)continue;const c=a.seats.findIndex(l=>l==null);if(!(c<0)){a.seats[c]=1,n.heli=a,n.heliSeat=c,n.heliUntil=e+14e3+Math.random()*1e4;break}}}function uh(n,e,t){const i=n.target;if(!i||!n.seesPlayer||n.slot==="heal")return;if(n.targetIsPlayer){if(L.dying||L.zone!=="town"){n.target=null;return}}else if(!i.bot.alive){n.target=null;return}const r=n.targetIsPlayer?ze.position:i.bot.pos,s=n.pos.distanceTo(r),o=n.pos.clone().add(new T(0,1.55,0));if(n.slot==="melee"){s<2.2&&t>=n.nextShot&&(n.nextShot=t+650,s<45&&Ul(!1),n.targetIsPlayer?Lo(13,n.pos):Br(i.bot,18,n));return}if(t<n.nextShot)return;if(n.burstLeft<=0){n.burstLeft=n.slot==="ak27"?3+Math.floor(Math.random()*4):1,n.nextShot=t+(n.slot==="ak27"?350+Math.random()*450:500+Math.random()*400);return}if(n.nextShot=t+(n.slot==="ak27"?110:320),n.burstLeft--,n.ammo[n.slot]<=0){n.burstLeft=0;return}const a=r.clone().add(new T(0,1.3,0));if(!lh(o,a)){n.seesPlayer=!1;return}n.ammo[n.slot]--,jf(o,a,16746598);const c=n.slot==="ak27"?"ak27":"pistol";s<48&&Math.random()<.55&&cf(c);let l=!0;n.targetIsPlayer&&L.vel&&(l=Math.hypot(L.vel.x??0,L.vel.z??0)>4);const f=Math.max(.15,(1-s/75)*(n.accuracyMul??1)*(l?.75:1));Math.random()<f*.45&&(n.targetIsPlayer?Lo(n.slot==="ak27"?8:5,n.pos):Br(i.bot,(n.slot==="ak27"?8:5)*1.4,n))}function Ky(n,e,t,i,r){const s=Math.min(1,i/4.5);n.walkT+=e*(6+s*8)*Math.max(.25,s);const o=Math.sin(n.walkT)*.55*s;n.legL&&(n.legL.rotation.x=o),n.legR&&(n.legR.rotation.x=-o);const a=Math.min(1,e*8);n.armL&&(n.armL.rotation.x=Ct.lerp(n.armL.rotation.x,r?-1.15:-o*.7,a)),n.armR&&(n.armR.rotation.x=Ct.lerp(n.armR.rotation.x,r?-1.3:o*.7,a))}function jy(n,e,t){const i=n.heli;if(!i||!i.alive){i&&n.heliSeat>=0&&n.heliSeat<i.seats.length&&(i.seats[n.heliSeat]=null),i&&n.pos.set(i.body.position.x,.1,i.body.position.z),n.heli=null,n.heliSeat=-1;return}if(n.heliSeat===0){i.engine=1;const r=ze.position.x-i.body.position.x,s=ze.position.z-i.body.position.z,o=Math.hypot(r,s)||1;let c=Math.atan2(-r,-s)-i.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;i.yaw+=Ct.clamp(c,-1.2*e,1.2*e),i.speed+=((o>25?13:0)-i.speed)*Math.min(1,e*1.2),i.vy+=((22-i.body.position.y)*.4-i.vy)*Math.min(1,e*2);const l=-Math.sin(i.yaw),f=-Math.cos(i.yaw),u=i.body.position.x+l*i.speed*e,d=i.body.position.z+f*i.speed*e;Wf(u,i.body.position.y,d)?(Math.abs(i.speed)>8&&Yo(i,Math.abs(i.speed)*1.2),i.speed*=-.25):(i.body.position.x=u,i.body.position.z=d),i.body.position.x=Ct.clamp(i.body.position.x,$e.x-92,$e.x+92),i.body.position.z=Ct.clamp(i.body.position.z,$e.z-92,$e.z+92),i.body.position.y=Ct.clamp(i.body.position.y+i.vy*e,2,60),i.tilt.pitch=Ct.lerp(i.tilt.pitch,-i.speed/24*.2,Math.min(1,e*3)),i.tilt.roll=Ct.lerp(i.tilt.roll,0,Math.min(1,e*3)),i.body.rotation.set(i.tilt.pitch,i.yaw,i.tilt.roll,"YXZ")}else i.engine=Math.max(i.engine,.6);if(n.pos.copy(i.body.position).add(Cc(i,n.heliSeat)),n.mesh.position.copy(n.pos),n.mesh.rotation.y=i.yaw+Math.PI,n.legL&&(n.legL.rotation.x=.35),n.legR&&(n.legR.rotation.x=.35),t>=n.nextThink&&(n.nextThink=t+500,ch(n,t)),n.target&&n.seesPlayer&&uh(n,e,t),n.heliSeat!==0&&t>=n.heliUntil){i.seats[n.heliSeat]=null;const r=new T(Math.cos(i.yaw),0,-Math.sin(i.yaw)).multiplyScalar(4.5);n.pos.set(i.body.position.x+r.x,.1,i.body.position.z+r.z),n.heli=null,n.heliSeat=-1}}function Zy(n,e,t){let i=0,r=0,s=!1,o=0;const a=n.slot==="heal"&&t<n.healUntil,c=n.target,l=c?n.targetIsPlayer?ze.position:c.bot.pos:null;if(a){const u=Yy(n);if(u){const d=u.x-n.pos.x,p=u.z-n.pos.z,g=Math.hypot(d,p);g>2&&(i=d/g,r=p/g,o=5.2)}}else if(l&&n.seesPlayer){s=!0;const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;n.yaw=Math.atan2(u,d);const g=u/p,v=d/p,m=n.slot==="melee"?p>1.6?5:0:p>16?4.6:p<7?-2.6:0;i=g*m-v*n.strafe*2.4,r=v*m+g*n.strafe*2.4,o=Math.min(6,Math.hypot(i,r)),t-n.hitAt<700&&t>=n.dashCd&&(n.dashCd=t+2600,n.dashUntil=t+380,n.dashDir={x:-v*n.strafe,z:g*n.strafe}),t>=n.jumpCd&&Math.random()<.015&&(n.jumpCd=t+1800+Math.random()*1600,n.jumpUntil=t+550)}else if(l){const u=l.x-n.pos.x,d=l.z-n.pos.z,p=Math.hypot(u,d)||1;p>3&&(i=u/p,r=d/p,o=5.2,n.yaw=Math.atan2(u,d))}else n.yaw+=Math.sin(t*4e-4+pt.indexOf(n))*e*.7,i=Math.sin(n.yaw)*2.2,r=Math.cos(n.yaw)*2.2,o=2.2;if(n.dashUntil&&t<n.dashUntil?(i=n.dashDir.x*9,r=n.dashDir.z*9,o=9):n.dashUntil=0,o>.01){const u=Math.max(.001,Math.hypot(i,r)),d=Math.min(o,6)*(n.speedMul??1)*e;xd(n,i/u*d,"x"),xd(n,r/u*d,"z")}n.pos.y=0;let f=.1;n.jumpUntil&&t<n.jumpUntil?f=.1+Math.abs(Math.sin((n.jumpUntil-t)/550*Math.PI))*.9:n.jumpUntil=0,n.mesh.position.set(n.pos.x,f,n.pos.z),n.mesh.rotation.y=n.yaw,Ky(n,e,t,o,s),uh(n,e,t),a&&t>=n.nextHealTick&&(n.nextHealTick=t+400,n.hp=Math.min(100,n.hp+6))}function $y(n,e){for(const t of pt){if(!t.alive){e>=t.respawnAt&&(t.alive=!0,t.hp=100,t.mesh.visible=!0,t.zone="town",t.heli=null,t.heliSeat=-1,t.ammo={ak27:30,pistol:12},t.slot="ak27",t.burstLeft=0,t.reloadAt=0,t.pos.set($e.x+(Math.random()-.5)*90,0,$e.z+(Math.random()-.5)*90));continue}if(t.zone==="plane")if(e>=t.dropAt){const i=Fr[pt.indexOf(t)%Fr.length];t.pos.set($e.x+i[0]+(Math.random()-.5)*8,0,$e.z+i[1]+(Math.random()-.5)*8),t.zone="town"}else{t.mesh.position.copy(t.pos);continue}if(t.heli){jy(t,n,e);continue}e>=t.nextThink&&(t.nextThink=e+350+Math.random()*500,ch(t,e)),Zy(t,n,e)}}function Jy(n,e){for(const t of Xn)if(!t.done){if(t.kind==="c4"){t.stuck||(t.vel.y-=Ss*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.position.y<=.1&&(t.mesh.position.y=.1,t.stuck=!0));continue}if(t.kind==="dynamite"){e-t.bornAt>=t.fuse&&(Io(t.mesh.position,100,8),t.done=!0,ue.remove(t.mesh));continue}t.vel.y-=Ss*n,t.mesh.position.addScaledVector(t.vel,n),t.mesh.rotation.x+=n*6,(t.mesh.position.y<=.12||e-t.bornAt>=t.fuse)&&(t.kind==="molotov"?(lo.push({pos:t.mesh.position.clone(),until:e+5e3}),ci(t.mesh.position,16742195,18,4,.12,1),vc()):Io(t.mesh.position,110,7,t.killerBot??null),t.done=!0,ue.remove(t.mesh))}for(let t=Xn.length-1;t>=0;t--)Xn[t].done&&Xn.splice(t,1);for(let t=lo.length-1;t>=0;t--){const i=lo[t];if(e>=i.until){lo.splice(t,1);continue}Math.random()<n*8&&ci(i.pos.clone().add(new T((Math.random()-.5)*3,.2,(Math.random()-.5)*3)),16742195,2,1.5,.08,.4),Math.hypot(ze.position.x-i.pos.x,ze.position.z-i.pos.z)<3&&ze.position.y<2&&Lo(14*n,i.pos);for(const r of pt)r.alive&&Math.hypot(r.pos.x-i.pos.x,r.pos.z-i.pos.z)<3&&Br(r,16*n)}}function Qy(n,e){for(let t=xo.length-1;t>=0;t--){const i=xo[t];i.life-=n,i.line.material.opacity=Math.max(0,i.life/.09),i.life<=0&&(ue.remove(i.line),i.line.geometry.dispose(),xo.splice(t,1))}for(let t=Tr.length-1;t>=0;t--){const i=Tr[t];if(i.userData.life-=n,i.userData.life<=0){ue.remove(i),Tr.splice(t,1);continue}i.userData.vel.y-=Ss*.4*n,i.position.addScaledVector(i.userData.vel,n)}for(let t=br.length-1;t>=0;t--){const i=br[t];if(i.userData.life-=n,i.userData.life<=0){ue.remove(i),br.splice(t,1);continue}i.userData.vel.y-=Ss*n,i.position.addScaledVector(i.userData.vel,n),i.rotation.x+=i.userData.spin.x*n,i.rotation.y+=i.userData.spin.y*n}for(const t of Tc){t.seats&&(t.engine=Math.max(0,t.engine-n*.5));const i=t.seats?2+t.engine*28:7;t.rotor.rotation.y+=n*i,t.tailRotor.rotation.x+=n*i*1.7}for(const t of fi)Es(t);oy(e);for(let t=qi.length-1;t>=0;t--){const i=qi[t];if(performance.now()>=i.until){ue.remove(i.mesh),qi.splice(t,1);continue}if(i.mesh.rotation.y+=n*2,L.zone==="town"&&Math.hypot(ze.position.x-i.mesh.position.x,ze.position.z-i.mesh.position.z)<1.4&&Math.abs(ze.position.y-i.mesh.position.y)<2.5){if(i.kind==="ammo"){const r=Nr("ak27");r&&(r.reserve=Math.min(240,r.reserve+30)),dt("📦 Munición recogida (+30 AK-27)")}else Q.items.medkit=(Q.items.medkit??0)+1,dt("🧰 Botiquín recogido (+1)");Wo(),Rn(),ue.remove(i.mesh),qi.splice(t,1)}}}function eM(n){for(const[e,t]of sn){const i=Jf.get(e);if(i&&Object.assign(t.target,i),t.target.heli){const{h:o,seat:a}=t.target.heli;t.root.position.copy(o.body.position).add(Cc(o,a)),t.root.rotation.y=o.yaw+Math.PI,t.root.scale.y=1;continue}t.root.position.lerp(new T(t.target.x,t.target.y,t.target.z),Math.min(1,n*8));const s=t.target.yaw+Math.PI-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,n*8),t.root.scale.y=t.target.crouch?.7:1}}const Be=K.minimap?K.minimap.getContext("2d"):null;function tM(){if(!Be)return;const n=K.minimap.width,e=n/210;Be.clearRect(0,0,n,n),Be.save();const t=ze.position;Be.translate(n/2,n/2),Be.rotate(-He.vision.yaw);const i=t.x>1500;if(i){const s=$e.x-t.x,o=$e.z-t.z;Be.fillStyle="#6f7d54",Be.fillRect((s-70)*e,(o-70)*e,140*e,140*e),Be.fillStyle="#3b3f45";for(const a of[-45,45])Be.fillRect((s+a-6)*e,(o-70)*e,12*e,140*e),Be.fillRect((s-70)*e,(o+a-6)*e,140*e,12*e);Be.fillStyle="#4e7a3a",Be.fillRect((s-17)*e,(o-17)*e,34*e,34*e),Be.fillStyle="#2e3338",Be.beginPath(),Be.arc((s-8)*e,(o+8)*e,6*e,0,Math.PI*2),Be.fill()}else{const s=-38-t.x,o=0-t.z;Be.fillStyle="#9aa2ad",Be.fillRect((s-20)*e,(o-13)*e,40*e,26*e)}const r=performance.now();for(const s of pt)!s.alive||r>=s.markedUntil||(Be.fillStyle=Do(s)?"#e23b3b":"#3bd26b",Be.beginPath(),Be.arc((s.pos.x-t.x)*e,(s.pos.z-t.z)*e,3,0,Math.PI*2),Be.fill());for(const[,s]of sn)s.target.zone==="town"&&(Be.fillStyle="#3bd26b",Be.beginPath(),Be.arc((s.target.x-t.x)*e,(s.target.z-t.z)*e,3,0,Math.PI*2),Be.fill());if(on==="teams"&&i){for(const s of qo){const o=s.heli.pad.x,a=s.heli.pad.z;Be.fillStyle=s.id==="heli-pad-blue"?"#4d8bff":"#ff5d3a",Be.fillRect((o-t.x)*e-4,(a-t.z)*e-4,8,8),Be.fillStyle="#ffffff",Be.font="bold 7px monospace",Be.textAlign="center",Be.fillText("H",(o-t.x)*e,(a-t.z)*e+2.5)}for(const s of fi)!s.combat||!s.alive||(Be.fillStyle=s.team==="red"?"#ff5d3a":"#4d8bff",Be.beginPath(),Be.arc((s.body.position.x-t.x)*e,(s.body.position.z-t.z)*e,2.5,0,Math.PI*2),Be.fill())}if(!i)for(const s of Pc)Be.fillStyle="#"+s.color.toString(16).padStart(6,"0"),Be.beginPath(),Be.arc((s.x-t.x)*e,(s.z-t.z)*e,2.5,0,Math.PI*2),Be.fill();Be.restore(),Be.fillStyle="#ffffff",Be.beginPath(),Be.moveTo(n/2,n/2-6),Be.lineTo(n/2-4,n/2+5),Be.lineTo(n/2+4,n/2+5),Be.fill()}let ka=0,Ha=0;function nM(n,e){if(Ry(e),!di&&!_n&&qy(n,e),$y(n,e),Jy(n,e),fy(n),Qy(n,e),eM(n),Hy(),Yt.position.set(0,L.crouch?zf:Vl,-.22),Yt.rotation.z=0,He.update(n,e),ka-=n,ka<=0&&(ka=.15,No(),Rn(),tM()),Ha-=n,Ha<=0){Ha=.12;try{const t=L.heli?L.heliSeat===0?{id:L.heli.id,x:L.heli.body.position.x,y:L.heli.body.position.y,z:L.heli.body.position.z,yaw:L.heli.yaw,pitch:L.heli.tilt.pitch,roll:L.heli.tilt.roll,seats:L.heli.seats.map(i=>i==null?0:1)}:{id:L.heli.id,seat:L.heliSeat}:null;mf({x:ze.position.x,y:ze.position.y,z:ze.position.z,yaw:He.vision.yaw,crouch:L.crouch,zone:L.zone,hp:Math.round(L.hp),team:L.team,weapon:ct.id,heli:t,proportions:ws?.proportions??null})}catch(t){console.warn("[Boxity]",t)}}_o>0&&(_o-=n,_o<=0&&gy()),Yt.parent!==ze&&ze.add(Yt),Number.isFinite(Yt.position.x+Yt.position.y+Yt.position.z)||Yt.position.set(0,Vl,-.22),Yt.rotation.z=0,He.rig.rig.visible=!0}let Yl=performance.now();function dh(){requestAnimationFrame(dh);const n=performance.now(),e=Math.min(.1,(n-Yl)/1e3);if(Yl=n,!zr)try{nM(e,n),ji.render(ue,Yt)}catch(t){console.warn("[frame]",t);try{ji.render(ue,Yt)}catch{}}}function $o(){return!di&&!_n&&!L.dying}function Jo(n=performance.now()){$o()&&(n<L.reloadUntil||n<L.useUntil||ih())}function Uc(){$o()&&It&&(It.kind==="jump"?Cy():It.kind==="door"?Xf():(It.kind==="weapons"||It.kind==="gear"||It.kind==="perks")&&ah(It.kind))}function Nc(n=performance.now()){if(!$o())return;const e=lt.has("shiftleft")||lt.has("shiftright");zv(qf,n,{grounded:L.grounded,sprinting:e})?(Tv(),He.rig.playDash(650)):L.crouch=!L.crouch}window.addEventListener("keydown",n=>{const e=n.code.toLowerCase();if(e==="escape"){try{vf(),Mc(),Pi()}catch(t){console.warn("[Boxity] escape",t)}He.exitLock(),lt.clear(),Mn=!1,L.aiming=!1,Uo();return}if(!n.repeat){if(e==="space"&&K.podiumNext&&di){K.podiumNext.click();return}if(_n){(e==="keye"||e==="enter")&&Uo();return}if(!di){if(lt.add(e),e.startsWith("digit")){const t=Number(e.slice(5));t>=1&&t<=5&&Ko(t-1);return}switch(e){case"keye":It?Uc():ct.kind==="gun"&&(L.aiming=!L.aiming);break;case"keyf":if(L.heli){Vf();break}if(ay())break;It&&It.kind!=="door"&&It.kind!=="jump"?ah(It.kind):Xf();break;case"keyr":Zo();break;case"keyc":Nc();break;case"keyt":He.rig.playInspect(1800);break;case"keyg":He.rig.playCelebrate(1200),ys();break;case"keyq":L.heli||(Mn=!0,Jo());break;case"keyb":Xn.some(t=>t.kind==="c4"&&!t.done)?By():th();break;case"keym":fh();break}}}});window.addEventListener("keyup",n=>{const e=n.code.toLowerCase();lt.delete(e),e==="keyq"&&(Mn=!1)});window.addEventListener("mousedown",n=>{di||_n||n.target&&n.target!==Co&&!Co.contains(n.target)&&n.target.closest&&n.target.closest("#hud, #shop-modal, #quick-bar, #hotbar, #mode-panel, #podium, #touch-controls")||(window.focus(),He.requestLock(),n.button===0?(Mn=!0,Jo()):n.button===2&&ct.kind==="gun"&&(L.aiming=!0,L.rmbAim=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(Mn=!1),n.button===2&&L.rmbAim&&(L.aiming=!1,L.rmbAim=!1)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("pagehide",()=>{try{wc?.(),Pi()}catch{}});window.addEventListener("beforeunload",()=>{try{wc?.(),Pi()}catch{}});document.addEventListener("visibilitychange",()=>{try{document.hidden?Pi():Ms()}catch{}});function fh(){const n=yv();K.mute&&(K.mute.textContent=n?"🔇":"🔊")}K.mute&&K.mute.addEventListener("click",fh);K.hotbar&&K.hotbar.querySelectorAll("[data-slot]").forEach(n=>{n.addEventListener("click",()=>{const t=["melee","gun1","gun2","explosive","heal"].indexOf(n.dataset.slot);t>=0&&Ko(t)})});K.quickBar&&K.quickBar.querySelectorAll("[data-action]").forEach(n=>{n.addEventListener("click",e=>{e.stopPropagation();const t=n.dataset.action;t==="slide"?Nc():t==="aim"?L.aiming=!L.aiming:t==="reload"?Zo():t==="ability"?oh():t==="interact"?Uc():t==="attack"?Jo():t==="jump"&&L.grounded&&(L.vel.y=8.6)})});window.addEventListener("wheel",n=>{if(!$o())return;const e=[0,1,2,3,4].filter(s=>{const o=Cs[s];return o==="melee"?!0:o==="gun1"||o==="gun2"?(Q.owned[o]?.length??0)>0:Q.owned[o].some(a=>(Q.items[a]??0)>0)});if(e.length<2)return;const t=e.indexOf(L.activeSlot),i=t>=0?t:0,r=e[(i+(n.deltaY>0?1:e.length-1))%e.length];r!==L.activeSlot&&Ko(r)},{passive:!0});const Jt={moveId:null,lookId:null,lx:0,ly:0};let yd=!1;function hh(){yd||!K.touchControls||(yd=!0,K.touchControls.hidden=!1)}function iM(){return"ontouchstart"in window||(navigator.maxTouchPoints??0)>0}iM()&&hh();window.addEventListener("touchstart",hh,{once:!0,passive:!0});const uo=K["move-pad"]??K.movePad;if(uo){let t=function(o,a){n&&(n.style.transform="translate("+o*e+"px,"+a*e+"px)")},i=function(o){for(const a of o.changedTouches)if(a.identifier===Jt.moveId){const c=uo.getBoundingClientRect();let l=(a.clientX-(c.left+c.width/2))/e,f=(a.clientY-(c.top+c.height/2))/e;const u=Math.hypot(l,f);u>1&&(l/=u,f/=u),ii.active=!0,ii.x=l,ii.y=f,t(l,f)}else a.identifier===Jt.lookId&&(He.touchLook(a.clientX-Jt.lx,a.clientY-Jt.ly),Jt.lx=a.clientX,Jt.ly=a.clientY);o.preventDefault()},r=function(o){for(const a of o.changedTouches){const c=uo.getBoundingClientRect();a.clientX>=c.left-20&&a.clientX<=c.right+20&&a.clientY>=c.top-20&&a.clientY<=c.bottom+20&&Jt.moveId===null?Jt.moveId=a.identifier:Jt.lookId===null&&(Jt.lookId=a.identifier,Jt.lx=a.clientX,Jt.ly=a.clientY)}},s=function(o){for(const a of o.changedTouches)a.identifier===Jt.moveId?(Jt.moveId=null,ii.active=!1,ii.x=0,ii.y=0,t(0,0)):a.identifier===Jt.lookId&&(Jt.lookId=null)};var aM=t,lM=i,cM=r,uM=s;const n=K["joy-knob"]??K.joyKnob,e=55;uo.addEventListener("touchstart",r,{passive:!0}),window.addEventListener("touchmove",i,{passive:!1}),window.addEventListener("touchend",s),window.addEventListener("touchcancel",s)}const Md=document.getElementById("fight-pad");Md&&Md.querySelectorAll("button[data-action]").forEach(n=>{const e=n.dataset.action;n.addEventListener("touchstart",t=>{t.preventDefault(),t.stopPropagation(),e==="attack"?(Mn=!0,Jo()):e==="jump"?(lt.add("space"),setTimeout(()=>lt.delete("space"),120)):e==="interact"?Uc():e==="aim"?L.aiming=!L.aiming:e==="reload"?Zo():e==="slide"?Nc():e==="ability"?oh():e==="slot"?Ko(L.activeSlot):e==="parachute"&&(L.parachuteOpen=!0)},{passive:!1}),n.addEventListener("touchend",t=>{e==="attack"&&(Mn=!1)})});let ws=null;function Fo(){if(!Fo.done){Fo.done=!0,L.aiming=!1,L.rmbAim=!1;try{ff()}catch(n){console.warn("[Boxity] init",n)}try{Cf(n=>Sd(n))}catch(n){console.warn("[Boxity] settings-listen",n)}try{Uf()}catch(n){console.warn("[Boxity] leaderboard",n)}try{Pf({onStart:()=>Fc(),onEnd:()=>Oc()})}catch(n){console.warn("[Boxity] ad-break",n)}try{Lf({menu:{slots:[{position:"top",sizes:["728x90","320x50"]}]},gameplay:{slots:[{position:"bottom",sizes:["320x50"]}]},panel:{slots:[{position:"left",sizes:["160x600","300x250"]}]},results:{slots:[{position:"bottom",sizes:["728x90","320x50"]}]}})}catch(n){console.warn("[Boxity] ad-screens",n)}try{If((n,e)=>{const t=String(n??"").toLowerCase();if(t==="play_emote"){const i=typeof e=="string"?e:e?.emote??e?.name??e?.id??"",r=String(i).toLowerCase();r.includes("inspect")||r.includes("point")?He.rig.playInspect(1400):He.rig.playCelebrate(1400),ys()}else if(t==="respawn_request")vo();else if(t==="pointer_lock_changed"&&(e?.locked??e?.value??e?.isLocked)===!1){He.exitLock(),lt.clear(),Mn=!1,L.aiming=!1;try{Pi()}catch{}}})}catch(n){console.warn("[Boxity] player-event",n)}try{Nf(()=>{try{Gl().then(n=>{if(!n)return;ws=n;const e={...Ur()};n.skinTextureUrl&&(e.skinTexture=n.skinTextureUrl),He.rig.setPalette(e)}).catch(()=>{})}catch{}})}catch(n){console.warn("[Boxity] avatar-changed",n)}try{Gl().then(n=>{if(!n)return;ws=n;const e={...Ur()};n.skinTextureUrl&&(e.skinTexture=n.skinTextureUrl),He.rig.setPalette(e);try{gd()}catch{}}).catch(n=>console.warn("[Boxity] avatar spec",n))}catch(n){console.warn("[Boxity] avatar spec",n)}try{Mv()}catch(n){console.warn("[sounds]",n)}try{gd()}catch(n){console.warn("[avatar] local",n)}try{Ms()}catch(n){console.warn("[Boxity] gameplayStart",n)}try{hf(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&e!==kl()?.id&&hd(e,n)})}catch(n){console.warn("[Boxity] join",n)}try{pf(n=>{const e=n?.id??n?.playerId??n?.userId;e!=null&&by(e)})}catch(n){console.warn("[Boxity] leave",n)}try{Rf(n=>{const e=Array.isArray(n)?n:n&&typeof n=="object"?[n]:[];for(const t of e){const i=t.id??t.playerId??t.userId;if(i==null||i===kl()?.id)continue;let r=sn.get(i);if(r||(hd(i,t),r=sn.get(i)),r)if(r.target.x=t.x??r.target.x,r.target.y=t.y??r.target.y,r.target.z=t.z??r.target.z,r.target.yaw=t.yaw??r.target.yaw,r.target.crouch=!!t.crouch,r.target.zone=t.zone??"lobby",t.heli&&t.heli.id){const s=fi.find(o=>o.id===t.heli.id);s&&(t.heli.seat!=null?r.target.heli={h:s,seat:t.heli.seat}:t.heli.x!=null&&(!L.heli||L.heli.id!==s.id)&&(s.body.position.set(t.heli.x,t.heli.y,t.heli.z),s.yaw=t.heli.yaw??s.yaw,s.tilt.pitch=t.heli.pitch??0,s.tilt.roll=t.heli.roll??0,s.body.rotation.set(s.tilt.pitch,s.yaw,s.tilt.roll,"YXZ"),s.engine=1))}else r.target.heli&&(r.target.heli=null)}})}catch(n){console.warn("[Boxity] state",n)}try{Mf(n=>{if(n){try{As("menu")}catch{}He.exitLock(),lt.clear(),Mn=!1,L.aiming=!1;try{Pi()}catch{}}else if(!di&&!_n&&!L.dying){try{Xo()}catch{}try{Ms()}catch{}He.requestLock()}})}catch(n){console.warn("[Boxity] menu",n)}try{Sf(()=>vo())}catch(n){console.warn("[Boxity] reset",n)}try{Af(()=>vo())}catch(n){console.warn("[Boxity] respawn",n)}try{Ef(n=>{const e=typeof n=="string"?n:n?.emote??n?.name??n?.id??"",t=String(e).toLowerCase();t.includes("inspect")||t.includes("point")?He.rig.playInspect(1400):He.rig.playCelebrate(1400),ys()})}catch(n){console.warn("[Boxity] emote",n)}try{wf(n=>{Sd(n)})}catch(n){console.warn("[Boxity] settings",n)}try{_f("profile").then(n=>{if(n){Q.money=n.money??Q.money,Q.kills=n.kills??Q.kills,Q.rebirths=n.rebirths??Q.rebirths,Object.assign(Q.owned,n.owned??{}),Object.assign(Q.items,n.items??{}),Object.assign(Q.ammo,n.ammo??{}),Object.assign(Q.abilities,n.abilities??{}),Object.assign(Q.abilityLevels,n.abilityLevels??{}),Object.assign(Q.perks,n.perks??{}),Q.bombUnlock=!!n.bombUnlock,Q.bombUnlock||(Q.items.grenade=0),Q.perks.vest&&(L.maxHp=125);for(const e of Object.keys(Q.ammo)){const t=Q.ammo[e];t&&(t.reserve=Math.max(120,Number(t.reserve)||0))}Q.owned.melee?.length||(Q.owned.melee=["fists"]),Q.owned.gun1?.length||(Q.owned.gun1=["pistol"]),Q.owned.explosive?.length||(Q.owned.explosive=["grenade"]),Q.owned.heal?.length||(Q.owned.heal=["medkit"]),Q.owned.gun2?.includes("ak27")||(Q.owned.gun2=["ak27",...Q.owned.gun2??[]]),Q.owned.melee?.includes("knife")||(Q.owned.melee=["knife",...Q.owned.melee??[]]),Po(),No(),Rn()}}).catch(n=>console.warn("[Boxity] load",n))}catch(n){console.warn("[Boxity] load",n)}Q.owned.gun2?.length||dt("🎯 Tip: gana $ en el pueblo y compra el AK-27 en la Armería"),Po(),No(),Rn(),K.roomCount&&(K.roomCount.textContent="👥 1/6"),K.roomStatus&&(K.roomStatus.textContent=Gy()),ze.position.copy(Ro),He.vision.yaw=-Math.PI/2,He.applyLook(),Yl=performance.now(),dh()}}function rM(n){Kf.sensitivity=Math.max(.2,Math.min(3,Number(n)||1))}function Sd(n){if(!n||typeof n!="object")return;const e=n.master_volume??n.masterVolume??n.volume;e!=null&&xv(Number(e));const t=n.music_volume??n.musicVolume??n.music;t!=null&&vv(Number(t));const i=n.camera_sensitivity??n.cameraSensitivity??n.sensitivity;i!=null&&rM(i);const r=n.graphics_quality??n.graphicsQuality??n.quality;r!=null&&sM(r)}function sM(n){const e=String(n??"high").toLowerCase(),t=e.includes("low")||e==="0"?.7:e.includes("med")||e==="1"?1:Math.min(window.devicePixelRatio||1,2);try{ji.setPixelRatio(t),ji.setSize(window.innerWidth,window.innerHeight)}catch{}}const oM=6e4;let ph=0,zr=!1;function Fc(){if(!zr){zr=!0;try{lf(!0)}catch{}try{Pi()}catch{}He.exitLock(),lt.clear(),Mn=!1,L.aiming=!1}}function Oc(){if(zr){zr=!1,ph=performance.now()+oM;try{lf(!1)}catch{}try{Ms()}catch{}}}function mh(){return performance.now()<ph}const Mi=K["shop-ad"];Mi&&Mi.addEventListener("click",async()=>{if(Mi.disabled||mh()||zr)return;try{if(!Df()){dt("❌ Anuncio no disponible ahora");return}}catch{}Fc();const n=Mi.textContent;Mi.disabled=!0,Mi.textContent="📺 Cargando anuncio...";let e=!1;try{e=await Tf()}catch{}Oc(),e?(Q.money+=250,ui(),Rn(),No(),Wo(),dt("📺 ¡+$250 por ver el anuncio!")):dt("❌ Anuncio no disponible ahora"),Mi.disabled=!1,Mi.textContent=n});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Fo):Fo();
